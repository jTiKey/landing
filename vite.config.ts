import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { fileURLToPath, pathToFileURL, URL } from 'node:url'

import { build, defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

const here = (path: string) => fileURLToPath(new URL(path, import.meta.url))
const resolve = { alias: { '@': here('./src') } }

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
        plugins: [vue()],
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
  plugins: [vue(), vueDevTools(), prerenderPages()],
  resolve,
  // One stylesheet for all pages, so prerendered content is never shown unstyled.
  build: { cssCodeSplit: false },
})
