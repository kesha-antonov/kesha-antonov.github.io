// The articles section (/articles): addresses, dates and the list, newest first.
import { getCollection, type CollectionEntry } from 'astro:content'
import type { Lang } from './langs'

export type Article = CollectionEntry<'articles'>

export const ARTICLES_PATH = '/articles'
export const ARTICLES_RSS = '/articles/rss.xml'
export const ARTICLES_TITLE = 'React Native articles - Kesha Antonov'
export const ARTICLES_DESCRIPTION =
  'Articles by Kesha Antonov, React Native lead engineer: migrations, native modules and chat, each based on work he did and checked.'
// The section exists in English only.
export const ARTICLE_LANGS: Lang[] = ['en']

export const articlePath = (a: Article) => `${ARTICLES_PATH}/${a.id}`
export const isoDay = (d: Date) => d.toISOString().slice(0, 10)
// 27.12.2026
export const showDay = (d: Date) => isoDay(d).split('-').reverse().join('.')
export const changed = (a: Article) => a.data.updated ?? a.data.published

export async function getArticles(): Promise<Article[]> {
  const all = await getCollection('articles')
  return all.sort((a, b) => b.data.published.getTime() - a.data.published.getTime())
}

// The author's name goes after the title only when both fit into a search result.
export function searchTitle(a: Article): string {
  const title = a.data.searchTitle ?? a.data.title
  const signed = `${title} - Kesha Antonov`
  return signed.length <= 65 ? signed : title
}

const plain = (md: string) => md
  .replace(/!\[[^\]]*\]\((?:[^()]|\([^()]*\))*\)/g, '')
  .replace(/\[([^\]]*)\]\((?:[^()]|\([^()]*\))*\)/g, '$1')
  .replace(/`([^`]*)`/g, '$1')
  .replace(/\s+/g, ' ')
  .trim()

// Questions and answers from the "Questions" section, for structured data.
export function articleFaq(a: Article): { q: string; a: string }[] {
  const section = (a.body ?? '').split(/^## Questions$/m)[1]?.split(/^## /m)[0] ?? ''
  return section.split(/^### /m).slice(1).map((part) => {
    const [q, ...answer] = part.split('\n')
    return { q: plain(q), a: plain(answer.join('\n')) }
  })
}
