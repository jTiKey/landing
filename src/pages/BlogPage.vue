<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { blogLink, categories, posts, readableDate } from '@/posts'

const route = useRoute()

// The built page lists every post, so the address's category applies once Vue has taken over.
const mounted = ref(false)
onMounted(() => (mounted.value = true))

const current = computed(() =>
  mounted.value ? categories.find((category) => category === route.query.category) : undefined,
)
const shown = computed(() =>
  current.value ? posts.filter((post) => post.category === current.value) : posts,
)
</script>

<template>
  <div class="blog">
    <!-- The disc is the full stop after this word. -->
    <h1>Blog</h1>
    <nav v-if="categories.length > 1" aria-label="Categories">
      <RouterLink
        v-for="category in [undefined, ...categories]"
        :key="category ?? ''"
        :to="blogLink(category)"
        :class="{ current: category === current }"
        :aria-current="category === current ? 'true' : undefined"
        >{{ category ?? 'All' }}</RouterLink
      >
    </nav>
    <ul v-if="posts.length">
      <li v-for="post in shown" :key="post.slug">
        <RouterLink :to="post.path">
          <p>
            <time :datetime="post.date">{{ readableDate(post.date) }}</time>
            <span v-if="post.category" class="category">{{ post.category }}</span>
          </p>
          <div>
            <h2>{{ post.title }}</h2>
            <p>{{ post.description }}</p>
            <p v-if="post.draft"><strong>Draft, only visible here</strong></p>
          </div>
        </RouterLink>
      </li>
    </ul>
    <p v-else class="lead">Nothing here yet. The first post is on its way.</p>
  </div>
</template>

<style scoped>
.blog {
  min-height: 86svh;
  padding: 130px var(--gutter) clamp(56px, 9vw, 128px);
}

h1 {
  font-size: var(--title);
  margin-bottom: clamp(48px, 7vw, 96px);
}

nav {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 32px;
}

nav a {
  padding: 0.35em 1em;
  border-radius: 99px;
  box-shadow: inset 0 0 0 2px var(--ink);
  font-weight: 600;
  text-decoration: none;
}

nav a:hover {
  background: color-mix(in srgb, var(--ink) 12%, transparent);
}

nav a.current {
  background: var(--ink);
  color: var(--bg);
}

.category {
  display: block;
  font-weight: 600;
}

li a {
  display: grid;
  grid-template-columns: minmax(10em, 1fr) 3fr;
  gap: 8px 32px;
  padding: 28px 0;
  border-top: 2px solid var(--ink);
  text-decoration: none;
}

h2 {
  font-size: clamp(1.4rem, 2.6vw, 2.2rem);
  line-height: 1.1;
}

h2 + p {
  margin-top: 10px;
}

li a:hover h2 {
  text-decoration: underline;
  text-decoration-thickness: 3px;
}

@media (max-width: 760px) {
  li a {
    grid-template-columns: 1fr;
  }
  .category {
    display: inline;
    margin-left: 0.6em;
  }
}
</style>
