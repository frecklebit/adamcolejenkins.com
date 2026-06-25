<script setup lang="ts">
import HeadingGroup from './HeadingGroup.vue'
import SkillMeter from './SkillMeter.vue'
import { useContent } from '@/composables/useContent'

const { lang, skills } = useContent()
</script>

<template>
  <section id="skills" class="skills section hide-for-print" aria-labelledby="skills-heading">
    <HeadingGroup id="skills-heading" :h2="lang.skills.heading" :h3="lang.skills.subheading" />

    <div class="section__content">
      <div class="skills__list">
        <SkillMeter
          v-for="skill in skills"
          :key="skill.id"
          :label="skill.label"
          :tags="skill.tags"
          :value="skill.level"
          :color="skill.color"
        />
      </div>
    </div>
  </section>
</template>
