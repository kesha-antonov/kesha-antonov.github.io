import type { APIRoute } from 'astro'
import { ARTICLES_DESCRIPTION, ARTICLES_PATH, ARTICLES_RSS, ARTICLES_TITLE, articlePath, getArticles } from '../../data/articles'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export const GET: APIRoute = async ({ site }) => {
  const abs = (p: string) => new URL(p, site).href
  const items = (await getArticles())
    .map((a) => {
      const url = abs(articlePath(a))
      return `  <item>
    <title>${esc(a.data.title)}</title>
    <link>${url}</link>
    <guid>${url}</guid>
    <pubDate>${a.data.published.toUTCString()}</pubDate>
    <description>${esc(a.data.description)}</description>
  </item>`
    })
    .join('\n')
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${esc(ARTICLES_TITLE)}</title>
  <link>${abs(ARTICLES_PATH)}</link>
  <description>${esc(ARTICLES_DESCRIPTION)}</description>
  <language>en</language>
  <atom:link href="${abs(ARTICLES_RSS)}" rel="self" type="application/rss+xml"/>
${items}
</channel>
</rss>
`
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}
