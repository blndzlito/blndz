import type { ReactNode } from "react";
import SmoothScroll from "@/components/SmoothScroll";
import { fontClasses } from "@/lib/fonts";
import { buildMetadata, jsonLd, siteViewport } from "@/lib/seo";
import "../globals.css";

// English lives at "/"; Spanish has its own root layout in ../(es) so each page
// declares its own language to browsers, screen readers and search engines.
export const metadata = buildMetadata("en");
export const viewport = siteViewport;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={fontClasses}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd("en") }}
        />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
