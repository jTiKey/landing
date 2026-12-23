<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { PageName } from './content'
import { announcePageHidden } from './state'
import SiteDisc from './components/SiteDisc.vue'
import ProfileLinks from './components/ProfileLinks.vue'
import SpotifyPlayer from './components/SpotifyPlayer.vue'

const route = useRoute()

// The page whose design is showing. It changes only once the old page has faded out;
// otherwise the old headings would switch to the new letter width while still visible.
const page = ref(route.name as PageName)
const leaving = ref(false)

const year = new Date().getFullYear()

function swapDesign() {
  leaving.value = false
  page.value = route.name as PageName
  announcePageHidden()
}

// Have the portrait ready before Home is opened from another page.
onMounted(() => {
  new Image().src = '/img/portrait.webp'
})

// Move keyboard and screen reader focus to the new page, but not on first load.
const main = ref<HTMLElement>()
useRouter().afterEach((to, from) => {
  if (from.name && to.name !== from.name) main.value?.focus({ preventScroll: true })
})
</script>

<template>
  <div class="site" :data-page="page">
    <header>
      <!-- Home already has the name as its title. -->
      <Transition name="page">
        <RouterLink
          v-if="page !== 'home'"
          to="/"
          class="name"
          aria-label="Viacheslav Khromiak, home"
        >
          Viacheslav <span class="surname">Khromiak</span>
        </RouterLink>
      </Transition>
      <nav aria-label="Pages">
        <RouterLink :to="{ name: 'work' }">Work</RouterLink>
        <RouterLink :to="{ name: 'music' }">Music</RouterLink>
        <RouterLink :to="{ name: 'extension' }">Extension</RouterLink>
      </nav>
    </header>

    <SiteDisc :page="page" :leaving="leaving" />

    <main ref="main" tabindex="-1">
      <RouterView v-slot="{ Component }">
        <Transition
          name="page"
          mode="out-in"
          @before-leave="leaving = true"
          @after-leave="swapDesign"
        >
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>

    <footer>
      <ProfileLinks />
      <small>© {{ year }}</small>
    </footer>

    <SpotifyPlayer />
  </div>
</template>

<style scoped>
header {
  position: absolute;
  z-index: 2;
  inset: 0 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 24px var(--gutter);
}

header a {
  display: inline-block;
  padding: 8px 0;
  text-decoration: none;
  font-weight: 600;
}

nav {
  margin-left: auto;
  display: flex;
  gap: clamp(16px, 3vw, 36px);
}

nav a {
  transition: box-shadow 0.3s;
  box-shadow: inset 0 0 0 currentColor;
}

nav a:hover,
nav a.router-link-active {
  box-shadow: inset 0 -3px 0 currentColor;
}

/* The full name is in the page title right below, so the menu gets the space. */
@media (max-width: 480px) {
  .surname {
    display: none;
  }
}

@media (max-width: 370px) {
  header {
    font-size: 0.95rem;
    gap: 10px;
  }
  nav {
    gap: 11px;
  }
}

main {
  outline: none;
}

footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 32px var(--gutter);
  background: var(--foot);
  color: var(--foot-ink);
  transition: background-color 0.7s, color 0.7s;
}

footer small {
  font-size: 1rem;
  white-space: nowrap;
}

/* Reduced motion: the disc stops travelling, the fades stay. */
@media (prefers-reduced-motion: reduce) {
  .site,
  footer {
    transition: background-color 0.3s !important;
  }
}
</style>
