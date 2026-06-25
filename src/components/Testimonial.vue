<script setup lang="ts">
import type { Testimonial } from '@/types/content'

defineProps<{ testimonial: Testimonial }>()

// Resolve a thumbnail path that may be relative to the assets dir.
function imgSrc(path: string): string {
  return /^(https?:)?\/\//.test(path) || path.startsWith('/') ? path : `/${path}`
}
</script>

<template>
  <blockquote class="testimonial">
    <p class="testimonial__quote">&ldquo;{{ testimonial.quote }}&rdquo;</p>
    <cite class="testimonial__cite">
      <img
        class="testimonial__thumbnail"
        :src="imgSrc(testimonial.thumbnail)"
        :alt="testimonial.cite"
      />
      {{ testimonial.cite }}
    </cite>
  </blockquote>
</template>
