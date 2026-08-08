<script setup lang="ts">
import Testimonial from './Testimonial.vue'
import type { Project } from '@/types/content'

const props = defineProps<{ project: Project }>()

const thumb = `/assets/img/${props.project.thumbnail}.png`
const thumb2x = `/assets/img/${props.project.thumbnail}@2x.png`
</script>

<template>
  <div class="project">
    <div class="project__showcase">
      <div class="project__blurb">
        <h3>{{ project.title }}</h3>
        <ul class="project__tags tags tags__strong">
          <li><span>{{ project.tags }}</span></li>
        </ul>
        <p>{{ project.description }}</p>

        <p v-if="project.website">
          <a :href="project.website" class="button" target="_blank" rel="noopener">
            Visit Website
          </a>
        </p>
      </div>

      <div class="project__thumbnail">
        <img :src="thumb" :alt="`${project.title} Showcase`" :srcset="`${thumb2x} 2x`" />
      </div>
    </div>

    <div
      v-for="(testimonial, i) in project.testimonials"
      :key="i"
      class="project__testimonial"
    >
      <Testimonial :testimonial="testimonial" />
    </div>
  </div>
</template>
