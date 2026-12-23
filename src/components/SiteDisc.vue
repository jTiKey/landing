<script setup lang="ts">
import { firstTrack, links, type PageName } from '@/content'
import { demo, playing, toggleHeart } from '@/state'
import HeartIcon from './HeartIcon.vue'

defineProps<{ page: PageName }>()
</script>

<template>
  <!-- The one element shared by every page. It moves, resizes and recolours between them. -->
  <div class="disc">
    <Transition name="face">
      <img
        v-if="page === 'home'"
        class="face portrait"
        src="/img/portrait.jpg"
        alt="Viacheslav Khromiak in a grey blazer and dark blue shirt, smiling slightly, in a bright room with plants by the windows"
        width="1200"
        height="1200"
      />
      <a v-else-if="page === 'work'" class="face hire" :href="links.upwork">Hire me on Upwork</a>
      <button
        v-else-if="page === 'music'"
        class="face listen"
        type="button"
        @click="playing = firstTrack"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4v16l13-8z" /></svg>
        Listen to {{ firstTrack.title }}
      </button>
      <button
        v-else
        class="face heart"
        :class="{ on: demo.on }"
        type="button"
        :aria-pressed="demo.on"
        @click="toggleHeart"
      >
        <HeartIcon />
        {{ demo.on ? 'Auto-like is on' : 'Tap to auto-like' }}
      </button>
    </Transition>
  </div>
</template>

<style scoped>
.disc {
  position: absolute;
  z-index: 1;
  left: var(--x);
  top: var(--y);
  width: var(--d);
  height: var(--d);
  translate: -50% -50%;
  border-radius: 50%;
  overflow: clip;
  background: var(--disc);
  transition:
    left 0.8s cubic-bezier(0.6, 0, 0.1, 1),
    top 0.8s cubic-bezier(0.6, 0, 0.1, 1),
    width 0.8s cubic-bezier(0.6, 0, 0.1, 1),
    height 0.8s cubic-bezier(0.6, 0, 0.1, 1),
    background-color 0.7s;
}

.disc:has(:focus-visible) {
  outline: 3px solid var(--ink);
  outline-offset: 5px;
}

.face {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.6em;
  padding: 14%;
  border: 0;
  background: none;
  text-align: center;
  text-decoration: none;
  font-weight: 650;
  line-height: 1.15;
  outline: none;
}

.portrait {
  padding: 0;
  object-fit: cover;
}

.hire {
  color: #0c3b2e;
  font-size: clamp(1.2rem, 2vw, 1.9rem);
}

.listen {
  color: #220c13;
}

.listen svg {
  width: 26%;
}

.heart {
  color: #fff6d6;
}

.heart svg {
  width: 56%;
  transition: scale 0.35s cubic-bezier(0.2, 1.8, 0.4, 1);
}

.heart.on {
  color: #ffd23f;
}

.heart.on svg {
  scale: 1.12;
}

.hire:hover,
.listen:hover,
.heart:hover {
  background: rgb(255 255 255 / 0.14);
}

.face-enter-active {
  transition: opacity 0.4s 0.35s;
}

.face-leave-active {
  transition: opacity 0.25s;
}

.face-enter-from,
.face-leave-to {
  opacity: 0;
}
</style>
