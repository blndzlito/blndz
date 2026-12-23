import { getImageProps } from "next/image";
import { BookLink, ButtonLink } from "@/components/ui";
import HeroScene from "./HeroScene";
import { fill, getDictionary, type Locale } from "@/lib/i18n";
import { locationLine, site } from "@/lib/site";

const LETTERS = site.name.split("");

// The backdrop is one picture in two crops: a panorama for wide screens and a
// tall one for phones held upright. To replace either, keep the file name,
// save it in public/img and run `npm run images`. The numbers that place the
// picture behind the type are in globals.css under `.hero-art`.
//
// The moving parts (beacons, barber pole, lamp, window glow, light beams) are
// drawn on top of the picture at fixed spots, so a new picture needs new
// spots: the beacons below and the `--pole`, `--lamp`, `--glow` and `--beam`
// values in globals.css. Each is a percentage of the picture, from its top left.
const wide = getImageProps({
  src: "/img/hero-wide.webp",
  alt: "",
  width: 3061,
  height: 1312,
  sizes: "max(100vw, 187vh)",
});
const tall = getImageProps({
  src: "/img/hero-tall.webp",
  alt: "",
  width: 1530,
  height: 2720,
  sizes: "130vw",
});

// Tower tops that carry a blinking red light: [across, down].
const BEACONS = {
  wide: [
    [16.5, 51.6],
    [22.5, 47.6],
    [53.3, 36.0],
    [64.0, 43.9],
    [70.8, 45.7],
    [84.1, 46.6],
  ],
  tall: [
    [15.6, 54.4],
    [32.9, 54.4],
    [58.2, 46.2],
    [72.4, 53.5],
    [92.0, 51.5],
  ],
};

export default function Hero({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.hero;

  return (
    <section
      id="top"
      className="relative isolate flex h-svh min-h-[40rem] flex-col overflow-hidden bg-ink"
    >
      {/* Miami skyline with the shop in front of it, in black and white. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 animate-fade-in bg-ink [container-type:size]"
        style={{ animationDelay: "0.25s", animationDuration: "1.8s" }}
      >
        <HeroScene>
          <div className="hero-art">
            <div className="hero-beams">
              <span className="hero-beam hero-beam-a" />
              <span className="hero-beam hero-beam-b" />
            </div>
            <picture>
              <source
                media="(max-aspect-ratio: 4/5)"
                srcSet={tall.props.srcSet}
                sizes={tall.props.sizes}
              />
              <img
                src={wide.props.src}
                srcSet={wide.props.srcSet}
                sizes={wide.props.sizes}
                alt=""
                decoding="async"
                fetchPriority="high"
              />
            </picture>
            <span className="hero-glow" />
            <span className="hero-lamp" />
            <span className="hero-pole" />
            {BEACONS.wide.map(([x, y], i) => (
              <span
                key={`w${i}`}
                className="hero-beacon hero-wide-only"
                style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${-i * 0.7}s` }}
              />
            ))}
            {BEACONS.tall.map(([x, y], i) => (
              <span
                key={`t${i}`}
                className="hero-beacon hero-tall-only"
                style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${-i * 0.7}s` }}
              />
            ))}
          </div>
        </HeroScene>
      </div>

      <h1 className="pointer-events-none absolute inset-x-0 bottom-[63svh] md:bottom-[59.5svh] flex select-none justify-center font-display text-[min(31vw,42svh)] leading-[0.8] text-bone md:text-[min(27.5vw,42svh)]">
        <span className="sr-only">
          {fill(t.srTitle, { name: site.name, place: locationLine })}
        </span>
        <span aria-hidden="true" className="relative flex">
          {LETTERS.map((letter, i) => (
            <span key={i} className="overflow-hidden pt-[0.06em]">
              <span
                className="block animate-rise"
                style={{ animationDelay: `${0.12 + i * 0.07}s` }}
              >
                {letter}
              </span>
            </span>
          ))}
          <span
            className="absolute -right-[0.34em] top-[0.12em] animate-fade-in font-sans text-[0.13em] font-medium text-bone/80"
            style={{ animationDelay: "0.9s", fontStretch: "100%" }}
          >
            ®
          </span>
        </span>
      </h1>

      {/* Darken the street so the copy reads over it. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-ink via-ink/80 to-transparent"
      />

      <div className="shell relative mt-auto pb-8 md:pb-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div
            className="animate-fade-in"
            style={{ animationDelay: "0.7s" }}
          >
            <p className="eyebrow mb-5 flex items-center gap-3 text-fog">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-blood" />
              {locationLine}
              <span className="hidden sm:inline"> · {t.tags}</span>
            </p>
            <p className="max-w-[18ch] font-serif text-[clamp(2rem,4.6vw,4.25rem)] leading-[0.98] text-bone">
              {t.line} <em className="text-blood">{t.lineAccent}</em>
            </p>
          </div>

          <div
            className="flex animate-fade-in flex-wrap gap-3"
            style={{ animationDelay: "0.95s" }}
          >
            <BookLink>{dict.common.bookNow}</BookLink>
            <ButtonLink href="#try-on">{t.tryLook}</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
