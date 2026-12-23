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

export type WorkItem = {
  id: string;
  title: Text;
  category: WorkCategory;
  /** Path under /public, e.g. "/work/low-fade-01.jpg". Empty = placeholder tile. */
  src: string;
  /** Grid footprint. */
  shape: "tall" | "wide" | "square";
  /** True for a stand-in image: the tile is tagged "Sample". Remove it once the photo is a real BLNDZ cut. */
  sample?: boolean;
};

export type Review = {
  quote: Text;
  name: Text;
  source: string;
  /** True for placeholder wording: the card is tagged "Sample". Remove it on a real review. */
  sample?: boolean;
};

export const workCategories = [
  "Fades",
  "Tapers",
  "Beards",
  "Designs",
  "Transformations",
] as const;
export type WorkCategory = (typeof workCategories)[number];

export const site = {
  name: "BLNDZ",
  url: "https://www.litoblndz.com",
  city: "South Miami",
  region: "FL",
  country: "US",

  booking: {
    // TODO: replace with the real Booksy profile link.
    url: "https://booksy.com/",
    provider: "Booksy",
  },

  // TODO: fill these in. Empty values render as "coming soon" instead of dead links.
  social: {
    instagram: "",
    tiktok: "",
    googleReviews: "",
  },
  contact: {
    street: "",
    postalCode: "",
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
    { id: "work", href: "#work" },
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

  // TODO: add real photos to /public/work and set `src`.
  work: [
    // These eight are generated stand-ins, not BLNDZ clients. For each real
    // photo: drop it in public/work, point `src` at it, delete `sample: true`,
    // then run `npm run images`.
    { id: "01", title: { en: "Low skin fade", es: "Skin fade bajo" }, category: "Fades", src: "/work/01-low-skin-fade.webp", shape: "tall", sample: true },
    { id: "02", title: { en: "Classic taper", es: "Taper clásico" }, category: "Tapers", src: "/work/02-classic-taper.webp", shape: "square", sample: true },
    { id: "03", title: { en: "Beard sculpt", es: "Perfilado de barba" }, category: "Beards", src: "/work/03-beard-sculpt.webp", shape: "square", sample: true },
    { id: "04", title: { en: "Freestyle design", es: "Diseño freestyle" }, category: "Designs", src: "/work/04-freestyle-design.webp", shape: "wide", sample: true },
    { id: "05", title: { en: "Before / after", es: "Antes / después" }, category: "Transformations", src: "/work/05-before-after.webp", shape: "tall", sample: true },
    { id: "06", title: "Mid fade + crop", category: "Fades", src: "/work/06-mid-fade-crop.webp", shape: "square", sample: true },
    { id: "07", title: { en: "Low taper", es: "Taper bajo" }, category: "Tapers", src: "/work/07-low-taper.webp", shape: "wide", sample: true },
    { id: "08", title: { en: "Line-up detail", es: "Detalle del line-up" }, category: "Beards", src: "/work/08-line-up-detail.webp", shape: "square", sample: true },
  ] as WorkItem[],

  // TODO: replace with real Google reviews (quote, first name, "Google").
  // These three are placeholder wording, not real clients, so each card is
  // tagged "Sample". Delete `sample: true` on every real review you paste in.
  // A real review can be one plain "..." string: it then shows as the client
  // wrote it, in both languages.
  reviews: [
    {
      quote: {
        en: "Sharpest fade I've had in Miami. I walked out feeling like a different person.",
        es: "El fade más limpio que me han hecho en Miami. Salí sintiéndome otra persona.",
      },
      name: { en: "Client name", es: "Nombre del cliente" },
      source: "Google",
      sample: true,
    },
    {
      quote: {
        en: "On time, spotless shop, and he actually listens to what you ask for.",
        es: "Puntual, un local impecable, y de verdad escucha lo que le pides.",
      },
      name: { en: "Client name", es: "Nombre del cliente" },
      source: "Google",
      sample: true,
    },
    {
      quote: {
        en: "Booked in a minute from my phone. The beard line-up alone is worth the trip.",
        es: "Reservé en un minuto desde el celular. Solo el line-up de la barba ya vale el viaje.",
      },
      name: { en: "Client name", es: "Nombre del cliente" },
      source: "Google",
      sample: true,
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
