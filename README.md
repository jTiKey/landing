# landing

Personal site: Home, Work, Music and Projects. Vue 3, Vue Router and Vite.

```sh
npm install
npm run dev      # local development
npm run build    # type-check and build to dist/
npm run preview  # serve the build
```

- `src/content.ts`: links, page titles, projects, reviews, skills, contributions and tracks
- `src/assets/main.css`: each page's colours, letter width and disc position
- `src/components/SiteDisc.vue`: the circle shared by every page

- `src/prerender.ts`: runs during the build; writes each page as full HTML with its search and
  link preview tags, plus `sitemap.xml` and `robots.txt`
- `public/like/`: the YouTube Auto-Like page and its privacy policy, as plain HTML. The policy is
  written in `PRIVACY.md` in the youtube-auto-liker repository, so update it there first
- `public/og/`: the 1200×630 link preview images

The address `https://jtikey.com` is set once, as `site` in `src/content.ts`.

`dist/` can go on any static host at the root of a domain.

## Publishing

The site runs on DigitalOcean App Platform with the settings in `.do/app.yaml`. Every push to
`master` goes live. The commands for creating and updating the app are at the top of that file.
