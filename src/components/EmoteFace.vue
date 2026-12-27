<script setup lang="ts">
import { computed, onBeforeUnmount, shallowRef, watch } from 'vue'
import type { Mood } from '@/content'

const props = defineProps<{ mood: Mood }>()

// The app's own faces, drawn the same way as in its ui.py. Each value goes from 0 to 1: how open
// the eyes are, how wide the smile is (negative is a frown), how filled the face is, how crossed
// the mouth is.
const faces: Record<Mood, number[]> = {
  asleep: [0, 0, 0, 0],
  worried: [1, -0.6, 0, 0],
  ready: [1, 0.3, 0, 0],
  muting: [1, 1, 0, 0],
  muted: [1, 0, 1, 1],
}

const shown = shallowRef(faces[props.mood])
let frame = 0

watch(
  () => props.mood,
  (mood) => {
    cancelAnimationFrame(frame)
    const from = shown.value
    const to = faces[mood]
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      shown.value = to
      return
    }
    const start = performance.now()
    const draw = (now: number) => {
      const time = Math.min(Math.max((now - start) / 320, 0), 1)
      const part = 1 - (1 - time) ** 3
      shown.value = from.map((value, i) => value + (to[i]! - value) * part)
      if (time < 1) frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
  },
)

onBeforeUnmount(() => {
  if (frame) cancelAnimationFrame(frame)
})

const look = computed(() => {
  const [eyes, smile, fill, cross] = shown.value as [number, number, number, number]
  const half = 9 + 4 * smile
  // The mouth is two equal strokes on top of each other, which turn apart into an X.
  const mouth = [1, -1].map((side) => {
    const angle = (side * cross * Math.PI) / 4
    const points = Array.from({ length: 21 }, (_, i) => {
      const across = i / 10 - 1
      const x = half * across
      const y = smile * 7 * (0.6 - across ** 2)
      return [
        32 + x * Math.cos(angle) - y * Math.sin(angle),
        41 + cross + x * Math.sin(angle) + y * Math.cos(angle),
      ]
        .map((n) => n.toFixed(2))
        .join(' ')
    })
    return `M${points.join('L')}`
  })
  return {
    eye: 1.2 + 2.8 * eyes,
    mouth: mouth.join(''),
    inside: `color-mix(in srgb, currentColor ${Math.round(fill * 100)}%, var(--paper, var(--bg)))`,
    // Readable halfway through the change from outlined to filled.
    features: fill < 0.5 ? 'currentColor' : 'var(--paper, var(--bg))',
  }
})
</script>

<template>
  <svg viewBox="1 1 62 62" aria-hidden="true">
    <circle cx="32" cy="32" r="31" fill="currentColor" />
    <circle cx="32" cy="32" r="28" :style="{ fill: look.inside }" />
    <g :style="{ fill: look.features, stroke: look.features }">
      <ellipse v-for="x in [22, 42]" :key="x" :cx="x" cy="26" rx="4" :ry="look.eye" stroke="none" />
      <path :d="look.mouth" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
    </g>
  </svg>
</template>
