<script setup lang="ts">
import AppLogo from './AppLogo.vue'
import SkillDots from './SkillDots.vue'
import { useContent } from '@/composables/useContent'

defineProps<{ titleId?: string }>()

const { resume } = useContent()

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1)
}

const contactEntries = Object.entries(resume.contact) as [string, string][]
</script>

<template>
  <div class="resume">
    <div class="resume__profile">
      <div class="resume__profile__header">
        <div class="header">
          <div class="header__logo">
            <AppLogo :size="100" color="#db8c6e" />
          </div>
          <div class="header__text">
            <h2 :id="titleId">{{ resume.name }}</h2>
            <p><strong>Hello</strong> {{ resume.blurb }}</p>
          </div>
        </div>
      </div>

      <div class="resume__profile__contact">
        <div class="table-list">
          <div v-for="[key, value] in contactEntries" :key="key" class="table-list__item">
            <div class="table-list__item--label">{{ capitalize(key) }}</div>
            <div class="table-list__item--text">{{ value }}</div>
          </div>
        </div>
      </div>
    </div>

    <div class="resume__experience">
      <h3 class="resume__header">Experience</h3>

      <div class="resume__experience__container">
        <div
          v-for="job in resume.experience"
          :key="job.company + job.date"
          class="resume__experience__item"
        >
          <div class="resume__experience__item--left">
            <h4>{{ job.company }}</h4>
            <p class="small">{{ job.date }}</p>
          </div>
          <div class="resume__experience__item--right">
            <h5>{{ job.title }}</h5>
            <ul>
              <li v-for="(duty, i) in job.duties" :key="i"><span>{{ duty }}</span></li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <div class="resume__about">
      <div class="resume__about__left">
        <div class="resume__about__education">
          <h3 class="resume__header">Education</h3>
          <template v-for="edu in resume.education" :key="edu.degree">
            <h4>{{ edu.degree }}</h4>
            <p>Graduated {{ edu.school }} {{ edu.year }}</p>
          </template>
        </div>

        <div class="resume__about__hobbies">
          <h3 class="resume__header">Hobbies</h3>
          <p>{{ resume.hobbies }}</p>
        </div>
      </div>

      <div class="resume__about__skills">
        <h3 class="resume__header">Skills</h3>
        <SkillDots
          v-for="skill in resume.skills"
          :key="skill.label"
          :label="skill.label"
          :level="skill.level"
          :max="5"
        />
      </div>

      <div class="resume__about__social">
        <h3 class="resume__header">Social</h3>
        <div class="table-list">
          <div v-for="social in resume.social" :key="social.outlet" class="table-list__item">
            <div class="table-list__item--label">{{ social.outlet }}</div>
            <div class="table-list__item--text">{{ social.username }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
