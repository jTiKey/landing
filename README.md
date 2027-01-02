# landing

Personal site: Home, Work, Music, Projects and Blog. Vue 3, Vue Router and Vite.

```sh
npm install
npm run dev      # local development
npm run build    # type-check and build to dist/
npm run preview  # serve the build
```

- `src/content.ts`: links, page titles, projects, reviews, skills, contributions and tracks
- `src/assets/main.css`: each page's colours and disc position
- `src/components/SiteDisc.vue`: the circle shared by every page

- `src/prerender.ts`: runs during the build; writes each page as full HTML with its search and
  link preview tags, plus `sitemap.xml` and `robots.txt`
- `public/like/`: the YouTube Auto-Like page and its privacy policy, as plain HTML. The policy is
  written in `PRIVACY.md` in the youtube-auto-liker repository, so update it there first
- `public/comment-filter/`: the privacy policy of Comment Filter for Reddit, as plain HTML. The policy
  is written in `store/PRIVACY.md` in the extension's repository, so update it there first
- `public/og/`: the 1200×630 link preview images

The address `https://jtikey.com` is set once, as `site` in `src/content.ts`.

`dist/` can go on any static host at the root of a domain.

## Blog

Each post is a Markdown file in `src/posts/`. Its name is the address: `my-post.md` opens at
`/blog/my-post/`. It starts with these lines, followed by the text:

```md
---
title: My post
date: 2027-01-31
description: One or two sentences for the blog list, search results and link previews
category: Development
draft: true
---
```

Drafts show up in `npm run dev` and are left out of the build. To publish one, set `draft: false`.
A post with a missing title, date or description stops the build, and the live site stays as it was.

The category is optional. The blog shows buttons for the categories in use once there are two or
more. The choices offered in the editor are listed in `.pages.yml`.

To write in the browser, sign in to <https://app.pagescms.org> with GitHub and open this repository.
Saving there commits to `master`, so it goes live. The form is set up in `.pages.yml`.

## Publishing

The site runs on DigitalOcean App Platform with the settings in `.do/app.yaml`. Every push to
`master` goes live. The commands for creating and updating the app are at the top of that file.
