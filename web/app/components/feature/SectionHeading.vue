<template>
  <div class="section-heading mb-4">
    <div class="section-heading-content">
      <div class="section-heading-label-row">
        <slot name="icon" />
        <h2 class="section-heading-title">{{ title }}</h2>
        <NuxtLink v-if="to" :to="to" class="section-heading-link">
          <span>{{ label }}</span>
          <VIcon :icon="chevronIcon" size="16" />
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
.section-heading {
  display: block;
}

.section-heading-content {
  min-width: 0;
}

.section-heading-label-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.section-heading-title {
  font-family: var(--shk-font-family-display);
  font-size: 1.22rem;
  font-weight: 800;
  color: var(--shk-color-navy-800);
  margin: 0;
  letter-spacing: -0.01em;
  line-height: 1.3;
}

.section-heading-subtitle {
  font-size: 0.85rem;
  color: var(--shk-color-ink-soft);
  margin: 0.15rem 0 0;
  line-height: 1.5;
}

/* رابط «عرض الكل» — طرف الصف المقابل (يسار في العربية) */
.section-heading-link {
  display: inline-flex;
  align-items: center;
  gap: 0.2rem;
  margin-inline-start: auto;
  color: var(--shk-color-navy-800);
  text-decoration: none;
  font-size: 0.85rem;
  font-weight: 700;
  white-space: nowrap;
  transition: color 0.2s ease;
}

.section-heading-link:hover {
  color: var(--shk-color-accent-hover);
}
</style>
