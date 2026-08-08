<script setup lang="ts">
import { ref } from 'vue'
import AppLogo from './AppLogo.vue'
import { useContent } from '@/composables/useContent'
import { useTypedHeadline } from '@/composables/useTypedHeadline'

defineEmits<{ (e: 'open-resume'): void }>()

const { lang } = useContent()
const typedTarget = ref<HTMLElement | null>(null)

useTypedHeadline(typedTarget, lang.hero.words)
</script>

<template>
  <section id="fullscreen-hero" class="hero hide-for-print">
    <div class="hero__container">
      <div class="hero__content">
        <a href="#content" class="hero__signature" aria-label="Adam Cole Jenkins — home">
          <AppLogo :size="100" color="#ffffff" />
        </a>

        <h1 class="headline">
          <span class="intro">{{ lang.hero.intro }}</span>
          <span class="show-for-sr">{{ lang.hero.words[0] }}</span>
          <span ref="typedTarget" class="headline__typed" aria-hidden="true">{{
            lang.hero.words[0]
          }}</span>
        </h1>

        <div class="button-group modal-action">
          <button type="button" class="white button" @click="$emit('open-resume')">
            Resumé
          </button>
        </div>

        <div class="hero__page-scroll">
          <a href="#experience">
            {{ lang.hero.more }}
            <i class="fa fa-chevron-down" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
