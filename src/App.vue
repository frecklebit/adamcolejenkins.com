<script setup lang="ts">
import { ref } from 'vue'
import HeroSection from './components/HeroSection.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import WorkSection from './components/WorkSection.vue'
import AboutSection from './components/AboutSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import ResumeSheet from './components/ResumeSheet.vue'
import ResumeModal from './components/ResumeModal.vue'

const resumeOpen = ref(false)
const openResume = () => (resumeOpen.value = true)
const closeResume = () => (resumeOpen.value = false)
</script>

<template>
  <a class="skip-link" href="#content">Skip to content</a>

  <main id="content" class="content" tabindex="-1">
    <HeroSection @open-resume="openResume" />
    <ExperienceSection />
    <SkillsSection />
    <WorkSection />
    <AboutSection />
  </main>

  <!-- Print-only resume: the screen version lives in the modal. -->
  <div class="show-for-print">
    <ResumeSheet />
  </div>

  <SiteFooter />

  <ResumeModal :open="resumeOpen" @close="closeResume" />
</template>
