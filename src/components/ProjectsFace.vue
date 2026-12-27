<script setup lang="ts">
import { ownProjects } from '@/content'
import ProjectLink from './ProjectLink.vue'

// One equal slice per project, clockwise from the top, each in the project's own colours.
const step = (2 * Math.PI) / ownProjects.length
const at = (angle: number, radius: number) =>
  [50 + radius * Math.sin(angle), 50 - radius * Math.cos(angle)].map((n) => n.toFixed(2)).join(' ')

const slices = ownProjects.map((project, i) => ({
  ...project,
  // Drawn past the disc's edge, which crops it.
  shape: `M50 50L${at(i * step, 52)}A52 52 0 0 1 ${at((i + 1) * step, 52)}z`,
  middle: at((i + 0.5) * step, 28),
}))
</script>

<template>
  <!-- Repeats the links in the list beside it, so only that list is read out or tabbed to. -->
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <ProjectLink v-for="slice in slices" :key="slice.title" :url="slice.url" tabindex="-1">
      <path :d="slice.shape" :fill="slice.color" />
      <path
        class="icon"
        :d="slice.icon"
        :stroke="slice.iconColor"
        :transform="`translate(${slice.middle}) translate(-12 -12)`"
      />
    </ProjectLink>
  </svg>
</template>

<style scoped>
/* “svg” makes this win over the disc's shared .face styles. */
svg.face {
  display: block;
  padding: 0;
}

.icon {
  fill: none;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  pointer-events: none;
}

a {
  transition: opacity 0.25s;
}

@media (hover: hover) {
  svg:hover a:not(:hover) {
    opacity: 0.55;
  }
}
</style>
