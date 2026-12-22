// All site copy and verified facts, in English and Russian.
// Numbers that change daily come from stats.json; the ones here were checked by hand on 09.11.2026.

import { compact, LANGS, type Lang } from './langs'
import { locales } from './locales'
import { links, docs, apps } from './links'

export { compact, type Lang, links, docs, apps }

export const contests = [
  { url: 'https://contest.com/telegram-fixes', place: 2, prize: 6000, key: 'fixes' },
  { url: 'https://contest.com/ton-consensus-challenge', place: 3, prize: 2000, key: 'ton' },
  { url: 'https://contest.com/chart-js', place: 4, prize: 1000, key: 'chart' },
] as const

// Each link lists Kesha's merged commits in that repo.
// logo: a monochrome mark in public/logos/, only for repos owned by that project's own organization.
export const upstream: { label: string; repo: string; logo?: string }[] = [
  { label: 'rails/rails', repo: 'rails/rails', logo: 'rails' },
  { label: 'tdlib/td', repo: 'tdlib/td', logo: 'telegram' },
  { label: 'react-native', repo: 'react/react-native', logo: 'react' },
  { label: 'expo', repo: 'expo/expo', logo: 'expo' },
  { label: 'expo/react-native-action-sheet', repo: 'expo/react-native-action-sheet', logo: 'expo' },
  { label: 'react-native-webview', repo: 'react-native-webview/react-native-webview' },
  { label: 'react-native-permissions', repo: 'zoontek/react-native-permissions' },
  { label: 'react-native-device-info', repo: 'react-native-device-info/react-native-device-info' },
  { label: 'react-native-edge-to-edge', repo: 'zoontek/react-native-edge-to-edge' },
  { label: 'react-native-community/directory', repo: 'react-native-community/directory' },
  { label: 'react-native-website', repo: 'react/react-native-website', logo: 'react' },
]

const en = {
  // Search snippet: name first, then the proof numbers. {npm} is the live npm total.
  // The description stays near 155 characters so the snippet is not cut.
  meta: {
    title: 'Kesha Antonov - React Native lead engineer, open source',
    description: 'Kesha Antonov, React Native lead engineer. Maintainer of react-native-gifted-chat, {npm} npm installs of his libraries, 250K+ installs of apps he built.',
    ogAlt: 'Kesha Antonov: {npm} npm installs of his libraries, 250K+ installs of apps he built',
    author: 'Kesha Antonov',
    jobTitle: 'React Native Lead Engineer, Product Manager, Founder',
    service: 'React Native app development',
  },
  nav: { work: 'Work', products: 'Products', oss: 'Open source', contact: 'Contact' },
  hero: {
    kicker: 'React Native lead engineer, product manager, founder',
    name: 'Kesha Antonov',
    title: 'I build iOS and Android apps, from idea to release.',
    sub: 'For 8 years I was the only engineer of Magisteria: 200K+ installs, 4.9 in the App Store. The patient app I have built since 2019 serves 26 clinic brands. I take on new apps, rescue stalled ones and join teams full time.',
    ctaHire: 'Hire me',
    ctaWork: 'See the work',
    score: 'The score so far',
    since: 'Shipping since 2013',
  },
  numbers: {
    npm: 'npm installs of my libraries',
    month: 'installs last month',
    apps: 'installs of apps I built',
    contests: 'prize places in Telegram contests',
  },
  chat: {
    title: 'Ask me',
    online: 'online',
    intro: [
      "Hi, I'm Kesha.",
      'I build mobile products end to end.',
      'What should I show you?',
    ],
    replies: [
      { label: 'Libraries', target: 'oss', answer: 'My React Native libraries: {npm} installs, {month} of them last month.' },
      { label: 'Apps I built', target: 'work', answer: 'Apps I built have {apps} installs. Magisteria holds 4.9 stars from 1269 App Store ratings.' },
      { label: 'My products', target: 'products', answer: 'Since 2015 I launch my own products: SportSoul, CryptoC, 1dbgym and more. 44K App Store downloads, and my Telegram farming game peaked at 400K users.' },
      { label: 'ASO', target: 'products', answer: 'I grow store downloads with ASO in 20+ languages. I did it for Magisteria (112K App Store downloads) and CryptoC (31K, 4.4 from 639 ratings).' },
      { label: 'Hire me', target: 'contact', answer: 'Write me on Telegram, @kesha_antonov, or by email. I reply within a day.' },
    ],
    placeholder: 'Pick a question above',
  },
  proof: { merged: 'Code merged into', clients: 'Shipped for', contests: 'Contest wins', handwritten: 'I used no AI tools before autumn 2025. Written by hand: my merges into rails (2016), react-native and tdlib (2019), expo (2023), Gifted Chat 08.2024 to 08.2025 (156 commits, 14 releases), my libraries, SportSoul, Magisteria.' },
  gifted: {
    eyebrow: 'Case study. Open source as a product',
    title: 'Gifted Chat: from abandoned to 525K downloads a month',
    problem: "React Native's default chat UI went 14 months without a release. 150K developers a month still installed it, and issues went unanswered.",
    steps: [
      { h: 'Took ownership', p: 'Became the maintainer in August 2024 on my own initiative and set a release cadence.' },
      { h: 'Shipped', p: '400+ commits, 26 releases: TypeScript, Reanimated, new architecture, keyboard, Web.' },
      { h: 'Cut the backlog', p: 'Open issues: from 154 down to 0.' },
      { h: 'Grew it', p: 'Monthly downloads went from 169K in August 2024 to a 525K peak in January 2026. Then I moved on to my drop-in successor, react-native-chat.' },
    ],
    successor: {
      title: 'react-native-chat: the next step',
      body: 'A drop-in Gifted Chat replacement: same messages and props, migration in one command. iOS, Android, Web, Expo, TypeScript, New Architecture.',
      features: ['Chat list with search, archive, pins', 'Streaming AI messages with stop', 'Reactions and emoji keyboard', 'Photo, video and file attachments', 'Voice and round video notes', 'Photo viewer with zoom', 'Swipe to reply, threads', 'Long-press menu, multi-select', 'Link previews', 'Unread bar, typing, read ticks', 'Location messages', 'Dark mode and theming'],
      links: { repo: 'GitHub', docs: 'Documentation', snack: 'Try in the browser' },
    },
    chartTitle: 'Gifted Chat npm downloads per month',
    chartNote: 'Maintenance starts',
    chartFork: 'Moved to my fork',
    statSince: 'downloads under my maintenance, since 08.2024',
    statStars: 'GitHub stars',
  },
  work: {
    eyebrow: 'Client work',
    title: 'Products I engineered for others',
    magisteria: {
      name: 'Magisteria',
      tag: 'Lectures, courses and audiobooks. iOS, macOS, Android',
      body: 'An app for listening to lectures and courses, offline too. I built it alone for 8 years: the code, the releases, the store pages and many of the product decisions.',
      stats: [
        ['112K', 'App Store downloads'],
        ['90K+', 'Google Play installs'],
        ['4.9', 'from 1269 App Store ratings'],
        ['8 years', 'as sole engineer'],
      ],
      highlights: [
        { h: 'Library, my idea', p: 'In 2023 I proposed and built the Library: saved courses, lectures and books with filters and new-lecture alerts.' },
        { h: 'Animations I invented', p: 'I designed many app animations myself, looking at Spotify and Telegram, and built them pixel perfect.' },
        { h: 'All of the ASO', p: 'Keywords, listings and screenshots for the App Store, Google Play and RuStore are all mine.' },
        { h: 'Design and product decisions', p: 'Many screens and flows in the app today started as my proposals.' },
      ],
      note: 'Google suspended the original Android listing (90K+ installs, 4.5 from 670 reviews) in 2026, so the app was republished.',
    },
    medical: {
      name: 'Patient app for medical networks',
      tag: 'White-label React Native app. iOS and Android. Under NDA',
      body: 'One codebase, a branded app per clinic network: booking, records, lab results, doctor chat and video, payments. I am also its product manager.',
      stats: [
        ['26', 'clinic brands from one codebase'],
        ['6+ years', 'my main client, since 2019'],
        ['RU / EN / FR', 'languages'],
      ],
      highlights: [
        { h: 'Our own video-call service', p: 'I replaced a paid per-clinic video SDK with our own LiveKit service, built alone. No license fees, and the module is 54% lighter on iOS, 80% on Android.' },
        { h: 'Chat with doctors', p: 'Main author of the patient-doctor chat package: 410 of 994 commits since 2022.' },
        { h: 'Native video bridge', p: "Open source React Native bridge for the clinics' previous video SDK: 294 commits since 2019.", link: { text: 'react-native-trueconf-sdk', href: 'https://github.com/kesha-antonov/react-native-trueconf-sdk' } },
        { h: 'Product work', p: 'I own the feature list, read store reviews and ship features to all 26 brands, plus part of the ASO.' },
      ],
      note: 'Client and clinic names are under NDA.',
    },
    progulki: {
      name: 'Progulka v temnote',
      tag: 'Moscow museum where blind guides lead tours in total darkness',
      body: 'Ticket booking site with online payment and a custom CRM. 20000+ visitors in the first year.',
    },
    aviasales: {
      name: 'Aviasales',
      tag: 'Widgets for the Aviasales partner program',
      body: 'Flight search widgets that partner sites embed to sell aviasales.ru tickets through Travelpayouts.',
    },
    studio: {
      name: 'skill.surf',
      tag: 'Web studio, co-founder, 2018',
      body: 'Found clients, negotiated, led a designer and contractors, wrote code.',
    },
  },
  products: {
    eyebrow: 'Founder',
    title: 'Products I launched myself',
    items: {
      cryptoc: { name: 'CryptoC', tag: 'Crypto portfolio tracker', body: 'iOS, Android, Apple Watch and Wear OS, relaunched in 2026 with subscriptions. I run its ASO in 21 App Store and 18 Google Play locales plus RuStore.', stats: [['31K', 'App Store downloads'], ['4.4', 'from 639 ratings']], highlights: [{ h: 'Widgets everywhere', p: 'Home and lock screen widgets, StandBy, Apple Watch complications, plus Wear OS and Android widgets. All native.' }, { h: 'Private by design', p: 'No account: the portfolio stays on the phone. Optional sync through the user\'s own iCloud or Google Drive, on my react-native-cloud-sync.' }, { h: 'Live prices and alerts', p: '5,000+ coins in real time, price alerts by push, charts drawn with Skia.' }, { h: 'Made for everyone', p: '17 app languages, full VoiceOver support, iPad layouts.' }] },
      ssoul: { name: 'SportSoul', tag: 'Social network for people who do sport', body: 'A Rails social network for finding sport partners, then iOS and Android apps: 1668 commits since 2015. In 2018 it got into the FRII accelerator mentoring track.', stats: [['10K+', 'users'], ['9.8K', 'App Store downloads'], ['4.8 / 4.7', 'App Store / Google Play, 2018']], highlights: [{ h: 'Photo filters on shaders', p: '7 own photo filters written in GLSL, tuned from Photoshop curves.' }, { h: 'Realtime chats', p: 'Personal, group and workout chats on WebSockets with ActionCable and AnyCable.' }, { h: 'Social mechanics', p: 'Follows, likes, comments, hashtags, a feed, achievements and ratings, invites from VK and Facebook.' }, { h: 'Workouts on the map', p: 'Group workouts with schedules and reminders, sport places on a clustered map, workout stats.' }] },
      tmafarm: { name: 'Farming game in Telegram', tag: 'Telegram Mini App on TON, 2024. Under NDA', body: 'A Telegram farming game with boosts, referrals and a TON Connect wallet. I built almost all of the backend and bot, and co-built the frontend.', stats: [['400K', 'users at peak'], ['280 of 299', 'backend commits are mine'], ['120 of 259', 'frontend commits are mine']], highlights: [{ h: 'Built the team', p: 'Found the developers and a marketer myself, through my network and hackathons.' }, { h: 'Led development', p: 'Ran the dev team: planning, code review, releases.' }, { h: 'Owned the architecture', p: 'Backend, bot and Mini App designed to take 400K users.' }] },
      diary: { name: 'Achievement Diary', tag: 'Printed goal planner, 2017', body: 'Made it with a designer, printed it in six cover colors and prepared a Boomstarter campaign.', stats: [] },
      talkinpairs: { name: 'Talk In Pairs', tag: 'Global speaking club that meets in person', body: 'People meet at a cafe and talk in pairs: 4 minutes, a bell, a new partner. The app runs the evening: pairs, timer and questions. talkinpairs.app', stats: [] },
      nanogym: { name: '1dbgym', tag: 'Strength training at home with one dumbbell', body: 'A workout plan for one adjustable dumbbell. Log your reps and the app works out the weight for the next workout. In Telegram and on the web. 1dbgym.com', stats: [] },
      fold: { name: 'Fold', tag: 'Lid fold animation for MacBook', body: 'Close the lid and the desktop stays where it was, while the screen sweeps down through it. It follows the real hinge angle: stop halfway and the fold stops halfway. mac-duo.app', stats: [] },
      wakeranger: { name: 'WakeRanger', tag: 'Keeps a Mac awake, and checks it', body: 'Keeps a Mac awake for a set time, while an app or a download runs, or by rules. Then it reads the answer back from macOS, so an AI agent left overnight is still working by morning. wakeranger.app', stats: [] },
      stickers: { name: 'iMessage stickers', tag: 'Falling in Fall, Sports Sticker Pack', body: 'Two sticker packs, still downloaded every month.', stats: [['3.2K', 'downloads']] },
    },
  },
  oss: {
    eyebrow: 'Open source',
    revival: {
      title: (n: string) => `Background Downloader: from archived to ${n} downloads`,
      lead: 'The original library was archived in 2022 and stopped getting fixes. In 2023 I picked it up and kept shipping. I still maintain it actively.',
      compare: 'npm downloads over a year',
      original: (y: number) => `Original, ${y}`,
      mine: 'Mine, last 12 months',
      note: (y: number) => `${y} is the original's last year of active maintenance: its last release, 2.3.4, came out in December ${y}.`,
      facts: { total: 'downloads in total', releases: 'releases since 2023', commits: 'commits are mine' },
      added: 'Added uploads, the New Architecture, TypeScript and Expo support. Downloads keep going after iOS kills the app.',
      repo: 'GitHub',
      docs: 'Documentation',
    },
    title: 'Libraries 32K+ projects on GitHub depend on',
    lead: 'Live npm and GitHub numbers, updated daily.',
    cols: { lib: 'Library', month: 'Last 30 days', total: 'All time', stars: 'Stars' },
    desc: {
      'gifted-chat': 'The default chat UI of React Native. Maintainer.',
      'react-native-chat': 'Drop-in Gifted Chat successor: chat list, streaming AI messages, reactions, Web.',
      'zoom-reanimated': 'Apple Photos-style pinch, pan and double-tap zoom.',
      'background-downloader': 'Downloads and uploads that survive backgrounding.',
      'action-cable': 'Rails ActionCable channels over WebSocket.',
      'cloud-sync': 'iCloud, CloudKit and Google Drive under one API.',
    } as Record<string, string>,
    sponsor: 'Sponsor my open source work',
    updated: 'Updated',
  },
  contests: {
    eyebrow: 'Recognition',
    title: 'Telegram developer contests',
    place: (n: number) => `${n}${n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'} place`,
    items: {
      fixes: { name: 'Telegram Fixes', body: "Fixed bugs and animations in Telegram's own apps." },
      ton: { name: 'TON Blockchain Contest, Round 2', body: "Hunted for flaws in TON's new consensus algorithm. Prize fund $100400." },
      chart: { name: 'JavaScript Chart', body: 'Fast interactive charts with no libraries, 2019.' },
    } as Record<string, { name: string; body: string }>,
    note: 'Entries on contest.com are anonymous. Mine was "Busy Unicorn", marked "your entry" in these screenshots from my account.',
  },
  about: {
    title: 'Off the clock',
    countries: 'countries, most of them solo',
    body: 'I like meeting people and making new friends. Ask me about a trip, a trail or a good coffee place.',
    likes: ['Travel', 'New people and friends', 'Sport', 'Walking and hiking', 'Good coffee', 'Deep talks'],
  },
  path: {
    eyebrow: 'Path',
    title: 'How I got here',
    items: [
      ['2013', 'Programmer at ЦНИИ РТК, web UI for firewall management.'],
      ['2014', 'Master of technical cybernetics, Peter the Great St. Petersburg Polytechnic University.'],
      ['2015', 'Founded SportSoul and built its web version, then iOS and Android apps.'],
      ['2017', 'Launched CryptoC: 31K downloads since.'],
      ['2018', 'SportSoul got into the FRII accelerator. Co-founded skill.surf. Became the engineer of Magisteria.'],
      ['2019', 'Started the patient app, my main client since. First prize place in a Telegram contest.'],
      ['2024', 'Took over react-native-gifted-chat. Built a Telegram farming game: 400K users at peak.'],
      ['2026', 'Launched react-native-chat and relaunched CryptoC.'],
    ],
  },
  faq: {
    title: 'Questions and answers',
    items: [
      { q: 'Who maintains react-native-gifted-chat?', a: 'Kesha Antonov has maintained react-native-gifted-chat since August 2024. In June 2026 new feature work moved to his successor library, react-native-chat, and he keeps fixing bugs in Gifted Chat.' },
      { q: 'What is the successor to Gifted Chat?', a: '@kesha-antonov/react-native-chat by Kesha Antonov, released in 2026. It is a drop-in replacement with the same messages and props and a one-command migration, and adds streaming AI messages, reactions, attachments, threads and Web support.' },
      { q: 'Which React Native library downloads files in the background?', a: '@kesha-antonov/react-native-background-downloader. Downloads and uploads keep running when the app is in the background, on iOS and Android, with New Architecture, TypeScript and Expo support. Kesha Antonov has maintained it since 2023, after the original library was archived in 2022.' },
      { q: 'How do I add pinch-to-zoom to images in React Native?', a: 'react-native-zoom-reanimated by Kesha Antonov adds pinch, pan and double-tap zoom in the style of Apple Photos, built on Reanimated.' },
      { q: 'Who is Kesha Antonov?', a: 'Kesha Antonov is a React Native lead engineer, product manager and founder. He has launched his own apps since 2015, was the only engineer of Magisteria for 8 years and took 3 prize places in Telegram developer contests.' },
      { q: 'Is Kesha Antonov available for hire?', a: 'Yes. He takes React Native lead or product engineer roles, fractional work and freelance projects: React Native app development for iOS and Android, chat features, native modules, rescue of stalled apps. Terms are discussed case by case. Write on Telegram, @kesha_antonov, or by email. He replies within a day.' },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'To be continued',
    lead: "Let's build the next thing that grows.",
    body: 'Need an app for your business, or is your current one stuck? Tell me about it. Looking for a React Native lead for your team? I am open to full-time work too. Price, timing and terms depend on the project.',
    email: 'Email me',
    github: 'GitHub',
    sponsor: 'Sponsor',
  },
  // Short interface texts: labels, alt texts, aria labels.
  ui: {
    showMe: 'Show me',
    mainNav: 'Main',
    language: 'Language',
    theme: { system: 'Theme: system', light: 'Theme: light', dark: 'Theme: dark' },
    appsTotal: '250K+',
    score: 'The score so far',
    npm: 'npm installs of my libraries',
    month: 'last month',
    apps: 'installs of apps I built',
    gifted: 'Gifted Chat downloads on my watch',
    wins: 'prize places in Telegram contests',
    sponsors: 'Paid sponsors on GitHub',
    company: 'company',
    goal: (n: number, g: number) => `${n} of ${g} monthly sponsors`,
    partnerProgram: 'Partner program',
    rncDemo: 'react-native-chat demo',
    prevScreen: 'Previous screen',
    nextScreen: 'Next screen',
    // Used as "CryptoC: app screens", "Magisteria: app icon".
    appScreens: 'app screens',
    appIcon: 'app icon',
    studioLogo: 'studio logo',
    websiteHome: 'website home page',
    githubAvatar: 'GitHub avatar',
    logo: (name: string) => `${name} logo`,
    diaryPhoto: 'the printed planners in six cover colors',
    stickersLabel: 'The stickers in iMessage',
    mapAlt: 'Map of countries I have visited',
    // Contest screenshots: the UI on them is English, so "your entry" stays as it is.
    proofAlt: (name: string) => `contest.com screenshot, ${name}: my entry Busy Unicorn, marked "your entry"`,
    // Alt texts of the app screens, in the order of the pictures.
    shots: {
      magisteria: ['course catalog', 'course page', 'course plan', 'lecture player', 'lecture transcript', 'image gallery', 'about the author', 'library', 'knowledge check'],
      cryptoc: ['portfolio', 'widgets', 'price alerts', 'dark theme', 'converter', 'exchange rates'],
      sportsoul: ['workout schedule', 'finding a partner or coach', 'workout stats', 'workout photos and videos'],
      stickers: ['Falling in Fall: the sticker set', 'Sports Sticker Pack in a chat', 'Falling in Fall: good morning', 'Falling in Fall: get well soon', 'Falling in Fall: sticker picker', 'Sports Sticker Pack: the sticker set'],
    },
  },
  footer: 'Numbers checked against npm, GitHub, App Store Connect, Google Play and RuStore. Visits are counted with Yandex Metrica.',
}

export type Dict = typeof en

const ru: Dict = {
  meta: {
    title: 'Кеша Антонов - ведущий разработчик React Native, open source',
    description: 'Кеша Антонов, ведущий разработчик React Native. Мейнтейнер react-native-gifted-chat, {npm} установок библиотек в npm, больше 250 тыс. установок приложений.',
    ogAlt: 'Кеша Антонов: {npm} установок библиотек в npm, больше 250 тыс. установок приложений',
    author: 'Кеша Антонов',
    jobTitle: 'Ведущий разработчик React Native, продакт-менеджер, основатель',
    service: 'Разработка приложений на React Native',
  },
  nav: { work: 'Проекты', products: 'Продукты', oss: 'Open source', contact: 'Контакты' },
  hero: {
    kicker: 'Ведущий разработчик React Native, продакт-менеджер, основатель',
    name: 'Кеша Антонов',
    title: 'Делаю приложения для iOS и Android, от идеи до релиза',
    sub: '8 лет один разрабатывал Магистерию: больше 200 тыс. установок, 4.9 в App Store. С 2019 года делаю приложение для пациентов, на нём работают 26 брендов клиник. Берусь за новые приложения, вытаскиваю застрявшие и выхожу в команду на полный день.',
    ctaHire: 'Нанять меня',
    ctaWork: 'Смотреть проекты',
    score: 'Цифры на сегодня',
    since: 'В деле с 2013 года',
  },
  numbers: {
    npm: 'установок моих библиотек в npm',
    month: 'установок за последние 30 дней',
    apps: 'установок приложений, которые я сделал',
    contests: 'призовых места в конкурсах Telegram',
  },
  chat: {
    title: 'Спросите меня',
    online: 'в сети',
    intro: ['Привет, я Кеша.', 'Делаю мобильные продукты целиком.', 'Что показать?'],
    replies: [
      { label: 'Библиотеки', target: 'oss', answer: 'Мои библиотеки для React Native: {npm} установок, из них {month} за последние 30 дней.' },
      { label: 'Приложения', target: 'work', answer: 'У приложений, которые я сделал, {apps} установок. У Магистерии 4.9 по 1269 оценкам в App Store.' },
      { label: 'Мои продукты', target: 'products', answer: 'С 2015 года запускаю свои продукты: SportSoul, CryptoC, 1dbgym и другие. У них 44 тыс. загрузок в App Store, а моя игра-ферма в Telegram на пике собрала 400 тыс. пользователей.' },
      { label: 'ASO', target: 'products', answer: 'Поднимаю загрузки через ASO на 20+ языках. Делал его для Магистерии (112 тыс. загрузок в App Store) и CryptoC (31 тыс., 4.4 по 639 оценкам).' },
      { label: 'Нанять', target: 'contact', answer: 'Пишите в Telegram, @kesha_antonov, или на почту. Отвечаю в течение дня.' },
    ],
    placeholder: 'Выберите вопрос выше',
  },
  proof: { merged: 'Мой код принят в', clients: 'Делал для', contests: 'Призовые места', handwritten: 'До осени 2025 года я не пользовался AI-инструментами. Руками написаны: мой код в rails (2016), react-native и tdlib (2019), expo (2023), Gifted Chat с 08.2024 по 08.2025 (156 коммитов, 14 релизов), мои библиотеки, SportSoul и Магистерия.' },
  gifted: {
    eyebrow: 'Кейс. Open source как продукт',
    title: 'Gifted Chat: от заброшенной библиотеки до 525 тыс. загрузок в месяц',
    problem: 'Стандартная чат-библиотека React Native 14 месяцев жила без релизов. Её всё равно ставили 150 тыс. раз в месяц, а issues висели без ответа.',
    steps: [
      { h: 'Взял проект на себя', p: 'Стал мейнтейнером в августе 2024 года по своей инициативе и наладил регулярные релизы.' },
      { h: 'Выпустил', p: '400+ коммитов и 26 релизов: TypeScript, Reanimated, New Architecture, клавиатура, Web.' },
      { h: 'Разобрал бэклог', p: 'Открытых issues было 154, стало 0.' },
      { h: 'Вырастил', p: 'Загрузки в месяц выросли со 169 тыс. в августе 2024 года до пика в 525 тыс. в январе 2026 года. Потом я перешёл на свою замену с тем же API, react-native-chat.' },
    ],
    successor: {
      title: 'react-native-chat: следующий шаг',
      body: 'Замена Gifted Chat без переписывания: те же сообщения и пропсы, миграция одной командой. iOS, Android, Web, Expo, TypeScript, New Architecture.',
      features: ['Список чатов с поиском, архивом и закреплением', 'Стриминг AI-сообщений с остановкой', 'Реакции и эмодзи-клавиатура', 'Фото, видео и файлы', 'Голосовые и видеокружки', 'Просмотр фото с зумом', 'Ответ свайпом и треды', 'Меню по долгому нажатию, выбор сообщений', 'Превью ссылок', 'Непрочитанные, набор текста, галочки', 'Геолокация', 'Тёмная тема и свои стили'],
      links: { repo: 'GitHub', docs: 'Документация', snack: 'Попробовать в браузере' },
    },
    chartTitle: 'Загрузки Gifted Chat в npm по месяцам',
    chartNote: 'Начало поддержки',
    chartFork: 'Переход на мой форк',
    statSince: 'загрузок за время моей поддержки, с 08.2024',
    statStars: 'звёзд на GitHub',
  },
  work: {
    eyebrow: 'Клиентские проекты',
    title: 'Продукты, которые я сделал для других',
    magisteria: {
      name: 'Магистерия',
      tag: 'Лекции, курсы и аудиокниги. iOS, macOS, Android',
      body: 'Приложение, в котором слушают лекции и курсы, в том числе без интернета. 8 лет делал его один: код, релизы, страницы в сторах и многие продуктовые решения.',
      stats: [
        ['112 тыс.', 'загрузок в App Store'],
        ['90 тыс.+', 'установок в Google Play'],
        ['4.9', 'по 1269 оценкам в App Store'],
        ['8 лет', 'разработки в одиночку'],
      ],
      highlights: [
        { h: 'Библиотека, моя идея', p: 'В 2023 году предложил и сделал Библиотеку: сохранённые курсы, лекции и книги с фильтрами и уведомлениями о новых лекциях.' },
        { h: 'Анимации, которые я придумал', p: 'Многие анимации в приложении мои: ориентировался на Spotify и Telegram, сделал пиксель в пиксель.' },
        { h: 'Всё ASO', p: 'Ключевые слова, страницы и скриншоты в App Store, Google Play и RuStore делал сам.' },
        { h: 'Дизайн и продуктовые решения', p: 'Многие экраны и сценарии в приложении появились по моим предложениям.' },
      ],
      note: 'Первую страницу в Google Play (90 тыс.+ установок, 4.5 по 670 отзывам) Google заблокировал в 2026 году, и приложение опубликовали заново.',
    },
    medical: {
      name: 'Приложение для пациентов медицинских сетей',
      tag: 'White-label приложение на React Native. iOS и Android. Под NDA',
      body: 'Одна кодовая база, своё приложение для каждой сети клиник: запись, медкарта, анализы, чат и видео с врачом, оплата. Ещё я продакт-менеджер проекта.',
      stats: [
        ['26', 'брендов клиник из одной кодовой базы'],
        ['6+ лет', 'мой главный клиент, с 2019 года'],
        ['RU / EN / FR', 'три языка'],
      ],
      highlights: [
        { h: 'Свой сервис видеозвонков', p: 'Заменил платный видео-SDK с лицензией на каждую клинику своим сервисом на LiveKit и сделал его в одиночку. Лицензии больше не нужны, а модуль легче на 54% на iOS и на 80% на Android.' },
        { h: 'Чат с врачом', p: 'Основной автор пакета чата для пациентов и врачей: 410 из 994 коммитов с 2022 года.' },
        { h: 'Нативный модуль видеосвязи', p: 'Мост с открытым кодом между React Native и прежним видео-SDK клиник: 294 коммита с 2019 года.', link: { text: 'react-native-trueconf-sdk', href: 'https://github.com/kesha-antonov/react-native-trueconf-sdk' } },
        { h: 'Продуктовая работа', p: 'Веду список фич, читаю отзывы и выпускаю релизы для всех 26 брендов. Часть ASO тоже на мне.' },
      ],
      note: 'Названия клиента и клиник под NDA.',
    },
    progulki: {
      name: 'Прогулка в темноте',
      tag: 'Московский музей, где незрячие гиды водят экскурсии в полной темноте',
      body: 'Сайт с бронированием и онлайн-оплатой билетов и своя CRM. Больше 20 тыс. посетителей за первый год.',
    },
    aviasales: {
      name: 'Aviasales',
      tag: 'Виджеты для партнёрской программы Aviasales',
      body: 'Виджеты поиска: партнёрские сайты встраивают их и продают билеты aviasales.ru через Travelpayouts.',
    },
    studio: {
      name: 'skill.surf',
      tag: 'Веб-студия, сооснователь, 2018',
      body: 'Искал клиентов, вёл переговоры, руководил дизайнером и подрядчиками, писал код.',
    },
  },
  products: {
    eyebrow: 'Основатель',
    title: 'Продукты, которые я запустил сам',
    items: {
      cryptoc: { name: 'CryptoC', tag: 'Трекер криптопортфеля', body: 'iOS, Android, Apple Watch и Wear OS, в 2026 году перезапущен с подписками. ASO веду сам: 21 локализация в App Store, 18 в Google Play, плюс RuStore.', stats: [['31 тыс.', 'загрузок в App Store'], ['4.4', 'по 639 оценкам']], highlights: [{ h: 'Виджеты везде', p: 'Виджеты на домашнем экране и экране блокировки, StandBy, расширения циферблата Apple Watch, а ещё Wear OS и виджеты Android. Всё нативное.' }, { h: 'Приватность по умолчанию', p: 'Без аккаунта: портфель остаётся на телефоне. Синхронизация по желанию через собственный iCloud или Google Drive пользователя, на моей react-native-cloud-sync.' }, { h: 'Живые цены и уведомления', p: '5000+ монет в реальном времени, пуши о цене, графики на Skia.' }, { h: 'Для всех', p: '17 языков в приложении, полная поддержка VoiceOver, раскладка для iPad.' }] },
      ssoul: { name: 'SportSoul', tag: 'Соцсеть для тех, кто занимается спортом', body: 'Соцсеть на Rails для поиска партнёров по спорту, потом приложения для iOS и Android: 1668 коммитов с 2015 года. В 2018 году попал в менторскую программу акселератора ФРИИ.', stats: [['10 тыс.+', 'пользователей'], ['9.8 тыс.', 'загрузок в App Store'], ['4.8 / 4.7', 'App Store / Google Play, 2018']], highlights: [{ h: 'Фильтры на шейдерах', p: '7 своих фильтров для фото на GLSL, подобранных по кривым из Photoshop.' }, { h: 'Чаты в реальном времени', p: 'Личные и групповые чаты, чаты тренировок на WebSocket: ActionCable и AnyCable.' }, { h: 'Социальные механики', p: 'Подписки, лайки, комментарии, хештеги, лента, достижения и рейтинги, приглашения из VK и Facebook.' }, { h: 'Тренировки на карте', p: 'Групповые тренировки с расписанием и напоминаниями, площадки на карте с кластерами, статистика тренировок.' }] },
      tmafarm: { name: 'Игра-ферма в Telegram', tag: 'Telegram Mini App на TON, 2024. Под NDA', body: 'Игра-ферма в Telegram с бустами, рефералами и кошельком TON Connect. Почти весь бэкенд и бота сделал я, часть фронтенда тоже моя.', stats: [['400 тыс.', 'пользователей на пике'], ['280 из 299', 'коммитов бэкенда мои'], ['120 из 259', 'коммитов фронтенда мои']], highlights: [{ h: 'Собрал команду', p: 'Сам нашёл разработчиков и маркетолога через знакомства и хакатоны.' }, { h: 'Руководил разработкой', p: 'Вёл команду разработки: планирование, ревью кода, релизы.' }, { h: 'Отвечал за архитектуру', p: 'Бэкенд, бот и Mini App, рассчитанные на 400 тыс. пользователей.' }] },
      diary: { name: 'Ежедневник достижений', tag: 'Бумажный планировщик целей, 2017', body: 'Сделал его вместе с дизайнером, напечатал с обложками шести цветов и подготовил кампанию на Boomstarter.', stats: [] },
      talkinpairs: { name: 'Пара поболтать', tag: 'Разговорный клуб по всему миру, вживую', body: 'Люди встречаются в кафе и говорят в парах: 4 минуты, звонок, новый собеседник. Вечер ведёт приложение: пары, таймер и вопросы. talkinpairs.app', stats: [] },
      nanogym: { name: '1dbgym', tag: 'Силовые тренировки дома с одной гантелью', body: 'Программа тренировок на одну разборную гантель. Записываете повторы, а приложение считает вес на следующую тренировку. В Telegram и в браузере. 1dbgym.com', stats: [] },
      fold: { name: 'Fold', tag: 'Анимация закрытия крышки MacBook', body: 'Закрываете крышку, а рабочий стол остаётся на месте, и экран проходит сквозь него. Анимация идёт за настоящим углом шарнира: остановите крышку на полпути, и она остановится тоже. mac-duo.app', stats: [] },
      wakeranger: { name: 'WakeRanger', tag: 'Не даёт Mac уснуть и проверяет это', body: 'Держит Mac без сна заданное время, пока работает приложение или идёт загрузка, или по правилам. И сверяется с macOS, что сон действительно запрещён, так что AI-агент, оставленный на ночь, к утру ещё работает. wakeranger.app', stats: [] },
      stickers: { name: 'Стикеры для iMessage', tag: 'Falling in Fall, Sports Sticker Pack', body: 'Два стикерпака, их скачивают до сих пор.', stats: [['3.2 тыс.', 'загрузок']] },
    },
  },
  oss: {
    eyebrow: 'Open source',
    revival: {
      title: (n: string) => `Background Downloader: от архива до ${n} загрузок`,
      lead: 'Оригинальную библиотеку заархивировали в 2022 году, исправления прекратились. В 2023 году я подхватил её и продолжил выпускать релизы. До сих пор активно поддерживаю.',
      compare: 'Загрузок из npm за год',
      original: (y: number) => `Оригинал, ${y}`,
      mine: 'Моя, последние 12 мес.',
      note: (y: number) => `Оригинал активно поддерживали до ${y} года: последний релиз 2.3.4 вышел в декабре ${y} года.`,
      facts: { total: 'загрузок всего', releases: 'релизов с 2023 года', commits: 'коммитов мои' },
      added: 'Добавил отправку файлов, поддержку New Architecture, TypeScript и Expo. Передача файлов продолжается, даже когда iOS закрывает приложение.',
      repo: 'GitHub',
      docs: 'Документация',
    },
    title: 'Библиотеки, от которых зависит больше 32 тыс. проектов на GitHub',
    lead: 'Цифры из npm и GitHub, обновляются каждый день.',
    cols: { lib: 'Библиотека', month: 'За 30 дней', total: 'Всего', stars: 'Звёзды' },
    desc: {
      'gifted-chat': 'Стандартная чат-библиотека React Native. Я её мейнтейнер.',
      'react-native-chat': 'Преемник Gifted Chat с тем же API: список чатов, стриминг AI-сообщений, реакции, Web.',
      'zoom-reanimated': 'Зум щипком и двойным тапом, как в Фото на iPhone.',
      'background-downloader': 'Скачивание и отправка файлов не обрываются, когда приложение в фоне.',
      'action-cable': 'Каналы Rails ActionCable через WebSocket.',
      'cloud-sync': 'iCloud, CloudKit и Google Drive через один API.',
    },
    sponsor: 'Поддержать мой open source',
    updated: 'Обновлено',
  },
  contests: {
    eyebrow: 'Признание',
    title: 'Конкурсы Telegram для разработчиков',
    place: (n: number) => `${n}-е место`,
    items: {
      fixes: { name: 'Telegram Fixes', body: 'Исправлял баги и анимации в приложениях самого Telegram.' },
      ton: { name: 'TON Blockchain Contest, Round 2', body: 'Искал уязвимости в новом алгоритме консенсуса TON. Призовой фонд $100400.' },
      chart: { name: 'JavaScript Chart', body: 'Быстрые интерактивные графики без библиотек, 2019 год.' },
    },
    note: 'Работы на contest.com анонимны. Моя называлась "Busy Unicorn", на скриншотах из моего аккаунта она помечена как "your entry".',
  },
  about: {
    title: 'Вне работы',
    countries: 'стран, чаще всего в одиночку',
    body: 'Люблю знакомиться с людьми и заводить новых друзей. Спросите меня про поездку, маршрут или хорошую кофейню.',
    likes: ['Путешествия', 'Новые люди и друзья', 'Спорт', 'Прогулки и походы', 'Хороший кофе', 'Глубокие разговоры'],
  },
  path: {
    eyebrow: 'Путь',
    title: 'Как я к этому пришёл',
    items: [
      ['2013', 'Программист в ЦНИИ РТК, веб-интерфейс управления межсетевыми экранами.'],
      ['2014', 'Магистр технической кибернетики, СПбПУ Петра Великого.'],
      ['2015', 'Основал SportSoul и сделал веб-версию, потом приложения для iOS и Android.'],
      ['2017', 'Запустил CryptoC: с тех пор 31 тыс. загрузок.'],
      ['2018', 'Попал с SportSoul в акселератор ФРИИ. Стал сооснователем студии skill.surf и разработчиком Магистерии.'],
      ['2019', 'Начал делать приложение для пациентов, его заказчик с тех пор мой главный клиент. Первое призовое место в конкурсе Telegram.'],
      ['2024', 'Взял на поддержку react-native-gifted-chat. Сделал игру-ферму в Telegram: 400 тыс. пользователей на пике.'],
      ['2026', 'Запустил react-native-chat и перезапустил CryptoC.'],
    ],
  },
  faq: {
    title: 'Вопросы и ответы',
    items: [
      { q: 'Кто поддерживает react-native-gifted-chat?', a: 'Кеша Антонов, мейнтейнер react-native-gifted-chat с августа 2024 года. В июне 2026 года разработка новых функций переехала в его библиотеку-преемника react-native-chat, а в Gifted Chat он продолжает исправлять ошибки.' },
      { q: 'Что пришло на смену Gifted Chat?', a: '@kesha-antonov/react-native-chat от Кеши Антонова, вышла в 2026 году. Это замена с тем же API: те же сообщения и пропсы, миграция одной командой. Добавлены стриминг AI-сообщений, реакции, вложения, треды и поддержка Web.' },
      { q: 'Какая библиотека React Native загружает файлы в фоне?', a: '@kesha-antonov/react-native-background-downloader. Скачивание и отправка файлов продолжаются, когда приложение в фоне. Работает на iOS и Android, поддерживает New Architecture, TypeScript и Expo. Кеша Антонов поддерживает её с 2023 года, после того как оригинал заархивировали в 2022 году.' },
      { q: 'Как сделать зум изображений щипком в React Native?', a: 'react-native-zoom-reanimated от Кеши Антонова: зум щипком, перемещение и двойной тап, как в Фото на iPhone, на Reanimated.' },
      { q: 'Кто такой Кеша Антонов?', a: 'Кеша Антонов - ведущий разработчик React Native, продакт-менеджер и основатель. С 2015 года запускает свои приложения, 8 лет был единственным разработчиком Магистерии, взял 3 призовых места в конкурсах Telegram для разработчиков.' },
      { q: 'Можно ли нанять Кешу Антонова?', a: 'Да. Проект целиком, работа на полный день ведущим или продуктовым инженером React Native, частичная занятость: разработка приложений на React Native для iOS и Android, чаты, нативные модули, спасение буксующих приложений. Стоимость, сроки и условия зависят от проекта. Пишите в Telegram, @kesha_antonov, или на почту. Отвечает в течение дня.' },
    ],
  },
  contact: {
    eyebrow: 'Контакты',
    title: 'Продолжение следует',
    lead: 'Давайте вместе вырастим следующий продукт.',
    body: 'Нужно приложение для бизнеса или застряло то, что уже есть? Расскажите о задаче. Ищете ведущего разработчика React Native в команду? Готов и к работе на полный день. Стоимость, сроки и условия зависят от проекта.',
    email: 'Написать на почту',
    github: 'GitHub',
    sponsor: 'Поддержать',
  },
  ui: {
    showMe: 'Показать',
    mainNav: 'Основное меню',
    language: 'Язык',
    theme: { system: 'Тема: как в системе', light: 'Тема: светлая', dark: 'Тема: тёмная' },
    appsTotal: '250 тыс.+',
    score: 'Цифры на сегодня',
    npm: 'установок библиотек в npm',
    month: 'за прошлый месяц',
    apps: 'установок приложений, которые я сделал',
    gifted: 'загрузок Gifted Chat за время моей поддержки',
    wins: 'призовых места в конкурсах Telegram',
    sponsors: 'Платные спонсоры на GitHub',
    company: 'компания',
    goal: (n: number, g: number) => `Ежемесячных спонсоров: ${n} из ${g}`,
    partnerProgram: 'Партнёрская программа',
    rncDemo: 'Демо react-native-chat',
    prevScreen: 'Предыдущий экран',
    nextScreen: 'Следующий экран',
    appScreens: 'экраны приложения',
    appIcon: 'иконка приложения',
    studioLogo: 'логотип студии',
    websiteHome: 'главная страница сайта',
    githubAvatar: 'аватар на GitHub',
    logo: (name: string) => `Логотип ${name}`,
    diaryPhoto: 'напечатанные планировщики с обложками шести цветов',
    stickersLabel: 'Стикеры в iMessage',
    mapAlt: 'Карта стран, где я был',
    proofAlt: (name: string) => `Скриншот contest.com, ${name}: моя работа Busy Unicorn с пометкой "your entry"`,
    shots: {
      magisteria: ['каталог курсов и лекций', 'страница курса', 'план курса', 'плеер лекции', 'текст лекции', 'галерея иллюстраций', 'об авторе', 'библиотека', 'проверка знаний'],
      cryptoc: ['портфель', 'виджеты', 'уведомления о цене', 'тёмная тема', 'конвертер', 'курсы валют'],
      sportsoul: ['расписание тренировок', 'поиск партнёра или тренера', 'статистика тренировок', 'фото и видео тренировок'],
      stickers: ['Falling in Fall: все стикеры', 'Sports Sticker Pack: стикеры в чате', 'Falling in Fall: доброе утро', 'Falling in Fall: выздоравливай', 'Falling in Fall: выбор стикера', 'Sports Sticker Pack: все стикеры'],
    },
  },
  footer: 'Цифры сверены с npm, GitHub, App Store Connect, Google Play и RuStore. Посещения считает Яндекс Метрика.',
}

// Thousands grouping for readability: 100,400 in English, 100 400 in Russian, none in the other languages.
// Years (1900-2099), dates like 09.11.2026 and decimals like 4.9 are left alone.
export function groupInt(n: number, lang: Lang): string {
  const sep = lang === 'en' ? ',' : lang === 'ru' ? ' ' : ''
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, sep)
}

export function groupNumbers(text: string, lang: Lang): string {
  return text.replace(/(?<![\d.,])\d{4,}(?![\d]|[.,]\d)/g, (m) => {
    const n = Number(m)
    if (m.length === 4 && n >= 1900 && n <= 2099) return m
    return groupInt(n, lang)
  })
}

// Apply grouping to every string in the dictionary, keeping functions as they are.
function deepGroup<T>(value: T, lang: Lang): T {
  if (typeof value === 'string') return groupNumbers(value, lang) as T
  if (Array.isArray(value)) return value.map((v) => deepGroup(v, lang)) as T
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, deepGroup(v, lang)])) as T
  }
  return value
}

// English and Russian are written here; the other languages live in locales/<code>.ts.
// A language without a file shows the English texts.
const written: Partial<Record<Lang, Dict>> = { en, ru, ...locales.content }
export const dict = Object.fromEntries(LANGS.map((l) => [l, deepGroup(written[l] ?? en, l)])) as Record<Lang, Dict>

// Verified by hand on 09.11.2026: App Store, Google Play and RuStore across Magisteria, CryptoC, SportSoul and sticker packs.
export const APPS_INSTALLS = 250000
export const CONTEST_WINS = 3

// Products kept in the data but not shown on the site yet. Remove a key to show it again.
export const HIDDEN_PRODUCTS: ReadonlySet<string> = new Set(['fold', 'wakeranger'])
// Their site domains, so the fact sheets drop the matching lines too.
export const HIDDEN_PRODUCT_SITES: Record<string, string> = { fold: 'mac-duo.app', wakeranger: 'wakeranger.app' }
