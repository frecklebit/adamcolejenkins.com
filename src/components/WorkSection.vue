<script setup lang="ts">
import HeadingGroup from './HeadingGroup.vue'
import ProjectCard from './ProjectCard.vue'
import { useContent } from '@/composables/useContent'

const { lang, projects } = useContent()
</script>

<template>
  <section id="work" class="section projects hide-for-print" aria-labelledby="work-heading">
    <HeadingGroup id="work-heading" :h2="lang.projects.heading" :h3="lang.projects.subheading" />

    <div class="section__content">
      <ProjectCard v-for="project in projects" :key="project.title" :project="project" />
    </div>
  </section>
</template>
