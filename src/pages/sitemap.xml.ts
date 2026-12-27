import type { APIRoute } from 'astro'
import stats from '../data/stats.json'
import { articlePath, ARTICLES_PATH, changed, getArticles, isoDay } from '../data/articles'
import { LANGS, DEFAULT_LANG, langPath } from '../data/langs'

// Static sitemap with hreflang alternates. Uses `site` from astro.config.mjs.
// Each path exists in every language: English at the root, the others under their prefix.
const paths = ['/', '/react-native-developer']

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://kesha-antonov.com')
  const abs = (p: string) => new URL(p, base).href
  const urls = paths
    .flatMap((path) => {
      const alternates = [
        ...LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${abs(langPath(l, path))}"/>`),
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(langPath(DEFAULT_LANG, path))}"/>`,
      ].join('\n')
      return LANGS.map((l) => langPath(l, path)).map((p) => `  <url>\n    <loc>${abs(p)}</loc>\n    <lastmod>${stats.updatedAt}</lastmod>\n${alternates}\n  </url>`)
    })
    .join('\n')
  // The articles exist in English only, so they have no alternates.
  const articles = await getArticles()
  const newest = articles.map((a) => isoDay(changed(a))).sort().at(-1) ?? stats.updatedAt
  const articleUrls = [[ARTICLES_PATH, newest], ...articles.map((a) => [articlePath(a), isoDay(changed(a))])]
    .map(([p, day]) => `  <url>\n    <loc>${abs(p)}</loc>\n    <lastmod>${day}</lastmod>\n  </url>`)
    .join('\n')
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
${articleUrls}
</urlset>
`
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}
