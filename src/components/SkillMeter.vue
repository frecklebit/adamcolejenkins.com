<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    label: string
    value: number
    max?: number
    tags?: string
    color?: string
  }>(),
  { max: 100, tags: '', color: '#db8c6e' },
)

const pct = computed(() => `${Math.round((props.value / props.max) * 100)}%`)
</script>

<template>
  <div class="skill">
    <div class="skill__blurb">
      <p class="skill__name"><strong>{{ label }}</strong></p>
      <p v-if="tags"><small>{{ tags }}</small></p>
    </div>
    <div class="skill__meter">
      <div
        class="meter"
        role="meter"
        :aria-valuenow="value"
        :aria-valuemin="0"
        :aria-valuemax="max"
        :aria-label="`${label}: ${pct}`"
      >
        <div class="meter__fill" :style="{ width: pct, backgroundColor: color }"></div>
      </div>
    </div>
  </div>
</template>
