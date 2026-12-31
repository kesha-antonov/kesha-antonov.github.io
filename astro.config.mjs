// @ts-check
import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import { createHash } from 'node:crypto'
import keepNumbersTogether from './src/utils/keepNumbersTogether.mjs'
import checkPages from './src/utils/checkPages.mjs'
import { LANGUAGE_INIT } from './src/scripts/language-init.mjs'
import { THEME_INIT } from './src/scripts/theme-init.mjs'
import { METRIKA_INIT } from './src/scripts/metrika.mjs'

const sha256 = (text) => `sha256-${createHash('sha256').update(text).digest('base64')}`

export default defineConfig({
  site: 'https://kesha-antonov.com',
  // Addresses have no trailing slash: /ru, /react-native-developer. Each page is built as a file
  // (ru.html), which GitHub Pages serves at the slashless address. The old slashed addresses are
  // redirected by a Cloudflare rule.
  trailingSlash: 'never',
  build: { format: 'file' },
  markdown: {
    // Plain keyboard punctuation: quotes, hyphens and dots stay as typed.
    smartypants: false,
    // Colors come as CSS variables, so code follows the theme switch (global.css).
    shikiConfig: { themes: { light: 'github-light-high-contrast', dark: 'github-dark' }, defaultColor: false },
  },
  integrations: [react(), keepNumbersTogether(), checkPages()],
  // GitHub Pages cannot send headers, so the policy ships as a <meta> tag on every page.
  // Scripts run only from this origin, Yandex Metrica's or by hash. Styles allow inline because the markup
  // uses style attributes for CSS variables; there is no user input to inject CSS through.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data: https://github.com https://avatars.githubusercontent.com https://mc.yandex.ru",
        "media-src 'self'",
        "font-src 'self'",
        "connect-src 'self' https://mc.yandex.ru",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'none'",
        'upgrade-insecure-requests',
      ],
      scriptDirective: {
        resources: ["'self'", 'https://mc.yandex.ru', 'https://yastatic.net'],
        hashes: [sha256(LANGUAGE_INIT), sha256(THEME_INIT), sha256(METRIKA_INIT)],
      },
      styleDirective: { resources: ["'self'", "'unsafe-inline'"] },
    },
  },
})
