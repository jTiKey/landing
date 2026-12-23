<script setup lang="ts">
import { useTemplateRef, watch } from 'vue'
import { chosen, closePlayer, openPlayer } from '@/spotify'

const host = useTemplateRef('host')
watch(host, (element) => element && openPlayer(element))
</script>

<template>
  <section v-if="chosen" class="player" aria-label="Spotify player">
    <div ref="host" class="host"></div>
    <button type="button" aria-label="Close player" @click="closePlayer">
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="2.500" />
      </svg>
    </button>
  </section>
</template>

<style scoped>
.player {
  position: fixed;
  z-index: 3;
  right: 16px;
  bottom: 16px;
  width: min(480px, calc(100vw - 32px));
  display: flex;
  align-items: center;
  border-radius: 14px;
  background: #121212;
  color: #fff;
}

.host {
  flex: 1;
  min-width: 0;
  height: 80px;
}

.host :deep(iframe) {
  display: block;
  width: 100%;
  border: 0;
  border-radius: 14px;
}

button {
  display: grid;
  place-items: center;
  width: 48px;
  height: 80px;
  border: 0;
  background: none;
  color: #fff;
}

button:focus-visible {
  outline-offset: -4px;
}
</style>
