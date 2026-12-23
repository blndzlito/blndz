import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui";
import { fontClasses } from "@/lib/fonts";
import { localeHome } from "@/lib/i18n";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: `404 — ${site.name}®`,
};

// One page for every address that does not exist, so it speaks both languages.
export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontClasses}>
      <body>
        <main className="grid min-h-svh place-items-center bg-ink px-5 text-center">
          <div>
            <p className="eyebrow text-blood">404</p>
            <h1 className="mt-6 font-display text-[clamp(4rem,16vw,12rem)] text-bone">
              Missed a spot.
            </h1>
            <p className="mt-6 text-fog">
              That page is not here. <span lang="es">Esa página no existe.</span>
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <ButtonLink href={localeHome.en}>Back to {site.name}</ButtonLink>
              <ButtonLink href={localeHome.es}>
                <span lang="es">Volver a {site.name}</span>
              </ButtonLink>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
