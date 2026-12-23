<script setup lang="ts">
import { featuredTrack, links, releases } from '@/content'
import { choose, chosen } from '@/spotify'
</script>

<template>
  <div>
    <section class="hero">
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
  background: linear-gradient(#143642, #1f5560 45%, #7d3b3a 80%, #220c13);
}

.intro {
  margin: auto 0;
  max-width: 42%;
}

h1 {
  font-size: clamp(5.5rem, 14vw, 14rem);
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
  .intro {
    max-width: none;
    margin: 0;
  }
}
</style>
