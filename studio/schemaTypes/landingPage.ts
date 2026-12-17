import { defineField, defineType } from "sanity";
import { CloudinaryImageInput } from "../components/CloudinaryImageInput";

const photoField = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "object",
    fields: [
      defineField({
        name: "publicId",
        title: "Cloudinary image",
        type: "string",
        description: "Upload an image or paste its Cloudinary public ID.",
        components: { input: CloudinaryImageInput },
      }),
      defineField({
        name: "alt",
        title: "Alternative text",
        type: "string",
        validation: (rule) => rule.required(),
      }),
      defineField({ name: "caption", title: "Caption", type: "string" }),
    ],
  });

export const landingPage = defineType({
  name: "landingPage",
  title: "Landing page",
  type: "document",
  fields: [
    defineField({
      name: "language",
      title: "Language",
      type: "string",
      options: { list: [{ title: "Español", value: "es" }, { title: "English", value: "en" }] },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "title", title: "SEO title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "description", title: "SEO description", type: "text", rows: 3 }),
    defineField({ name: "heroEyebrow", title: "Hero · Eyebrow", type: "string" }),
    defineField({
      name: "heroHeadline",
      title: "Hero · Headline",
      type: "text",
      rows: 2,
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "heroCopy", title: "Hero · Introduction", type: "text", rows: 3 }),
    photoField("heroPhoto", "Hero background photo"),
    defineField({ name: "aboutTitle", title: "About · Heading", type: "string" }),
    defineField({ name: "aboutParagraphs", title: "About · Paragraphs", type: "array", of: [{ type: "text", rows: 4 }] }),
    photoField("portrait", "About · Portrait"),
    defineField({
      name: "credentials",
      title: "About · Credentials",
      type: "array",
      of: [{ type: "object", fields: [
        defineField({ name: "title", title: "Title", type: "string" }),
        defineField({ name: "description", title: "Description", type: "text", rows: 2 }),
      ] }],
    }),
    defineField({ name: "quote", title: "Teaching philosophy · Quote", type: "text", rows: 2 }),
    defineField({
      name: "values",
      title: "Teaching philosophy · Values",
      type: "array",
      of: [{ type: "object", fields: [
        defineField({ name: "title", title: "Title", type: "string" }),
        defineField({ name: "description", title: "Description", type: "text", rows: 2 }),
      ] }],
    }),
    defineField({ name: "classesTitle", title: "Classes · Heading", type: "string" }),
    defineField({
      name: "classes",
      title: "Classes and workshops",
      type: "array",
      of: [{ type: "object", fields: [
        defineField({ name: "title", title: "Title", type: "string" }),
        defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
        defineField({ name: "cta", title: "Call to action", type: "string" }),
      ] }],
    }),
    defineField({ name: "videosTitle", title: "Videos · Heading", type: "string" }),
    defineField({
      name: "videos",
      title: "Videos",
      type: "array",
      of: [{ type: "object", fields: [
        defineField({ name: "title", title: "Title", type: "string" }),
        defineField({ name: "cityYear", title: "City · Year", type: "string" }),
        defineField({
          name: "url",
          title: "YouTube or Vimeo URL",
          type: "url",
          validation: (rule) => rule.uri({ scheme: ["http", "https"] }),
        }),
      ] }],
    }),
    defineField({ name: "galleryTitle", title: "Gallery · Heading", type: "string" }),
    defineField({ name: "gallery", title: "Gallery photos", type: "array", of: [{ type: "cloudinaryImage" }] }),
    defineField({ name: "tourTitle", title: "Tour · Heading", type: "string" }),
    defineField({
      name: "tours",
      title: "Tour dates",
      type: "array",
      of: [{ type: "object", fields: [
        defineField({ name: "city", title: "City · Country", type: "string" }),
        defineField({ name: "detail", title: "Date · Event", type: "string" }),
        defineField({ name: "status", title: "Registration status", type: "string" }),
        defineField({ name: "url", title: "Registration link", type: "url" }),
      ] }],
    }),
    defineField({ name: "contactTitle", title: "Contact · Heading", type: "string" }),
    defineField({ name: "contactCopy", title: "Contact · Copy", type: "text", rows: 3 }),
    defineField({ name: "email", title: "Contact email", type: "string", validation: (rule) => rule.email() }),
    defineField({ name: "whatsapp", title: "WhatsApp number with country code", type: "string" }),
    defineField({ name: "instagramValentina", title: "Valentina · Instagram URL", type: "url" }),
    defineField({ name: "instagramAriel", title: "Ariel · Instagram URL", type: "url" }),
    defineField({ name: "youtube", title: "YouTube URL", type: "url" }),
  ],
  preview: {
    select: { title: "title", language: "language" },
    prepare({ title, language }) {
      return { title: title ?? "Landing page", subtitle: language === "en" ? "English" : "Español" };
    },
  },
});

export const cloudinaryImage = defineType({
  name: "cloudinaryImage",
  title: "Cloudinary image",
  type: "object",
  fields: [
    defineField({
      name: "publicId",
      title: "Cloudinary image",
      type: "string",
      description: "Upload an image or paste its Cloudinary public ID.",
      components: { input: CloudinaryImageInput },
    }),
    defineField({ name: "alt", title: "Alternative text", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "caption", title: "Caption", type: "string" }),
  ],
});

