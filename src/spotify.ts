import { ref } from 'vue'
import type { Track } from './content'

/** The parts of Spotify's embed API used here: developer.spotify.com/documentation/embeds */
interface Controller {
  loadUri(uri: string): void
  play(): void
  togglePlay(): void
  destroy(): void
  addListener(
    event: 'playback_update',
    handler: (event: { data: { isPaused: boolean; isBuffering: boolean } }) => void,
  ): void
}
interface Api {
  createController(
    element: HTMLElement,
    options: { uri: string; width: string; height: string; theme: 'dark' },
    ready: (controller: Controller) => void,
  ): void
}
declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: Api) => void
  }
}

/** Track in the Spotify player, or null when the player is closed. */
export const chosen = ref<Track | null>(null)
/** Whether it can be heard right now. */
export const sounding = ref(false)

let controller: Controller | null = null
let api: Promise<Api> | undefined

/** Nothing is requested from Spotify until a track is chosen. */
function loadApi() {
  return (api ??= new Promise<Api>((resolve, reject) => {
    window.onSpotifyIframeApiReady = resolve
    const script = document.createElement('script')
    script.src = 'https://open.spotify.com/embed/iframe-api/v1'
    script.onerror = () => {
      api = undefined
      script.remove()
      reject(new Error('Spotify player script did not load'))
    }
    document.head.append(script)
  }))
}

const uri = (track: Track) => `spotify:track:${track.id}`

/** Plays a track; choosing the current one again pauses or resumes it. */
export function choose(track: Track) {
  if (chosen.value?.id === track.id) {
    controller?.togglePlay()
    return
  }
  chosen.value = track
  sounding.value = false
  // Spotify's controller holds "play" back until the new track is ready.
  controller?.loadUri(uri(track))
  controller?.play()
}

/** Puts the player inside `host` and starts the chosen track. */
export async function openPlayer(host: HTMLElement) {
  const slot = host.appendChild(document.createElement('div'))
  try {
    const { createController } = await loadApi()
    if (!chosen.value || !host.isConnected) return
    const options = { uri: uri(chosen.value), width: '100%', height: '80', theme: 'dark' } as const
    createController(slot, options, (created) => {
      if (!host.isConnected) return created.destroy()
      controller = created
      created.addListener('playback_update', ({ data }) => {
        sounding.value = !data.isPaused && !data.isBuffering
      })
      created.play()
    })
  } catch {
    // Script blocked: show the plain player, which has its own play button.
    if (!chosen.value) return
    const frame = document.createElement('iframe')
    frame.src = `https://open.spotify.com/embed/track/${chosen.value.id}?theme=0`
    frame.height = '80'
    frame.allow = 'autoplay; encrypted-media'
    slot.replaceWith(frame)
  }
}

export function closePlayer() {
  controller?.destroy()
  controller = null
  chosen.value = null
  sounding.value = false
}
