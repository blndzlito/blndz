"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ChangeEvent, type PointerEvent } from "react";
import Reveal from "@/components/Reveal";
import { BookLink, Eyebrow } from "@/components/ui";
import { site } from "@/lib/site";
import { TRY_ON_UPLOAD, tryOnStyles } from "@/lib/tryOnStyles";

/** What the visitor sees when the preview service says no. */
const PROBLEMS: Record<string, string> = {
  daily_limit: "That\u2019s your previews for today. Book the look, or come back tomorrow for more.",
  too_fast: "Easy. Give it a minute, then try again.",
  busy: "The preview studio is at capacity right now. Try again a little later.",
  not_configured: "The preview studio is at capacity right now. Try again a little later.",
  photo_too_large: "That photo didn\u2019t work. Try a clear, front-facing JPG or PNG.",
  invalid_photo: "That photo didn\u2019t work. Try a clear, front-facing JPG or PNG.",
};
const FALLBACK_PROBLEM = "The preview didn\u2019t come through. Try again.";

type Photo = { url: string; upload: Blob };

/**
 * Crop a photo to the 4:5 frame and make two copies from the same crop: a
 * sharp one to show as "before", and a small one to send to the image model
 * (which only accepts pictures under 512px). Same crop, so the two line up.
 */
async function preparePhoto(file: File): Promise<{ display: Blob; upload: Blob }> {
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  const ratio = TRY_ON_UPLOAD.width / TRY_ON_UPLOAD.height;
  let sw = bitmap.width;
  let sh = bitmap.height;
  if (sw / sh > ratio) sw = sh * ratio;
  else sh = sw / ratio;
  const sx = (bitmap.width - sw) / 2;
  const sy = (bitmap.height - sh) / 2;

  const draw = (width: number, height: number, quality: number) => {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("No canvas");
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(bitmap, sx, sy, sw, sh, 0, 0, width, height);
    return new Promise<Blob>((resolve, reject) =>
      canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("No image"))), "image/jpeg", quality),
    );
  };

  const displayWidth = Math.min(1000, Math.round(sw));
  try {
    const [display, upload] = await Promise.all([
      draw(displayWidth, Math.round(displayWidth / ratio), 0.9),
      draw(TRY_ON_UPLOAD.width, TRY_ON_UPLOAD.height, 0.86),
    ]);
    return { display, upload };
  } finally {
    bitmap.close();
  }
}

/**
 * AI virtual try-on: upload a photo, pick a cut, get a preview, compare with
 * the before/after divider. The preview is made by /api/try-on (the Worker),
 * which sends the photo to an image model and keeps nothing.
 */
export default function TryOn() {
  const [photo, setPhoto] = useState<Photo | null>(null);
  const [style, setStyle] = useState<string>(site.tryOnStyles[0]);
  const [results, setResults] = useState<Record<string, string>>({});
  const [working, setWorking] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const [remaining, setRemaining] = useState<number | null>(null);
  const [split, setSplit] = useState(52);
  const frameRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  // Every object URL we create, so they can all be released.
  const urls = useRef<string[]>([]);

  useEffect(() => {
    const made = urls.current;
    return () => made.forEach((url) => URL.revokeObjectURL(url));
  }, []);

  function track(blob: Blob) {
    const url = URL.createObjectURL(blob);
    urls.current.push(url);
    return url;
  }

  async function onFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setProblem(null);
    try {
      const { display, upload } = await preparePhoto(file);
      urls.current.forEach((url) => URL.revokeObjectURL(url));
      urls.current = [];
      setResults({});
      setPhoto({ url: track(display), upload });
    } catch {
      setProblem(PROBLEMS.invalid_photo);
    }
  }

  async function generate() {
    if (!photo || working) return;
    const cut = style;
    // On a phone the preview sits above this button, so bring it back into view.
    const frame = frameRef.current;
    if (frame) {
      const box = frame.getBoundingClientRect();
      if (box.top < 0 || box.bottom > window.innerHeight) frame.scrollIntoView({ block: "center" });
    }
    setWorking(true);
    setProblem(null);
    try {
      const body = new FormData();
      body.append("style", cut);
      body.append("photo", photo.upload, "photo.jpg");
      const res = await fetch("/api/try-on", { method: "POST", body });
      if (!res.ok || !res.headers.get("content-type")?.startsWith("image/")) {
        const reply = (await res.json().catch(() => null)) as { error?: string } | null;
        setProblem(PROBLEMS[reply?.error ?? ""] ?? FALLBACK_PROBLEM);
        if (reply?.error === "daily_limit") setRemaining(0);
        return;
      }
      const left = res.headers.get("x-tryon-remaining");
      if (left !== null) setRemaining(Number(left));
      const url = track(await res.blob());
      setResults((current) => ({ ...current, [cut]: url }));
      setSplit(50);
    } catch {
      setProblem(FALLBACK_PROBLEM);
    } finally {
      setWorking(false);
    }
  }

  function moveTo(clientX: number) {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.min(96, Math.max(4, pct)));
  }
  function onDown(e: PointerEvent<HTMLDivElement>) {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    moveTo(e.clientX);
  }
  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (dragging.current) moveTo(e.clientX);
  }
  function onUp() {
    dragging.current = false;
  }

  const result = results[style];
  const outOfPreviews = remaining === 0;

  const portrait = photo ? (
    // eslint-disable-next-line @next/next/no-img-element -- local blob URL, nothing to optimise
    <img src={photo.url} alt="Your photo" className="absolute inset-0 size-full object-cover" />
  ) : (
    <Image
      src={site.media.tryOnSample}
      alt="Sample portrait used to demonstrate the try-on"
      fill
      sizes="(min-width: 1024px) 480px, 100vw"
      className="object-cover"
    />
  );

  return (
    <section id="try-on" className="relative overflow-hidden bg-coal py-20 md:py-40">
      <div
        aria-hidden="true"
        className="halftone absolute inset-x-0 top-0 h-40 text-blood/40 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />

      <div className="shell relative grid grid-cols-1 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:gap-x-20 lg:gap-y-0">
        {/* On a phone the order is heading, preview, steps; on a wide screen the preview sits beside both. */}
        <div className="lg:col-start-1 lg:row-start-1">
          <Reveal>
            <Eyebrow className="mb-6 whitespace-nowrap text-ash">
              AI virtual try-on
              <span className="border border-blood px-2 py-1 text-blood">Beta</span>
            </Eyebrow>
            <h2 className="font-display text-[clamp(3rem,8.4vw,8rem)] text-bone">
              See it before <br />
              you <span className="font-serif italic normal-case text-blood">sit.</span>
            </h2>
            <p className="mt-8 max-w-[44ch] text-lg leading-relaxed text-fog">
              Upload a photo, choose a cut and see it on you in seconds. Find
              the one, then lock in the chair.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <Reveal>
            <div
              ref={frameRef}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              className="relative aspect-[4/5] cursor-ew-resize touch-pan-y select-none overflow-hidden bg-steel"
            >
              {/* After (full frame, underneath). */}
              <div className="absolute inset-0">
                {result ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element -- local blob URL, nothing to optimise */}
                    <img
                      src={result}
                      alt={`AI preview of you with a ${style}`}
                      className="absolute inset-0 size-full object-cover"
                    />
                    <span className="eyebrow absolute right-5 top-5 bg-ink/60 px-2 py-1 text-fog backdrop-blur-sm">
                      AI preview
                    </span>
                    <div className="absolute inset-x-0 bottom-0 flex flex-col items-end bg-gradient-to-t from-ink/80 to-transparent p-5 pt-16 text-right">
                      <span className="eyebrow text-blood">After</span>
                      <span className="mt-2 font-display text-4xl text-bone">{style}</span>
                    </div>
                  </>
                ) : (
                  <>
                    {portrait}
                    <div className="absolute inset-0 bg-ink/70 backdrop-blur-md" />
                    {working && (
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-1/3 animate-scan bg-gradient-to-b from-transparent via-blood/25 to-blood/60"
                      />
                    )}
                    <div className="absolute inset-0 flex flex-col items-end justify-end p-5 text-right">
                      <span className="eyebrow text-blood">After</span>
                      <span className="mt-2 font-display text-4xl text-bone">{style}</span>
                      <span className="mt-2 max-w-[22ch] text-xs leading-snug text-fog">
                        {working
                          ? "Blending your preview\u2026"
                          : photo
                            ? "Hit generate to see it on you."
                            : "Upload a photo to see it on you."}
                      </span>
                    </div>
                  </>
                )}
              </div>

              {/* Before (clipped to the left of the divider). */}
              <div
                className="absolute inset-0"
                style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
              >
                {portrait}
                {!photo && (
                  <span className="eyebrow absolute left-5 top-5 bg-ink/60 px-2 py-1 text-fog backdrop-blur-sm">
                    Sample model
                  </span>
                )}
                <span className="eyebrow absolute bottom-5 left-5 text-bone">Before</span>
              </div>

              <div
                aria-hidden="true"
                className="absolute inset-y-0 w-px bg-blood"
                style={{ left: `${split}%` }}
              >
                <span className="absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-blood text-bone">
                  <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M6 4 2.5 8 6 12M10 4l3.5 4-3.5 4" />
                  </svg>
                </span>
              </div>

              <input
                type="range"
                min={4}
                max={96}
                value={Math.round(split)}
                onChange={(e) => setSplit(Number(e.target.value))}
                aria-label="Before and after divider"
                className="sr-only"
              />
            </div>
          </Reveal>
        </div>

        <div className="min-w-0 lg:col-start-1 lg:row-start-2">
          <Reveal delay={0.1}>
            <ol className="space-y-10 lg:mt-12">
              <li>
                <p className="eyebrow mb-4 text-ash">Step 1 — Your photo</p>
                <label className="group flex cursor-pointer items-center gap-4 border border-dashed border-bone/25 p-5 transition-colors hover:border-bone focus-within:border-bone">
                  <input type="file" accept="image/*" onChange={onFile} disabled={working} className="sr-only" />
                  <span className="grid size-11 shrink-0 place-items-center bg-bone text-ink transition-colors group-hover:bg-blood group-hover:text-bone">
                    <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M8 11V3M4.5 6 8 2.5 11.5 6M2.5 13.5h11" />
                    </svg>
                  </span>
                  <span>
                    <span className="block font-medium text-bone">
                      {photo ? "Photo added. Choose another" : "Upload a front-facing photo"}
                    </span>
                    <span className="mt-0.5 block text-sm text-ash">
                      Used only to make your preview. We don&rsquo;t keep it.
                    </span>
                  </span>
                </label>
              </li>

              <li>
                <CutPicker
                  value={style}
                  onChange={(name) => {
                    setStyle(name);
                    setProblem(null);
                  }}
                />
              </li>

              <li>
                <p className="eyebrow mb-4 text-ash">Step 3 — See it, then book it</p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={generate}
                    disabled={!photo || working || outOfPreviews}
                    className={`inline-flex h-12 items-center px-6 font-display text-[1.05rem] tracking-[0.04em] leading-none transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                      result
                        ? "border border-bone/25 text-bone enabled:hover:border-bone enabled:hover:bg-bone enabled:hover:text-ink"
                        : "bg-bone text-ink enabled:hover:bg-blood enabled:hover:text-bone"
                    }`}
                  >
                    {working ? "Generating\u2026" : result ? "Generate again" : "Generate my preview"}
                  </button>
                  <BookLink>Book the {style}</BookLink>
                  {result && (
                    <a
                      href={result}
                      download={`blndz-${style.toLowerCase().replace(/\s+/g, "-")}.jpg`}
                      className="inline-flex h-12 items-center px-2 text-sm text-fog underline decoration-bone/30 underline-offset-4 hover:text-bone"
                    >
                      Save preview
                    </a>
                  )}
                </div>
                {/* One short line each, so neither wraps on a phone. */}
                <p
                  aria-live="polite"
                  className={`mt-4 min-h-5 text-sm ${problem ? "text-blood" : "text-ash"}`}
                >
                  {problem ?? (remaining !== null && remaining > 0 && `${remaining} more today.`)}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ash">
                  {photo ? "AI preview: your barber tailors the real cut." : "Add a photo first."}
                </p>
              </li>
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Step 2: one row of cut cards that slides sideways, by swipe, trackpad or the arrows. */
function CutPicker({ value, onChange }: { value: string; onChange: (name: string) => void }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => {
      const start = track.scrollLeft <= 2;
      const end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
      setEdges((now) => (now.start === start && now.end === end ? now : { start, end }));
    };
    const sizes = new ResizeObserver(measure);
    sizes.observe(track);
    track.addEventListener("scroll", measure, { passive: true });
    return () => {
      sizes.disconnect();
      track.removeEventListener("scroll", measure);
    };
  }, []);

  function slide(direction: 1 | -1) {
    const track = trackRef.current;
    track?.scrollBy({ left: direction * track.clientWidth * 0.8 });
  }

  const arrow =
    "grid size-10 place-items-center border border-bone/25 text-bone transition-colors enabled:hover:border-bone enabled:hover:bg-bone enabled:hover:text-ink disabled:opacity-30";

  return (
    <>
      <div className="mb-4 flex items-center justify-between gap-4">
        <p className="eyebrow text-ash">Step 2 — Pick a cut</p>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Earlier cuts"
            disabled={edges.start}
            onClick={() => slide(-1)}
            className={arrow}
          >
            <Chevron className="rotate-180" />
          </button>
          <button
            type="button"
            aria-label="More cuts"
            disabled={edges.end}
            onClick={() => slide(1)}
            className={arrow}
          >
            <Chevron />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        role="radiogroup"
        aria-label="Haircut style"
        className="flex snap-x snap-mandatory gap-2 overflow-x-auto scroll-smooth [scrollbar-width:none] motion-reduce:scroll-auto"
      >
        {tryOnStyles.map(({ name, image }) => {
          const active = name === value;
          return (
            <button
              key={name}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={(e) => {
                onChange(name);
                // Bring a half-hidden card fully into the row.
                e.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" });
              }}
              className={`group/cut flex shrink-0 basis-[42%] snap-start flex-col border text-left transition-colors sm:basis-[28%] ${
                active ? "border-bone" : "border-bone/15 hover:border-bone/60"
              }`}
            >
              <span className="relative block aspect-[4/5] overflow-hidden bg-steel">
                {/* eslint-disable-next-line @next/next/no-img-element -- small fixed-size thumbnail, one file fits every screen */}
                <img
                  src={image}
                  alt=""
                  width={320}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  className={`size-full object-cover transition-[filter,opacity] duration-500 ${
                    active
                      ? ""
                      : "opacity-70 grayscale group-hover/cut:opacity-100 group-hover/cut:grayscale-0"
                  }`}
                />
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute right-2 top-2 size-2 rounded-full bg-blood"
                  />
                )}
              </span>
              <span
                className={`px-3 py-3 text-sm font-medium leading-tight transition-colors ${
                  active ? "bg-bone text-ink" : "text-fog group-hover/cut:text-bone"
                }`}
              >
                {name}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}

function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={`size-4 ${className}`}>
      <path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
