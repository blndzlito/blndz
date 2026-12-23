import { tryOnStyles } from "./tryOnStyles";

/**
 * Everything the owner is likely to change lives here.
 * Values marked TODO are placeholders: replace them before launch.
 */

export type Service = {
  name: string;
  note: string;
  /** Leave empty to show "Live pricing on Booksy". */
  price: string;
  duration: string;
};

export type WorkItem = {
  id: string;
  title: string;
  category: WorkCategory;
  /** Path under /public, e.g. "/work/low-fade-01.jpg". Empty = placeholder tile. */
  src: string;
  /** Grid footprint. */
  shape: "tall" | "wide" | "square";
  /** True for a stand-in image: the tile is tagged "Sample". Remove it once the photo is a real BLNDZ cut. */
  sample?: boolean;
};

export type Review = {
  quote: string;
  name: string;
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
  url: "https://www.blndz.com",
  tagline: "More than a haircut. It's an experience.",
  description:
    "BLNDZ is a premium barber and grooming brand in South Miami. Precision fades, tapers and beard work, with online booking, a virtual try-on and member rewards.",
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
  hours: [] as { days: string; time: string }[],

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

  nav: [
    { label: "Vision", href: "#vision" },
    { label: "Try-on", href: "#try-on" },
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "Rewards", href: "#rewards" },
  ],

  // TODO: confirm the real menu. Names are placeholders; prices are left
  // empty on purpose so nothing invented reaches clients.
  services: [
    {
      name: "Signature Cut",
      note: "Consultation, precision cut, wash and style.",
      price: "",
      duration: "",
    },
    {
      name: "Skin Fade",
      note: "Blended down to the skin with a razor-sharp finish.",
      price: "",
      duration: "",
    },
    {
      name: "Cut + Beard",
      note: "The full service. Cut, beard sculpt and line-up.",
      price: "",
      duration: "",
    },
    {
      name: "Beard Sculpt",
      note: "Shape, fade and hot-towel detail.",
      price: "",
      duration: "",
    },
    {
      name: "Line-Up",
      note: "Edges and neckline, kept crisp between cuts.",
      price: "",
      duration: "",
    },
    {
      name: "Kids Cut",
      note: "Same standard, smaller chair.",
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
    { id: "01", title: "Low skin fade", category: "Fades", src: "/work/01-low-skin-fade.webp", shape: "tall", sample: true },
    { id: "02", title: "Classic taper", category: "Tapers", src: "/work/02-classic-taper.webp", shape: "square", sample: true },
    { id: "03", title: "Beard sculpt", category: "Beards", src: "/work/03-beard-sculpt.webp", shape: "square", sample: true },
    { id: "04", title: "Freestyle design", category: "Designs", src: "/work/04-freestyle-design.webp", shape: "wide", sample: true },
    { id: "05", title: "Before / after", category: "Transformations", src: "/work/05-before-after.webp", shape: "tall", sample: true },
    { id: "06", title: "Mid fade + crop", category: "Fades", src: "/work/06-mid-fade-crop.webp", shape: "square", sample: true },
    { id: "07", title: "Low taper", category: "Tapers", src: "/work/07-low-taper.webp", shape: "wide", sample: true },
    { id: "08", title: "Line-up detail", category: "Beards", src: "/work/08-line-up-detail.webp", shape: "square", sample: true },
  ] as WorkItem[],

  // TODO: replace with real Google reviews (quote, first name, "Google").
  // These three are placeholder wording, not real clients, so each card is
  // tagged "Sample". Delete `sample: true` on every real review you paste in.
  reviews: [
    {
      quote: "Sharpest fade I've had in Miami. I walked out feeling like a different person.",
      name: "Client name",
      source: "Google",
      sample: true,
    },
    {
      quote: "On time, spotless shop, and he actually listens to what you ask for.",
      name: "Client name",
      source: "Google",
      sample: true,
    },
    {
      quote: "Booked in a minute from my phone. The beard line-up alone is worth the trip.",
      name: "Client name",
      source: "Google",
      sample: true,
    },
  ] as Review[],

  rewards: [
    { title: "Earn every visit", note: "Completed appointments add up to rewards." },
    { title: "Birthday reward", note: "Something from us, every year." },
    { title: "Refer a friend", note: "Bring someone in, you both get looked after." },
    { title: "Members first", note: "Exclusive offers and news before anyone else." },
  ],
};

export const locationLine = `${site.city}, ${site.region}`;
