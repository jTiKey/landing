import '@fontsource-variable/anybody/standard.css'
import '@fontsource-variable/hanken-grotesk/wght.css'
import './assets/main.css'

import { createApp, createSSRApp } from 'vue'
import App from './App.vue'
import { createSiteRouter } from './router'

// Built pages arrive with their content already in place, and Vue takes it over.
const built = document.querySelector('#app')!.hasChildNodes()
const router = createSiteRouter()
const app = (built ? createSSRApp : createApp)(App).use(router)

// Wait for the first route, so a direct link starts on its own page's design.
router.isReady().then(() => app.mount('#app'))
