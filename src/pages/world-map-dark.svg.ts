import type { APIRoute } from 'astro'
import { worldMapSvg } from '../utils/worldMap'

export const GET: APIRoute = () =>
  new Response(worldMapSvg('dark'), { headers: { 'Content-Type': 'image/svg+xml' } })
