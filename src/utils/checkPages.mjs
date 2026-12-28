// Stops the build when a page is broken: a link to a page or a heading that does not exist, an article
// with a title or description that search results would cut, or one that is missing from the sitemap or llms.txt.
import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const SITE = 'https://kesha-antonov.com'
// The docs of the libraries live under the same domain, but each is built in its own repository.
const OTHER_SITES = /^\/react-native-(chat|zoom-reanimated|background-downloader|action-cable|cloud-sync)(\/|$)/

const decode = (s) => s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
const addressOf = (file) => `/${file}`.replace(/\.html$/, '').replace(/\/index$/, '') || '/'

export default () => ({
  name: 'check-pages',
  hooks: {
    'astro:build:done': async ({ dir, logger }) => {
      const root = fileURLToPath(dir)
      const files = (await readdir(root, { recursive: true, withFileTypes: true }))
        .filter((f) => f.isFile())
        .map((f) => join(f.parentPath, f.name).slice(root.length).replace(/^\//, ''))
      const known = new Set(files.map((f) => `/${f}`))
      const pages = new Map()
      for (const f of files.filter((f) => f.endsWith('.html'))) pages.set(addressOf(f), await readFile(join(root, f), 'utf8'))
      const ids = new Map([...pages].map(([p, html]) => [p, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => decode(m[1])))]))
      const problems = []

      for (const [page, html] of pages) {
        for (const [, raw] of html.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)) {
          const href = decode(raw)
          if (!/^(\/(?!\/)|#|https:\/\/kesha-antonov\.com(\/|$))/.test(href)) continue
          const url = new URL(href, SITE + page)
          const path = decodeURIComponent(url.pathname)
          if (OTHER_SITES.test(path) && !pages.has(path)) continue
          if (!pages.has(path) && !known.has(path)) problems.push(`${page}: no page at ${href}`)
          else if (url.hash && pages.has(path) && !ids.get(path).has(decodeURIComponent(url.hash.slice(1)))) problems.push(`${page}: no heading for ${href}`)
        }
      }

      const sitemap = await readFile(join(root, 'sitemap.xml'), 'utf8')
      const llms = await readFile(join(root, 'llms.txt'), 'utf8')
      for (const [page, html] of pages) {
        if (!page.startsWith('/articles/')) continue
        const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '')
        const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '')
        if (!title || title.length > 65) problems.push(`${page}: the title has ${title.length} characters, 65 at most`)
        if (description.length < 110 || description.length > 160) problems.push(`${page}: the description has ${description.length} characters, 110 to 160 fit`)
        if ((html.match(/<h1\b/g) ?? []).length !== 1) problems.push(`${page}: one h1 is needed`)
        if (html.includes('id="questions"') && !html.includes('"FAQPage"')) problems.push(`${page}: the questions are not in the structured data`)
        if (!sitemap.includes(`<loc>${SITE}${page}</loc>`)) problems.push(`${page}: not in sitemap.xml`)
        if (!llms.includes(`${page}.md)`)) problems.push(`${page}: not in llms.txt`)
      }

      if (problems.length) throw new Error(`Broken pages:\n${problems.join('\n')}`)
      logger.info(`${pages.size} pages checked`)
    },
  },
})
