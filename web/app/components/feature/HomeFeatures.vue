<template>
  <HomeSectionBox :title="title" :subtitle="subtitle">
    <div class="features-grid">
      <div
        v-for="(feature, index) in features"
        :key="feature.key || index"
        class="features-item"
        data-aos="zoom-in"
        :data-aos-delay="index * 100"
      >
        <BaseCard class="feature-card h-100">
          <span class="feature-icon">
            <VIcon :icon="feature.icon" size="22" />
          </span>
          <div class="feature-title">{{ feature.title }}</div>
          <p v-if="feature.text" class="feature-text">{{ feature.text }}</p>
        </BaseCard>
      </div>
    </div>
  </HomeSectionBox>
</template>

<script setup lang="ts">
import type { HomeFeature } from '~/types/home'

const props = withDefaults(
  defineProps<{
    features: HomeFeature[]
    title?: string
    subtitle?: string
  }>(),
  {
    title: 'مميزات شبكني',
    subtitle: 'مزايا تجعل تجربة تسوّقك أذكى وأسهل',
  },
)

defineOptions({ name: 'HomeFeatures' })
</script>

<style scoped>
.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: var(--shk-space-md);
}

.feature-card {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  border: 1px solid rgba(0, 36, 60, 0.08);
  box-shadow: var(--shk-shadow-sm);
  transition:
    box-shadow var(--shk-duration-base) ease,
    transform var(--shk-duration-base) var(--shk-ease-spring);
}

.feature-card:hover {
  box-shadow: var(--shk-shadow-md);
  transform: translateY(-3px);
}

.feature-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: var(--shk-radius-lg);
  background: var(--shk-color-surface-soft);
  color: var(--shk-color-accent);
  margin-bottom: 0.35rem;
}

.feature-title {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--shk-color-ink);
  line-height: 1.35;
}

.feature-text {
  font-size: 0.82rem;
  color: var(--shk-color-slate-600);
  line-height: 1.5;
  margin: 0;
}
</style>
