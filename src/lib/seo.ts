import type { Metadata, Viewport } from "next";
import { fill, getDictionary, localeHome, type Locale } from "./i18n";
import { locationLine, site } from "./site";

/** Page title, description and share tags for one language. */
export function buildMetadata(locale: Locale): Metadata {
  const dict = getDictionary(locale);
  const title = fill(dict.meta.title, { name: site.name, place: locationLine });
  const home = localeHome[locale];

  return {
    metadataBase: new URL(site.url),
    title: { default: title, template: `%s — ${site.name}®` },
    description: dict.meta.description,
    keywords: dict.meta.keywords,
    // Tells search engines the two pages are the same page in two languages.
    alternates: {
      canonical: home,
      languages: { en: localeHome.en, es: localeHome.es, "x-default": localeHome.en },
    },
    openGraph: {
      type: "website",
      url: home,
      siteName: site.name,
      title,
      description: dict.meta.description,
      locale: dict.meta.ogLocale,
      images: [{ url: site.media.share, width: 1200, height: 630, alt: `${site.name}. ${dict.tagline}` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: dict.meta.description,
      images: [site.media.share],
    },
    robots: { index: true, follow: true },
  };
}

export const siteViewport: Viewport = {
  themeColor: "#070708",
  colorScheme: "dark",
};

/**
 * Local-business structured data for Google. Empty fields are dropped so
 * nothing half-filled is published.
 */
export function jsonLd(locale: Locale): string {
  const dict = getDictionary(locale);
  const sameAs = [
    site.social.instagram,
    site.social.tiktok,
    site.social.googleReviews,
  ].filter(Boolean);

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "BarberShop",
    name: site.name,
    url: new URL(localeHome[locale], site.url).href,
    image: `${site.url}${site.media.share}`,
    logo: `${site.url}${site.media.logo}`,
    description: dict.meta.description,
    slogan: dict.tagline,
    areaServed: locationLine,
    knowsLanguage: ["en", "es"],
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
      name: dict.meta.bookAction,
    },
  };
  if (site.contact.phone) data.telephone = site.contact.phone;
  if (sameAs.length) data.sameAs = sameAs;

  return JSON.stringify(data).replace(/</g, "\\u003c");
}
