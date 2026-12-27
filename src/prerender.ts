// Runs at build time only (see vite.config.ts): writes every page as complete HTML, so
// search engines, link previews and visitors without JavaScript all get the content.
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'
import { links, pages, releases, site, type PageName } from './content'
import { createSiteRouter } from './router'

const person = {
  '@type': 'Person',
  '@id': `${site}/#person`,
  name: 'Viacheslav Khromiak',
  alternateName: ['jTiKey', 'Slava Khromiak'],
  url: `${site}/`,
  image: `${site}/img/portrait.webp`,
  jobTitle: 'Full stack developer',
  knowsAbout: ['Python', 'Django', 'Vue', 'Nuxt', 'PostgreSQL'],
  sameAs: [links.upwork, links.github, links.spotify],
}

/** What each page is about, in the schema.org vocabulary search engines read. */
const about: Record<PageName, object[]> = {
  home: [
    { '@type': 'WebSite', url: `${site}/`, name: 'Viacheslav Khromiak', alternateName: 'jTiKey' },
    { '@type': 'ProfilePage', url: `${site}/`, mainEntity: { '@id': person['@id'] } },
  ],
  work: [],
  music: [
    {
      '@type': 'MusicGroup',
      name: 'jTiKey',
      url: site + pages.music.path,
      image: `${site}/img/jtikey.webp`,
      sameAs: links.spotify,
      member: { '@id': person['@id'] },
      track: releases.flatMap((release) =>
        release.tracks.map((track) => ({
          '@type': 'MusicRecording',
          name: track.title,
          url: `https://open.spotify.com/track/${track.id}`,
          duration: `PT${track.length.replace(':', 'M')}S`,
        })),
      ),
    },
  ],
  projects: [
    {
      '@type': 'SoftwareApplication',
      name: 'YouTube Auto-Like',
      description:
        'Tap the heart once for a channel, and every video you open from that channel is liked for you. Free and open source.',
      url: `${site}${pages.projects.path}#auto-like`,
      applicationCategory: 'BrowserApplication',
      operatingSystem: 'Chrome, Edge',
      downloadUrl: [links.store, links.edgeStore],
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
      author: { '@id': person['@id'] },
    },
    {
      '@type': 'WebApplication',
      name: 'True Sky Chart',
      description:
        'Interactive zodiac wheel with planet positions, birth charts, transits, aspects and houses in the Western, Vedic and true sidereal zodiacs.',
      url: links.sky,
      applicationCategory: 'LifestyleApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
      author: { '@id': person['@id'] },
    },
  ],
  emotes: [
    {
      '@type': 'SoftwareApplication',
      name: 'Runeterra Emote Disabler',
      description: pages.emotes.description,
      url: site + pages.emotes.path,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Windows',
      downloadUrl: links.emotesDownload,
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
      author: { '@id': person['@id'] },
    },
  ],
}

/** Sends visitors and search engines from a page's old address to its new one. */
const moved = (to: string) => `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Moved</title>
    <meta http-equiv="refresh" content="0; url=${to}">
    <link rel="canonical" href="${site}${to.split('#')[0]}">
  </head>
  <body><a href="${to}">This page has moved</a></body>
</html>
`

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function head(name: PageName) {
  const { path, title, description, color, preview } = pages[name]
  const graph = { '@context': 'https://schema.org', '@graph': [person, ...about[name]] }
  const og = {
    type: 'website',
    site_name: 'Viacheslav Khromiak',
    url: site + path,
    title,
    description,
    image: `${site}/og/${name}.jpg`,
    'image:width': '1200',
    'image:height': '630',
    'image:alt': preview,
  }
  return [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}">`,
    `<meta name="theme-color" content="${color}">`,
    `<link rel="canonical" href="${site}${path}">`,
    ...Object.entries(og).map(
      ([key, value]) => `<meta property="og:${key}" content="${escape(value)}">`,
    ),
    '<meta name="twitter:card" content="summary_large_image">',
    `<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ')
}

async function body(path: string) {
  const router = createSiteRouter()
  const app = createSSRApp(App).use(router)
  await router.push(path)
  return renderToString(app)
}

/** Every file to write into dist/, by name. `template` is the built index.html. */
export async function prerender(template: string) {
  const bare = template
    .replace(/\s*<title>.*?<\/title>/, '')
    .replace(/\s*<meta name="(description|theme-color)"[^>]*>/g, '')
  const files: Record<string, string> = {
    // An unknown address opens Home in the browser, but should not be indexed.
    '404.html': template.replace('</head>', '  <meta name="robots" content="noindex">\n  </head>'),
    'extension/index.html': moved(`${pages.projects.path}#auto-like`),
    'robots.txt': `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`,
    'sitemap.xml': [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...[
        ...Object.values(pages).map(({ path }) => path),
        links.extensionSite,
        links.extensionPrivacy,
      ].map((path) => `  <url><loc>${site}${path}</loc></url>`),
      '</urlset>\n',
    ].join('\n'),
  }
  for (const [name, { path }] of Object.entries(pages)) {
    const html = await body(path)
    files[`${path.slice(1)}index.html`] = bare
      .replace('</head>', () => `  ${head(name as PageName)}\n  </head>`)
      .replace('<div id="app"></div>', () => `<div id="app">${html}</div>`)
  }
  return files
}
