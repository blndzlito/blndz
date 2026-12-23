/**
 * English wording for the whole site. The Spanish copy in ./es.ts has the
 * same keys: change a line here, change its twin there.
 * Text in {braces} is filled in by the page; keep the braces as they are.
 */
export const en = {
  tagline: "More than a haircut. It's an experience.",

  meta: {
    title: "{name}® — Barber & Grooming in {place}",
    description:
      "BLNDZ is a premium barber and grooming brand in South Miami. Precision fades, tapers and beard work, with online booking, a virtual try-on and member rewards.",
    keywords: [
      "barber South Miami",
      "South Miami barbershop",
      "skin fade Miami",
      "taper fade South Miami",
      "beard trim Miami",
      "BLNDZ",
    ],
    ogLocale: "en_US",
    bookAction: "Book an appointment",
  },

  common: {
    bookNow: "Book now",
    linkSoon: "Link coming soon",
    sample: "Sample",
  },

  language: {
    /** The button that leads to the other language. */
    switchTo: "ES",
    switchToLong: "Español",
    switchLabel: "Ver el sitio en español",
  },

  nav: {
    home: "{name} home",
    primary: "Primary",
    mobile: "Mobile",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    items: {
      vision: "Vision",
      tryOn: "Try-on",
      services: "Services",
      work: "Work",
      rewards: "Rewards",
    },
  },

  hero: {
    srTitle: "{name} — barber and grooming in {place}",
    tags: "Barber · Grooming · Lifestyle",
    line: "More than a haircut.",
    lineAccent: "It’s an experience.",
    tryLook: "Try a look",
  },

  marquee: [
    "The next level",
    "Precision fades",
    "South Miami",
    "More than a haircut",
    "Cut by cut",
  ],

  vision: {
    eyebrow: "The vision",
    pillars: [
      {
        title: "Precision",
        alt: "Clippers, a steel comb, a straight razor and a row of guards on black slate",
        note: "Every blend is deliberate. Nothing leaves the chair until the detail is right.",
      },
      {
        title: "Individuality",
        alt: "A single black leather barber chair in front of a mirror edged in red light",
        note: "No templates. The cut is built around your head, your hair and your life.",
      },
      {
        title: "Transformation",
        alt: "A client in the barber chair checking his fresh fade in a mirror edged in red light",
        note: "You walk out different. That feeling is the product.",
      },
    ],
  },

  film: {
    eyebrow: "The film",
    heading: "Welcome to",
    headingAccent: "the next level.",
    note: "The city, the chair, the cut. Twenty-two seconds on where BLNDZ is headed.",
    slate: "BLNDZ / Welcome film",
    play: "Play the film",
    soon: "Premiering soon",
  },

  tryOn: {
    eyebrow: "AI virtual try-on",
    beta: "Beta",
    heading: "See it before",
    headingLead: "you",
    headingAccent: "sit.",
    intro:
      "Upload a photo, choose a cut and see it on you in seconds. Find the one, then lock in the chair.",
    problems: {
      daily_limit: "That’s your previews for today. Book the look, or come back tomorrow for more.",
      too_fast: "Easy. Give it a minute, then try again.",
      busy: "The preview studio is at capacity right now. Try again a little later.",
      photo: "That photo didn’t work. Try a clear, front-facing JPG or PNG.",
      fallback: "The preview didn’t come through. Try again.",
    },
    yourPhoto: "Your photo",
    sampleAlt: "Sample portrait used to demonstrate the try-on",
    resultAlt: "AI preview of you with a {style}",
    aiPreview: "AI preview",
    before: "Before",
    after: "After",
    sampleModel: "Sample model",
    blending: "Blending your preview…",
    hitGenerate: "Hit generate to see it on you.",
    uploadToSee: "Upload a photo to see it on you.",
    divider: "Before and after divider",
    step1: "Step 1 — Your photo",
    photoAdded: "Photo added. Choose another",
    uploadPhoto: "Upload a front-facing photo",
    privacy: "Used only to make your preview. We don’t keep it.",
    step2: "Step 2 — Pick a cut",
    earlierCuts: "Earlier cuts",
    moreCuts: "More cuts",
    cutStyle: "Haircut style",
    step3: "Step 3 — See it, then book it",
    generating: "Generating…",
    generateAgain: "Generate again",
    generate: "Generate my preview",
    book: "Book the {style}",
    save: "Save preview",
    remaining: "{n} more today.",
    disclaimer: "AI preview: your barber tailors the real cut.",
    addPhotoFirst: "Add a photo first.",
  },

  services: {
    eyebrow: "Services · Booking",
    heading: "Take",
    headingEnd: "the chair.",
    intro:
      "Live availability, services and pricing are on {provider}. Pick a time, lock it in, done in under a minute.",
    cta: "Check availability",
    priceOn: "Price on {provider}",
  },

  work: {
    eyebrow: "The work",
    heading: "Proof,",
    headingAccent: "cut by cut.",
    instagram: "Latest on Instagram",
    filterLabel: "Filter the portfolio",
    all: "All",
    categories: {
      Fades: "Fades",
      Tapers: "Tapers",
      Beards: "Beards",
      Designs: "Designs",
      Transformations: "Transformations",
    },
    sampleAlt: "{title}, sample image",
    photoAlt: "{title} by BLNDZ",
    photoSlot: "Photo slot",
  },

  clients: {
    eyebrow: "Client gallery",
    heading: "Fresh out",
    headingAccent: "the chair.",
    note: "{count} real photos from the shop. No models, no filters, just the work.",
    source: "Photos from the shop's Booksy portfolio",
    showAll: "Show all {count} photos",
    open: "Open photo {n} of {count}",
    alt: "Work by {name}, photo {n} of {count}",
    viewer: "Photo viewer",
    close: "Close",
    prev: "Previous photo",
    next: "Next photo",
  },

  rewards: {
    eyebrow: "BLNDZ Rewards",
    heading: "Loyalty looks",
    headingAccent: "good on you.",
    intro:
      "A member account that keeps score for you. Every completed appointment moves you closer to something.",
    soon: "Launching soon — get in first",
    join: "Join",
    member: "Member",
    visits: "{filled} of {total} visits",
    yourName: "Your name here",
  },

  signup: {
    done: "You’re on the list. We’ll be in touch.",
    email: "Email address",
    sending: "Sending",
    smsConsent:
      "Text me too. I agree to receive marketing texts from BLNDZ at the number I provide. Consent is not a condition of purchase. Msg & data rates may apply. Reply STOP to opt out.",
    phone: "Mobile number",
    error: "That didn’t go through. Please try again in a moment.",
  },

  social: {
    eyebrow: "Clients · Community",
    heading: "The chair",
    headingAccent: "talks.",
    channels: {
      instagram: "Fresh cuts, daily.",
      tiktok: "Reels, process, the chair.",
      google: "Read the reviews. Leave yours.",
    },
    linkSoon: "Link coming soon.",
    ratingOutOf: "out of 5",
    ratingCount: "{count} client reviews on {source}",
    ratingCta: "Read the reviews on {source}",
    ratingLabel: "Rated {value} out of 5 from {count} client reviews on {source}",
  },

  footer: {
    heading: "The next",
    headingEnd: "level",
    cta: "Book your chair",
    visit: "Visit",
    hours: "Hours",
    byAppointment: "By appointment.",
    liveOn: "Live availability on {provider}.",
    contact: "Contact",
    bookOn: "Book on {provider}",
    follow: "Follow",
    googleReviews: "Google reviews",
    backToTop: "Back to top ↑",
  },
};
