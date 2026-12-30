# Search notes

What people look for around this site, and which page answers it.

## What people type

Measured on 28.12.2026 in Google Trends: average interest over 12 months, worldwide. Numbers compare only inside one group, they are not counts of searches. 0.0 means less than Google shows, not that nobody searches.

| Group | Phrase | Interest | Related searches |
|---|---|---|---|
| 1 | react native developer | 46.1 |  |
| 1 | react native agency | 17.1 |  |
| 1 | react native expert | 6.9 |  |
| 1 | react native consultant | 3.7 |  |
| 1 | hire react native developer | 1.7 | hire react native app developer |
| 2 | expo file system | 36.2 |  |
| 2 | react native download file | 12.6 |  |
| 2 | react native background fetch | 0.5 |  |
| 3 | react native zoom | 29.6 | react native image zoom |

"react native background download" has 0.5 in the group of "react native chat" (40.4).

Yandex Wordstat, Russia, 25.11.2026 to 24.12.2026: "react native разработчик" was searched 26 times.

## Where each phrase is answered

| Phrase | Page |
|---|---|
| react native developer, hire react native developer | `/react-native-developer`: address, title, kicker |
| hire react native app developer | The same page: description, heading of the services |
| react native agency, react native consultant | The same page: the question "Are you an agency or a consultant?" |
| react native разработчик | `/ru/react-native-developer` |
| react native background download, background fetch | `/articles/react-native-background-download-app-killed` |
| react native pinch to zoom | `/articles/react-native-pinch-to-zoom-like-photos` |
| react native download file, react native zoom | The docs of the libraries. The articles link there and do not repeat the guides |

"Agency" stays out of the titles: the site is about one person, and people who look for an agency would leave.

## Articles

A new article is a file in `src/content/articles`. The list, the sitemap, RSS, `llms.txt` and the Markdown copy take it from there. It starts with the answer and may end with a "Questions" section, which becomes structured data. A heading over 65 characters needs a `searchTitle`.

New pages in the docs of the libraries are added by hand to `DOCS` in `src/data/llms.ts`.

## What the build checks

`src/utils/checkPages.mjs` stops the build on a link to a page or heading of this site that does not exist, on an article with a title over 65 characters, with a description outside 110 to 160 characters or without one h1, and on an article that is missing from the sitemap or `llms.txt`. Links to the docs of the libraries are not checked: they are built in other repositories.

## Search consoles

- Google Search Console, Bing Webmaster Tools and Yandex Webmaster are connected since 31.12.2026, the sitemap is sent. The TXT records in Cloudflare stay
- IndexNow: `scripts/indexnow.mjs` sends the live sitemap to Bing and Yandex after every deploy
