<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useId } from 'vue'

defineProps<{ label: string }>()

const id = useId()
const open = ref(false)
const button = ref<HTMLElement>()
const tip = ref<HTMLElement>()
const place = ref({ left: '0px', top: '0px' })

/** Centres the note above the button, kept inside the nearest positioned parent. */
function show() {
  const b = button.value!
  const t = tip.value!
  const room = (b.offsetParent as HTMLElement).clientWidth - t.offsetWidth
  const left = b.offsetLeft + b.offsetWidth / 2 - t.offsetWidth / 2
  place.value = {
    left: `${Math.max(0, Math.min(left, room))}px`,
    top: `${b.offsetTop - t.offsetHeight - 10}px`,
  }
  open.value = true
}

const enter = (event: PointerEvent) => {
  if (event.pointerType === 'mouse') show()
}
const leave = (event: PointerEvent) => {
  if (event.pointerType === 'mouse') open.value = false
}
// Tapping anywhere else closes it on touch screens.
const outside = (event: Event) => {
  if (!button.value?.contains(event.target as Node)) open.value = false
}
onMounted(() => document.addEventListener('pointerdown', outside))
onBeforeUnmount(() => document.removeEventListener('pointerdown', outside))
</script>

<template>
  <button
    ref="button"
    type="button"
    :aria-label="label"
    :aria-describedby="id"
    @pointerenter="enter"
    @pointerleave="leave"
    @focus="show"
    @blur="open = false"
    @click="show"
    @keydown.esc="open = false"
  >
    i
  </button>
  <span :id="id" ref="tip" role="tooltip" :style="place" class="tip" :class="{ open }"><slot /></span>
</template>

<style scoped>
button {
  position: relative;
  display: inline-grid;
  place-items: center;
  width: 1.25em;
  height: 1.25em;
  margin: 0 0.15em 0 0.3em;
  padding: 0;
  border: 1.5px solid currentColor;
  border-radius: 50%;
  background: none;
  font-size: 0.62em;
  font-weight: 700;
  line-height: 1;
  vertical-align: 0.35em;
  cursor: help;
}

/* A comfortable tap area around the small circle. */
button::after {
  content: '';
  position: absolute;
  inset: -14px;
}

.tip {
  position: absolute;
  width: max-content;
  max-width: 100%;
  padding: 7px 13px;
  border-radius: 8px;
  background: #0c3b2e;
  color: #e2f2e6;
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.4;
  opacity: 0;
  visibility: hidden;
  transition:
    opacity 0.2s,
    visibility 0.2s;
}

.tip.open {
  opacity: 1;
  visibility: visible;
}
</style>
