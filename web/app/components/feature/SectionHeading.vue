<template>
  <div class="section-heading mb-6">
    <div class="section-heading-content">
      <div class="section-heading-label-row">
        <h2 class="section-heading-title"><VIcon v-if="icon" :icon="icon" size="20" class="section-heading-icon" aria-hidden="true" />{{ title }}</h2>
        <NuxtLink v-if="to" :to="to" class="section-heading-link">
          <span>{{ label }}</span>
          <div class="section-heading-link-icon">
            <VIcon :icon="chevronIcon" size="15" />
          </div>
        </NuxtLink>
      </div>
      <p v-if="subtitle" class="section-heading-subtitle">{{ subtitle }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useDirection } from '~/composables/useDirection'

withDefaults(
  defineProps<{
    title: string
    subtitle?: string
    to?: string
    label?: string
    icon?: string
  }>(),
  {
    subtitle: undefined,
    to: undefined,
    label: 'عرض الكل',
  },
)

const { language } = useDirection()

const chevronIcon = computed(() => (language.value === 'en' ? 'mdi-chevron-right' : 'mdi-chevron-left'))
</script>

<style scoped>

.section-heading-content { min-width: 0; }
.section-heading-title { display: flex; align-items: center; gap: 6px; }
.section-heading-icon { color: var(--section-icon); flex-shrink: 0; }
.section-heading-label-row { display: flex; align-items: center; gap: 12px; }
.section-heading-title { font-size: 22px; font-weight: 700; color: #00243C; margin: 0; line-height: 1.4; }
.section-heading-subtitle { font-size: 14px; color: #657482; margin: 4px 0 0; }
.section-heading-link { display: inline-flex; align-items: center; gap: 6px; margin-inline-start: auto; min-height: 44px; color: #007F91; text-decoration: none; font-size: 14px; font-weight: 600; white-space: nowrap; }
.section-heading-link-icon { display: flex; align-items: center; }
@media (max-width: 839.98px) {
 .section-heading-title { font-size: 18px; }
 .section-heading-subtitle { display: none; }
}
</style>
