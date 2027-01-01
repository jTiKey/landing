import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL, URL } from 'node:url'

import { build, defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { Marked } from 'marked'
import { parse } from 'yaml'

const here = (path: string) => fileURLToPath(new URL(path, import.meta.url))
const resolve = { alias: { '@': here('./src') } }

const marked = new Marked({
  // The post's title is the page's only first-level heading.
  walkTokens(token) {
    if (token.type === 'heading' && token.depth === 1) token.depth = 2
  },
})

/** Turns a post in src/posts/ into its HTML, or with ?meta into its title, date and so on.
    Drafts show up in `npm run dev` and are empty in a build. */
function blogPosts(): Plugin {
  let building = false
  return {
    name: 'blog-posts',
    enforce: 'pre',
    configResolved(config) {
      building = config.command === 'build'
    },
    transform(source, id) {
      const [file = '', query] = id.split('?')
      if (!file.includes('/src/posts/') || !file.endsWith('.md')) return
      const name = basename(file)
      if (!/^[a-z0-9-]+\.md$/.test(name)) {
        this.error(`${name}: use only a-z, 0-9 and - in the file name, as it becomes the address`)
      }
      const parts = /^\uFEFF?---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)([\s\S]*)$/.exec(source)
      if (!parts) this.error(`${name}: must start with a title, date and description between --- lines`)
      const { title, date, description, category, draft = false } = parts[1]
        ? (parse(parts[1]) ?? {})
        : {}
      const hidden = building && draft
      if (!hidden) {
        if (!title || !description) this.error(`${name}: needs a title and a description`)
        if (!/^\d{4}-\d\d-\d\d$/.test(date) || Number.isNaN(Date.parse(date))) {
          this.error(`${name}: needs a date such as 2027-01-31`)
        }
      }
      const meta = {
        title: String(title),
        date,
        description: String(description).trim(),
        category: String(category ?? '').trim(),
        draft,
      }
      const value = new URLSearchParams(query).has('meta')
        ? hidden ? null : meta
        : hidden ? '' : marked.parse(parts[2] ?? '', { async: false })
      return { code: `export default ${JSON.stringify(value)}`, map: null, moduleType: 'js' }
    },
  }
}

/** After the normal build, runs src/prerender.ts to write each page as complete HTML. */
function prerenderPages(): Plugin {
  return {
    name: 'prerender-pages',
    apply: 'build',
    async closeBundle() {
      const temp = here('./node_modules/.tmp/prerender')
      await build({
        configFile: false,
        root: here('.'),
        logLevel: 'warn',
        plugins: [vue(), blogPosts()],
        resolve,
        build: {
          ssr: 'src/prerender.ts',
          outDir: temp,
          emptyOutDir: true,
          copyPublicDir: false,
          rolldownOptions: {
            output: { entryFileNames: '[name].mjs', chunkFileNames: '[name]-[hash].mjs' },
          },
        },
      })
      const { prerender } = await import(pathToFileURL(`${temp}/prerender.mjs`).href)
      const files: Record<string, string> = await prerender(
        readFileSync(here('./dist/index.html'), 'utf8'),
      )
      for (const [name, text] of Object.entries(files)) {
        const file = here(`./dist/${name}`)
        mkdirSync(dirname(file), { recursive: true })
        writeFileSync(file, text)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), vueDevTools(), blogPosts(), prerenderPages()],
  resolve,
  // One stylesheet for all pages, so prerendered content is never shown unstyled.
  build: { cssCodeSplit: false },
})
