import { reactive, ref } from 'vue'
import type { Track } from './content'

let waiting: (() => void)[] = []

/** Resolves once the page being left has fully faded out. */
export const pageHidden = () => new Promise<void>((resolve) => waiting.push(resolve))

export function announcePageHidden() {
  waiting.forEach((resolve) => resolve())
  waiting = []
}

/** Track loaded in the Spotify player, or null when the player is closed. */
export const playing = ref<Track | null>(null)

/** The extension page demo: the disc is the heart, the page shows the videos. */
export const demo = reactive({
  on: false,
  current: 0,
  videos: [
    { title: 'Building a tiny greenhouse from old windows', opened: true, liked: false },
    { title: 'Pruning tomatoes: what actually works', opened: false, liked: false },
    { title: 'Seed swap haul and garden plan', opened: false, liked: false },
    { title: 'A year of compost in 10 minutes', opened: false, liked: false },
  ],
})

export function toggleHeart() {
  demo.on = !demo.on
  if (demo.on) likeCurrent()
}

export function openVideo(index: number) {
  demo.current = index
  demo.videos[index]!.opened = true
  if (demo.on) likeCurrent()
}

function likeCurrent() {
  demo.videos[demo.current]!.liked = true
}
