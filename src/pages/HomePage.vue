<script setup lang="ts">
import IconScene from '@/components/IconScene.vue'
import { bars, briefcase, code, headphones, heart, note, orbit, puzzle, star } from '@/scenes'

const bands = [
  {
    name: 'work',
    title: 'Work',
    text: 'Projects for Energetix Inc, Unicef Ukraine and Tradeium, client reviews, and where to hire me.',
    scene: [code, briefcase, star],
  },
  {
    name: 'music',
    title: 'Music',
    text: 'Tracks by jTiKey, from lightdrop to lumina.',
    scene: [note, headphones, bars],
  },
  {
    name: 'projects',
    title: 'Projects',
    text: 'YouTube Auto-Like, a browser extension, and True Sky Chart, a live zodiac wheel.',
    scene: [puzzle, heart, orbit],
  },
]
</script>

<template>
  <div>
    <section class="hero">
      <div class="intro">
        <h1>Viacheslav <br />Khromiak</h1>
        <p class="lead">
          I build web apps with Django and Vue, release music as jTiKey, and make projects of my
          own: a YouTube extension and a live zodiac wheel.
        </p>
      </div>
    </section>

    <!-- Each band wears the colours and letter width of the page it opens. -->
    <nav class="bands" aria-label="Explore">
      <RouterLink
        v-for="band in bands"
        :key="band.name"
        :to="{ name: band.name }"
        :class="band.name"
      >
        <IconScene class="scene" :icons="band.scene" />
        <h2>{{ band.title }}</h2>
        <p>{{ band.text }}</p>
        <span class="icon" aria-hidden="true">
          <svg v-if="band.name === 'work'" viewBox="0 0 24 24">
            <path
              d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <svg v-else-if="band.name === 'music'" viewBox="0 0 24 24">
            <path d="M9 18V5.5l11-2V16" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
            <circle cx="6" cy="18" r="3" fill="currentColor" />
            <circle cx="17" cy="16" r="3" fill="currentColor" />
          </svg>
          <svg v-else viewBox="0 0 24 24">
            <path :d="puzzle" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
          </svg>
        </span>
      </RouterLink>
    </nav>
  </div>
</template>

<style scoped>
/* The navy of the shirt in the portrait, a little lighter behind it. */
.hero {
  background: radial-gradient(circle at var(--x) var(--y), #2c426a, #14223b 62%);
}

/* Fills the space left of the portrait; the name is sized to fit that width. */
.intro {
  container-type: inline-size;
  width: calc(73vw - var(--d) * 0.5 - var(--gutter) - 48px);
  margin: auto 0;
}

h1 {
  font-size: min(17.5cqi, 9rem);
  white-space: nowrap;
  margin-bottom: 0.3em;
}

.lead {
  max-width: 25em;
}

.bands a {
  --icon: clamp(56px, 6vw, 88px);
  position: relative;
  isolation: isolate; /* keeps the scene above the band's colour, below its text */
  display: grid;
  grid-template-columns: 3fr 2fr var(--icon);
  align-items: center;
  gap: 12px 40px;
  padding: clamp(32px, 5vw, 64px) var(--gutter);
  text-decoration: none;
  background: var(--b);
  color: var(--c);
  transition: background-color 0.3s;
}

/* White icons across the whole band, faint enough to read the text over. */
.scene {
  --from: var(--gutter);
  --till: var(--gutter);
  --scale: 1.7;
  --faint: 0.14;
}

.projects .scene {
  --line: #1c1d20; /* white would not show on the light band */
}

.bands a:focus-visible .scene {
  --shift: 0px;
  opacity: 1;
}

@media (hover: hover) {
  .bands a:hover .scene {
    --shift: 0px;
    opacity: 1;
  }
}

/* A small disc, like the big one, that fades in with the page's icon. */
.icon {
  display: grid;
  place-items: center;
  width: var(--icon);
  height: var(--icon);
  border-radius: 50%;
  background: var(--c);
  color: var(--b);
  opacity: 0;
  scale: 0.85;
  transition:
    opacity 0.25s,
    scale 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.icon svg {
  width: 50%;
}

.bands a:hover,
.bands a:focus-visible {
  background: color-mix(in srgb, var(--b) 92%, var(--c));
}

.bands a:hover .icon,
.bands a:focus-visible .icon {
  opacity: 1;
  scale: 1;
}

/* Touch screens have no hover, so the icons are simply there. */
@media (hover: none) {
  .icon {
    opacity: 1;
    scale: 1;
  }
}

.bands a:focus-visible {
  outline-offset: -8px;
}

.bands h2 {
  font-size: clamp(2.8rem, 8vw, 7rem);
}

@media (prefers-reduced-motion: reduce) {
  .bands a,
  .icon {
    scale: 1;
    transition:
      background-color 0.2s,
      opacity 0.2s !important;
  }
}

.work {
  --b: #0c3b2e;
  --c: #62d49c;
  --wdth: 100;
}

.music {
  --b: #220c13;
  --c: #ff7a69;
  --wdth: 85;
}

.projects {
  --b: #e9e6df;
  --c: #1c1d20;
  --wdth: 125;
}

@media (max-width: 760px) {
  .scene {
    --scale: 1.1;
  }
  .intro {
    width: auto;
    margin: 0;
  }
  .bands a {
    --icon: 44px;
    grid-template-columns: 1fr var(--icon);
    column-gap: 12px;
  }
  .bands h2 {
    font-size: min(10vw, 4rem); /* leaves room for the icon beside “Projects” */
  }
  .bands p {
    grid-row: 2;
    grid-column: 1 / -1;
  }
}
</style>
