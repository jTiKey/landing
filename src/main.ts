import '@fontsource-variable/schibsted-grotesk/wght.css'
import '@fontsource-variable/hanken-grotesk/wght.css'
import './assets/main.css'

import { createApp, createSSRApp } from 'vue'
import App from './App.vue'
import { createSiteRouter } from './router'

const router = createSiteRouter()

// Built pages arrive with their content in place, and Vue takes it over. Some hosts answer
// other addresses (such as /work without the slash) with Home's file; then start fresh.
const ready = document.querySelector<HTMLElement>('#app .site')?.dataset.page
const matches = ready === router.resolve(location.pathname).name
const app = (ready && matches ? createSSRApp : createApp)(App).use(router)

// Wait for the first route, so a direct link starts on its own page's design.
router.isReady().then(() => app.mount('#app'))
