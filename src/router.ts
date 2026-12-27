import { createMemoryHistory, createRouter, createWebHistory } from 'vue-router'
import { pages, type PageName } from './content'
import { pageHidden } from './state'
import HomePage from './pages/HomePage.vue'

export function createSiteRouter() {
  const router = createRouter({
    history: import.meta.env.SSR ? createMemoryHistory() : createWebHistory(),
    routes: [
      { path: pages.home.path, name: 'home', component: HomePage },
      { path: pages.work.path, name: 'work', component: () => import('./pages/WorkPage.vue') },
      { path: pages.music.path, name: 'music', component: () => import('./pages/MusicPage.vue') },
      {
        path: pages.projects.path,
        name: 'projects',
        component: () => import('./pages/ProjectsPage.vue'),
      },
      {
        path: pages.emotes.path,
        name: 'emotes',
        component: () => import('./pages/EmotesPage.vue'),
      },
      // The Projects page's address before it had more than the extension.
      { path: '/extension/', redirect: { name: 'projects', hash: '#auto-like' } },
      { path: '/:rest(.*)*', redirect: '/' },
    ],
    async scrollBehavior(to, from, saved) {
      // Hold the scroll position until the old page is out of sight, so it never jumps.
      if (from.name && from.name !== to.name) await pageHidden()
      return saved ?? (to.hash ? { el: to.hash } : { top: 0 })
    },
  })

  if (!import.meta.env.SSR) {
    router.afterEach((to) => {
      const page = pages[to.name as PageName]
      if (!page) return
      document.title = page.title
      document.querySelector('meta[name="description"]')?.setAttribute('content', page.description)
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', page.color)
    })
  }
  return router
}
