<script setup lang="ts">
import InfoTip from '@/components/InfoTip.vue'
import { contributions, links, projects, reviews, skills } from '@/content'
import { useEmail } from '@/email'

const email = useEmail()

// The first review that says "Slava" gets a note explaining the name.
const noted = reviews.findIndex((review) => review.quote.includes('Slava'))
const [beforeName, ...rest] = reviews[noted]!.quote.split('Slava')
const afterName = rest.join('Slava')
</script>

<template>
  <div>
    <section class="hero">
      <h1>Django in the back, Vue in the front</h1>
      <p class="lead">
        I’m a self-taught full stack developer, working for Energetix Holdings since 2023. I’ve also
        freelanced since 2015: 55 jobs on Upwork, more than 3,500 hours and a 100% Job Success score.
      </p>
    </section>

    <section class="section projects">
      <h2>Selected projects</h2>
      <article v-for="project in projects" :key="project.image">
        <img
          :src="`/img/projects/${project.image}.webp`"
          :alt="project.alt"
          width="1200"
          :height="project.height"
          loading="lazy"
        />
        <div>
          <h3>{{ project.title }}</h3>
          <p>{{ project.when }}</p>
          <p>{{ project.text }}</p>
          <a v-if="project.url" :href="project.url">Visit {{ project.title }}</a>
        </div>
      </article>
    </section>

    <section class="section reviews">
      <h2>What clients say</h2>
      <div>
        <figure v-for="(review, i) in reviews" :key="review.from">
          <blockquote v-if="i === noted">
            “{{ beforeName
            }}<span class="name"
              >Slava<InfoTip label="Who is Slava?">Slava is short for Viacheslav</InfoTip></span
            >{{ afterName }}”
          </blockquote>
          <blockquote v-else>“{{ review.quote }}”</blockquote>
          <figcaption>{{ review.from }}</figcaption>
        </figure>
      </div>
      <a :href="links.upwork">Read every review on Upwork</a>
    </section>

    <section class="section">
      <h2>What I work with</h2>
      <dl>
        <div v-for="skill in skills" :key="skill.area">
          <dt>{{ skill.area }}</dt>
          <dd>{{ skill.list }}</dd>
        </div>
      </dl>
    </section>

    <section class="section merged">
      <div>
        <h2>Merged upstream</h2>
        <p>Changes of mine that were accepted into other people’s projects.</p>
      </div>
      <ul>
        <li v-for="item in contributions" :key="item.url">
          <a :href="item.url">
            <h3>{{ item.project }}</h3>
            <span>{{ item.what }}</span>
            <span class="year">{{ item.year }}</span>
          </a>
        </li>
      </ul>
    </section>

    <section class="section own">
      <h2>My own tools</h2>
      <div class="tools">
        <div>
          <h3>YouTube Auto-Like</h3>
          <p>
            A Chrome and Edge extension in JavaScript that likes videos from the channels you choose.
            <RouterLink :to="{ name: 'projects', hash: '#auto-like' }">Try the demo</RouterLink>
          </p>
        </div>
        <div>
          <h3>Comment Filter for Reddit</h3>
          <p>
            A Chrome extension in JavaScript that folds or removes the comments you don’t want to see.
            <RouterLink :to="{ name: 'projects', hash: '#comment-filter' }">See how it works</RouterLink>
          </p>
        </div>
        <div>
          <h3>True Sky Chart</h3>
          <p>
            A live zodiac wheel with planet positions and birth charts, in the browser.
            <a :href="links.sky">Open the chart</a>
          </p>
        </div>
        <div>
          <h3>Runeterra Emote Disabler</h3>
          <p>
            A Python script that turns off emotes in Legends of Runeterra automatically.
            <a href="https://github.com/jTiKey/RuneterraEmoteDisabler">See the code</a>
          </p>
        </div>
      </div>
    </section>

    <section class="section hire">
      <h2>Have a project in mind?</h2>
      <div class="actions">
        <a class="btn" :href="links.upwork">Message me on Upwork</a>
        <a v-if="email" :href="`mailto:${email}`">Email {{ email }}</a>
        <a :href="links.github">Browse my GitHub</a>
      </div>
    </section>
  </div>
</template>

<style scoped>
h1 {
  font-size: clamp(2.7rem, 8vw, 7.500rem);
  max-width: 11em;
  margin: 4vh 0 40px;
}

.hero .lead {
  max-width: 30em;
  margin-top: auto;
  padding-right: 2em;
}

/* The first project is the widest; the other two share a row beneath it. */
.projects {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 64px clamp(24px, 4vw, 64px);
  padding-top: 40px;
}

.projects > h2,
.projects article:first-of-type {
  grid-column: 1 / -1;
}

.projects article:first-of-type {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 24px clamp(24px, 4vw, 64px);
  align-items: end;
}

.projects img {
  width: 100%;
  height: auto;
  border-radius: 10px;
}

.projects article:not(:first-of-type) img {
  margin-bottom: 24px;
}

.projects h3 {
  font-size: clamp(1.5rem, 2.2vw, 2rem);
}

.projects p {
  margin: 6px 0 12px;
}

.reviews {
  background: #62d49c;
  color: #0c3b2e;
}

.reviews > div {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr));
  gap: 56px clamp(32px, 6vw, 96px);
  margin: 48px 0 56px;
}

figure,
blockquote {
  margin: 0;
}

figure {
  position: relative;
}

blockquote {
  font-size: clamp(1.25rem, 1.9vw, 1.65rem);
  line-height: 1.35;
  font-weight: 550;
  text-wrap: pretty;
}

/* Keeps the info button on the same line as the name. */
.name {
  white-space: nowrap;
}

figcaption {
  margin-top: 16px;
}

dl {
  margin: 40px 0 0;
}

dl div {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 4px 64px;
  padding: 18px 0;
  border-top: 1px solid rgb(226 242 230 / 0.25);
}

dt {
  font-weight: 700;
}

dd {
  margin: 0;
}

.merged {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 40px 64px;
  background: #e2f2e6;
  color: #0c3b2e;
}

.merged h2 {
  margin-bottom: 20px;
}

.merged li a {
  display: grid;
  grid-template-columns: 5fr 8fr auto;
  gap: 4px 24px;
  align-items: baseline;
  padding: 20px 0;
  border-bottom: 1px solid rgb(12 59 46 / 0.3);
  text-decoration: none;
}

.merged li a:hover h3 {
  text-decoration: underline;
}

.merged li:first-child a {
  padding-top: 0;
}

.year {
  font-variant-numeric: tabular-nums;
}

.tools {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr));
  gap: 40px 64px;
  margin-top: 40px;
}

.tools h3 {
  margin-bottom: 10px;
}

.hire {
  padding-top: 0;
}

.hire .actions {
  margin-top: 32px;
}

@media (max-width: 760px) {
  .projects,
  .projects article:first-of-type,
  dl div {
    grid-template-columns: 1fr;
  }
  h1 {
    margin-top: 0;
  }
  .hero .lead {
    padding: 0;
  }
}

@media (max-width: 960px) {
  .merged {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .merged li a {
    grid-template-columns: 1fr auto;
  }
  .merged li h3 {
    grid-column: 1 / -1;
  }
}
</style>
