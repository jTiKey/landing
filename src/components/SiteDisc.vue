<script setup lang="ts">
import { computed } from 'vue'
import { links, type PageName } from '@/content'
import { upworkLogo } from '@/logos'
import { match, startMatch } from '@/state'
import EmoteFace from './EmoteFace.vue'
import ProjectsFace from './ProjectsFace.vue'
import RecordFace from './RecordFace.vue'

const props = defineProps<{ page: PageName | 'post'; leaving: boolean }>()

// The contents leave and arrive together with the page's own text.
const face = computed(() => (props.leaving ? null : props.page))
</script>

<template>
  <!-- The one element shared by every page. It moves, resizes and recolours between them. -->
  <div class="disc">
    <Transition name="page">
      <img
        v-if="face === 'home'"
        class="face portrait"
        src="/img/portrait.webp"
        alt="Viacheslav Khromiak in a grey blazer and dark blue shirt, smiling slightly, in a bright room with plants by the windows"
        width="1200"
        height="1200"
        fetchpriority="high"
        decoding="sync"
      />
      <a v-else-if="face === 'work'" class="face hire" :href="links.upwork">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" :d="upworkLogo" /></svg>
        Hire me on Upwork
      </a>
      <RecordFace v-else-if="face === 'music'" class="face" />
      <ProjectsFace v-else-if="face === 'projects'" class="face" />
      <button
        v-else-if="face === 'emotes'"
        class="face emote"
        type="button"
        aria-label="Play the match again"
        title="Play the match again"
        @click="startMatch"
      >
        <EmoteFace :mood="match.mood" />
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

.emote {
  padding: 0;
}

.emote svg {
  width: 100%;
}

.hire {
  color: #0c3b2e;
  font-size: clamp(1.05rem, 1.5vw, 1.4rem);
  gap: 0.3em;
}

.hire svg {
  width: 52%;
}

.hire:hover {
  background: rgb(255 255 255 / 0.14);
}
</style>
