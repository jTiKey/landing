// Runs at build time only (see vite.config.ts): writes every page as complete HTML, so
// search engines, link previews and visitors without JavaScript all get the content.
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'
import { links, pages, releases, site, type PageName } from './content'
import { posts, postTitle, type Post } from './posts'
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
      '@type': 'SoftwareApplication',
      name: 'Comment Filter for Reddit',
      description:
        'Show, fold or remove pinned comments, moderators, bots and blocked accounts on Reddit.',
      url: `${site}${pages.projects.path}#comment-filter`,
      applicationCategory: 'BrowserApplication',
      operatingSystem: 'Chrome',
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
  blog: [
    {
      '@type': 'Blog',
      name: pages.blog.title,
      url: site + pages.blog.path,
      author: { '@id': person['@id'] },
    },
  ],
}

const feedPath = `${pages.blog.path}feed.xml`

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

function head(name: PageName, post?: Post) {
  const { color, preview } = pages[name]
  const { path, description } = post ?? pages[name]
  const title = post ? postTitle(post) : pages[name].title
  const subject = post
    ? [
        {
          '@type': 'BlogPosting',
          headline: post.title,
          description,
          datePublished: post.date,
          articleSection: post.category || undefined,
          url: site + path,
          author: { '@id': person['@id'] },
        },
      ]
    : about[name]
  const graph = { '@context': 'https://schema.org', '@graph': [person, ...subject] }
  const og = {
    type: post ? 'article' : 'website',
    site_name: 'Viacheslav Khromiak',
    url: site + path,
    title: post?.title ?? title,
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
    ...(name === 'blog'
      ? [`<link rel="alternate" type="application/rss+xml" title="Blog" href="${feedPath}">`]
      : []),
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

/** For feed readers. */
const feed = () =>
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '<channel>',
    `<title>${escape(pages.blog.title)}</title>`,
    `<link>${site}${pages.blog.path}</link>`,
    `<description>${escape(pages.blog.description)}</description>`,
    `<atom:link href="${site}${feedPath}" rel="self" type="application/rss+xml"/>`,
    ...posts.map(
      (post) =>
        `<item><title>${escape(post.title)}</title><link>${site}${post.path}</link>` +
        `<guid>${site}${post.path}</guid><pubDate>${new Date(post.date).toUTCString()}</pubDate>` +
        (post.category ? `<category>${escape(post.category)}</category>` : '') +
        `<description>${escape(post.description)}</description></item>`,
    ),
    '</channel>',
    '</rss>\n',
  ].join('\n')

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
    [feedPath.slice(1)]: feed(),
    'sitemap.xml': [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...[
        ...Object.values(pages).map(({ path }) => path),
        ...posts.map(({ path }) => path),
        links.extensionSite,
        links.extensionPrivacy,
        links.commentFilterPrivacy,
      ].map((path) => `  <url><loc>${site}${path}</loc></url>`),
      '</urlset>\n',
    ].join('\n'),
  }
  const all: { name: PageName; path: string; post?: Post }[] = [
    ...Object.entries(pages).map(([name, { path }]) => ({ name: name as PageName, path })),
    ...posts.map((post) => ({ name: 'blog' as const, path: post.path, post })),
  ]
  for (const { name, path, post } of all) {
    const html = await body(path)
    files[`${path.slice(1)}index.html`] = bare
      .replace('</head>', () => `  ${head(name, post)}\n  </head>`)
      .replace('<div id="app"></div>', () => `<div id="app">${html}</div>`)
  }
  return files
}
