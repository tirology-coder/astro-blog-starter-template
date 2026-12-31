import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(40),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().optional(),
    authorUrl: z.string().url().optional(),
    image: z.string().startsWith("/").optional(),
    imageAlt: z.string().optional(),
    imageWidth: z.number().int().positive().optional(),
    imageHeight: z.number().int().positive().optional(),
    draft: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
  }).refine(
    (data) => (data.imageWidth === undefined) === (data.imageHeight === undefined),
    { message: "imageWidth and imageHeight must be provided together", path: ["imageWidth"] },
  ).refine(
    (data) => !data.image || (data.imageWidth !== undefined && data.imageHeight !== undefined),
    { message: "Cover images require intrinsic imageWidth and imageHeight to prevent layout shift", path: ["imageWidth"] },
  ),
});

export const collections = { blog };
