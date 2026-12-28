// Plain Markdown fact sheets served at /llms.txt (llmstxt.org format), /llms-full.txt, /ru/llms-full.txt,
// and as Markdown copies of the pages at /index.md and /ru/index.md.
// Built from content.ts and stats.json at build time, so the numbers match the pages.
// Numbers are written without thousands separators so they quote cleanly.
import stats from './stats.json'
import { dict, links, apps, contests, upstream, APPS_INSTALLS, CONTEST_WINS, HIDDEN_PRODUCTS, HIDDEN_PRODUCT_SITES } from './content'
import type { FullLang as Lang } from './langs'
import { ARTICLES_PATH, articlePath, type Article } from './articles'

const DEFAULT_SITE = 'https://kesha-antonov.com'
// App store numbers in content.ts were checked by hand on this date.
const STORES_CHECKED = '2026-11-09'

type Pkg = {
  npm: string
  repo: string
  allTime: number
  lastMonth: number
  peakMonth?: { month: string; value: number }
  sinceMaintenance?: number
  series?: [string, number][]
  stars: number
}

const P = stats.packages as unknown as Record<string, Pkg>
const ORDER = ['gifted-chat', 'react-native-chat', 'zoom-reanimated', 'background-downloader', 'action-cable', 'cloud-sync']

// Background Downloader: his version over the last 12 months vs the original in its last maintained year.
const RATIO = Math.round(stats.revival.mine / stats.revival.original.downloads)

const DESC: Record<Lang, Record<string, string>> = {
  en: {
    'gifted-chat': 'The default chat UI library for React Native. Kesha has been its maintainer since August 2024.',
    'react-native-chat': 'Successor to Gifted Chat by Kesha, released in 2026: streaming messages, reactions, Web support.',
    'zoom-reanimated': 'Pinch, pan and double-tap zoom for images, in the style of Apple Photos.',
    'background-downloader': `File downloads and uploads that keep running when the app goes to the background. The original library (ekolabs) was archived in 2022; Kesha picked it up in 2023, added uploads, New Architecture, TypeScript and Expo support, and still maintains it. Over the last 12 months his version had about ${RATIO} times the npm downloads the original had in 2019, its last year of active maintenance.`,
    'action-cable': 'Rails ActionCable channels over WebSocket for React Native.',
    'cloud-sync': 'iCloud, CloudKit and Google Drive file sync under one API.',
  },
  ru: {
    'gifted-chat': 'Стандартная библиотека чата для React Native. Кеша её мейнтейнер с августа 2024 года.',
    'react-native-chat': 'Преемник Gifted Chat от Кеши, вышел в 2026 году: стриминг сообщений, реакции, поддержка Web.',
    'zoom-reanimated': 'Зум щипком, перемещение и двойной тап для изображений, как в Фото на iPhone.',
    'background-downloader': `Скачивание и отправка файлов, которые продолжаются, когда приложение уходит в фон. Оригинальную библиотеку (ekolabs) заархивировали в 2022 году; Кеша подхватил её в 2023 году, добавил отправку файлов, поддержку New Architecture, TypeScript и Expo и до сих пор её поддерживает. За последние 12 месяцев его версию скачали из npm примерно в ${RATIO} раз больше, чем оригинал в 2019 году, последнем году его активной поддержки.`,
    'action-cable': 'Каналы Rails ActionCable через WebSocket для React Native.',
    'cloud-sync': 'Синхронизация файлов через iCloud, CloudKit и Google Drive в одном API.',
  },
}

const CONTEST_NAMES: Record<string, string> = {
  fixes: 'Telegram Fixes',
  ton: 'TON Blockchain Contest, Round 2',
  chart: 'JavaScript Chart',
}

function base(site?: URL): string {
  return (site?.href ?? DEFAULT_SITE).replace(/\/$/, '')
}

const gh = (repo: string) => `https://github.com/${repo}`
const npmUrl = (name: string) => `https://www.npmjs.com/package/${name}`

const PRIZES = contests.reduce((sum, c) => sum + c.prize, 0)
const ordinal = (n: number) => `${n}${n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'}`

// Short index in the llmstxt.org format: H1, blockquote summary, details, H2 link lists, "Optional" last.
// Docs sites of the libraries, served under this domain from their own repos. Each has its own
// llms.txt. Page paths as the sites build them; check them against the repos' website/docs.
const DOCS: { name: string; path: string; about: string; pages: [string, string][] }[] = [
  {
    name: 'React Native Chat', path: '/react-native-chat', about: 'chat UI for React Native and Web, successor to Gifted Chat',
    pages: [['Build a chat screen in Expo', 'build-a-chat-screen'], ['Chat UI libraries compared', 'chat-ui-libraries'], ['Installation', 'installation'], ['Usage', 'usage'], ['Props reference', 'props'], ['Guides', 'guides'], ['Streaming AI messages', 'streaming-ai-messages'], ['Migrating from Gifted Chat', 'migration']],
  },
  {
    name: 'React Native Zoom Reanimated', path: '/react-native-zoom-reanimated', about: 'pinch, pan and double-tap zoom',
    pages: [['Zoom an image: 3 ways compared', 'image-zoom'], ['Image gallery with zoom in FlatList', 'image-gallery'], ['Installation', 'installation'], ['Usage', 'usage'], ['API', 'api'], ['Gesture API', 'gesture-api']],
  },
  {
    name: 'React Native Background Downloader', path: '/react-native-background-downloader', about: 'download and upload large files on iOS and Android, also in the background',
    pages: [['Download a file: fetch, Expo or in the background', 'download-files'], ['Installation', 'installation'], ['Usage', 'usage'], ['API', 'api'], ['Configuration', 'configuration'], ['Migration', 'migration']],
  },
  {
    name: 'React Native ActionCable', path: '/react-native-action-cable', about: 'Rails ActionCable client for React Native',
    pages: [['Auth token and reconnects', 'auth-and-reconnect'], ['Installation', 'installation'], ['Quick start', 'quick-start'], ['API', 'api'], ['Advanced', 'advanced']],
  },
  {
    name: 'React Native Cloud Sync', path: '/react-native-cloud-sync', about: 'iCloud key-value store, CloudKit, iCloud Drive and Google Drive behind one API',
    pages: [['Save app data to iCloud and Google Drive', 'guides/save-data-to-icloud-and-google-drive'], ['Installation', 'installation'], ['Choosing a provider', 'choosing-a-provider'], ['Store', 'store'], ['API', 'api']],
  },
]

const docsList = (b: string) => DOCS.map((d) => [
  `- [${d.name} docs](${b}${d.path}): ${d.about}`,
  `  - [llms.txt](${b}${d.path}/llms.txt): the library in brief, for language models`,
  `  - [llms-full.txt](${b}${d.path}/llms-full.txt): all the docs in one file`,
  ...d.pages.map(([title, page]) => `  - [${title}](${b}${d.path}/${page})`),
].join('\n')).join('\n')

export function llmsIndex(site: URL | undefined, articles: Article[]): string {
  const b = base(site)
  const asOf = stats.updatedAt
  const g = P['gifted-chat']
  const lib = ORDER.map((k) => {
    const p = P[k]
    return `- [${p.npm}](${gh(p.repo)}): ${DESC.en[k]} npm: ${npmUrl(p.npm)}`
  }).join('\n')

  return `# Kesha Antonov

> Kesha Antonov (full name Innokenty Antonov; in Russian Кеша Антонов, Иннокентий Антонов) is a React Native lead engineer, product manager and founder, available for app projects, full-time roles and fractional React Native app development. He has maintained react-native-gifted-chat since August 2024. As of ${asOf}, the 6 React Native libraries he maintains have ${stats.totals.allTime} npm downloads in total, and the mobile apps he built have about ${APPS_INSTALLS} installs (store numbers checked ${STORES_CHECKED}).

Facts about Kesha Antonov, each with its source and date:

- As of ${asOf}, react-native-gifted-chat has ${g.stars} GitHub stars and was downloaded from npm ${g.sinceMaintenance ?? 0} times since Kesha Antonov became its maintainer in August 2024 (source: npm, GitHub).
- As of ${asOf}, the libraries Kesha Antonov maintains were downloaded from npm ${stats.totals.lastMonth} times in the last 30 days (source: npm).
- Kesha Antonov was the only engineer of the Magisteria app for 8 years, from 2018 (he no longer works on it); as of ${STORES_CHECKED} it has 112K App Store downloads and a 4.9 rating from 1269 App Store ratings (source: App Store Connect).
- Kesha Antonov took ${CONTEST_WINS} prize places in Telegram developer contests on contest.com, with $${PRIZES} in prizes in total.

The site has two pages, the portfolio and a page about hiring him, each in 17 languages: English at the root, the others under a prefix such as /ru or /de. It also has a section of technical articles in English. Every number on it comes from npm, GitHub, App Store Connect, Google Play or RuStore. npm and GitHub numbers are refreshed daily at build time.

## Site

- [Portfolio, English](${b}/): case studies, client work, own products, open source, contests, contact
- [Portfolio, Russian](${b}/ru): the same page in Russian
- [Hire a React Native developer](${b}/react-native-developer): what Kesha takes on, the ways to work with him, questions and answers
- [Fact sheet, English](${b}/llms-full.txt): every verified fact with its source and date, in Markdown
- [Page as Markdown, English](${b}/index.md): the same fact sheet at the page's Markdown address

## Articles

- [All articles](${b}${ARTICLES_PATH}): technical articles by Kesha Antonov
${articles.map((a) => `- [${a.data.title}](${b}${articlePath(a)}.md): ${a.data.description}`).join('\n')}

## Open source

${lib}

## Library docs

${docsList(b)}

## Contact

- [Email](${links.email}): ${links.email.replace('mailto:', '')}
- [Telegram @kesha_antonov](${links.telegram}): the fastest way to reach him, he replies within a day
- [LinkedIn](${links.linkedin})
- [GitHub](${links.github})

## Optional

- [Fact sheet, Russian](${b}/ru/llms-full.txt): the full fact sheet in Russian
- [Page as Markdown, Russian](${b}/ru/index.md): the same in Russian, at the page's Markdown address
- [npm profile](${links.npm}): all packages published by kesha-antonov
- [GitHub Sponsors](${links.sponsor}): sponsor his open source work
- [Magisteria on the App Store](${apps.magisteria.appStore}): lectures, courses and audiobooks; Kesha was its only engineer for 8 years, from 2018
- [Magisteria on Google Play](${apps.magisteria.googlePlay})
- [Magisteria on RuStore](${apps.magisteria.ruStore})
- [CryptoC website](${apps.cryptoc.site}): crypto portfolio tracker, his own product since 2017
- [CryptoC on the App Store](${apps.cryptoc.appStore})
- [CryptoC on Google Play](${apps.cryptoc.googlePlay})
- [CryptoC on RuStore](${apps.cryptoc.ruStore})
${contests.map((c) => `- [${CONTEST_NAMES[c.key]}](${c.url}): ${ordinal(c.place)} place, $${c.prize} prize`).join('\n')}
`
}

// Drops the list lines of products hidden on the site.
const hiddenSites = [...HIDDEN_PRODUCTS].map((k) => HIDDEN_PRODUCT_SITES[k]).filter(Boolean)
const withoutHidden = (text: string) => text.split('\n').filter((line) => !(line.startsWith('- ') && hiddenSites.some((d) => line.includes(`(${d})`)))).join('\n')

export function llmsFull(lang: Lang, site?: URL): string {
  return withoutHidden(lang === 'ru' ? fullRu(base(site)) : fullEn(base(site)))
}

function libTable(lang: Lang): string {
  const n = (x: number) => String(Math.round(x))
  const head = lang === 'ru'
    ? '| Пакет npm | Репозиторий | Загрузок всего | За последние 30 дней | Звёзд на GitHub |\n|---|---|---|---|---|'
    : '| npm package | Repository | All-time downloads | Last 30 days | GitHub stars |\n|---|---|---|---|---|'
  const rows = ORDER.map((k) => {
    const p = P[k]
    return `| ${p.npm} | ${gh(p.repo)} | ${n(p.allTime)} | ${n(p.lastMonth)} | ${n(p.stars)} |`
  })
  return [head, ...rows].join('\n')
}

// Questions and answers for the fact sheets only; the page does not show them.
const faqMd = (lang: Lang) => dict[lang].faq.items.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')

function fullEn(b: string): string {
  const n = (x: number) => String(Math.round(x))
  const g = P['gifted-chat']
  const asOf = stats.updatedAt
  const peak = g.peakMonth!
  const start = g.series?.find(([m]) => m === '2024-08')?.[1] ?? 0
  const libs = ORDER.map((k) => `- ${P[k].npm}: ${DESC.en[k]} ${gh(P[k].repo)}`).join('\n')
  const sponsors = stats.sponsors.list.map((s) => `${s.name} (github.com/${s.login})`).join(', ')

  return `# Kesha Antonov: fact sheet

> Kesha Antonov (full name Innokenty Antonov; in Russian Кеша Антонов, Иннокентий Антонов) is a React Native lead engineer, product manager and founder, and the maintainer of react-native-gifted-chat. As of ${asOf}, the React Native libraries he maintains have ${n(stats.totals.allTime)} npm downloads in total. The apps he built have about ${n(APPS_INSTALLS)} installs (checked ${STORES_CHECKED}). He took ${CONTEST_WINS} prize places in Telegram developer contests.

Page: ${b}/ (Russian: ${b}/ru). This file is also served at ${b}/index.md and ${b}/llms-full.txt. Russian version: ${b}/ru/llms-full.txt

How to read this file:
- npm and GitHub numbers are fetched from the npm downloads API and the GitHub API at build time. As of ${asOf}.
- App store numbers come from App Store Connect, Google Play Console and RuStore, checked by hand on ${STORES_CHECKED}.
- Commit counts come from the git history of each project.
- Facts marked "reported" are stated by Kesha and have no public source.

## Who he is

- Full name: Innokenty Antonov. Goes by Kesha Antonov. Russian: Кеша Антонов, Иннокентий Антонов.
- Roles: React Native lead engineer, product manager, founder.
- Main stack: React Native (iOS, Android, Web), TypeScript, React, Ruby on Rails.
- Working since 2013. Launching his own products since 2015.
- Education: Master of technical cybernetics, Peter the Great St. Petersburg Polytechnic University, 2014.
- Positioning in his own words: "I build iOS and Android apps, from idea to release."
- Languages of the site: English and Russian.

## Key numbers

Each line below stands on its own and can be quoted as is.

- As of ${asOf}, the 6 React Native libraries Kesha Antonov maintains have ${n(stats.totals.allTime)} all-time npm downloads, including Gifted Chat downloads from before his maintenance (source: npm).
- As of ${asOf}, those 6 libraries were downloaded from npm ${n(stats.totals.lastMonth)} times in the last 30 days (source: npm).
- As of ${asOf}, react-native-gifted-chat was downloaded from npm ${n(g.sinceMaintenance ?? 0)} times since Kesha Antonov became its maintainer in August 2024 (source: npm).
- As of ${asOf}, react-native-gifted-chat has ${n(g.stars)} GitHub stars (source: GitHub).
- As of ${STORES_CHECKED}, apps Kesha Antonov built (Magisteria, CryptoC, SportSoul and two sticker packs) have about ${n(APPS_INSTALLS)} installs (source: App Store Connect, Google Play, RuStore).
- Kesha Antonov took ${CONTEST_WINS} prize places in Telegram developer contests on contest.com, $${PRIZES} in prizes in total.
- As of ${STORES_CHECKED}, 32K+ projects on GitHub depend on the libraries Kesha Antonov maintains (source: GitHub).

## Open source

### react-native-gifted-chat (case study)

- Repository: ${gh(g.repo)}. npm: ${npmUrl(g.npm)}
- Before he took over, the library went 14 months without a release.
- He became its maintainer in August 2024 on his own initiative.
- Under his maintenance: 400+ commits and 26 releases (TypeScript, Reanimated, new architecture, keyboard handling, Web).
- Open issues went from 154 to 0.
- Monthly npm downloads went from ${n(start)} in 2024-08 to a peak of ${n(peak.value)} in ${peak.month}. Source: npm.
- In June 2026 he made the last feature release; development moved to his successor library @kesha-antonov/react-native-chat. He still maintains Gifted Chat with bug fixes.

### Libraries

${libs}

npm downloads and stars, as of ${asOf}:

${libTable('en')}

### Code merged into other projects

Merged commits by GitHub user kesha-antonov in: ${upstream.map((u) => u.label).join(', ')}. Each list: https://github.com/OWNER/REPO/commits?author=kesha-antonov

### Sponsors

GitHub Sponsors: ${links.sponsor}. Paid sponsors as of ${asOf}: ${stats.sponsors.count} (${sponsors}).

## Client work

### Magisteria

- What: app with lectures, courses and audiobooks for iOS, macOS and Android.
- Role: the only engineer for 8 years, from 2018 (no longer works on it), ${n(4823)} commits. Also did product work: proposed features, set priorities, shipped them (reported).
- Built: audio player with offline downloads, in-app purchases, push notifications, deep links, the Library section (his idea, shipped in 2023). Built on his libraries background-downloader and zoom-reanimated.
- 112K App Store downloads. Rating 4.9 from ${n(1269)} App Store ratings. Checked ${STORES_CHECKED}.
- The original Google Play listing had 90K+ installs (4.5 from 670 reviews); Google suspended it in 2026 and the app was republished as a new listing.
- Links: App Store ${apps.magisteria.appStore}, Google Play ${apps.magisteria.googlePlay}, RuStore ${apps.magisteria.ruStore}

### White-label patient app for medical networks (under NDA)

- What: one React Native codebase that ships a branded iOS and Android app for each clinic network: booking, medical records and lab results, chat and video consultations with doctors, payments, family profiles, biometric login, Russian, English and French.
- 26 clinic brands from one codebase.
- His main client since July 2019. ${n(5309)} of ${n(13488)} commits are his, the most of any contributor.
- He is also the product manager of the project: feature list, screen priorities, store reviews, releases for all 26 brands.
- Proposed and built alone a self-hosted video-call service on open source LiveKit to replace a paid video SDK licensed per clinic: no license fees, video module 54% lighter on iOS and 80% lighter on Android, one call screen for both platforms.
- Main author of the in-house chat package for patients and doctors: 410 of 994 commits since 2022.
- Built the open source React Native bridge for the video SDK used before: react-native-trueconf-sdk, 294 commits since 2019. ${gh('kesha-antonov/react-native-trueconf-sdk')}
- Client and clinic names are under NDA.

### Progulka v temnote

- Museum in Moscow where blind guides lead tours in complete darkness.
- Built the website with ticket booking and online payment, plus a custom CRM for tours, orders and guides.
- 20000+ visitors in the first year.

### Aviasales

- Flight search widgets for the Aviasales partner program: partner sites embed them to sell aviasales.ru tickets through Travelpayouts.

### skill.surf

- Web studio he co-founded in 2018. Found clients, negotiated, led a designer and contract developers, wrote code.

## Own products (founder)

### CryptoC

- Crypto portfolio tracker for iOS, Android, Apple Watch, Wear OS, with widgets. Launched in 2017, relaunched in 2026 with subscriptions.
- He does its ASO himself: keyword research, competitor review analysis, store listings in 21 App Store and 18 Google Play locales plus RuStore.
- Highlights: native home and lock screen widgets, StandBy, Apple Watch complications, Wear OS and Android widgets; no account, the portfolio stays on the device, optional sync through the user's own iCloud or Google Drive via his react-native-cloud-sync; 5000+ coins in real time, push price alerts, Skia charts; 17 app languages, full VoiceOver support, iPad layouts.
- 31K App Store downloads (30.8K). Rating 4.4 from 639 ratings. Checked ${STORES_CHECKED}.
- Links: website ${apps.cryptoc.site}, App Store ${apps.cryptoc.appStore}, Google Play ${apps.cryptoc.googlePlay}, RuStore ${apps.cryptoc.ruStore}

### SportSoul

- Social network for people who do sport: find trainings, trainers and partners nearby. Founded in 2015.
- He built the whole web version on Rails (realtime chats, groups, games, trainings), then iOS and Android apps on the same backend. ${n(1668)} commits since 2015. Led a designer and an ASO specialist.
- 2018: got into the FRII startup accelerator (Internet Initiatives Development Fund, Moscow), mentoring track without investment; applied to the Ingria accelerator. Reported by Kesha.
- Highlights: 7 own photo filters written as GLSL shaders (gl-react), tuned from Photoshop curves; personal, group and workout chats on WebSockets (ActionCable, AnyCable); follows, likes, comments, hashtags, a feed, achievements and ratings, invites from VK and Facebook; group workouts with schedules and reminders, sport places on a clustered map, workout stats. Backend: Rails, Sidekiq, Elasticsearch, S3 and ffmpeg for video.
- 9.8K App Store downloads. Ratings in 2018: 4.8 App Store, 4.7 Google Play.
- 10K+ users (reported).

### Farming game in Telegram (under NDA)

- Telegram Mini App on TON, 2024: boosts, tasks, friends and referrals, a rating, a TON Connect wallet.
- 400K users at peak (reported).
- His commits: backend 280 of 299, Telegram bot 19 of 19, frontend 120 of 259.
- He assembled the team himself (developers and a marketer, found through his network and hackathons), managed development and owned the architecture.

### Smaller products

- Achievement Diary (2017): printed goal planner. Made it together with a designer, printed it in six cover colors, prepared a Boomstarter crowdfunding campaign.
- Talk In Pairs (talkinpairs.app): his own product, a global speaking club that meets in person. People meet at a cafe and talk in pairs, 4 minutes each, then a new partner; the app runs the evening with pairs, a timer and questions.
- 1dbgym (1dbgym.com): strength training at home with one adjustable dumbbell. The user logs reps and the app works out the weight for the next workout. In Telegram and on the web.
- Fold (mac-duo.app): a macOS menu bar app. Close the MacBook lid and the desktop stays where it was while the screen sweeps down through it, driven by the real hinge angle.
- WakeRanger (wakeranger.app): keeps a Mac awake for a set time, while an app or download runs, or by rules, and reads back from macOS that it really holds. Has a command line tool for scripts and AI agents.
- iMessage sticker packs Falling in Fall and Sports Sticker Pack: 3.2K downloads. App Store: ${apps.stickers.map((x) => `${x.name} ${x.appStore}`).join(', ')}

## Telegram developer contests

Entries on contest.com are anonymous; his entry name was "Busy Unicorn".

${contests.map((c) => `- ${CONTEST_NAMES[c.key]}: ${ordinal(c.place)} place, $${n(c.prize)} prize. ${c.url}`).join('\n')}

Telegram Fixes: fixed bugs, glitches and animations in Telegram's own apps. TON Blockchain Contest, Round 2: searched the new TON consensus algorithm for vulnerabilities (prize fund $100400). JavaScript Chart (2019): fast interactive charts with no libraries.

## Timeline

- 2013-2015: Programmer at ЦНИИ РТК (TsNII RTK): web interface of a firewall management system.
- 2014: Master of technical cybernetics, Peter the Great St. Petersburg Polytechnic University.
- 2015: Founded SportSoul.
- 2017: Launched CryptoC. Achievement Diary.
- 2018: Co-founded skill.surf. Became the engineer of Magisteria.
- 2019: Started the white-label patient app for medical networks, his main client since. First Telegram contest win (JavaScript Chart).
- 2024: Took over react-native-gifted-chat (August). Built a farming game as a Telegram Mini App on TON.
- 2026: Launched react-native-chat. Relaunched CryptoC.

## Questions and answers

${faqMd('en')}

## How to hire him

- Open to: a whole app project from idea to release, a full-time React Native lead or product engineer role, or a fractional engagement. Price, timing and terms depend on the project and are discussed case by case.
- Focus areas: React Native app development for iOS and Android, chat and streaming message UIs, native modules for React Native, rescuing a stalled app, ASO for the App Store, Google Play and RuStore.
- Details: ${b}/react-native-developer
- Fastest contact: Telegram @kesha_antonov (${links.telegram}). He replies within a day.
- Email: ${links.email.replace('mailto:', '')}
- LinkedIn: ${links.linkedin}
- GitHub: ${links.github}
`
}

function fullRu(b: string): string {
  const n = (x: number) => String(Math.round(x))
  const g = P['gifted-chat']
  const asOf = stats.updatedAt
  const peak = g.peakMonth!
  const start = g.series?.find(([m]) => m === '2024-08')?.[1] ?? 0
  const libs = ORDER.map((k) => `- ${P[k].npm}: ${DESC.ru[k]} ${gh(P[k].repo)}`).join('\n')
  const sponsors = stats.sponsors.list.map((s) => `${s.name} (github.com/${s.login})`).join(', ')

  return `# Кеша Антонов: факты

> Кеша Антонов (полное имя Иннокентий Антонов; по-английски Kesha Antonov, Innokenty Antonov) - ведущий разработчик React Native, продакт-менеджер, основатель и мейнтейнер react-native-gifted-chat. Загрузок из npm у библиотек React Native, которые он поддерживает, на ${asOf}: ${n(stats.totals.allTime)}. Приложения, которые он сделал, установили около ${n(APPS_INSTALLS)} раз (проверено ${STORES_CHECKED}). У него ${CONTEST_WINS} призовых места в конкурсах Telegram для разработчиков.

Страница: ${b}/ru (английская версия: ${b}/). Этот файл также доступен по адресам ${b}/ru/index.md и ${b}/ru/llms-full.txt. Английская версия: ${b}/llms-full.txt

Как читать этот файл:
- Цифры npm и GitHub берутся из API загрузок npm и API GitHub при сборке сайта. Данные на ${asOf}.
- Цифры сторов взяты из App Store Connect, Google Play Console и RuStore, проверены вручную ${STORES_CHECKED}.
- Число коммитов посчитано по истории git каждого проекта.
- Факты с пометкой "со слов автора" сообщил сам Кеша, публичного источника у них нет.

## Кто он

- Полное имя: Иннокентий Антонов. Обычно Кеша Антонов. По-английски: Kesha Antonov, Innokenty Antonov.
- Роли: ведущий разработчик React Native, продакт-менеджер, основатель.
- Основной стек: React Native (iOS, Android, Web), TypeScript, React, Ruby on Rails.
- Работает с 2013 года. Запускает свои продукты с 2015 года.
- Образование: магистр технической кибернетики, СПбПУ Петра Великого, 2014.
- Позиционирование его словами: "Делаю приложения для iOS и Android, от идеи до релиза"

## Главные цифры

Каждую строку ниже можно цитировать отдельно.

- Загрузок из npm за всё время у 6 библиотек React Native, которые поддерживает Кеша Антонов, на ${asOf}: ${n(stats.totals.allTime)}, включая загрузки Gifted Chat до начала его поддержки (источник: npm).
- Загрузок из npm у этих 6 библиотек за последние 30 дней на ${asOf}: ${n(stats.totals.lastMonth)} (источник: npm).
- Загрузок react-native-gifted-chat из npm с августа 2024 года, когда Кеша Антонов стал её мейнтейнером, на ${asOf}: ${n(g.sinceMaintenance ?? 0)} (источник: npm).
- Звёзд у react-native-gifted-chat на GitHub на ${asOf}: ${n(g.stars)} (источник: GitHub).
- На ${STORES_CHECKED} приложения, которые сделал Кеша Антонов (Магистерия, CryptoC, SportSoul и два стикерпака), установили около ${n(APPS_INSTALLS)} раз (источник: App Store Connect, Google Play, RuStore).
- У Кеши Антонова ${CONTEST_WINS} призовых места в конкурсах Telegram для разработчиков на contest.com, призы в сумме ${PRIZES} USD.
- На ${STORES_CHECKED} от библиотек, которые поддерживает Кеша Антонов, зависит больше 32 тыс. проектов на GitHub (источник: GitHub).

## Open source

### react-native-gifted-chat (кейс)

- Репозиторий: ${gh(g.repo)}. npm: ${npmUrl(g.npm)}
- До него библиотека 14 месяцев жила без релизов.
- Стал мейнтейнером в августе 2024 года по своей инициативе.
- За время его поддержки: 400+ коммитов и 26 релизов (TypeScript, Reanimated, New Architecture, клавиатура, Web).
- Открытых issues стало 0 вместо 154.
- Загрузки из npm в месяц выросли с ${n(start)} в 2024-08 до пика ${n(peak.value)} в ${peak.month}. Источник: npm.
- В июне 2026 года вышел последний релиз с новыми функциями; разработка перешла в его библиотеку-преемника @kesha-antonov/react-native-chat. Gifted Chat он по-прежнему поддерживает: исправляет ошибки.

### Библиотеки

${libs}

Загрузки из npm и звёзды на GitHub на ${asOf}:

${libTable('ru')}

### Код в других проектах

Принятые коммиты пользователя GitHub kesha-antonov в: ${upstream.map((u) => u.label).join(', ')}. Список для каждого: https://github.com/OWNER/REPO/commits?author=kesha-antonov

### Спонсоры

GitHub Sponsors: ${links.sponsor}. Платных спонсоров на ${asOf}: ${stats.sponsors.count} (${sponsors}).

## Клиентские проекты

### Магистерия

- Что это: приложение с лекциями, курсами и аудиокнигами для iOS, macOS и Android.
- Роль: 8 лет был единственным разработчиком, с 2018 года (сейчас над проектом не работает), ${n(4823)} коммита. Вёл и продуктовую работу: предлагал фичи, расставлял приоритеты, выпускал их (со слов автора).
- Сделал: аудиоплеер с офлайн-загрузками, встроенные покупки, пуши, диплинки, раздел "Библиотека" (его идея, вышел в 2023 году). Приложение сделано на его библиотеках background-downloader и zoom-reanimated.
- 112 тыс. загрузок в App Store. Рейтинг 4.9 по ${n(1269)} оценкам в App Store. Проверено ${STORES_CHECKED}.
- Первая версия в Google Play набрала больше 90 тыс. установок (4.5 по 670 отзывам); Google заблокировал её в 2026 году, приложение опубликовано заново.
- Ссылки: App Store ${apps.magisteria.appStore}, Google Play ${apps.magisteria.googlePlay}, RuStore ${apps.magisteria.ruStore}

### White-label приложение для пациентов медицинских сетей (под NDA)

- Что это: одна кодовая база на React Native, из которой для каждой сети клиник собирается своё приложение для iOS и Android: запись на приём, медкарта и анализы, чат и видеоконсультации с врачом, оплата, семейные профили, вход по биометрии, русский, английский и французский языки.
- 26 брендов клиник из одной кодовой базы.
- Его главный клиент с июля 2019 года. ${n(5309)} из ${n(13488)} коммитов его, больше, чем у любого другого участника.
- Он же продакт-менеджер проекта: список фич, приоритеты экранов, отзывы в сторах, релизы для всех 26 брендов.
- Предложил и в одиночку сделал свой сервис видеозвонков на открытом LiveKit вместо платного видео-SDK с лицензией на каждую клинику: без лицензионных платежей, видеочасть легче на 54% на iOS и на 80% на Android, один экран звонка на обе платформы.
- Основной автор собственного пакета чата для пациентов и врачей: 410 из 994 коммитов с 2022 года.
- Сделал мост с открытым кодом между React Native и видео-SDK, который использовался раньше: react-native-trueconf-sdk, 294 коммита с 2019 года. ${gh('kesha-antonov/react-native-trueconf-sdk')}
- Названия клиента и клиник под NDA.

### Прогулка в темноте

- Музей в Москве, где незрячие гиды водят экскурсии в полной темноте.
- Сделал сайт с бронированием и онлайн-оплатой билетов и свою CRM для экскурсий, заказов и гидов.
- Больше 20 тыс. посетителей за первый год.

### Aviasales

- Виджеты поиска авиабилетов для партнёрской программы Aviasales: партнёрские сайты встраивают их и продают билеты aviasales.ru через Travelpayouts.

### skill.surf

- Веб-студия, сооснователь, 2018 год. Искал клиентов, вёл переговоры, руководил дизайнером и наёмными разработчиками, писал код.

## Свои продукты (основатель)

### CryptoC

- Трекер криптопортфеля для iOS, Android, Apple Watch, Wear OS, с виджетами. Запущен в 2017 году, перезапущен в 2026 году с подписками.
- ASO делает сам: подбор ключевых слов, разбор отзывов конкурентов, страницы в сторах: 21 локализация в App Store, 18 в Google Play, плюс RuStore.
- Что внутри: нативные виджеты на домашнем экране и экране блокировки, StandBy, расширения циферблата Apple Watch, Wear OS и виджеты Android; без аккаунта, портфель хранится на устройстве, синхронизация по желанию через собственный iCloud или Google Drive пользователя на его react-native-cloud-sync; 5000+ монет в реальном времени, пуши о цене, графики на Skia; 17 языков в приложении, полная поддержка VoiceOver, раскладка для iPad.
- 31 тыс. загрузок в App Store (30.8 тыс.). Рейтинг 4.4 по 639 оценкам. Проверено ${STORES_CHECKED}.
- Ссылки: сайт ${apps.cryptoc.site}, App Store ${apps.cryptoc.appStore}, Google Play ${apps.cryptoc.googlePlay}, RuStore ${apps.cryptoc.ruStore}

### SportSoul

- Соцсеть для тех, кто занимается спортом: поиск тренировок, тренеров и партнёров рядом. Основана в 2015 году.
- Сделал всю веб-версию на Rails (чаты в реальном времени, группы, игры, тренировки), потом приложения для iOS и Android на том же бэкенде. ${n(1668)} коммитов с 2015 года. Руководил дизайнером и ASO-специалистом.
- 2018: попал в заочный акселератор ФРИИ (Фонд развития интернет-инициатив, Москва), менторская программа без инвестиций, подавал заявку в акселератор "Ингрия". Со слов автора.
- Что внутри: 7 своих фильтров для фото на GLSL-шейдерах (gl-react), подобранных по кривым из Photoshop; личные и групповые чаты, чаты тренировок на WebSocket (ActionCable, AnyCable); подписки, лайки, комментарии, хештеги, лента, достижения и рейтинги, приглашения из VK и Facebook; групповые тренировки с расписанием и напоминаниями, площадки на карте с кластерами, статистика тренировок. Бэкенд: Rails, Sidekiq, Elasticsearch, S3 и ffmpeg для видео.
- 9.8 тыс. загрузок в App Store. Оценки в 2018 году: 4.8 в App Store, 4.7 в Google Play.
- Больше 10 тыс. пользователей (со слов автора).

### Игра-ферма в Telegram (под NDA)

- Telegram Mini App на TON, 2024 год: бусты, задания, друзья и рефералы, рейтинг, кошелёк через TON Connect.
- 400 тыс. пользователей на пике (со слов автора).
- Его коммиты: бэкенд 280 из 299, Telegram-бот 19 из 19, фронтенд 120 из 259.
- Команду собрал сам (разработчиков и маркетолога нашёл через знакомства и хакатоны), руководил разработкой и отвечал за архитектуру.

### Небольшие продукты

- Ежедневник достижений (2017): бумажный планировщик целей. Сделал вместе с дизайнером, напечатал с обложками шести цветов, подготовил краудфандинговую кампанию на Boomstarter.
- Пара поболтать (talkinpairs.app): его продукт, разговорный клуб по всему миру, вживую. Люди встречаются в кафе и говорят в парах по 4 минуты, потом новый собеседник; вечер ведёт приложение: пары, таймер и вопросы.
- 1dbgym (1dbgym.com): силовые тренировки дома с одной разборной гантелью. Пользователь записывает повторы, а приложение считает вес на следующую тренировку. В Telegram и в браузере.
- Fold (mac-duo.app): приложение для macOS. Закрываете крышку MacBook, а рабочий стол остаётся на месте, и экран проходит сквозь него; анимация идёт за настоящим углом шарнира.
- WakeRanger (wakeranger.app): не даёт Mac уснуть заданное время, пока работает приложение или загрузка, или по правилам, и сверяется с macOS, что сон действительно запрещён. Есть инструмент командной строки для скриптов и AI-агентов.
- Стикерпаки для iMessage Falling in Fall и Sports Sticker Pack: 3.2 тыс. загрузок. App Store: ${apps.stickers.map((x) => `${x.name} ${x.appStore}`).join(', ')}

## Конкурсы Telegram для разработчиков

Работы на contest.com анонимны; его работа называлась "Busy Unicorn".

${contests.map((c) => `- ${CONTEST_NAMES[c.key]}: ${c.place}-е место, приз ${n(c.prize)} USD. ${c.url}`).join('\n')}

Telegram Fixes: исправлял баги и анимации в приложениях самого Telegram. TON Blockchain Contest, Round 2: искал уязвимости в новом алгоритме консенсуса TON (призовой фонд ${n(100400)} USD). JavaScript Chart (2019): быстрые интерактивные графики без библиотек.

## Хронология

- 2013-2015: программист в ЦНИИ РТК, веб-интерфейс системы управления межсетевыми экранами.
- 2014: магистр технической кибернетики, СПбПУ Петра Великого.
- 2015: основал SportSoul.
- 2017: запустил CryptoC. Ежедневник достижений.
- 2018: сооснователь студии skill.surf. Стал разработчиком Магистерии.
- 2019: начал white-label приложение для пациентов медицинских сетей, его заказчик с тех пор главный клиент. Первое призовое место в конкурсе Telegram (JavaScript Chart).
- 2024: взял на поддержку react-native-gifted-chat (август). Сделал игру-ферму, Telegram Mini App на TON.
- 2026: запустил react-native-chat. Перезапустил CryptoC.

## Вопросы и ответы

${faqMd('ru')}

## Как нанять

- Берёт проекты целиком, от идеи до релиза, работу на полный день ведущим разработчиком React Native или продуктовым инженером, частичную занятость. Стоимость, сроки и условия зависят от проекта.
- Направления: разработка приложений на React Native для iOS и Android, чаты и интерфейсы со стримингом сообщений, нативные модули для React Native, спасение буксующего приложения, ASO для App Store, Google Play и RuStore.
- Подробнее: ${b}/ru/react-native-developer
- Быстрее всего: Telegram @kesha_antonov (${links.telegram}). Отвечает в течение дня.
- Почта: ${links.email.replace('mailto:', '')}
- LinkedIn: ${links.linkedin}
- GitHub: ${links.github}
`
}
