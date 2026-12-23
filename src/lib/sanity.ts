import { createClient } from "@sanity/client";
import { fallbackContent, type LandingContent, type Locale } from "@/content/landing";

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID;
const dataset = import.meta.env.PUBLIC_SANITY_DATASET || "production";

const client = projectId
  ? createClient({
      projectId,
      dataset,
      apiVersion: "2025-01-01",
      useCdn: false,
      token: import.meta.env.SANITY_API_READ_TOKEN,
    })
  : undefined;

const landingQuery = `*[_type == "landingPage" && language == $language][0]{
  language, title, description, heroEyebrow, heroHeadline, heroCopy, heroPhoto,
  aboutTitle, aboutParagraphs, portrait, credentials, quote, values,
  classesTitle, classes, videosTitle, videos, galleryTitle, gallery,
  tourTitle, tours, contactTitle, contactCopy, email, whatsapp,
  instagramAriel, instagramValentina, youtube
}`;

export async function getLandingContent(language: Locale): Promise<LandingContent> {
  if (!client) return fallbackContent[language];
  const content = await client.fetch<Partial<LandingContent> | null>(landingQuery, { language });
  if (!content) return fallbackContent[language];

  const fallback = fallbackContent[language];
  return {
    ...fallback,
    ...content,
    heroCopy: language === "es"
      ? "El tango, un diálogo vivo en el abrazo"
      : "Tango, a living dialogue within the embrace",
    aboutTitle: language === "es"
      ? "Dos caminos, un mismo abrazo"
      : "Two paths, one embrace",
    aboutParagraphs: fallback.aboutParagraphs,
    instagramAriel: content.instagramAriel ?? fallback.instagramAriel,
    instagramValentina: content.instagramValentina ?? fallback.instagramValentina,
    aboutParagraphs: content.aboutParagraphs ?? fallback.aboutParagraphs,
    credentials: content.credentials ?? fallback.credentials,
    values: content.values ?? fallback.values,
    classes: content.classes ?? fallback.classes,
    videos: content.videos ?? [],
    gallery: content.gallery ?? [],
    tours: content.tours ?? [],
  };
}
