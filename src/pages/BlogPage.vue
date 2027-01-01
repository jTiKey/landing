<script setup lang="ts">
import { posts, readableDate } from '@/posts'
</script>

<template>
  <div class="blog">
    <!-- The disc is the full stop after this word. -->
    <h1>Blog</h1>
    <ul v-if="posts.length">
      <li v-for="post in posts" :key="post.slug">
        <RouterLink :to="post.path">
          <time :datetime="post.date">{{ readableDate(post.date) }}</time>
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
}
</style>
