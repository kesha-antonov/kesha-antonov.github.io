import type { APIRoute } from 'astro'
import { llmsIndex } from '../data/llms'
import { getArticles } from '../data/articles'

export const GET: APIRoute = async ({ site }) =>
  new Response(llmsIndex(site, await getArticles()), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
