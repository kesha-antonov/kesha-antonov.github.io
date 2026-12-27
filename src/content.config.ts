import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

// Articles, one Markdown file each; the file name is the address: /articles/<name>. English only.
const articles = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    // The search snippet and the lead on the list page.
    description: z.string().max(170),
    published: z.coerce.date(),
    // Set only when the text itself was revised.
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
  }),
})

export const collections = { articles }
