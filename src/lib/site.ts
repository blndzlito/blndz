import type { Text } from "./i18n";
import { tryOnStyles } from "./tryOnStyles";

/**
 * Everything the owner is likely to change lives here.
 * Values marked TODO are placeholders: replace them before launch.
 *
 * The site is in English and Spanish. A text written as
 * `{ en: "...", es: "..." }` shows each visitor their language; a plain
 * "..." shows the same words in both (a client's review in their own words,
 * say). Headings, buttons and messages are in ./dictionaries.
 */

export type Service = {
  name: Text;
  note: Text;
  /** Leave empty to show "Live pricing on Booksy". */
  price: string;
  duration: string;
};

export type Review = {
  quote: Text;
  name: Text;
  source: string;
  /** True for placeholder wording: the card is tagged "Sample". Remove it on a real review. */
  sample?: boolean;
};

export const site = {
  name: "BLNDZ",
  url: "https://www.litoblndz.com",
  city: "South Miami",
  region: "FL",
  country: "US",

  booking: {
    url: "https://litoblndz.booksy.com/k/",
    provider: "Booksy",
  },

  // TODO: fill these in. Empty values render as "coming soon" instead of dead links.
  social: {
    instagram: "",
    tiktok: "",
    googleReviews: "",
  },
  contact: {
    street: "7441 SW 59 Pl",
    postalCode: "33143",
    phone: "",
    email: "",
  },
  // e.g. { days: { en: "Mon – Sat", es: "Lun – Sáb" }, time: "9 am – 7 pm" }
  hours: [] as { days: Text; time: Text }[],

  // TODO: direct .mp4 URL or file under /public (e.g. "/film/welcome.mp4").
  filmUrl: "/film/blndz-film.mp4",

  // Mood imagery, generated for the launch. Swap any path for a real photo of
  // the shop when you have one (drop the file in public/img).
  media: {
    filmPoster: "/img/film-poster.webp",
    tryOnSample: "/img/try-on-sample.webp",
    vision: ["/img/tools.webp", "/img/chair.webp", "/img/transformation.webp"],
    share: "/og.jpg",
    logo: "/brand/blndz-wordmark-on-black.png",
  },

  // Menu order. The labels are in ./dictionaries (nav.items).
  nav: [
    { id: "vision", href: "#vision" },
    { id: "tryOn", href: "#try-on" },
    { id: "services", href: "#services" },
    { id: "work", href: "#clients" },
    { id: "rewards", href: "#rewards" },
  ] as const,

  // TODO: confirm the real menu. Names are placeholders; prices are left
  // empty on purpose so nothing invented reaches clients.
  services: [
    {
      name: { en: "Signature Cut", es: "Corte Signature" },
      note: {
        en: "Consultation, precision cut, wash and style.",
        es: "Consulta, corte de precisión, lavado y peinado.",
      },
      price: "",
      duration: "",
    },
    {
      name: "Skin Fade",
      note: {
        en: "Blended down to the skin with a razor-sharp finish.",
        es: "Difuminado hasta la piel con un acabado a navaja.",
      },
      price: "",
      duration: "",
    },
    {
      name: { en: "Cut + Beard", es: "Corte + Barba" },
      note: {
        en: "The full service. Cut, beard sculpt and line-up.",
        es: "El servicio completo. Corte, perfilado de barba y line-up.",
      },
      price: "",
      duration: "",
    },
    {
      name: { en: "Beard Sculpt", es: "Perfilado de Barba" },
      note: {
        en: "Shape, fade and hot-towel detail.",
        es: "Forma, difuminado y detalle con toalla caliente.",
      },
      price: "",
      duration: "",
    },
    {
      name: "Line-Up",
      note: {
        en: "Edges and neckline, kept crisp between cuts.",
        es: "Contornos y nuca, siempre definidos entre cortes.",
      },
      price: "",
      duration: "",
    },
    {
      name: { en: "Kids Cut", es: "Corte de Niños" },
      note: {
        en: "Same standard, smaller chair.",
        es: "El mismo estándar, una silla más pequeña.",
      },
      price: "",
      duration: "",
    },
  ] as Service[],

  // Edit the cuts (and how the AI is told to draw them) in ./tryOnStyles.ts.
  tryOnStyles: tryOnStyles.map((style) => style.name),

  // The shop's overall rating, read off its Booksy profile on 23 Dec 2026.
  // Update the two numbers when they change. The count is shown rounded down
  // (203 shows as "200+"), so it does not need touching often.
  rating: {
    value: "4.9",
    count: 203,
    source: "Booksy",
    url: "https://booksy.com/en-us/385351_litoblndz_barber-shop_15889_miami",
  },

  // Reviews shown as cards under the rating. These six are five-star reviews
  // copied word for word from the shop's Booksy page on 23 Dec 2026, with the
  // first name Booksy shows. To add one, copy it exactly as the client wrote
  // it: { quote: "...", name: "First name", source: "Booksy" }. A plain
  // "..." quote shows as written, in both languages.
  reviews: [
    {
      quote: "Lito gives the best fades and always a professional. The best barber in Miami!",
      name: "Jonathan",
      source: "Booksy",
    },
    {
      quote: "Lito always gets me right. Great guy, very professional and the cuts be bringing me back to life 🙏🏽",
      name: "Christian",
      source: "Booksy",
    },
    {
      quote: "Great barber,welcoming,very professional and amazing energy !",
      name: "Karim",
      source: "Booksy",
    },
    {
      quote: "Detailed barber! Highly recommended if in the South Miami and need to look sharp for any occasion!",
      name: "Paul",
      source: "Booksy",
    },
    {
      quote: "One haircut from Lito and I promise you won’t go anywhere else 🫡",
      name: "Bryan",
      source: "Booksy",
    },
    {
      quote: "First day in Miami I was referred to Lito and I have zero regrets. Highly recommend.",
      name: "DaMonte",
      source: "Booksy",
    },
  ] as Review[],

  rewards: [
    {
      title: { en: "Earn every visit", es: "Suma en cada visita" },
      note: {
        en: "Completed appointments add up to rewards.",
        es: "Las citas completadas se convierten en recompensas.",
      },
    },
    {
      title: { en: "Birthday reward", es: "Regalo de cumpleaños" },
      note: { en: "Something from us, every year.", es: "Un detalle de nuestra parte, cada año." },
    },
    {
      title: { en: "Refer a friend", es: "Trae a un amigo" },
      note: {
        en: "Bring someone in, you both get looked after.",
        es: "Trae a alguien y los dos salen ganando.",
      },
    },
    {
      title: { en: "Members first", es: "Miembros primero" },
      note: {
        en: "Exclusive offers and news before anyone else.",
        es: "Ofertas exclusivas y novedades antes que nadie.",
      },
    },
  ] as { title: Text; note: Text }[],
};

export const locationLine = `${site.city}, ${site.region}`;
