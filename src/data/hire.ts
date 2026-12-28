// Copy for the hire page (/react-native-developer and /ru/react-native-developer).
// Every fact here repeats one from content.ts; change them together.
// {npm} is replaced with the live npm total at build time.
import { LANGS, langPath, type Lang } from './langs'
import { locales } from './locales'

export const HIRE_PATH = '/react-native-developer'
export const hirePath = (lang: Lang) => langPath(lang, HIRE_PATH)

const en = {
  meta: {
    title: 'Hire a React Native Developer - Kesha Antonov',
    description:
      'React Native app development by Kesha Antonov: lead engineer, fractional or freelance. Maintainer of react-native-gifted-chat, {npm} npm installs.',
  },
  crumb: 'React Native developer for hire',
  hero: {
    kicker: 'React Native developer for hire',
    title: 'React Native lead engineer and freelancer',
    sub: 'I build apps for iOS and Android end to end: from the first screens to the App Store, Google Play and support after release. I take whole projects and join companies full time. Apps I built have 250K+ installs.',
    cta: 'Write on Telegram',
    work: 'See the work',
  },
  services: {
    title: 'React Native app development: what I take on',
    items: [
      { h: 'App from scratch', p: 'iOS and Android from one codebase, from the first screen to release in the App Store, Google Play and RuStore. I was the only engineer of Magisteria for 8 years.' },
      { h: 'Chat and AI messages', p: 'Chats with streaming AI messages, reactions, attachments and threads. I maintain react-native-gifted-chat and wrote its successor, react-native-chat.' },
      { h: 'Native modules', p: 'Native iOS and Android code behind a React Native API: background downloads and uploads, video calls, cloud sync. My background-downloader supports the New Architecture, TypeScript and Expo.' },
      { h: 'Stalled app rescue', p: 'An app or a library that stopped shipping. I took over Gifted Chat after 14 months without a release: 26 releases, open issues from 154 down to 0.' },
      { h: 'White-label apps', p: 'One codebase, a branded app per client. I ship a patient app for 26 clinic brands and I am also its product manager.' },
      { h: 'ASO and store releases', p: 'Keywords, listings and screenshots for the App Store, Google Play and RuStore. Magisteria has 112K App Store downloads and 4.9 from 1269 ratings.' },
    ],
    more: 'The cases behind these numbers:',
    cases: [
      { text: 'Gifted Chat', hash: 'gifted' },
      { text: 'Client work', hash: 'work' },
      { text: 'My own products', hash: 'products' },
      { text: 'Open source libraries', hash: 'oss' },
    ],
  },
  ways: {
    title: 'Three ways to work with me',
    items: [
      { h: 'Project', p: 'A whole app from scratch or a separate task: a chat, a native module, a rescue of a stalled app.' },
      { h: 'Full time', p: 'I join your company as a lead or product engineer: architecture, code, releases and product decisions.' },
      { h: 'Part of the week', p: 'Regular days on your product, for a team that needs a React Native lead, but not full time.' },
    ],
    note: 'Terms depend on the case. Tell me what you need and I will say how I can help.',
  },
  steps: {
    title: 'How a project goes',
    items: [
      { h: 'We talk', p: 'You describe the task on Telegram, by email or on a call. I ask questions and say honestly whether I can help.' },
      { h: 'We plan', p: 'We agree on what goes into the first version. Then I estimate the price and timing for your project.' },
      { h: 'I build', p: 'I work in short stages, and you try each one on your own phone.' },
      { h: 'I release', p: 'I publish the app in the stores and can keep supporting it afterwards.' },
    ],
  },
  faq: {
    title: 'Questions and answers',
    items: [
      { q: 'How much does an app cost?', a: 'It depends on the project: how many screens it has, whether it needs a server, payments or a link to your systems. Tell me about the task and I will estimate it.' },
      { q: 'How long does it take?', a: 'It depends on the scope. We start with a small first version that is already useful, agree on a schedule and then add the rest.' },
      { q: 'What happens after the release?', a: 'I can stay with the app: updates for new iOS and Android versions, fixes and new features. I worked on Magisteria for 8 years and have worked on the patient app since 2019.' },
      { q: 'What have you shipped?', a: 'Magisteria, a learning app where I was the only engineer for 8 years: 112K App Store downloads, 4.9 from 1269 ratings. A white-label patient app for 26 clinic brands. My own apps CryptoC and SportSoul. Together the apps I built have 250K+ installs.' },
      { q: 'Do you take over existing code?', a: 'Yes. I picked up react-native-gifted-chat and react-native-background-downloader after their releases stopped, and both ship again.' },
      { q: 'Are you an agency or a consultant?', a: 'Not an agency: you work with me directly, and I write the code myself. If you already have a team and need a React Native consultant, take part of the week: regular days on your product.' },
      { q: 'Can you join our team full time?', a: 'Yes. I am open to full-time work as a React Native lead or product engineer. Part of the week works too.' },
    ],
  },
  contact: {
    title: 'Tell me about your app',
    lead: 'I reply within a day.',
    body: 'Write on Telegram or by email: what the app should do, or what your team needs from a lead engineer. An idea is enough to start.',
    back: 'Back to the portfolio',
  },
  homeLink: 'React Native developer for hire',
  // Label under "8 years" in the first tier.
  sole: 'as the only engineer of Magisteria',
}

export type Hire = typeof en

const ru: Hire = {
  meta: {
    title: 'Нанять разработчика React Native - Кеша Антонов',
    description:
      'Разработка приложений на React Native: Кеша Антонов, частичная занятость или фриланс. Мейнтейнер react-native-gifted-chat, {npm} установок в npm.',
  },
  crumb: 'Разработчик React Native',
  hero: {
    kicker: 'Разработчик React Native, открыт к работе',
    title: 'Ведущий разработчик React Native и фрилансер',
    sub: 'Делаю приложения для iOS и Android целиком: от первых экранов до App Store, Google Play и поддержки после релиза. Беру проекты под ключ и выхожу в компании на полный день. У приложений, которые я сделал, больше 250 тыс. установок.',
    cta: 'Написать в Telegram',
    work: 'Смотреть проекты',
  },
  services: {
    title: 'Разработка приложений на React Native: за что берусь',
    items: [
      { h: 'Приложение с нуля', p: 'iOS и Android из одной кодовой базы, от первого экрана до релиза в App Store, Google Play и RuStore. Магистерию я 8 лет разрабатывал в одиночку.' },
      { h: 'Чаты и AI-сообщения', p: 'Чаты со стримингом AI-сообщений, реакциями, вложениями и тредами. Поддерживаю react-native-gifted-chat и написал его преемника, react-native-chat.' },
      { h: 'Нативные модули', p: 'Нативный код для iOS и Android с API на React Native: скачивание и отправка файлов в фоне, видеозвонки, синхронизация с облаком. Моя библиотека background-downloader поддерживает New Architecture, TypeScript и Expo.' },
      { h: 'Спасение буксующих приложений', p: 'Приложение или библиотека, где остановились релизы. Gifted Chat я взял после 14 месяцев без релизов: выпустил 26 версий, открытых issues было 154, стало 0.' },
      { h: 'White-label приложения', p: 'Одна кодовая база и своё приложение для каждого клиента. Приложение для пациентов так выпускаю для 26 брендов клиник, я же его продакт-менеджер.' },
      { h: 'ASO и релизы в сторах', p: 'Ключевые слова, страницы и скриншоты для App Store, Google Play и RuStore. У Магистерии 112 тыс. загрузок в App Store и 4.9 по 1269 оценкам.' },
    ],
    more: 'Откуда эти цифры:',
    cases: [
      { text: 'Gifted Chat', hash: 'gifted' },
      { text: 'Клиентские проекты', hash: 'work' },
      { text: 'Свои продукты', hash: 'products' },
      { text: 'Библиотеки open source', hash: 'oss' },
    ],
  },
  ways: {
    title: 'Три формата работы',
    items: [
      { h: 'Проект', p: 'Приложение с нуля целиком или отдельная задача: чат, нативный модуль, спасение застрявшего приложения.' },
      { h: 'Полный день', p: 'Выхожу к вам в компанию ведущим или продуктовым инженером: архитектура, код, релизы и продуктовые решения.' },
      { h: 'Часть недели', p: 'Постоянные дни на вашем продукте. Для команды, которой нужен ведущий разработчик React Native, но не на полный день.' },
    ],
    note: 'Условия зависят от задачи. Расскажите, что нужно, и я отвечу, чем могу помочь.',
  },
  steps: {
    title: 'Как идёт проект',
    items: [
      { h: 'Знакомимся', p: 'Вы описываете задачу в Telegram, по почте или на созвоне. Я задаю вопросы и говорю, смогу ли помочь.' },
      { h: 'Планируем', p: 'Решаем, что войдёт в первую версию. После этого я оцениваю стоимость и сроки вашего проекта.' },
      { h: 'Делаю', p: 'Работаю короткими этапами, и каждый вы пробуете на своём телефоне.' },
      { h: 'Выпускаю', p: 'Публикую приложение в сторах и могу поддерживать его дальше.' },
    ],
  },
  faq: {
    title: 'Вопросы и ответы',
    items: [
      { q: 'Сколько стоит приложение?', a: 'Зависит от проекта: сколько в нём экранов, нужны ли сервер, оплата и связь с вашими системами. Расскажите о задаче, и я её оценю.' },
      { q: 'Сколько времени это займёт?', a: 'Зависит от объёма. Начинаем с небольшой первой версии, которая уже приносит пользу, договариваемся о сроках и потом добавляем остальное.' },
      { q: 'Что будет после релиза?', a: 'Могу остаться с приложением: обновления под новые версии iOS и Android, исправления и новые функции. Магистерией я занимался 8 лет, приложением для пациентов занимаюсь с 2019 года.' },
      { q: 'Что вы уже выпустили?', a: 'Магистерию, образовательное приложение, где я 8 лет был единственным разработчиком: 112 тыс. загрузок в App Store, 4.9 по 1269 оценкам. White-label приложение для пациентов, на нём работают 26 брендов клиник. Свои приложения CryptoC и SportSoul. Всего у приложений, которые я сделал, больше 250 тыс. установок.' },
      { q: 'Берёте ли вы чужой код?', a: 'Да. react-native-gifted-chat и react-native-background-downloader я подхватил, когда у них остановились релизы, и у обеих снова выходят релизы.' },
      { q: 'Вы агентство или консультант?', a: 'Не агентство: вы работаете со мной напрямую, и код пишу я сам. Если команда у вас уже есть и нужен консультант по React Native, могу заниматься вашим продуктом часть недели, в одни и те же дни.' },
      { q: 'Можете выйти к нам на полный день?', a: 'Да. Готов работать на полный день ведущим или продуктовым инженером React Native. Часть недели тоже подходит.' },
    ],
  },
  contact: {
    title: 'Расскажите о своём приложении',
    lead: 'Отвечаю в течение дня.',
    body: 'Напишите в Telegram или на почту, что должно делать приложение или какой разработчик нужен в команду. Для начала хватит идеи.',
    back: 'Назад к портфолио',
  },
  homeLink: 'Разработчик React Native: как меня нанять',
  sole: 'разработки Магистерии в одиночку',
}

const written: Partial<Record<Lang, Hire>> = { en, ru, ...locales.hire }
export const hire = Object.fromEntries(LANGS.map((l) => [l, written[l] ?? en])) as Record<Lang, Hire>
