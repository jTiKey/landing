import { reactive } from 'vue'
import type { Mood } from './content'

let waiting: (() => void)[] = []

/** Resolves once the page being left has fully faded out. */
export const pageHidden = () => new Promise<void>((resolve) => waiting.push(resolve))

export function announcePageHidden() {
  waiting.forEach((resolve) => resolve())
  waiting = []
}

/** The Auto-Like demo on the Projects page: a switch and the videos it likes. */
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

/** The Emote Disabler page's disc plays a short match: ready, muting, muted. */
export const match = reactive<{ mood: Mood }>({ mood: 'ready' })
let timers: ReturnType<typeof setTimeout>[] = []

export function startMatch() {
  stopMatch()
  timers = [
    setTimeout(() => (match.mood = 'muting'), 1400),
    setTimeout(() => (match.mood = 'muted'), 3800),
  ]
}

export function stopMatch() {
  timers.forEach(clearTimeout)
  match.mood = 'ready'
}
