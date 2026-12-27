import type { APIRoute } from 'astro'
import { articlePath, getArticles, isoDay, type Article } from '../../data/articles'

// Markdown copy of an article at its address + .md, as for the home page.
export async function getStaticPaths() {
  return (await getArticles()).map((article) => ({ params: { slug: article.id }, props: { article } }))
}

export const GET: APIRoute<{ article: Article }> = ({ props, site }) => {
  const { article } = props
  const { title, published, updated } = article.data
  const dates = `Published: ${isoDay(published)}${updated ? `. Updated: ${isoDay(updated)}` : ''}`
  const body = `# ${title}\n\nAuthor: Kesha Antonov (${new URL('/', site).href})\n${dates}\nSource: ${new URL(articlePath(article), site).href}\n\n${article.body?.trim() ?? ''}\n`
  return new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } })
}
