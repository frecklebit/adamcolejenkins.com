<script setup lang="ts">
import BaseModal from './BaseModal.vue'
import ResumeSheet from './ResumeSheet.vue'
import { usePrint } from '@/composables/usePrint'

defineProps<{ open: boolean }>()
const emit = defineEmits<{ (e: 'close'): void }>()

const { print } = usePrint()
</script>

<template>
  <BaseModal :open="open" labelledby="resume-title" @close="emit('close')">
    <div class="resume-modal">
      <div class="resume__toolbar">
        <ul class="menu align-right">
          <li>
            <button type="button" aria-label="Print resume" @click="print">
              <i class="fa fa-print" aria-hidden="true"></i>
            </button>
          </li>
          <li>
            <button type="button" aria-label="Close resume" @click="emit('close')">
              <i class="fa fa-close" aria-hidden="true"></i>
            </button>
          </li>
        </ul>
      </div>

      <ResumeSheet title-id="resume-title" />
    </div>
  </BaseModal>
</template>
