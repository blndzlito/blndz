import type { ReactNode } from "react";
import { site } from "@/lib/site";

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={`size-3.5 shrink-0 transition-transform duration-500 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="M4 12 12 4M5.5 4H12v6.5" />
    </svg>
  );
}

const btnBase =
  "group inline-flex items-center justify-center gap-2.5 px-6 h-12 font-display text-[1.05rem] tracking-[0.04em] leading-none whitespace-nowrap transition-colors duration-300";

const btnTone = {
  red: "bg-blood text-white hover:bg-bone hover:text-ink",
  ghost: "border border-bone/25 text-bone hover:border-bone hover:bg-bone hover:text-ink",
  ink: "bg-ink text-bone hover:bg-blood",
  inkGhost: "border border-ink/25 text-ink hover:bg-ink hover:text-bone",
} as const;

/** The primary action on every screen: open the Booksy profile. */
export function BookLink({
  children,
  tone = "red",
  className = "",
}: {
  children: ReactNode;
  tone?: keyof typeof btnTone;
  className?: string;
}) {
  return (
    <a
      href={site.booking.url}
      target="_blank"
      rel="noopener noreferrer"
      data-cta="book"
      className={`${btnBase} ${btnTone[tone]} ${className}`}
    >
      {children}
      <Arrow />
    </a>
  );
}

export function ButtonLink({
  href,
  children,
  tone = "ghost",
  className = "",
}: {
  href: string;
  children: ReactNode;
  tone?: keyof typeof btnTone;
  className?: string;
}) {
  return (
    <a href={href} className={`${btnBase} ${btnTone[tone]} ${className}`}>
      {children}
    </a>
  );
}

export function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={`eyebrow flex items-center gap-3 ${className}`}>
      <span aria-hidden="true" className="h-px w-8 bg-blood" />
      {children}
    </p>
  );
}

/** A link that degrades to plain text while its URL is still a TODO. */
export function MaybeLink({
  href,
  children,
  soon,
  className = "",
}: {
  href: string;
  children: ReactNode;
  /** Tooltip shown while there is no link yet, e.g. "Link coming soon". */
  soon: string;
  className?: string;
}) {
  if (!href) {
    return (
      <span className={className} title={soon}>
        {children}
      </span>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}
