import type { MetadataRoute } from "next";
import { localeHome, locales, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

// Required for metadata routes under `output: "export"`.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (locale: Locale) => new URL(localeHome[locale], site.url).href;
  const languages = { en: page("en"), es: page("es") };

  return locales.map((locale) => ({
    url: page(locale),
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: locale === "en" ? 1 : 0.9,
    alternates: { languages },
  }));
}
