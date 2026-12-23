import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'

import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { pages } from './src/content.ts'

/** Gives each route its own HTML file, so direct links, refreshes and link previews
 *  work on any static host. */
function routeHtml(): Plugin {
  return {
    name: 'route-html',
    apply: 'build',
    closeBundle() {
      const dist = fileURLToPath(new URL('./dist', import.meta.url))
      const html = readFileSync(`${dist}/index.html`, 'utf8')
      for (const { path, title, description, color } of Object.values(pages)) {
        if (path === '/') continue
        mkdirSync(dist + path, { recursive: true })
        writeFileSync(
          `${dist}${path}/index.html`,
          html
            .replace(/\s*<link rel="preload"[^>]*as="image"[^>]*>/, '')
            .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
            .replace(/(name="description" content=")[^"]*/, `$1${description}`)
            .replace(/(name="theme-color" content=")[^"]*/, `$1${color}`),
        )
      }
      writeFileSync(`${dist}/404.html`, html)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), vueDevTools(), routeHtml()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
