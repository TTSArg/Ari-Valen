export type Locale = "es" | "en";

export interface CloudinaryPhoto {
  publicId?: string;
  alt?: string;
  caption?: string;
}

export interface LandingContent {
  language: Locale;
  title: string;
  description: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroCopy: string;
  heroPhoto?: CloudinaryPhoto;
  aboutTitle: string;
  aboutParagraphs: string[];
  portrait?: CloudinaryPhoto;
  credentials: { title: string; description: string }[];
  quote: string;
  values: { title: string; description: string }[];
  classesTitle: string;
  classes: { title: string; description: string; cta: string }[];
  videosTitle: string;
  videos: { title: string; cityYear?: string; url: string }[];
  galleryTitle: string;
  gallery: CloudinaryPhoto[];
  tourTitle: string;
  tours: { city: string; detail: string; status: string; url?: string }[];
  contactTitle: string;
  contactCopy: string;
  email: string;
  whatsapp?: string;
  instagramAriel?: string;
  instagramValentina?: string;
  youtube?: string;
}

export const fallbackContent: Record<Locale, LandingContent> = {
  es: {
    language: "es",
    title: "Ariel Giorda & Valentina Belizán — Tango Argentino",
    description:
      "Ariel Giorda y Valentina Belizán: tango argentino, clases, workshops y espectáculos.",
    heroEyebrow: "Tango argentino · Buenos Aires",
    heroHeadline: "Ariel Giorda &\nValentina Belizán",
    heroCopy:
      "Un abrazo, una conversación, una forma de estar en el mundo. Los invitamos a bailarla con nosotros.",
    instagramAriel: "https://www.instagram.com/arielgiorda/",
    instagramValentina: "https://www.instagram.com/valentinatangodanza/",
    aboutTitle: "Dos bailarines, un solo abrazo.",
    aboutParagraphs: [
      "Ariel y Valentina son bailarines profesionales de tango argentino que comparten su pasión en escenarios, milongas y aulas de todo el mundo. Reemplacen este texto con su historia real.",
      "Creen que el tango se aprende con paciencia, escucha y mucha calidez: cada persona, sin importar su nivel, es bienvenida.",
    ],
    credentials: [
      { title: "Trayectoria", description: "Logros, escenarios y premios por completar." },
      { title: "Formación", description: "Maestros y escuelas que los formaron por completar." },
    ],
    quote: "Bailar tango es aprender a escuchar con todo el cuerpo.",
    values: [
      {
        title: "Conexión",
        description: "El abrazo como punto de partida: postura, escucha y respeto mutuo.",
      },
      {
        title: "Musicalidad",
        description: "Aprender a interpretar la música, sus pausas y sus silencios.",
      },
      {
        title: "Disfrute",
        description: "Un ambiente cálido y sin presión, para avanzar a tu ritmo.",
      },
    ],
    classesTitle: "Aprendé con nosotros",
    classes: [
      {
        title: "Clases privadas",
        description: "Atención personalizada para parejas o individuales, presenciales u online.",
        cta: "Consultar",
      },
      {
        title: "Clases grupales",
        description: "Niveles principiante, intermedio y avanzado en Buenos Aires.",
        cta: "Consultar",
      },
      {
        title: "Workshops",
        description: "Intensivos para escuelas, festivales y comunidades de todo el mundo.",
        cta: "Consultar",
      },
    ],
    videosTitle: "Nuestro baile",
    videos: [],
    galleryTitle: "En imágenes",
    gallery: [],
    tourTitle: "Próximas fechas",
    tours: [],
    contactTitle: "Bailemos juntos",
    contactCopy:
      "¿Querés tomar una clase, organizar un workshop o sumarte a una próxima fecha? Escribinos y te respondemos con gusto.",
    email: "",
  },
  en: {
    language: "en",
    title: "Ariel Giorda & Valentina Belizán — Argentine Tango",
    description:
      "Ariel Giorda and Valentina Belizán: Argentine tango, classes, workshops and performances.",
    heroEyebrow: "Argentine Tango · Buenos Aires",
    heroHeadline: "Ariel Giorda & Valentina Belizán",
    heroCopy:
      "An embrace, a conversation, a way of being in the world. Come and dance it with us.",
    instagramAriel: "https://www.instagram.com/arielgiorda/",
    instagramValentina: "https://www.instagram.com/valentinatangodanza/",
    aboutTitle: "Two dancers, one embrace.",
    aboutParagraphs: [
      "Ariel and Valentina are professional Argentine tango dancers who share their passion on stages, in milongas and classrooms around the world. Replace this sample text with their story.",
      "They believe tango is learned with patience, listening and warmth: everyone, whatever their level, is welcome.",
    ],
    credentials: [
      { title: "Career", description: "Achievements, stages and awards to be completed." },
      { title: "Training", description: "Teachers and schools that shaped them to be completed." },
    ],
    quote: "Dancing tango is learning to listen with the whole body.",
    values: [
      {
        title: "Connection",
        description: "The embrace as a starting point: posture, listening and mutual respect.",
      },
      {
        title: "Musicality",
        description: "Learning to interpret the music, its pauses and its silences.",
      },
      {
        title: "Joy",
        description: "A warm, pressure-free environment to progress at your own pace.",
      },
    ],
    classesTitle: "Learn with us",
    classes: [
      {
        title: "Private lessons",
        description: "Personalised attention for couples or individuals, in person or online.",
        cta: "Enquire",
      },
      {
        title: "Group classes",
        description: "Beginner, intermediate and advanced levels in Buenos Aires.",
        cta: "Enquire",
      },
      {
        title: "Workshops",
        description: "Intensives for schools, festivals and communities around the world.",
        cta: "Enquire",
      },
    ],
    videosTitle: "Our dance",
    videos: [],
    galleryTitle: "In pictures",
    gallery: [],
    tourTitle: "Upcoming dates",
    tours: [],
    contactTitle: "Let's dance together",
    contactCopy:
      "Want to take a class, host a workshop or join an upcoming date? Write to us and we’ll gladly reply.",
    email: "",
  },
};

export const sectionLabels: Record<
  Locale,
  { about: string; classes: string; videos: string; tours: string; contact: string; watch: string; register: string }
> = {
  es: {
    about: "La dupla",
    classes: "Clases",
    videos: "Videos",
    tours: "Gira",
    contact: "Contacto",
    watch: "Ver video",
    register: "Inscribirse",
  },
  en: {
    about: "The duo",
    classes: "Classes",
    videos: "Videos",
    tours: "Tour",
    contact: "Contact",
    watch: "Watch video",
    register: "Register",
  },
};
