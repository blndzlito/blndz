import type { ReactNode } from "react";
import SmoothScroll from "@/components/SmoothScroll";
import { fontClasses } from "@/lib/fonts";
import { buildMetadata, jsonLd, siteViewport } from "@/lib/seo";
import "../globals.css";

// Spanish lives at "/es/"; English has its own root layout in ../(en) so each page
// declares its own language to browsers, screen readers and search engines.
export const metadata = buildMetadata("es");
export const viewport = siteViewport;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={fontClasses}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd("es") }}
        />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
