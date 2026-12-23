/**
 * Cloudflare Worker for blndz.com.
 *
 * The site itself is static files in `out/`, served directly by Cloudflare.
 * This script only runs for /api/* (see `run_worker_first` in wrangler.jsonc)
 * and handles one thing: POST /api/subscribe, which stores early-access
 * signups (merch, rewards, try-on) in the LEADS KV namespace.
 */

type KV = { put(key: string, value: string): Promise<void> };
type Env = {
  LEADS?: KV;
  ASSETS: { fetch(request: Request): Promise<Response> };
};

const LISTS = new Set(["merch", "rewards", "try-on"]);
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

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);

    if (pathname === "/api/subscribe") {
      if (request.method !== "POST") return json({ error: "method_not_allowed" }, 405);
      return subscribe(request, env);
    }
    if (pathname.startsWith("/api/")) return json({ error: "not_found" }, 404);

    // Anything else that reaches the Worker is a normal page or file.
    return env.ASSETS.fetch(request);
  },
};

export default worker;
