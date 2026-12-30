// Tells Bing, Yandex and the other IndexNow engines which pages of the site exist.
// Runs after a deploy, by hand or from deploy.yml. The key is public: it is the name of the
// file <key>.txt in public/, which the engines fetch. A failure is printed and never fails the deploy.
import { readdirSync } from 'node:fs'

const HOST = 'kesha-antonov.com'

try {
  const file = readdirSync(new URL('../public/', import.meta.url)).find((name) => /^[0-9a-f]{32}\.txt$/.test(name))
  const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text()
  const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
  if (!file || !urlList.length) throw new Error('no key file or an empty sitemap')
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: file.replace('.txt', ''), keyLocation: `https://${HOST}/${file}`, urlList }),
  })
  console.log(`indexnow: ${urlList.length} addresses, answer ${res.status}`)
} catch (error) {
  console.log(`indexnow: not sent (${error.message})`)
}
