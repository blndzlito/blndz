import Reveal from "@/components/Reveal";
import { Arrow, Eyebrow, MaybeLink } from "@/components/ui";
import { site } from "@/lib/site";

const CHANNELS = [
  { name: "Instagram", note: "Fresh cuts, daily.", href: site.social.instagram },
  { name: "TikTok", note: "Reels, process, the chair.", href: site.social.tiktok },
  { name: "Google", note: "Read the reviews. Leave yours.", href: site.social.googleReviews },
];

// Empty slots shown if the review list in src/lib/site.ts is empty.
const SLOTS = 3;

function Stars({ className }: { className: string }) {
  return (
    <div aria-hidden="true" className={`flex gap-1 ${className}`}>
      {Array.from({ length: 5 }, (_, s) => (
        <svg key={s} viewBox="0 0 16 16" className="size-4 fill-current">
          <path d="m8 1 2.1 4.6 5 .6-3.7 3.4 1 4.9L8 12.1 3.6 14.5l1-4.9L.900 6.2l5-.6Z" />
        </svg>
      ))}
    </div>
  );
}

export default function Social() {
  const hasReviews = site.reviews.length > 0;

  return (
    <section id="social" className="bg-bone py-20 text-ink md:py-40">
      <div className="shell">
        <Reveal>
          <Eyebrow className="mb-6 text-ink/60">Clients · Community</Eyebrow>
          <h2 className="max-w-[14ch] font-display text-[clamp(3rem,8vw,7.5rem)]">
            The chair <span className="font-serif italic normal-case text-blood">talks.</span>
          </h2>
        </Reveal>

        <ul className="mt-14 grid gap-3 md:mt-20 md:grid-cols-3">
          {hasReviews
            ? site.reviews.map((review, i) => (
                <li key={i}>
                  <Reveal delay={i * 0.06} className="h-full">
                    <figure className="flex h-full flex-col gap-8 border border-ink/15 p-7 md:p-9">
                      <div className="flex items-center justify-between gap-4">
                        <Stars className="text-blood" />
                        {review.sample && (
                          <span className="eyebrow border border-ink/25 px-2 py-1.5 text-ink/60">
                            Sample
                          </span>
                        )}
                      </div>
                      <blockquote className="font-serif text-[1.7rem] leading-[1.15] md:text-[2rem]">
                        &ldquo;{review.quote}&rdquo;
                      </blockquote>
                      <figcaption className="eyebrow mt-auto flex justify-between gap-4 text-ink/60">
                        <span>{review.name}</span>
                        <span>{review.source}</span>
                      </figcaption>
                    </figure>
                  </Reveal>
                </li>
              ))
            : Array.from({ length: SLOTS }, (_, i) => (
                <li key={i}>
                  <Reveal delay={i * 0.06} className="h-full">
                    <div className="flex h-full min-h-64 flex-col justify-between gap-10 border border-dashed border-ink/25 p-7 md:p-9">
                      <Stars className="text-ink/25" />
                      <p className="font-serif text-[1.7rem] italic leading-[1.15] text-ink/35">
                        A real client review goes here.
                      </p>
                      <p className="eyebrow text-ink/45">Review slot 0{i + 1}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
        </ul>

        <ul className="mt-3 grid gap-3 md:grid-cols-3">
          {CHANNELS.map((channel, i) => (
            <li key={channel.name}>
              <Reveal delay={i * 0.06}>
                <MaybeLink
                  href={channel.href}
                  className="group flex items-end justify-between gap-6 bg-ink p-7 text-bone transition-colors duration-300 hover:bg-blood md:p-9"
                >
                  <span className="min-w-0">
                    <span className="block font-display text-[clamp(2.5rem,4.2vw,3.75rem)]">{channel.name}</span>
                    <span className="mt-3 block text-[0.95rem] text-fog transition-colors group-hover:text-bone">
                      {channel.href ? channel.note : "Link coming soon."}
                    </span>
                  </span>
                  <span className="grid size-11 shrink-0 place-items-center border border-bone/25">
                    <Arrow />
                  </span>
                </MaybeLink>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
