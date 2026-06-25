<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    label: string
    level: number
    max?: number
  }>(),
  { max: 5 },
)

// Replaces the old Snap.svg dot rendering: `max` dots, filled up to `level`.
const dots = computed(() =>
  Array.from({ length: props.max }, (_, i) => i < props.level),
)
</script>

<template>
  <div class="skill-level">
    <div class="skill-level__label">
      <span>{{ label }}</span>
    </div>
    <div class="skill-level__meter">
      <div
        class="dots"
        role="meter"
        :aria-valuenow="level"
        :aria-valuemin="0"
        :aria-valuemax="max"
        :aria-label="`${label}: ${level} out of ${max}`"
      >
        <span
          v-for="(filled, i) in dots"
          :key="i"
          class="dots__dot"
          :class="filled ? 'dots__dot--filled' : 'dots__dot--empty'"
        ></span>
      </div>
    </div>
  </div>
</template>
