<script setup lang="ts">
// Section heading group (was partials/hgroup.hbs). The h2 carries an id so the
// enclosing <section> can reference it via aria-labelledby.
defineProps<{
  id: string
  h2: string
  h3?: string
}>()
</script>

<template>
  <hgroup class="section__header">
    <h2 :id="id">{{ h2 }}</h2>
    <p v-if="h3" class="subheader">{{ h3 }}</p>
  </hgroup>
</template>
