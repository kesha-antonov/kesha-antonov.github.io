// Outside addresses of the site: contacts, library docs and the store listings of the apps.
// Kept apart from content.ts so the page scripts (scripts/goals.ts) can use them without the copy.

export const links = {
  github: 'https://github.com/kesha-antonov',
  npm: 'https://www.npmjs.com/~kesha-antonov',
  sponsor: 'https://github.com/sponsors/kesha-antonov',
  email: 'mailto:hello@kesha-antonov.com',
  youtube: 'https://www.youtube.com/@reactnative4749',
  telegram: 'https://t.me/kesha_antonov',
  linkedin: 'https://www.linkedin.com/in/kesha-antonov',
  instagram: 'https://instagram.com/bekindgoddamnit',
}

// Docs sites of the libraries, served under this domain from their own repos. Keys as in stats.json.
export const docs: Record<string, string> = {
  'react-native-chat': 'https://kesha-antonov.com/react-native-chat',
  'zoom-reanimated': 'https://kesha-antonov.com/react-native-zoom-reanimated',
  'background-downloader': 'https://kesha-antonov.com/react-native-background-downloader',
  'action-cable': 'https://kesha-antonov.com/react-native-action-cable',
  'cloud-sync': 'https://kesha-antonov.com/react-native-cloud-sync',
}

export const apps = {
  magisteria: {
    appStore: 'https://apps.apple.com/ru/app/id1543015350',
    googlePlay: 'https://play.google.com/store/apps/details?id=ru.magisteria.app',
    ruStore: 'https://www.rustore.ru/catalog/app/ru.magisteria.magisteria_app',
  },
  cryptoc: {
    site: 'https://getcryptoc.app',
    appStore: 'https://apps.apple.com/app/id1333169178',
    googlePlay: 'https://play.google.com/store/apps/details?id=co.ssoul.CryptoC',
    ruStore: 'https://www.rustore.ru/catalog/app/co.ssoul.CryptoC',
  },
  talkinpairs: {
    appStore: 'https://apps.apple.com/app/talk-in-pairs-speaking-club/id6846454037',
    googlePlay: 'https://play.google.com/store/apps/details?id=app.talkinpairs',
    ruStore: 'https://www.rustore.ru/catalog/app/app.talkinpairs',
    telegram: 'https://t.me/talkinpairs_bot?startapp',
  },
  stickers: [
    { name: 'Falling in Fall', appStore: 'https://apps.apple.com/app/id1281236955' },
    { name: 'Sports Sticker Pack', appStore: 'https://apps.apple.com/app/id1277640273' },
  ],
}
