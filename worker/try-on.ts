/**
 * POST /api/try-on
 *
 * Takes a small portrait and the name of a cut, asks an image-editing model on
 * Cloudflare Workers AI to redraw only the hair, and returns the picture.
 *
 * - The photo is passed straight to the model and is never written anywhere.
 * - The visitor cannot send their own prompt: the cut is looked up by name.
 * - Three limits keep the bill predictable: a per-minute burst limit, a daily
 *   limit per visitor and a daily cap for the whole site. Change the numbers
 *   in wrangler.jsonc (`vars`).
 */
import { tryOnStyles, TRY_ON_UPLOAD } from "../src/lib/tryOnStyles";

type KV = {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
};

export type TryOnEnv = {
  AI?: { run(model: string, input: unknown): Promise<unknown> };
  LIMITS?: KV;
  TRYON_BURST?: { limit(options: { key: string }): Promise<{ success: boolean }> };
  TRYON_MODEL?: string;
  TRYON_PER_VISITOR_DAILY?: string;
  TRYON_DAILY_CAP?: string;
};

const DEFAULT_MODEL = "@cf/black-forest-labs/flux-2-klein-9b";
const MAX_UPLOAD_BYTES = 400_000;
// 4:5, the same shape as the frame on the page.
const OUTPUT = { width: 832, height: 1040 };

const json = (body: unknown, status = 200, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
      ...extra,
    },
  });

/** Width and height of a JPEG, read from its header. Null if it is not one. */
function jpegSize(bytes: Uint8Array): { width: number; height: number } | null {
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8) return null;
  let i = 2;
  while (i + 9 < bytes.length) {
    if (bytes[i] !== 0xff) return null;
    const marker = bytes[i + 1];
    if (marker === 0xff) {
      i += 1;
      continue;
    }
    // Start-of-frame markers carry the dimensions.
    const isFrame = marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker);
    if (isFrame) {
      return {
        height: (bytes[i + 5] << 8) | bytes[i + 6],
        width: (bytes[i + 7] << 8) | bytes[i + 8],
      };
    }
    i += 2 + ((bytes[i + 2] << 8) | bytes[i + 3]);
  }
  return null;
}

/** A per-day, non-reversible stand-in for the visitor, so no IP is stored. */
async function visitorKey(request: Request, day: string) {
  const ip = request.headers.get("cf-connecting-ip") ?? "unknown";
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${day}|${ip}`));
  return [...new Uint8Array(digest).slice(0, 12)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function decodeBase64(text: string) {
  const binary = atob(text);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

export async function tryOn(request: Request, env: TryOnEnv): Promise<Response> {
  if (!env.AI) return json({ error: "not_configured" }, 503);

  // Only the site's own pages may call this.
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== new URL(request.url).host) {
    return json({ error: "forbidden" }, 403);
  }
  if (Number(request.headers.get("content-length") ?? 0) > MAX_UPLOAD_BYTES + 20_000) {
    return json({ error: "photo_too_large" }, 413);
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ error: "invalid_input" }, 400);
  }
  const style = tryOnStyles.find((s) => s.name === form.get("style"));
  const photo = form.get("photo") as unknown;
  if (!style || !(photo instanceof Blob)) return json({ error: "invalid_input" }, 400);
  if (photo.size > MAX_UPLOAD_BYTES) return json({ error: "photo_too_large" }, 413);

  const bytes = new Uint8Array(await photo.arrayBuffer());
  const size = jpegSize(bytes);
  // The page always sends a small JPEG; anything else did not come from it.
  if (!size || size.width > TRY_ON_UPLOAD.width || size.height > TRY_ON_UPLOAD.height || size.width < 64 || size.height < 64) {
    return json({ error: "invalid_photo" }, 400);
  }

  const day = new Date().toISOString().slice(0, 10);
  const visitor = await visitorKey(request, day);
  const perVisitor = Number(env.TRYON_PER_VISITOR_DAILY ?? 5);
  const siteCap = Number(env.TRYON_DAILY_CAP ?? 100);
  const visitorCountKey = `tryon:${day}:visitor:${visitor}`;
  const siteCountKey = `tryon:${day}:site`;

  if (env.TRYON_BURST) {
    const { success } = await env.TRYON_BURST.limit({ key: visitor });
    if (!success) return json({ error: "too_fast" }, 429, { "retry-after": "60" });
  }

  let used = 0;
  let siteUsed = 0;
  if (env.LIMITS) {
    [used, siteUsed] = (
      await Promise.all([env.LIMITS.get(visitorCountKey), env.LIMITS.get(siteCountKey)])
    ).map((value) => Number(value ?? 0));
    if (used >= perVisitor) return json({ error: "daily_limit", remaining: 0 }, 429);
    if (siteUsed >= siteCap) return json({ error: "busy" }, 503);
  }

  const prompt =
    "Edit this photo. It must stay the same photo of the same person: do not change the face, " +
    "facial features, skin tone, facial hair, expression, head position, clothing, background, " +
    "lighting, framing or colour treatment (a black and white photo stays black and white). " +
    `Change only the hair on the head: give them ${style.look}. ` +
    "A realistic fresh barbershop haircut with a natural hairline.";

  const body = new FormData();
  body.append("prompt", prompt);
  body.append("input_image_0", new Blob([bytes], { type: "image/jpeg" }), "photo.jpg");
  body.append("width", String(OUTPUT.width));
  body.append("height", String(OUTPUT.height));
  // FormData only gets its boundary once something serialises it.
  const encoded = new Response(body);

  let image: Uint8Array;
  try {
    const result = (await env.AI.run(env.TRYON_MODEL || DEFAULT_MODEL, {
      multipart: {
        body: encoded.body,
        contentType: encoded.headers.get("content-type"),
      },
    })) as { image?: string };
    if (!result?.image) throw new Error("The model returned no image");
    image = decodeBase64(result.image);
  } catch (error) {
    console.error("try-on generation failed:", error instanceof Error ? error.message : error);
    return json({ error: "generation_failed" }, 502);
  }

  if (env.LIMITS) {
    // Counted only after a picture was actually made. Expire after two days.
    await Promise.all([
      env.LIMITS.put(visitorCountKey, String(used + 1), { expirationTtl: 172_800 }),
      env.LIMITS.put(siteCountKey, String(siteUsed + 1), { expirationTtl: 172_800 }),
    ]);
  }

  const isPng = image[0] === 0x89 && image[1] === 0x50;
  return new Response(image, {
    headers: {
      "content-type": isPng ? "image/png" : "image/jpeg",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
      "x-tryon-remaining": String(Math.max(0, perVisitor - used - 1)),
    },
  });
}
