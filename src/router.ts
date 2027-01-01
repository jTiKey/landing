import { createMemoryHistory, createRouter, createWebHistory } from 'vue-router'
import { pages, type PageName } from './content'
import { findPost, loadPost, postTitle } from './posts'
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
      { path: pages.blog.path, name: 'blog', component: () => import('./pages/BlogPage.vue') },
      {
        path: `${pages.blog.path}:slug/`,
        name: 'post',
        component: () => import('./pages/PostPage.vue'),
        props: true,
      },
      // The Projects page's address before it had more than the extension.
      { path: '/extension/', redirect: { name: 'projects', hash: '#auto-like' } },
      { path: '/:rest(.*)*', redirect: '/' },
    ],
    async scrollBehavior(to, from, saved) {
      // Choosing a blog category changes the list in place.
      if (to.name === 'blog' && from.name === 'blog') return saved ?? false
      // Hold the scroll position until the old page is out of sight, so it never jumps.
      if (from.name && from.name !== to.name) await pageHidden()
      return saved ?? (to.hash ? { el: to.hash } : { top: 0 })
    },
  })

  router.beforeEach(async (to) => {
    if (to.name !== 'post') return
    const post = findPost(to.params.slug)
    if (!post) return { name: 'blog' }
    await loadPost(post.slug)
  })

  if (!import.meta.env.SSR) {
    router.afterEach((to) => {
      const post = to.name === 'post' && findPost(to.params.slug)
      const page = post
        ? { ...pages.blog, title: postTitle(post), description: post.description }
        : pages[to.name as PageName]
      if (!page) return
      document.title = page.title
      document.querySelector('meta[name="description"]')?.setAttribute('content', page.description)
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', page.color)
    })
  }
  return router
}
