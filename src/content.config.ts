import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

// Articles, one Markdown file each; the file name is the address: /articles/<name>. English only.
const articles = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    // The title in search results, when the heading is too long for them.
    searchTitle: z.string().max(65).optional(),
    // The search snippet and the lead on the list page.
    description: z.string().min(110).max(160),
    published: z.coerce.date(),
    // Set only when the text itself was revised.
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
  }).refine((a) => a.searchTitle || a.title.length <= 65, 'A title over 65 characters needs a searchTitle'),
})

export const collections = { articles }
