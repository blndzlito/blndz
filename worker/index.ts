/**
 * Cloudflare Worker for litoblndz.com.
 *
 * The site itself is static files in `out/`, served directly by Cloudflare.
 * This script only runs for /api/* (see `run_worker_first` in wrangler.jsonc):
 *
 *   POST /api/subscribe  stores rewards signups in the LEADS KV namespace
 *   POST /api/try-on     makes an AI haircut preview (see ./try-on.ts)
 *   GET  /film/*         serves video in the byte ranges players ask for
 */
import { tryOn, type TryOnEnv } from "./try-on";

type KV = { put(key: string, value: string): Promise<void> };
type Env = TryOnEnv & {
  LEADS?: KV;
  ASSETS: { fetch(request: Request): Promise<Response> };
};

const LISTS = new Set(["rewards"]);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
    },
  });

async function subscribe(request: Request, env: Env) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ error: "invalid_json" }, 400);
  }

  // Honeypot: real visitors never see or fill this field.
  if (typeof body.company === "string" && body.company) return json({ ok: true });

  const email = String(body.email ?? "").trim().toLowerCase().slice(0, 254);
  const list = String(body.list ?? "");
  const smsConsent = body.smsConsent === true;
  const phone = smsConsent ? String(body.phone ?? "").replace(/[^+\d]/g, "").slice(0, 16) : "";
  const context = String(body.context ?? "").slice(0, 80);

  if (!EMAIL.test(email) || !LISTS.has(list)) return json({ error: "invalid_input" }, 400);
  if (smsConsent && phone.length < 10) return json({ error: "invalid_phone" }, 400);
  if (!env.LEADS) return json({ error: "not_configured" }, 503);

  await env.LEADS.put(
    `${list}:${email}`,
    JSON.stringify({
      email,
      list,
      context,
      phone,
      // Keep the consent record: when, and exactly what they agreed to.
      smsConsent,
      smsConsentAt: smsConsent ? new Date().toISOString() : null,
      createdAt: new Date().toISOString(),
    }),
  );

  return json({ ok: true });
}

/**
 * Video players (Safari above all) ask for a file in pieces with a Range
 * header and expect a 206 back. If the asset store answers with the whole
 * file instead, cut out the piece that was asked for.
 */
async function media(request: Request, env: Env) {
  const asset = await env.ASSETS.fetch(request);
  const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("range") ?? "");
  if (request.method !== "GET" || asset.status !== 200 || !range || (!range[1] && !range[2])) {
    return asset;
  }

  const file = await asset.arrayBuffer();
  const size = file.byteLength;
  // "bytes=-500" means the last 500 bytes.
  const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
  const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;

  const headers = new Headers(asset.headers);
  headers.set("accept-ranges", "bytes");
  if (start >= size || start > end) {
    headers.set("content-range", `bytes */${size}`);
    return new Response(null, { status: 416, headers });
  }
  headers.set("content-range", `bytes ${start}-${end}/${size}`);
  headers.set("content-length", String(end - start + 1));
  return new Response(file.slice(start, end + 1), { status: 206, headers });
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);

    if (pathname === "/api/subscribe") {
      if (request.method !== "POST") return json({ error: "method_not_allowed" }, 405);
      return subscribe(request, env);
    }
    if (pathname === "/api/try-on") {
      if (request.method !== "POST") return json({ error: "method_not_allowed" }, 405);
      return tryOn(request, env);
    }
    if (pathname.startsWith("/api/")) return json({ error: "not_found" }, 404);
    if (pathname.startsWith("/film/")) return media(request, env);

    // Anything else that reaches the Worker is a normal page or file.
    return env.ASSETS.fetch(request);
  },
};

export default worker;
