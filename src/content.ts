// All links, page metadata and lists live here, so most edits need only this file.
import { heart, muted, orbit } from './scenes'

/** Where the site is published. Canonical addresses, previews and the sitemap use it. */
export const site = 'https://jtikey.com'

export const links = {
  upwork: 'https://www.upwork.com/freelancers/~01dc262d72e1d5ae89',
  spotify: 'https://open.spotify.com/artist/1qhomfxaxZHqhYY5gWbap7',
  store:
    'https://chromewebstore.google.com/detail/youtube-auto-like/opfkjibfcppglncngcodepliienemigc',
  edgeStore:
    'https://microsoftedge.microsoft.com/addons/detail/youtube-autolike/hkcmmdpjjhaedbbdicngbpekpfaeehcl',
  github: 'https://github.com/jTiKey',
  extensionSite: 'https://like.jtikey.com/',
  extensionSource: 'https://github.com/jTiKey/youtube-auto-liker',
  extensionPrivacy: 'https://like.jtikey.com/privacy.html',
  sky: 'https://sky.jtikey.com/',
  skyZodiacs: 'https://sky.jtikey.com/zodiacs.html',
}

export type PageName = 'home' | 'work' | 'music' | 'projects'

export const pages: Record<
  PageName,
  // `preview` describes the page's link preview image, public/og/<page>.jpg
  { path: string; title: string; description: string; color: string; preview: string }
> = {
  home: {
    path: '/',
    title: 'Viacheslav Khromiak (jTiKey), Django and Vue developer',
    description:
      'Viacheslav Khromiak builds web apps with Django and Vue, releases music as jTiKey, and makes YouTube Auto-Like and True Sky Chart.',
    color: '#14223b',
    preview: 'The name Viacheslav Khromiak beside a portrait in a circle',
  },
  work: {
    path: '/work/',
    title: 'Work: Viacheslav Khromiak, Django and Vue developer',
    description:
      'Full stack developer working with Django, Vue and Nuxt. Projects for Energetix Inc, Unicef Ukraine and Tradeium, client reviews, and how to hire me on Upwork.',
    color: '#0c3b2e',
    preview: 'Django in the back, Vue in the front, on dark green',
  },
  music: {
    path: '/music/',
    title: 'jTiKey: instrumental music and songs by Viacheslav Khromiak',
    description:
      'Listen to jTiKey, the music of Viacheslav Khromiak: instrumentals and songs made in Ableton Live, including Nobody’s Evening, lightdrop and leave-taking.',
    color: '#143642',
    preview: 'jTiKey sitting under red autumn leaves, next to a vinyl record',
  },
  projects: {
    path: '/projects/',
    title: 'Projects: YouTube Auto-Like and True Sky Chart',
    description:
      'Free projects by Viacheslav Khromiak: YouTube Auto-Like, an extension for Chrome and Edge, and True Sky Chart, a live zodiac wheel with birth charts.',
    color: '#e9e6df',
    preview: 'My own projects: a list of three beside a circle with a slice for each',
  },
}

/** Client work, shown on the Work page. My own projects are on the Projects page. */
export const projects: {
  image: string
  alt: string
  height: number // images are 1200 wide
  title: string
  when: string
  text: string
  url?: string
}[] = [
  {
    image: 'unicef',
    alt: 'Map of Lviv covered in blue and orange markers, with filters above and a list of clinics beside it',
    height: 969,
    title: 'Unicef Ukraine',
    when: '2023 to 2024',
    text: 'A map of places in Lviv that offer psychological help, with filters for location, service and cost. Built with Nuxt, Leaflet and Django.',
  },
  {
    image: 'tradeium',
    alt: 'Tradeium home page: a dotted world map on navy, with sign up, live demo and login buttons',
    height: 601,
    title: 'Tradeium',
    when: 'Since 2019',
    text: 'A site where many users manage a cryptocurrency trading bot. Django and PostgreSQL, with Celery handling the scheduled jobs.',
    url: 'https://tradeium.io/',
  },
  {
    image: 'threejs',
    alt: 'State of Postgres title page in heavy grey type on a pale grid',
    height: 591,
    title: 'State of Postgres',
    when: '2020',
    text: 'Survey results as a two-page React site, with 3D models animated in three.js.',
  },
]

/** The overview at the top of the Projects page. A `url` starting with # is a section there.
    Each project also gets a slice of the page's disc, in its own colours. */
export const ownProjects: {
  title: string
  text: string
  url: string
  icon: string
  color: string
  iconColor: string
}[] = [
  {
    title: 'YouTube Auto-Like',
    text: 'Chrome and Edge extension that likes videos from the channels you choose',
    url: '#auto-like',
    icon: heart,
    color: '#ffd23f',
    iconColor: '#17130a',
  },
  {
    title: 'True Sky Chart',
    text: 'Live zodiac wheel with planet positions and birth charts',
    url: '#sky',
    icon: orbit,
    color: '#1b3a4e',
    iconColor: '#f0b541',
  },
  {
    title: 'Runeterra Emote Disabler',
    text: 'Python script that turns off emotes in Legends of Runeterra',
    url: 'https://github.com/jTiKey/RuneterraEmoteDisabler',
    icon: muted,
    color: '#1c1d20',
    iconColor: '#e9e6df',
  },
]

// Word-for-word excerpts from reviews on the Upwork profile.
export const reviews = [
  {
    quote:
      'I have worked extensively with Slava for the last 18 months developing custom internal web-based software. Slava is extremely skilled at creating useful software on short timelines.',
    from: 'Adam O., Controller at Lobdock Impairment Detection, 2026',
  },
  {
    quote:
      'I’ve worked with many dozens of programmers on Upwork and Slava is the best. In addition to doing great work, he’s also fun to work with and agreeable.',
    from: 'Web-based schema tool, 2020',
  },
  {
    quote:
      'He is a reliable, fair, and a skilled developer who isn’t just after a pay check, but is looking to add value to your project.',
    from: 'Django web application, 2019 to 2023',
  },
  {
    quote:
      'No matter how many times I changed my mind or changed direction, Slava listened with a smile and proposed the best way to go about doing it.',
    from: 'Django mentoring, then the whole site, 2020',
  },
  {
    quote:
      'He is hard working, pro-active in solving problems, and is excellent in his communication and attentiveness. He has tremendous technical experience in both front-end and back-end development.',
    from: 'Front end for a Django web application, 2024',
  },
  {
    quote:
      'Viacheslav is an awesome Python/Django/PostgreSQL developer. He took my early stage existing prototype and added a ton of new features.',
    from: 'Django and JavaScript project, 2017',
  },
]

export const skills = [
  { area: 'Back end', list: 'Python, Django, Django REST Framework, Flask, Celery, PostgreSQL' },
  { area: 'Front end', list: 'Vue, Nuxt, JavaScript, Vuetify, Sass, and React when a project needs it' },
  { area: 'Payments and web3', list: 'Stripe, PayPal, Coinbase, Solidity, smart contracts' },
  { area: 'Testing and servers', list: 'pytest, Playwright, Docker, GitHub Actions, Heroku, DigitalOcean, Nginx' },
]

export const contributions = [
  {
    project: 'Saleor',
    what: 'Fixed Heroku memory errors for Celery',
    year: 2022,
    url: 'https://github.com/saleor/saleor/pull/10722',
  },
  {
    project: 'Saleor Dashboard',
    what: 'Fixed a Heroku deployment error caused by the stack version',
    year: 2022,
    url: 'https://github.com/saleor/saleor-dashboard/pull/2307',
  },
  {
    project: 'tiktok-save',
    what: 'Fixed a UnicodeDecodeError when loading JSON',
    year: 2022,
    url: 'https://github.com/samirelanduk/tiktok-save/pull/4',
  },
  {
    project: 'django-grappelli',
    what: 'Fixed a wrong translation on the delete confirmation page',
    year: 2024,
    url: 'https://github.com/sehmaschine/django-grappelli/pull/1049',
  },
  {
    project: 'django-ckeditor-5',
    what: 'Corrected the setup examples in the README',
    year: 2025,
    url: 'https://github.com/hvlads/django-ckeditor-5/pull/290',
  },
  {
    project: 'Iron Fish',
    what: 'Documented the threads option',
    year: 2021,
    url: 'https://github.com/iron-fish/ironfish/pull/571',
  },
]

export interface Track {
  id: string
  title: string
  length: string
}

/** The track the record plays on the Music page. */
export const featuredTrack: Track = {
  id: '6q1EzXkRYxheKCLTzClucv',
  title: 'Nobody’s Evening',
  length: '2:24',
}

export const releases: { cover: string; title: string; tracks: Track[] }[] = [
  {
    cover: 'lightdrop',
    title: 'lightdrop',
    tracks: [{ id: '23bBfu7Ta5955HDQUEVElx', title: 'lightdrop', length: '1:34' }],
  },
  {
    cover: 'flowerain',
    title: 'flowerain',
    tracks: [
      { id: '2ZqGBSSNCslDLQmGzQWtrb', title: 'flowerain', length: '2:16' },
      featuredTrack,
      { id: '1a7Jcu5RGwfd1E1xqdFFP0', title: 'kryptos', length: '2:02' },
    ],
  },
  {
    cover: 'leave-taking',
    title: 'leave-taking',
    tracks: [
      { id: '0Ht4BlTz1E5nx52vkLoBtA', title: 'leave-taking', length: '2:40' },
      { id: '5Lw9CTO6GD9ufowB63J3NM', title: 'Melting Hearts', length: '4:19' },
      { id: '2awPETOx3MmLypJXCGXeDr', title: 'REturn', length: '2:34' },
    ],
  },
  {
    cover: 'pour-samuel-paty',
    title: 'Pour Samuel Paty',
    tracks: [{ id: '27Zs7zOW333f2UfSZUWKJG', title: 'Pour Samuel Paty', length: '3:28' }],
  },
  {
    cover: 'broke',
    title: 'broke',
    tracks: [{ id: '3jpuVTejlsP6sm4eJStmUd', title: 'broke', length: '1:46' }],
  },
  {
    cover: 'lumina',
    title: 'lumina',
    tracks: [{ id: '32aGb4ACOr85mvyqffpNJa', title: 'lumina', length: '1:48' }],
  },
]
