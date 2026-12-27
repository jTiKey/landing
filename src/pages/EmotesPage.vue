<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'
import EmoteFace from '@/components/EmoteFace.vue'
import { links, moods } from '@/content'
import { match, startMatch, stopMatch } from '@/state'

onMounted(startMatch)
onBeforeUnmount(stopMatch)
</script>

<template>
  <div>
    <section class="hero">
      <div class="intro">
        <h1>Runeterra Emote Disabler</h1>
        <p class="lead">
          Mutes your opponent’s emotes at the start of every Legends of Runeterra match, so you don’t
          have to click the button each time.
        </p>
        <div class="actions">
          <a class="btn" :href="links.emotesDownload">Download for Windows</a>
          <a :href="links.emotesSource">Read the source</a>
        </div>
        <p>Free and open source, with nothing to install.</p>
      </div>
      <p class="status">
        <strong>{{ moods[match.mood].title }}</strong>
        {{ moods[match.mood].text }}
      </p>
    </section>

    <section class="section moods">
      <h2>One look tells you the status</h2>
      <ul>
        <li v-for="(mood, name) in moods" :key="name">
          <EmoteFace :mood="name" />
          <h3>{{ mood.title }}</h3>
          <p>{{ mood.text }}</p>
        </li>
      </ul>
    </section>

    <section class="section start">
      <div>
        <h2>Before your first match</h2>
        <ol>
          <li>
            <h3>Check one game setting</h3>
            <p>
              In the game, open Options, then Third party tools. “Enable third party endpoints” should
              be on, with port 21337. It is on by default.
            </p>
          </li>
          <li>
            <h3>Open the app</h3>
            <p>
              Start it before the game, after it, or in the middle of a match. The file is not signed,
              so Windows or your antivirus may warn about it.
            </p>
          </li>
          <li>
            <h3>Leave it running</h3>
            <p>
              Minimize it if you like. Pause stops it until you press Resume, and closing the window
              stops the app.
            </p>
          </li>
        </ol>
      </div>
      <img
        src="/img/projects/emotes.webp"
        alt="The app window: a white face with a crossed mouth, the words Opponent muted, a Pause button and a list of recent events"
        width="544"
        height="761"
        loading="lazy"
      />
    </section>

    <section class="section how">
      <h2>How it mutes</h2>
      <div class="facts">
        <div>
          <h3>It waits for a match</h3>
          <p>The game’s own local API tells the app when a match is in progress.</p>
        </div>
        <div>
          <h3>It looks before it clicks</h3>
          <p>
            The emote button is a toggle, so the app checks the icon’s color first and clicks only if
            your opponent isn’t muted yet. Then it checks again.
          </p>
        </div>
        <div>
          <h3>It borrows your mouse</h3>
          <p>
            To click, it brings the game to the front and moves the mouse for a moment, normally once
            per match. The game’s files and memory stay untouched.
          </p>
        </div>
      </div>
      <p>
        It works in windowed mode; exclusive fullscreen hasn’t been tested. If something goes wrong, see
        <a :href="links.emotesHelp">troubleshooting</a>.
      </p>
      <p class="note">
        An unofficial tool, not affiliated with or endorsed by Riot Games. Back to
        <RouterLink :to="{ name: 'projects' }">all projects</RouterLink>.
      </p>
    </section>
  </div>
</template>

<style scoped>
.intro {
  width: 50%;
  margin: auto 0;
}

h1 {
  font-size: clamp(2.9rem, 7.4vw, 7.2rem);
  font-weight: 900;
}

/* The title's narrow letters are hard to read this small. */
h3 {
  font-stretch: 100%;
}

.intro .lead {
  max-width: 27em;
  margin: 28px 0;
}

.intro .actions + p {
  margin-top: 20px;
}

/* Centred under the disc, like the words under the face in the app. */
.status {
  position: absolute;
  left: var(--x);
  top: calc(var(--y) + var(--d) / 2 + 24px);
  width: min(36vw, 24em);
  translate: -50% 0;
  text-align: center;
  line-height: 1.4;
}

.status strong {
  display: block;
  font-size: 1.4rem;
}

.moods {
  --paper: #fff;
  background: #fff;
  color: #000;
}

.moods ul {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(190px, 100%), 1fr));
  gap: 40px 32px;
  margin-top: 56px;
}

.moods svg {
  display: block;
  width: 104px;
  margin-bottom: 20px;
}

.moods p {
  margin-top: 8px;
  line-height: 1.4;
}

.start {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 48px 64px;
  align-items: center;
}

.start img {
  justify-self: center;
  width: min(100%, 400px);
  height: auto;
  border-radius: 14px;
  box-shadow: 0 0 0 1px rgb(255 255 255 / 0.3);
}

ol {
  margin: 40px 0 0;
  padding: 0 0 0 1.4em;
}

ol li::marker {
  font-weight: 800;
}

ol li + li {
  margin-top: 28px;
}

ol p {
  margin-top: 6px;
}

.how {
  background: #1c1c1c;
}

.facts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr));
  gap: 36px 56px;
  margin: 40px 0 56px;
}

.facts h3 {
  margin-bottom: 10px;
}

.note {
  margin-top: 16px;
}

@media (max-width: 760px) {
  .hero {
    display: grid;
  }
  .intro {
    width: auto;
    margin: 0;
  }
  /* Between the disc and the title; tall enough for its longest text. */
  .status {
    position: static;
    grid-row: 1;
    width: auto;
    min-height: 5.6em;
    margin-bottom: 20px;
    translate: none;
    text-align: left;
  }
  .start {
    grid-template-columns: 1fr;
  }
  .moods li {
    display: grid;
    grid-template-columns: 72px 1fr;
    gap: 0 20px;
  }
  .moods svg {
    grid-row: span 2;
    width: 72px;
    margin: 0;
  }
}
</style>
