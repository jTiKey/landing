<script setup lang="ts">
import { featuredTrack, links, releases } from '@/content'
import { choose, chosen } from '@/spotify'
</script>

<template>
  <div>
    <section class="hero">
      <img
        class="photo"
        src="/img/jtikey.webp"
        alt="Viacheslav in a black hat, grey knitted hoodie and black coat, sitting by a tree stump under red autumn leaves"
        width="1080"
        height="1080"
        fetchpriority="high"
      />
      <div class="intro">
        <h1>jTiKey</h1>
        <p class="lead">I write instrumental music and songs in Ableton Live, and release them under this name. Press the
          record to start with {{ featuredTrack.title }}.</p>
      </div>
    </section>

    <section class="section">
      <h2>Pick a track</h2>
      <ul class="releases">
        <li v-for="release in releases" :key="release.cover">
          <img
            :src="`/img/covers/${release.cover}.jpg`"
            :alt="`Cover of ${release.title}`"
            width="300"
            height="300"
            loading="lazy"
          />
          <ul>
            <li v-for="track in release.tracks" :key="track.id">
              <button
                type="button"
                :aria-pressed="chosen?.id === track.id"
                @click="choose(track)"
              >
                <span>{{ track.title }}</span>
                <span class="length">{{ track.length }}</span>
              </button>
            </li>
          </ul>
        </li>
      </ul>
      <div class="actions">
        <a class="btn" :href="links.spotify">Follow jTiKey on Spotify</a>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Dusk sky, after the lightdrop cover. */
.hero {
  position: relative;
  background: linear-gradient(#143642, #1f5560 45%, #7d3b3a 80%, #220c13);
}

/* Dissolves into the sky on the left; the record sits in the space beside the figure. */
.photo {
  position: absolute;
  top: 0;
  right: 0;
  width: 68%;
  height: 100%;
  object-fit: cover;
  object-position: 100% 60%;
  mask:
    linear-gradient(to right, transparent, #000 50%),
    linear-gradient(rgb(0 0 0 / 0.35), #000 30% 72%, transparent);
  mask-composite: intersect;
}

.intro {
  position: relative;
  margin: auto 0;
  max-width: 34%;
}

h1 {
  font-size: clamp(5.5rem, 12vw, 13rem);
  font-weight: 300;
  margin-bottom: 24px;
}

.lead {
  max-width: 20em;
}

h2 {
  letter-spacing: 0;
  word-spacing: 0.12em;
}

.releases {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 56px clamp(24px, 4vw, 56px);
  margin: 48px 0 64px;
}

.releases img {
  width: 100%;
  height: auto;
  margin-bottom: 10px;
}

button {
  width: 100%;
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 11px 0;
  border: 0;
  border-bottom: 1px solid rgb(251 238 230 / 0.22);
  background: none;
  text-align: left;
}

button:hover,
button[aria-pressed='true'] {
  color: #ff8d7e;
  border-color: currentColor;
}

.length {
  font-variant-numeric: tabular-nums;
}

@media (max-width: 760px) {
  .releases {
    grid-template-columns: 1fr 1fr;
  }
  .hero {
    padding-top: calc(min(100vw, 560px) + 8px);
  }
  .photo {
    width: 100%;
    height: min(100vw, 560px);
    mask: linear-gradient(rgb(0 0 0 / 0.15) 12%, #000 34% 78%, transparent);
  }
  .intro {
    max-width: none;
    margin: 0;
  }
}
</style>
