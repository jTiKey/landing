# landing

Personal site: Home, Work, Music and Extension. Vue 3, Vue Router and Vite.

```sh
npm install
npm run dev      # local development
npm run build    # type-check and build to dist/
npm run preview  # serve the build
```

- `src/content.ts`: links, page titles, projects, reviews, skills, contributions and tracks
- `src/assets/main.css`: each page's colours, letter width and disc position
- `src/components/SiteDisc.vue`: the circle shared by every page

`dist/` can go on any static host at the root of a domain.
