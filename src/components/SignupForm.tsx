"use client";

import { useId, useState, type FormEvent } from "react";
import { Arrow } from "@/components/ui";

type Status = "idle" | "sending" | "done" | "error";

/**
 * Email (and optional SMS) capture. Posts to /api/subscribe, which is the
 * Cloudflare Pages Function in /functions/api/subscribe.ts.
 */
export default function SignupForm({
  list,
  cta,
  tone = "dark",
  context,
}: {
  /** Which list this signup belongs to. */
  list: "merch" | "rewards" | "try-on";
  cta: string;
  /** "dark" sits on black, "light" on bone, "red" on the red section. */
  tone?: "dark" | "light" | "red";
  /** Extra detail to store with the lead, e.g. the chosen try-on style. */
  context?: string;
}) {
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [wantsSms, setWantsSms] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setStatus("sending");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          list,
          context: context ?? "",
          email: data.get("email"),
          phone: wantsSms ? data.get("phone") : "",
          smsConsent: wantsSms,
          company: data.get("company"), // honeypot
        }),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  const t = {
    dark: {
      field: "border-bone/25 text-bone placeholder:text-ash focus:border-bone",
      button: "bg-blood text-bone hover:bg-bone hover:text-ink",
      fine: "text-ash",
      check: "border-bone/40 checked:bg-blood checked:border-blood",
    },
    light: {
      field: "border-ink/25 text-ink placeholder:text-ink/45 focus:border-ink",
      button: "bg-ink text-bone hover:bg-blood",
      fine: "text-ink/60",
      check: "border-ink/40 checked:bg-ink checked:border-ink",
    },
    red: {
      field: "border-ink/35 text-ink placeholder:text-ink/55 focus:border-ink",
      button: "bg-ink text-bone hover:bg-bone hover:text-ink",
      fine: "text-ink/75",
      check: "border-ink/50 checked:bg-ink checked:border-ink",
    },
  }[tone];

  if (status === "done") {
    return (
      <p role="status" className="font-serif text-3xl italic leading-tight">
        You&rsquo;re on the list. We&rsquo;ll be in touch.
      </p>
    );
  }

  const field = `h-13 w-full border-b bg-transparent px-0 text-lg outline-none transition-colors ${t.field}`;

  return (
    <form onSubmit={onSubmit} className="w-full max-w-md">
      <div className="flex items-end gap-3">
        <div className="flex-1">
          <label htmlFor={`${id}-email`} className="sr-only">
            Email address
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="Email address"
            className={field}
          />
        </div>
        <button
          type="submit"
          disabled={status === "sending"}
          className={`group inline-flex h-13 shrink-0 items-center gap-2.5 px-5 font-display text-[1.05rem] tracking-[0.04em] leading-none transition-colors duration-300 disabled:opacity-60 ${t.button}`}
        >
          {status === "sending" ? "Sending" : cta}
          <Arrow />
        </button>
      </div>

      {/* Hidden from people; bots that fill it are dropped server-side. */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] size-px opacity-0"
      />

      <label className={`mt-5 flex cursor-pointer items-start gap-3 text-[0.8rem] leading-snug ${t.fine}`}>
        <input
          type="checkbox"
          checked={wantsSms}
          onChange={(e) => setWantsSms(e.target.checked)}
          className={`mt-0.5 size-4 shrink-0 appearance-none border transition-colors ${t.check}`}
        />
        <span>
          Text me too. I agree to receive marketing texts from BLNDZ at the
          number I provide. Consent is not a condition of purchase. Msg &amp; data
          rates may apply. Reply STOP to opt out.
        </span>
      </label>

      {wantsSms && (
        <div className="mt-4">
          <label htmlFor={`${id}-phone`} className="sr-only">
            Mobile number
          </label>
          <input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="Mobile number"
            className={field}
          />
        </div>
      )}

      {status === "error" && (
        <p role="alert" className="mt-4 text-sm font-medium">
          That didn&rsquo;t go through. Please try again in a moment.
        </p>
      )}
    </form>
  );
}
