import { defineCollection, defineContentConfig, z } from "@nuxt/content";

export default defineContentConfig({
  collections: {
    blog: defineCollection({
      type: "page",
      source: "blog/*.md",
      schema: z.object({
        title: z.string(),
        date: z.string(),
        excerpt: z.string(),
      }),
    }),
    projects: defineCollection({
      type: "page",
      source: "projects/*.md",
      schema: z.object({
        title: z.string(),
        year: z.string(),
        role: z.string(),
        excerpt: z.string(),
        href: z.string(),
        website: z.string().optional(),
      }),
    }),
  },
});
