<template>
  <div class="section-heading mb-6">
    <div class="section-heading-content">
      <div class="section-heading-label-row">
        <div class="section-heading-accent-bar" />
        <h2 class="section-heading-title">{{ title }}</h2>
      </div>
      <p v-if="subtitle" class="section-heading-subtitle">{{ subtitle }}</p>
    </div>
    <NuxtLink v-if="to" :to="to" class="section-heading-link">
      <span>{{ label }}</span>
      <div class="section-heading-link-icon">
        <VIcon :icon="chevronIcon" size="15" />
      </div>
    </NuxtLink>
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
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.section-heading-content {
  flex: 1;
  min-width: 0;
}

.section-heading-label-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

/* خط أكسنت جانبي ملون */
.section-heading-accent-bar {
  width: 4px;
  height: 26px;
  border-radius: var(--shk-radius-full);
  background: var(--shk-gradient-accent);
  flex-shrink: 0;
}

.section-heading-title {
  font-size: 1.3125rem;
  font-weight: 800;
  color: var(--shk-color-ink);
  margin: 0;
  letter-spacing: -0.02em;
  line-height: 1.25;
}

.section-heading-subtitle {
  font-size: 0.875rem;
  color: var(--shk-color-slate-600);
  margin: 0.375rem 0 0 1.75rem; /* indent to align with title */
  line-height: 1.5;
}

/* رابط "عرض الكل" */
.section-heading-link {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  color: var(--shk-color-accent);
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 700;
  white-space: nowrap;
  padding: 0.375rem 0.875rem;
  border-radius: var(--shk-radius-full);
  border: 1.5px solid rgba(0, 160, 187, 0.25);
  background: rgba(0, 160, 187, 0.05);
  transition:
    background var(--shk-duration-fast) ease,
    border-color var(--shk-duration-fast) ease,
    transform var(--shk-duration-fast) ease;
  align-self: center;
}

.section-heading-link:hover {
  background: rgba(0, 160, 187, 0.12);
  border-color: rgba(0, 160, 187, 0.5);
  transform: translateX(-2px);
}

[dir='ltr'] .section-heading-link:hover {
  transform: translateX(2px);
}

.section-heading-link-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: rgba(0, 160, 187, 0.1);
}
</style>