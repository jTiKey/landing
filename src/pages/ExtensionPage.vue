<script setup lang="ts">
import { links } from '@/content'
import { demo, openVideo, toggleHeart } from '@/state'
import HeartIcon from '@/components/HeartIcon.vue'

const shots = [
  { n: 3, alt: 'The like button turns gold when the extension liked a video, in light and dark theme' },
  { n: 4, alt: 'An Auto-liking button next to Subscribed on a YouTube channel page' },
  { n: 5, alt: 'The toolbar popup listing every video the extension liked' },
  { n: 1, alt: 'The backup tab, with buttons to export and import channels and history' },
]
</script>

<template>
  <div>
    <section class="hero">
      <div class="intro">
        <h1>Tap the heart once</h1>
        <p class="lead">
          YouTube Auto-Like is my extension for Chrome and Edge. Turn it on for a channel, and every video you
          open from that channel is liked for you.
        </p>
        <div class="actions">
          <a class="btn" :href="links.store">Add to Chrome</a>
          <a class="btn outline" :href="links.edgeStore">Add to Edge</a>
          <a :href="links.extensionSource">Read the source</a>
        </div>
      </div>
    </section>

    <section class="section demo">
      <div>
        <h2>Try it here</h2>
        <p aria-live="polite">
          <template v-if="demo.on">
            The heart is on. Open another video and watch it get liked.
          </template>
          <template v-else>
            The heart is off, so opening a video does nothing extra. Tap the big heart above, or turn
            it on here.
          </template>
        </p>
        <button class="btn" type="button" :aria-pressed="demo.on" @click="toggleHeart">
          {{ demo.on ? 'Turn auto-like off' : 'Turn auto-like on' }}
        </button>
      </div>
      <ul>
        <li v-for="(video, i) in demo.videos" :key="video.title">
          <button
            type="button"
            :class="{ current: demo.current === i, liked: video.liked }"
            :aria-current="demo.current === i"
            @click="openVideo(i)"
          >
            <HeartIcon />
            <span>{{ video.title }}</span>
            <span>{{ video.liked ? 'Liked' : video.opened ? 'Opened' : 'Open' }}</span>
          </button>
        </li>
      </ul>
    </section>

    <section class="section">
      <h2>It stays out of your way</h2>
      <div class="facts">
        <div>
          <h3>Only what you open</h3>
          <p>Nothing runs in the background. A video you never open is never liked.</p>
        </div>
        <div>
          <h3>Your unlikes count</h3>
          <p>Unlike a video yourself and the extension won’t like it again.</p>
        </div>
        <div>
          <h3>No tracking</h3>
          <p>
            Free, with no ads, analytics or account, and nothing is sent to me.
            <a :href="links.extensionPrivacy">Privacy policy</a>
          </p>
        </div>
      </div>
      <div class="shots">
        <a v-for="shot in shots" :key="shot.n" :href="`/img/shots/${shot.n}.jpg`">
          <img
            :src="`/img/shots/${shot.n}.jpg`"
            :alt="shot.alt"
            width="1280"
            height="800"
            loading="lazy"
          />
        </a>
      </div>
      <p class="note">
        Not affiliated with YouTube or Google. More on
        <a :href="links.extensionSite">the extension’s own site</a>.
      </p>
    </section>
  </div>
</template>

<style scoped>
.intro {
  margin: auto 0 auto 50%;
}

h1 {
  font-size: clamp(2.7rem, 6.200vw, 6rem);
  font-weight: 900;
  margin-bottom: 28px;
}

.intro .actions {
  margin-top: 32px;
  gap: 14px 18px;
}

.outline {
  background: none;
  color: var(--ink);
  box-shadow: inset 0 0 0 2px var(--ink);
}

.outline:hover {
  background: var(--ink);
  color: var(--bg);
}

.demo {
  display: grid;
  grid-template-columns: 1fr 1.4fr;
  gap: 40px 64px;
  align-items: start;
  background: #17130a;
  color: #fff6d6;
}

.demo p {
  margin: 20px 0 28px;
  min-height: 4.7em;
}

.demo .btn {
  border: 0;
  background: #ffd23f;
  color: #17130a;
}

.demo li button {
  width: 100%;
  display: grid;
  grid-template-columns: 28px 1fr auto;
  gap: 18px;
  align-items: center;
  padding: 18px 20px;
  border: 0;
  border-radius: 14px;
  background: none;
  text-align: left;
}

.demo li button:hover {
  background: #2a2415;
}

.demo li .current {
  background: #353019;
}

.demo li svg {
  opacity: 0.35;
}

.demo li .liked {
  color: #ffd23f;
}

.demo li .liked svg {
  opacity: 1;
}

.facts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr));
  gap: 36px 56px;
  margin: 40px 0 72px;
}

.facts h3 {
  margin-bottom: 10px;
}

.shots {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr));
  gap: 24px;
}

.shots img {
  width: 100%;
  height: auto;
  border-radius: 14px;
}

.note {
  margin-top: 40px;
}

@media (max-width: 760px) {
  .intro {
    margin: 0;
  }
  .demo {
    grid-template-columns: 1fr;
  }
  .demo p {
    min-height: 0;
  }
}
</style>
