<script setup lang="ts">
import { links, ownProjects } from '@/content'
import { demo, openVideo, toggleHeart } from '@/state'
import EmoteFace from '@/components/EmoteFace.vue'
import HeartIcon from '@/components/HeartIcon.vue'
import ProjectLink from '@/components/ProjectLink.vue'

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
        <h1>My projects</h1>
        <ul class="overview">
          <li v-for="project in ownProjects" :key="project.title">
            <ProjectLink :url="project.url">
              <h2>{{ project.title }}</h2>
              <p>{{ project.text }}</p>
              <span class="arrow" aria-hidden="true">{{ project.url.startsWith('#') ? '↓' : '→' }}</span>
            </ProjectLink>
          </li>
        </ul>
      </div>
    </section>

    <section id="auto-like" class="section demo">
      <div class="about">
        <h2>YouTube Auto-Like</h2>
        <p class="lead">
          My extension for Chrome and Edge. Tap the heart once for a channel, and every video you open
          from that channel is liked for you.
        </p>
        <div class="actions">
          <a class="btn" :href="links.store">Add to Chrome</a>
          <a class="btn outline" :href="links.edgeStore">Add to Edge</a>
          <a :href="links.extensionSource">Read the source</a>
        </div>
      </div>
      <div class="try">
        <h3>Try it here</h3>
        <p aria-live="polite">
          <template v-if="demo.on">
            Auto-like is on. Open another video and watch it get liked.
          </template>
          <template v-else>
            Auto-like is off, so opening a video does nothing extra. Turn it on, then open another
            one.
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

    <section class="section more">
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
        <a :href="links.extensionSite">the extension’s own page</a>.
      </p>
    </section>

    <section id="comment-filter" class="section filter">
      <div>
        <h2>Comment Filter for Reddit</h2>
        <p class="lead">
          A Chrome extension that clears up Reddit threads. Show, fold or remove pinned comments,
          moderators, bots and the accounts you have blocked.
        </p>
        <p>
          Folded comments stay one click away. It works on the current Reddit design and on
          old.reddit.com, with no ads or tracking, and nothing is sent to me.
        </p>
        <div class="actions">
          <strong>Coming soon to the Chrome Web Store</strong>
          <a :href="links.commentFilterPrivacy">Privacy policy</a>
        </div>
        <p class="note">Not affiliated with or endorsed by Reddit, Inc.</p>
      </div>
      <img
        src="/img/projects/comment-filter.webp"
        alt="A Reddit thread with its pinned comment folded into a small bar, beside the extension’s popup with Show, Fold and Remove buttons for each group"
        width="1200"
        height="750"
        loading="lazy"
      />
    </section>

    <section id="sky" class="section sky">
      <div>
        <h2>True Sky Chart</h2>
        <p class="lead">
          A zodiac wheel that shows where the Sun, Moon and planets are now, or on any date from 1600
          to 2400, with their aspects, retrogrades and houses.
        </p>
        <p>
          Add a birth chart to see it on its own or together with the current sky, in the Western,
          Vedic or true sidereal zodiac.
        </p>
        <div class="actions">
          <a class="btn" :href="links.sky">Open the chart</a>
          <a :href="links.skyZodiacs">How the three zodiacs differ</a>
        </div>
      </div>
      <a :href="links.sky">
        <img
          src="/img/projects/sky.webp"
          alt="True Sky Chart: a coloured zodiac wheel with planets joined by aspect lines, beside a table of their positions"
          width="1200"
          height="750"
          loading="lazy"
        />
      </a>
    </section>

    <section class="section emotes">
      <EmoteFace mood="muted" />
      <div>
        <h2>Runeterra Emote Disabler</h2>
        <p class="lead">
          A Windows app that mutes your opponent’s emotes at the start of every Legends of Runeterra
          match. Open it, leave it running, and play.
        </p>
        <div class="actions">
          <RouterLink class="btn" :to="{ name: 'emotes' }">See how it works</RouterLink>
          <a :href="links.emotesDownload">Download for Windows</a>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.intro {
  margin: auto 0 auto 50%;
}

h1 {
  font-size: clamp(2.7rem, 6.200vw, 6rem);
  margin-bottom: 28px;
}

.overview a {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 4px 20px;
  align-items: center;
  padding: 16px 0;
  border-top: 2px solid var(--ink);
  text-decoration: none;
}

.overview h2 {
  font-size: clamp(1.15rem, 1.7vw, 1.5rem);
  line-height: 1.2;
}

.overview p {
  grid-column: 1;
  line-height: 1.4;
}

.overview a:hover h2 {
  text-decoration: underline;
  text-decoration-thickness: 3px;
}

.arrow {
  grid-area: 1 / 2 / span 2;
  font-size: 1.6rem;
  line-height: 1;
}

.demo {
  display: grid;
  grid-template-columns: 1fr 1.4fr;
  gap: 40px 64px;
  align-items: start;
  background: #17130a;
  color: #fff6d6;
}

.about {
  grid-column: 1 / -1;
  margin-bottom: 24px;
}

.about .lead {
  margin: 20px 0 28px;
}

.demo .btn.outline {
  background: none;
  color: inherit;
  box-shadow: inset 0 0 0 2px currentColor;
}

.demo .btn.outline:hover {
  background: #fff6d6;
  color: #17130a;
}

.try p {
  margin: 14px 0 28px;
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

/* Auto-Like's yellow, for the rest of its story. */
.more {
  background: #ffd23f;
  color: #17130a;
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

/* The pale and deep teal of the extension's store images. */
.filter {
  background: #edf3f3;
  color: #17313c;
}

.filter,
.sky {
  display: grid;
  grid-template-columns: 1fr 1.4fr;
  gap: 40px 64px;
  align-items: center;
}

/* The chart's own night blue and gold. */
.sky {
  background: #10202b;
  color: #e6edf0;
}

.filter .lead,
.sky .lead {
  margin: 20px 0 16px;
}

.filter .actions,
.sky .actions {
  margin-top: 28px;
}

.sky .btn {
  background: #f0b541;
  color: #10202b;
}

.filter img,
.sky img {
  width: 100%;
  height: auto;
  border-radius: 14px;
}

.sky img {
  box-shadow: 0 0 0 1px rgb(230 237 240 / 0.2);
}

/* Black and white, like the app. */
.emotes {
  --paper: #000;
  display: grid;
  grid-template-columns: 1fr 1.4fr;
  gap: 40px 64px;
  align-items: center;
  background: #000;
  color: #fff;
}

.emotes svg {
  justify-self: center;
  width: min(100%, 300px);
}

.emotes .lead {
  margin: 20px 0 28px;
}

.emotes .btn {
  background: #fff;
  color: #000;
}

@media (max-width: 760px) {
  .intro {
    margin: 0;
  }
  .demo,
  .filter,
  .sky,
  .emotes {
    grid-template-columns: 1fr;
  }
  .try p {
    min-height: 0;
  }
  .emotes svg {
    justify-self: start;
    width: 160px;
  }
}
</style>
