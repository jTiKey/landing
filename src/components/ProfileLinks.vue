<script setup lang="ts">
import { computed } from 'vue'
import { links } from '@/content'
import { useEmail } from '@/email'
import { upworkLogo } from '@/logos'
import {
  bars,
  branch,
  briefcase,
  bubble,
  code,
  envelope,
  headphones,
  heart,
  note,
  plane,
  play,
  puzzle,
  star,
  terminal,
} from '@/scenes'
import IconScene from './IconScene.vue'

// Hover tints: Work and Music colours where a link matches a page, Auto-Like's yellow for its
// store, else Home's blue.
// Logo shapes from Simple Icons (simpleicons.org, CC0). The envelope is our own.
const email = useEmail()
const profiles = computed(() => [
  {
    name: 'Email',
    tint: '#8fb0e8',
    scene: [envelope, plane, bubble],
    url: email.value ? `mailto:${email.value}` : undefined,
    path: 'M3 4h18a2 2 0 0 1 1.9 1.4L12 12.600 1.100 5.400A2 2 0 0 1 3 4zM1 7.700l11 7.300 11-7.300V18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2z',
  },
  {
    name: 'Upwork',
    tint: '#62d49c',
    scene: [code, briefcase, star],
    url: links.upwork,
    path: upworkLogo,
  },
  {
    name: 'Spotify',
    tint: '#ff8d7e',
    scene: [note, headphones, bars],
    url: links.spotify,
    path: 'M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z',
  },
  {
    name: 'Chrome Web Store',
    tint: '#ffd23f',
    scene: [heart, play, puzzle],
    url: links.store,
    path: 'M0 1.637v19.09c0 .9.736 1.636 1.636 1.636h.131a10.4 10.4 0 0 1-.13-1.636 10.3 10.3 0 0 1 1.667-5.64l4.202 7.276h1.128A3.77 3.77 0 0 1 12 16.958a3.77 3.77 0 0 1 3.366 5.406h1.048a4.7 4.7 0 0 0-1.587-5.406h6.83a10.34 10.34 0 0 1 .577 5.406h.13c.9 0 1.636-.737 1.636-1.637V1.637Zm9.273 2.181h5.454a1.09 1.09 0 1 1 0 2.182H9.273a1.09 1.09 0 1 1 0-2.182M12 10.364a10.36 10.36 0 0 1 9.233 5.652H12a4.71 4.71 0 0 0-4.677 4.149L3.91 14.25A10.34 10.34 0 0 1 12 10.364',
  },
  {
    name: 'GitHub',
    tint: '#8fb0e8',
    scene: [branch, code, terminal],
    url: links.github,
    path: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  },
])
</script>

<template>
  <ul>
    <li v-for="profile in profiles" :key="profile.name" :style="{ '--to': profile.tint }">
      <a
        :href="profile.url"
        :aria-label="profile.name"
        :title="profile.name"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="profile.path" fill="currentColor" /></svg>
      </a>
      <IconScene class="scene" :icons="profile.scene" />
    </li>
  </ul>
</template>

<style scoped>
ul {
  display: flex;
  gap: 12px;
  margin-left: -11px; /* lines the first logo up with the text above */
}

a {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  position: relative;
  isolation: isolate;
}

/* The same rising disc as the menu's links in App.vue, with the same timing. */
a::before {
  content: '';
  position: absolute;
  z-index: -1;
  inset: 0;
  border-radius: 50%;
  background: color-mix(in srgb, var(--to) 32%, transparent);
  opacity: 0;
  clip-path: circle(0 at 50% 100%);
  /* Leaving: the entrance below played backwards. */
  transition: clip-path 0.6s cubic-bezier(0.8, 0, 0.67, 1), opacity 0.45s 0.15s ease-in;
}

/* Touch screens would leave the hover stuck on after a tap. */
@media (hover: hover) {
  a:hover::before {
    opacity: 1;
    /* From the bottom edge, a round button needs its full height as the radius. */
    clip-path: circle(110% at 50% 100%);
    transition: clip-path 0.6s cubic-bezier(0.33, 0, 0.2, 1), opacity 0.45s ease-out;
  }
}

/* Reduced motion: the disc stays put and only fades, in and out. */
@media (prefers-reduced-motion: reduce) {
  a::before,
  a:hover::before {
    clip-path: none;
    transition: opacity 0.35s ease !important;
  }
}

/* Fills the whole footer, which is the nearest positioned ancestor, behind its contents. */
.scene {
  --from: calc(var(--gutter) + 310px); /* clear of the links */
  --till: calc(var(--gutter) + 110px); /* clear of the year */
  background: color-mix(in srgb, var(--to) 12%, transparent);
}

a:focus-visible + .scene {
  --shift: 0px;
  opacity: 1;
}

@media (hover: hover) {
  a:hover + .scene {
    --shift: 0px;
    opacity: 1;
  }
}

/* No free room between the links and the year. */
@media (max-width: 600px) {
  .scene {
    --icons: none;
  }
}

a:focus-visible {
  outline-offset: 0;
}

a svg {
  width: 24px;
  height: 24px;
}

/* Five icons and the year on one line, down to the narrowest phones. */
@media (max-width: 480px) {
  ul {
    gap: 0;
    margin-left: -9px;
  }

  a {
    width: 42px;
    height: 42px;
  }
}
</style>
