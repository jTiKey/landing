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
  position: relative;
  isolation: isolate;
}

/* Each link carries the colour of the page it opens. */
nav a[href^='/work'] {
  --to: #62d49c;
}

nav a[href^='/music'] {
  --to: #ff8d7e;
}

nav a[href^='/extension'] {
  --to: #ffd23f;
}

/* A faint disc in that colour fades in as it rises from below the word, filling a pill.
   The pill hangs outside the link's box, so the menu's spacing is unaffected. */
nav a::before {
  content: '';
  position: absolute;
  z-index: -1;
  inset: 0 -14px;
  border-radius: 99px;
  background: color-mix(in srgb, var(--to) 32%, transparent);
  opacity: 0;
  clip-path: circle(0 at 50% 100%);
  /* Leaving: the entrance below played backwards, so the disc sinks, then fades. */
  transition: clip-path 0.6s cubic-bezier(0.8, 0, 0.67, 1), opacity 0.45s 0.15s ease-in;
}

/* The current page keeps a line, drawn outwards from the middle. */
nav a::after {
  content: '';
  position: absolute;
  inset: auto 0 0;
  height: 3px;
  background: currentColor;
  scale: 0 1;
  transition: scale 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

nav a.router-link-active::after {
  scale: 1;
}

/* Touch screens would leave the hover stuck on after a tap. */
@media (hover: hover) {
  nav a:not(.router-link-active):hover::before {
    opacity: 1;
    clip-path: circle(110% at 50% 100%);
    transition: clip-path 0.6s cubic-bezier(0.33, 0, 0.2, 1), opacity 0.45s ease-out;
  }
}

/* Reduced motion: the pill stays put and only fades, in and out. */
@media (prefers-reduced-motion: reduce) {
  nav a::before {
    clip-path: none;
    transition: opacity 0.35s ease !important;
  }

  nav a:not(.router-link-active):hover::before {
    clip-path: none;
  }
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
  position: relative;
  isolation: isolate; /* keeps the links' hover scene above the background, below the text */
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
