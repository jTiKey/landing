<script setup lang="ts">
import { computed } from 'vue'
import { featuredTrack, releases } from '@/content'
import { choose, chosen, sounding } from '@/spotify'

const cover = releases.find((release) => release.tracks.includes(featuredTrack))!.cover
const on = computed(() => sounding.value && chosen.value?.id === featuredTrack.id)
</script>

<template>
  <!-- A vinyl record: the label is the track's own cover. -->
  <button
    class="record"
    :class="{ on }"
    type="button"
    :aria-label="`${on ? 'Pause' : 'Listen to'} ${featuredTrack.title}`"
    @click="choose(featuredTrack)"
  >
    <span class="label">
      <img :src="`/img/covers/${cover}.jpg`" alt="" width="300" height="300" />
    </span>
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="8" fill="#ff6350" />
      <path :d="on ? 'M46.800 46.400h2.200v7.200h-2.200zM51 46.400h2.200v7.200H51z' : 'M47.700 46.200v7.600l6.200-3.800z'" fill="#140d10" />
      <path id="title-arc" d="M12 50a38 38 0 0 0 76 0" fill="none" />
      <text text-anchor="middle" fill="#fbeee6">
        <textPath href="#title-arc" startOffset="50%">Listen to {{ featuredTrack.title }}</textPath>
      </text>
    </svg>
  </button>
</template>

<style scoped>
/* “button” makes this win over the disc's shared .face styles. */
button.record {
  display: block;
  padding: 0;
  border: 0;
  border-radius: 50%;
  outline: none;
  /* Two soft reflections over fine grooves; the band for the title stays smooth. */
  background:
    conic-gradient(
      from 20deg,
      transparent 0 8%,
      rgb(255 235 225 / 0.2) 14%,
      transparent 20% 58%,
      rgb(255 235 225 / 0.15) 64%,
      transparent 70%
    ),
    radial-gradient(closest-side, transparent 68%, #140d10 69% 85%, transparent 86%),
    repeating-radial-gradient(
      closest-side,
      rgb(255 235 225 / 0.13) 0 0.35%,
      transparent 0.6% 2.1%,
      rgb(255 235 225 / 0.13) 2.4%
    ),
    #140d10;
}

.label {
  position: absolute;
  inset: 27%;
  border-radius: 50%;
  overflow: clip;
  animation: turn 9s linear infinite paused;
}

.label img {
  width: 100%;
  height: 100%;
  scale: 1.7; /* crops the lettering at the cover's edges */
}

.record:hover .label,
.record:focus-visible .label,
.record.on .label {
  animation-play-state: running;
}

svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

text {
  font: 550 5.4px 'Hanken Grotesk Variable', system-ui, sans-serif;
}

@media (max-width: 1000px) {
  text {
    font-size: 7.4px;
  }
}

@keyframes turn {
  to {
    rotate: 360deg;
  }
}

@media (prefers-reduced-motion: reduce) {
  .label {
    animation: none !important;
  }
}
</style>
