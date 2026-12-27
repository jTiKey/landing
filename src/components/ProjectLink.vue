<script setup lang="ts">
// A project's `url` is either a page of this site or a section of the Projects page.
defineProps<{ url: string }>()
</script>

<template>
  <RouterLink v-if="url.startsWith('/')" :to="url"><slot /></RouterLink>
  <a v-else :href="url"><slot /></a>
</template>
