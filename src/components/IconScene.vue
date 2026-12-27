<script setup lang="ts">
// Faint icons scattered behind a link. The parent places it with --from, --till, --scale,
// --faint and --line (its colour), and shows it on hover by setting opacity to 1 and --shift to 0px.
defineProps<{ icons: string[] }>()

// Where they sit: across and down the free area (0 to 1), size, tilt.
const spots = [
  { x: 0.02, y: 0.3, size: 34, tilt: -12 },
  { x: 0.15, y: 0.72, size: 44, tilt: 10 },
  { x: 0.29, y: 0.28, size: 40, tilt: 6 },
  { x: 0.43, y: 0.7, size: 32, tilt: -14 },
  { x: 0.56, y: 0.32, size: 48, tilt: -6 },
  { x: 0.7, y: 0.74, size: 38, tilt: 12 },
  { x: 0.84, y: 0.28, size: 34, tilt: 14 },
  { x: 0.97, y: 0.68, size: 42, tilt: -8 },
]
</script>

<template>
  <span aria-hidden="true">
    <svg
      v-for="(spot, i) in spots"
      :key="i"
      viewBox="0 0 24 24"
      :style="{
        '--sx': spot.x,
        '--sy': spot.y,
        '--px': `${spot.size}px`,
        '--late': `${i * 35}ms`,
        rotate: `${spot.tilt}deg`,
      }"
    >
      <path :d="icons[i % icons.length]" />
    </svg>
  </span>
</template>

<style scoped>
span {
  position: absolute;
  z-index: -1;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.5s ease;
}

svg {
  --size: calc(var(--px) * var(--scale, 1));
  display: var(--icons, block);
  position: absolute;
  left: calc(var(--from) + (100% - var(--from) - var(--till)) * var(--sx));
  top: calc(100% * var(--sy));
  width: var(--size);
  height: var(--size);
  margin: calc(var(--size) / -2);
  fill: none;
  stroke: var(--line, #fff);
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: var(--faint, 0.2);
  translate: 0 var(--shift, 18px);
  transition: translate 0.6s var(--late) cubic-bezier(0.33, 0, 0.2, 1);
}

/* Reduced motion: only the fade stays. */
@media (prefers-reduced-motion: reduce) {
  span {
    transition: opacity 0.4s ease !important;
  }

  svg {
    translate: none;
    transition: none;
  }
}
</style>
