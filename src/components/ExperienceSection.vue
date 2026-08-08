<script setup lang="ts">
import HeadingGroup from './HeadingGroup.vue'
import { useContent } from '@/composables/useContent'

const { lang } = useContent()

// Three areas of experience, each with its FontAwesome icon (as in the
// original experience.hbs).
const areas = [
  { icon: 'fa-diamond', area: lang.experience.research },
  { icon: 'fa-tint', area: lang.experience.interface },
  { icon: 'fa-code', area: lang.experience.code },
]
</script>

<template>
  <section
    id="experience"
    class="experience section hide-for-print"
    aria-labelledby="experience-heading"
  >
    <HeadingGroup
      id="experience-heading"
      :h2="lang.experience.heading"
      :h3="lang.experience.subheading"
    />

    <div class="section__content">
      <div v-for="item in areas" :key="item.icon" class="experience__item">
        <i class="fa fa-3x" :class="item.icon" aria-hidden="true"></i>
        <h3>{{ item.area.heading }}</h3>
        <p>{{ item.area.blurb }}</p>
      </div>
    </div>
  </section>
</template>
