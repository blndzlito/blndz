import type { Metadata, Viewport } from "next";
import { Archivo, Geist_Mono, Instrument_Serif } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import { site } from "@/lib/site";
import "./globals.css";

// Archivo ships a width axis, so one family covers the condensed display
// voice (font-stretch: 62%) and normal-width body copy.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const title = `${site.name}® — Barber & Grooming in ${site.city}, ${site.region}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s — ${site.name}®` },
  description: site.description,
  keywords: [
    "barber South Miami",
    "South Miami barbershop",
    "skin fade Miami",
    "taper fade South Miami",
    "beard trim Miami",
    "BLNDZ",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title,
    description: site.description,
    locale: "en_US",
    images: [{ url: site.media.share, width: 1200, height: 630, alt: `${site.name}. ${site.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
    images: [site.media.share],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#070708",
  colorScheme: "dark",
};

// Local-business structured data for Google. Empty fields are dropped so
// nothing half-filled is published.
function jsonLd() {
  const sameAs = [
    site.social.instagram,
    site.social.tiktok,
    site.social.googleReviews,
  ].filter(Boolean);

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "BarberShop",
    name: site.name,
    url: site.url,
    image: `${site.url}${site.media.share}`,
    logo: `${site.url}${site.media.logo}`,
    description: site.description,
    slogan: site.tagline,
    areaServed: `${site.city}, ${site.region}`,
    address: {
      "@type": "PostalAddress",
      ...(site.contact.street ? { streetAddress: site.contact.street } : {}),
      addressLocality: site.city,
      addressRegion: site.region,
      ...(site.contact.postalCode ? { postalCode: site.contact.postalCode } : {}),
      addressCountry: site.country,
    },
    potentialAction: {
      "@type": "ReserveAction",
      target: site.booking.url,
      name: "Book an appointment",
    },
  };
  if (site.contact.phone) data.telephone = site.contact.phone;
  if (sameAs.length) data.sameAs = sameAs;

  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${instrument.variable} ${geistMono.variable} antialiased`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd() }}
        />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
