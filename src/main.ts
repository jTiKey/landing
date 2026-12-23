import '@fontsource-variable/anybody/standard.css'
import '@fontsource-variable/hanken-grotesk/wght.css'
import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router'

const app = createApp(App).use(router)

// Wait for the first route, so a direct link starts on its own page's design.
router.isReady().then(() => app.mount('#app'))
