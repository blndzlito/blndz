import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center bg-ink px-5 text-center">
      <div>
        <p className="eyebrow text-blood">404</p>
        <h1 className="mt-6 font-display text-[clamp(4rem,16vw,12rem)] text-bone">
          Missed a spot.
        </h1>
        <p className="mt-6 text-fog">That page is not here.</p>
        <ButtonLink href="/" className="mt-10">
          Back to BLNDZ
        </ButtonLink>
      </div>
    </main>
  );
}
