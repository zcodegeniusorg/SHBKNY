<template>
  <div class="section-heading mb-6">
    <div class="section-heading-content">
      <div class="section-heading-label-row">
        <div class="section-heading-accent-bar" />
        <h2 class="section-heading-title">{{ title }}</h2>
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
  gap: 0.75rem;
  flex-wrap: wrap;
}

/* خط أكسنت جانبي ملون */
.section-heading-accent-bar {
  width: 6px;
  height: 32px;
  border-radius: var(--shk-radius-full);
  background: var(--shk-gradient-accent);
  flex-shrink: 0;
  box-shadow: 0 0 10px rgba(0, 160, 187, 0.4);
}

.section-heading-title {
  font-size: 1.6rem;
  font-weight: 900;
  color: var(--shk-color-ink);
  margin: 0;
  letter-spacing: -0.02em;
  line-height: 1.25;
}

.section-heading-subtitle {
  font-size: 0.95rem;
  color: var(--shk-color-slate-500);
  margin: 0.25rem 0 0;
  margin-inline-start: 1.5rem; /* indent to align with title */
  line-height: 1.5;
}

/* رابط "عرض الكل": يُثبَّت في أقصى طرف صف العنوان (يسار في العربية، يمين في الإنجليزية) */
.section-heading-link {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  margin-inline-start: auto;
  color: var(--shk-color-accent);
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 700;
  white-space: nowrap;
  padding: 0.375rem 0.875rem;
  border-radius: var(--shk-radius-full);
  border: 1.5px solid rgba(0, 160, 187, 0.25);
  background: rgba(0, 160, 187, 0.05);
  transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  align-self: center;
}

.section-heading-link:hover {
  background: var(--shk-gradient-accent);
  color: #fff;
  border-color: transparent;
  transform: translateX(-4px) scale(1.05);
  box-shadow: 0 4px 12px rgba(0, 160, 187, 0.3);
}

.section-heading-link:hover .section-heading-link-icon {
  background: rgba(255, 255, 255, 0.2);
}

[dir='ltr'] .section-heading-link:hover {
  transform: translateX(4px) scale(1.05);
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
@media (max-width: 839.98px) {
  .section-heading-title { font-size: 1.25rem; }
}
</style>