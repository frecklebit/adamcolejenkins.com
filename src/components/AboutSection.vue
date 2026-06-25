<script setup lang="ts">
import HeadingGroup from './HeadingGroup.vue'
import { useContent } from '@/composables/useContent'
import { useGravatar } from '@/composables/useGravatar'

const { lang, resume, site } = useContent()
const { gravatarUrl } = useGravatar()
</script>

<template>
  <section id="about" class="about section hide-for-print" aria-labelledby="about-heading">
    <HeadingGroup id="about-heading" :h2="lang.about.heading" :h3="lang.about.subheading" />

    <div class="section__content">
      <div class="about__blurb">
        <img
          class="rounded"
          :src="gravatarUrl(resume.contact.email, 220)"
          :srcset="`${gravatarUrl(resume.contact.email, 440)} 2x`"
          :alt="`${site.title}, ${site.headline}`"
        />
        <h3>{{ lang.about.hello }}</h3>
        <p>{{ resume.blurb }}</p>
      </div>

      <div class="about__facts">
        <div class="about__facts__education">
          <h3>{{ lang.about.education }}</h3>
          <template v-for="edu in resume.education" :key="edu.degree">
            <h4>{{ edu.degree }}</h4>
            <p>Graduated {{ edu.year }} {{ edu.school }}</p>
          </template>
        </div>

        <div class="about__facts__hobbies">
          <h3>{{ lang.about.hobbies }}</h3>
          <p>{{ resume.hobbies }}</p>
        </div>

        <div class="about__facts__memphis">
          <img
            src="/assets/img/memphis-photo.png"
            srcset="/assets/img/memphis-photo@2x.png 2x"
            alt="Memphis, my dog"
          />
          {{ lang.about.memphis }}
        </div>
      </div>
    </div>
  </section>
</template>
