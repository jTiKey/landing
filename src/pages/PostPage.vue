<script setup lang="ts">
import { blogLink, findPost, postHtml, readableDate } from '@/posts'

const props = defineProps<{ slug: string }>()

// The router only opens this page for a post that exists, with its text loaded.
const post = findPost(props.slug)!
const html = postHtml[props.slug]
</script>

<template>
  <article>
    <!-- The disc sits beside the date, as a bullet. -->
    <p class="date">
      <time :datetime="post.date">{{ readableDate(post.date) }}</time>
      <RouterLink v-if="post.category" class="category" :to="blogLink(post.category)">{{
        post.category
      }}</RouterLink>
      <strong v-if="post.draft"> (draft)</strong>
    </p>
    <h1>{{ post.title }}</h1>
    <div class="text" v-html="html"></div>
    <p class="back"><RouterLink :to="{ name: 'blog' }">All posts</RouterLink></p>
  </article>
</template>

<style scoped>
article {
  min-height: 86svh;
  padding: 130px var(--edge) clamp(56px, 9vw, 128px);
}

.date {
  padding-left: 30px;
  line-height: 28px;
}

.category {
  margin-left: 0.8em;
  font-weight: 600;
}

h1 {
  font-size: clamp(2.2rem, 5vw, 3.8rem);
  margin: 20px 0 48px;
  overflow-wrap: break-word;
}

.text {
  font-size: 1.2rem;
  line-height: 1.65;
  overflow-wrap: break-word;
}

.text :deep(> *) {
  max-width: none;
  margin: 0 0 1.2em;
}

.text :deep(> h2) {
  font-size: 1.9rem;
  margin: 1.8em 0 0.6em;
}

.text :deep(> h3) {
  margin: 1.8em 0 0.6em;
}

.text :deep(ul) {
  list-style: disc;
}

.text :deep(:is(ul, ol)) {
  padding-left: 1.3em;
}

.text :deep(li + li) {
  margin-top: 0.4em;
}

.text :deep(blockquote) {
  margin: 1.8em 0;
  padding-left: 1.3em;
  border-left: 4px solid var(--disc);
}

.text :deep(img) {
  height: auto;
  border-radius: 14px;
}

.text :deep(code) {
  padding: 0.15em 0.35em;
  border-radius: 5px;
  background: color-mix(in srgb, var(--ink) 10%, transparent);
  font-family: ui-monospace, Consolas, Menlo, monospace;
  font-size: 0.88em;
}

.text :deep(pre) {
  padding: 20px 24px;
  border-radius: 14px;
  background: var(--foot);
  color: var(--foot-ink);
  line-height: 1.5;
  overflow-x: auto;
}

.text :deep(pre code) {
  padding: 0;
  background: none;
}

.text :deep(table) {
  display: block;
  overflow-x: auto;
  border-collapse: collapse;
}

.text :deep(:is(th, td)) {
  padding: 8px 16px 8px 0;
  border-bottom: 1px solid var(--ink);
  text-align: left;
}

.text :deep(hr) {
  border: 0;
  border-top: 2px solid var(--ink);
  margin: 2.5em 0;
}

.back {
  margin-top: 64px;
}
</style>
