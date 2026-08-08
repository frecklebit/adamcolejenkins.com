<script setup lang="ts">
import AppLogo from './AppLogo.vue'
import { useContent } from '@/composables/useContent'

const { lang, resume } = useContent()
</script>

<template>
  <footer class="footer section">
    <div class="section__content">
      <div class="footer__content">
        <a href="#content" class="footer__signature" aria-label="Back to top">
          <AppLogo :size="50" color="#db8c6e" />
        </a>
        <p>{{ lang.footer.copyright }}</p>
        <p class="social-media">
          <a
            v-for="social in resume.social"
            :key="social.outlet"
            :href="social.url"
            :aria-label="`Find me on ${social.outlet}`"
            target="_blank"
            rel="noopener"
          >
            <i class="fa" :class="`fa-${social.outlet.toLowerCase()}`" aria-hidden="true"></i>
          </a>
        </p>
      </div>
    </div>
  </footer>
</template>
