import type { en } from "./en";

/**
 * Spanish wording for the whole site, key for key with ./en.ts.
 * Cut names (Fade, Taper, Line-Up) stay in English where that is what
 * clients ask for in the chair.
 */
export const es: typeof en = {
  tagline: "Más que un corte. Es una experiencia.",

  meta: {
    title: "{name}® — Barbería y Grooming en {place}",
    description:
      "BLNDZ es una marca premium de barbería y cuidado personal en South Miami. Fades de precisión, tapers y trabajo de barba, con reservas en línea, probador virtual de cortes y recompensas para miembros.",
    keywords: [
      "barbería South Miami",
      "barbero South Miami",
      "barbería en Miami",
      "skin fade Miami",
      "taper fade South Miami",
      "arreglo de barba Miami",
      "BLNDZ",
    ],
    ogLocale: "es_US",
    bookAction: "Reservar una cita",
  },

  common: {
    bookNow: "Reserva ya",
    linkSoon: "Enlace próximamente",
    sample: "Muestra",
  },

  language: {
    switchTo: "EN",
    switchToLong: "English",
    switchLabel: "View the site in English",
  },

  nav: {
    home: "Inicio de {name}",
    primary: "Principal",
    mobile: "Móvil",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    items: {
      vision: "Visión",
      tryOn: "Probador",
      services: "Servicios",
      work: "Trabajos",
      rewards: "Recompensas",
    },
  },

  hero: {
    srTitle: "{name} — barbería y grooming en {place}",
    tags: "Barbería · Grooming · Estilo de vida",
    line: "Más que un corte.",
    lineAccent: "Es una experiencia.",
    tryLook: "Prueba un look",
  },

  marquee: [
    "Otro nivel",
    "Fades de precisión",
    "South Miami",
    "Más que un corte",
    "Corte a corte",
  ],

  vision: {
    eyebrow: "La visión",
    pillars: [
      {
        title: "Precisión",
        alt: "Una máquina de cortar, un peine de acero, una navaja y una fila de guías sobre pizarra negra",
        note: "Cada difuminado es intencional. Nada sale de la silla hasta que el detalle queda perfecto.",
      },
      {
        title: "Individualidad",
        alt: "Una silla de barbero de cuero negro frente a un espejo bordeado de luz roja",
        note: "Sin plantillas. El corte se diseña alrededor de tu cabeza, tu pelo y tu vida.",
      },
      {
        title: "Transformación",
        alt: "Un cliente en la silla del barbero mirando su fade recién hecho en un espejo bordeado de luz roja",
        note: "Sales distinto. Esa sensación es el producto.",
      },
    ],
  },

  film: {
    eyebrow: "La película",
    heading: "Bienvenido a",
    headingAccent: "otro nivel.",
    note: "La ciudad, la silla, el corte. Veintidós segundos sobre hacia dónde va BLNDZ.",
    slate: "BLNDZ / Película de bienvenida",
    play: "Ver la película",
    soon: "Próximo estreno",
  },

  tryOn: {
    eyebrow: "Probador virtual con IA",
    beta: "Beta",
    heading: "Míralo antes",
    headingLead: "de",
    headingAccent: "sentarte.",
    intro:
      "Sube una foto, elige un corte y míralo en ti en segundos. Encuentra el tuyo y asegura tu silla.",
    problems: {
      daily_limit: "Ya usaste tus vistas previas de hoy. Reserva el look o vuelve mañana por más.",
      too_fast: "Con calma. Espera un minuto y vuelve a intentarlo.",
      busy: "El estudio de vistas previas está al máximo ahora mismo. Inténtalo un poco más tarde.",
      photo: "Esa foto no funcionó. Prueba con un JPG o PNG nítido y de frente.",
      fallback: "La vista previa no llegó. Inténtalo de nuevo.",
    },
    yourPhoto: "Tu foto",
    sampleAlt: "Retrato de muestra para demostrar el probador virtual",
    resultAlt: "Vista previa con IA de ti con un {style}",
    aiPreview: "Vista previa IA",
    before: "Antes",
    after: "Después",
    sampleModel: "Modelo de muestra",
    blending: "Creando tu vista previa…",
    hitGenerate: "Pulsa generar para verlo en ti.",
    uploadToSee: "Sube una foto para verlo en ti.",
    divider: "Divisor de antes y después",
    step1: "Paso 1 — Tu foto",
    photoAdded: "Foto lista. Elige otra",
    uploadPhoto: "Sube una foto de frente",
    privacy: "Solo se usa para crear tu vista previa. No la guardamos.",
    step2: "Paso 2 — Elige un corte",
    earlierCuts: "Cortes anteriores",
    moreCuts: "Más cortes",
    cutStyle: "Estilo de corte",
    step3: "Paso 3 — Míralo y reserva",
    generating: "Generando…",
    generateAgain: "Generar otra vez",
    generate: "Generar mi vista previa",
    book: "Reserva el {style}",
    save: "Guardar vista previa",
    remaining: "Te quedan {n} hoy.",
    disclaimer: "Vista previa IA: tu barbero ajusta el corte.",
    addPhotoFirst: "Primero sube una foto.",
  },

  services: {
    eyebrow: "Servicios · Reservas",
    heading: "Toma",
    headingEnd: "la silla.",
    intro:
      "La disponibilidad en vivo, los servicios y los precios están en {provider}. Elige una hora, confírmala y listo en menos de un minuto.",
    cta: "Ver disponibilidad",
    priceOn: "Precio en {provider}",
  },

  work: {
    eyebrow: "El trabajo",
    heading: "Pruebas,",
    headingAccent: "corte a corte.",
    instagram: "Lo último en Instagram",
    filterLabel: "Filtrar el portafolio",
    all: "Todo",
    categories: {
      Fades: "Fades",
      Tapers: "Tapers",
      Beards: "Barbas",
      Designs: "Diseños",
      Transformations: "Transformaciones",
    },
    sampleAlt: "{title}, imagen de muestra",
    photoAlt: "{title} por BLNDZ",
    photoSlot: "Espacio para foto",
  },

  clients: {
    eyebrow: "Galería de clientes",
    heading: "Recién salidos",
    headingAccent: "de la silla.",
    note: "{count} fotos reales de la barbería. Sin modelos, sin filtros, solo el trabajo.",
    source: "Fotos del portafolio de la barbería en Booksy",
    showAll: "Ver las {count} fotos",
    open: "Abrir la foto {n} de {count}",
    alt: "Trabajo de {name}, foto {n} de {count}",
    viewer: "Visor de fotos",
    close: "Cerrar",
    prev: "Foto anterior",
    next: "Foto siguiente",
  },

  rewards: {
    eyebrow: "BLNDZ Rewards",
    heading: "La lealtad",
    headingAccent: "te queda bien.",
    intro:
      "Una cuenta de miembro que lleva la cuenta por ti. Cada cita completada te acerca a algo.",
    soon: "Muy pronto — entra primero",
    join: "Únete",
    member: "Miembro",
    visits: "{filled} de {total} visitas",
    yourName: "Tu nombre aquí",
  },

  signup: {
    done: "Ya estás en la lista. Te escribiremos pronto.",
    email: "Correo electrónico",
    sending: "Enviando",
    smsConsent:
      "Envíenme mensajes de texto también. Acepto recibir mensajes de marketing de BLNDZ en el número que proporciono. El consentimiento no es una condición de compra. Pueden aplicarse tarifas de mensajes y datos. Responde STOP para cancelar.",
    phone: "Número de celular",
    error: "No se pudo enviar. Inténtalo de nuevo en un momento.",
  },

  social: {
    eyebrow: "Clientes · Comunidad",
    heading: "La silla",
    headingAccent: "habla.",
    channels: {
      instagram: "Cortes frescos, a diario.",
      tiktok: "Reels, proceso, la silla.",
      google: "Lee las reseñas. Deja la tuya.",
    },
    linkSoon: "Enlace próximamente.",
    ratingOutOf: "de 5",
    ratingCount: "{count} reseñas de clientes en {source}",
    ratingCta: "Lee las reseñas en {source}",
    ratingLabel: "Calificación de {value} sobre 5 con {count} reseñas de clientes en {source}",
  },

  footer: {
    heading: "Otro",
    headingEnd: "nivel",
    cta: "Reserva tu silla",
    visit: "Visítanos",
    hours: "Horario",
    byAppointment: "Con cita previa.",
    liveOn: "Disponibilidad en vivo en {provider}.",
    contact: "Contacto",
    bookOn: "Reserva en {provider}",
    follow: "Síguenos",
    googleReviews: "Reseñas en Google",
    backToTop: "Volver arriba ↑",
  },
};
