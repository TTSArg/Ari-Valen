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
    heroCopy: "El tango, un diálogo vivo en el abrazo",
    instagramAriel: "https://www.instagram.com/arielgiorda/",
    instagramValentina: "https://www.instagram.com/valentinatangodanza/",
    aboutTitle: "Dos caminos, un mismo abrazo",
    aboutParagraphs: [
      "El tango, un diálogo vivo entre dos personas que se abrazan para bailar.",
      "Con un amplio recorrido en el tango, nos encontramos en 2022. Desde entonces construimos una propuesta donde la técnica está al servicio de la expresión: escuchar, proponer y responder. Una conversación que nace en el abrazo, con raíz en la cultura argentina.",
      "Hemos pasado por el Palacio Libertad (ex CCK) y los teatros Metropolitan, Margarita Xirgu, Payó y La Comedia, y colaborado con Tango Bardo, Sexteto Fantasma y Los Herederos del Compás.",
      "Seguimos aprendiendo, como alumnos en Cxuce Tango Estudio, y compartimos clases, workshops y exhibiciones en Porteño y Bailarín, En lo de Balmaceda, Salón Marabú y Complejo Belgrano, entre muchos otros más.",
      "Te damos la bienvenida. Seguí explorando el tango con nosotros.",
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
    heroHeadline: "Ariel Giorda &\nValentina Belizán",
    heroCopy: "Tango, a living dialogue within the embrace",
    instagramAriel: "https://www.instagram.com/arielgiorda/",
    instagramValentina: "https://www.instagram.com/valentinatangodanza/",
    aboutTitle: "Two paths, one embrace",
    aboutParagraphs: [
      "Tango, a living dialogue between two people who embrace to dance.",
      "With extensive experience in tango, we met in 2022. Since then, we have been building an approach in which technique serves expression: listening, proposing, and responding. A conversation born in the embrace, rooted in Argentine culture.",
      "We have performed at Palacio Libertad (formerly CCK) and the Metropolitan, Margarita Xirgu, Payó, and La Comedia theaters, and collaborated with Tango Bardo, Sexteto Fantasma, and Los Herederos del Compás.",
      "We keep learning, as students at Cxuce Tango Estudio, and we share classes, workshops, and exhibitions at Porteño y Bailarín, En lo de Balmaceda, Salón Marabú, and Complejo Belgrano, among many others.",
      "Welcome. Keep exploring tango with us.",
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
