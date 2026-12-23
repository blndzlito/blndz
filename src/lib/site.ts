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
};

export type Review = { quote: string; name: string; source: string };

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
  filmUrl: "",

  nav: [
    { label: "Vision", href: "#vision" },
    { label: "Try-on", href: "#try-on" },
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "Rewards", href: "#rewards" },
    { label: "Merch", href: "#merch" },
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

  tryOnStyles: [
    "Low Fade",
    "Mid Fade",
    "High Skin Fade",
    "Taper",
    "Textured Crop",
    "Buzz Cut",
    "Curly Top",
    "Slick Back",
  ],

  // TODO: add real photos to /public/work and set `src`.
  work: [
    { id: "01", title: "Low skin fade", category: "Fades", src: "", shape: "tall" },
    { id: "02", title: "Classic taper", category: "Tapers", src: "", shape: "square" },
    { id: "03", title: "Beard sculpt", category: "Beards", src: "", shape: "square" },
    { id: "04", title: "Freestyle design", category: "Designs", src: "", shape: "wide" },
    { id: "05", title: "Before / after", category: "Transformations", src: "", shape: "tall" },
    { id: "06", title: "Mid fade + crop", category: "Fades", src: "", shape: "square" },
    { id: "07", title: "Low taper", category: "Tapers", src: "", shape: "wide" },
    { id: "08", title: "Line-up detail", category: "Beards", src: "", shape: "square" },
  ] as WorkItem[],

  // TODO: paste real Google reviews here. While this is empty the section
  // shows clearly-marked empty slots, never invented quotes.
  reviews: [] as Review[],

  merch: [
    { name: "Premium tees", kind: "tee" },
    { name: "Hats + accessories", kind: "cap" },
    { name: "Grooming products", kind: "bottle" },
    { name: "Limited editions", kind: "box" },
  ] as { name: string; kind: "tee" | "cap" | "bottle" | "box" }[],

  rewards: [
    { title: "Earn every visit", note: "Completed appointments add up to rewards." },
    { title: "Birthday reward", note: "Something from us, every year." },
    { title: "Refer a friend", note: "Bring someone in, you both get looked after." },
    { title: "Members first", note: "Exclusive offers and early access to drops." },
  ],
};

export const locationLine = `${site.city}, ${site.region}`;
