/**
 * Cloudflare Pages Function: POST /api/subscribe
 *
 * Stores early-access signups (merch, rewards, try-on) in a KV namespace.
 * Setup, once, in the Cloudflare dashboard:
 *   Workers & Pages > your project > Settings > Bindings > Add > KV namespace
 *   Variable name: LEADS
 *
 * Until that binding exists this returns 503 and the form shows a retry
 * message, so nothing is silently lost.
 */

type KV = { put(key: string, value: string): Promise<void> };
type Context = { request: Request; env: { LEADS?: KV } };

const LISTS = new Set(["merch", "rewards", "try-on"]);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

export async function onRequestPost({ request, env }: Context) {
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
