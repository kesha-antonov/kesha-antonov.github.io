// Metrica goals. Each name is set up in counter 115097495 as a JavaScript event with that
// identifier. Without the counter (npm run dev) `window.ym` is absent and nothing is sent.
import { METRIKA_ID } from './metrika.mjs'
import { apps, links } from '../data/links'

type Params = Record<string, string>
declare global {
  interface Window { ym?: (...args: unknown[]) => void }
}

export function goal(name: string, params?: Params): void {
  window.ym?.(METRIKA_ID, 'reachGoal', name, params)
}

// Store address of each showcased app, for the `app` param of store_click.
const appOf = new Map<string, string>()
for (const [name, value] of Object.entries(apps)) {
  for (const item of Array.isArray(value) ? value : [value]) {
    for (const href of Object.values(item)) appOf.set(href, 'name' in item ? item.name : name)
  }
}

const STORES: Record<string, string> = {
  'apps.apple.com': 'app_store',
  'play.google.com': 'google_play',
  'www.rustore.ru': 'rustore',
}
// Sites of his own projects, besides the store listings.
const PROJECT_SITES = new Set(['getcryptoc.app', 'progulka-v-temnote.ru', 'mac-duo.app', 'wakeranger.app'])
const host = (href: string) => new URL(href).hostname

// The goal a link stands for, or null for a link that is not one.
function linkGoal(a: HTMLAnchorElement): [string, Params?] | null {
  const href = a.getAttribute('href') ?? ''
  if (href.startsWith('mailto:')) return ['contact_email']
  if (a.closest('.lang-menu')) {
    const lang = a.getAttribute('hreflang')
    return lang && lang !== document.documentElement.lang ? ['lang_switch', { lang }] : null
  }
  const url = new URL(a.href, location.href)
  const path = url.pathname.split('/').filter(Boolean)
  // The hire page, from any other page; its own #contact jump is not a goal.
  if (url.origin === location.origin) return path.at(-1) === 'react-native-developer' && url.pathname !== location.pathname ? ['hire_click'] : null
  const h = url.hostname
  // The Telegram mini app of a showcased app counts as a store, not as a message to Kesha.
  if (h === host(links.telegram) && appOf.has(a.href)) return ['store_click', { store: 'telegram', app: appOf.get(a.href)! }]
  if (h === host(links.telegram)) return ['contact_telegram']
  if (h.endsWith('linkedin.com')) return ['contact_linkedin']
  if (h.endsWith('instagram.com')) return ['contact_instagram']
  if (h === 'github.com') {
    if (path[0] === 'sponsors') return ['sponsor_click']
    if (path.length === 1 && path[0] === 'kesha-antonov') return ['contact_github']
    // A sponsor's profile has one part; a repository has two.
    return path.length >= 2 ? ['repo_click', { repo: `${path[0]}/${path[1]}` }] : null
  }
  if (h.endsWith('npmjs.com')) return ['npm_click']
  if (STORES[h]) return ['store_click', { store: STORES[h], app: appOf.get(a.href) ?? 'other' }]
  if (h === 'kesha-antonov.com' && path[0]?.startsWith('react-native-')) return ['docs_click', { lib: path[0] }]
  if (PROJECT_SITES.has(h)) return ['project_site_click', { site: h }]
  return null
}

// One listener for every link of the page, so the markup needs no attributes.
export function initGoals(): void {
  document.addEventListener('click', (e) => {
    const a = (e.target as Element | null)?.closest?.('a[href]')
    if (!(a instanceof HTMLAnchorElement)) return
    const found = linkGoal(a)
    if (found) goal(...found)
  }, true)
}
