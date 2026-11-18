<template>
  <section class="home-features-section">
    <VContainer :max-width="'var(--shk-container-max-width)'">
      <div class="features-row">
        <div
          v-for="(feat, i) in displayFeatures"
          :key="feat.key || i"
          class="feature-item"
          data-aos="fade-up"
          :data-aos-delay="i * 80"
        >
          <div class="feature-icon-wrap">
            <VIcon :icon="feat.icon" size="30" />
          </div>
          <div class="feature-info">
            <div class="feature-title">{{ feat.title }}</div>
            <div v-if="feat.text" class="feature-text">{{ feat.text }}</div>
          </div>
        </div>
      </div>
    </VContainer>
  </section>
</template>

<script setup lang="ts">
import type { HomeFeature } from '~/types/home'

const STATIC_FEATURES: HomeFeature[] = [
  { key: 'f1', icon: 'mdi-percent-outline',        title: 'عروض مستقرة',       text: 'وتخفيضات حقيقية' },
  { key: 'f2', icon: 'mdi-shield-check-outline',   title: 'متاجر موثوقة',     text: 'لضمان الجودة' },
  { key: 'f3', icon: 'mdi-truck-fast-outline',     title: 'شحن سريع',         text: 'داخل الكويت والخليج' },
  { key: 'f4', icon: 'mdi-credit-card-outline',    title: 'دفع آمن',          text: 'وطرق متعددة' },
  { key: 'f5', icon: 'mdi-headset',                title: 'دعم متواصل',       text: '24/7' },
]

const props = withDefaults(
  defineProps<{
    features?: HomeFeature[]
    title?: string
    subtitle?: string
  }>(),
  {
    features: () => [],
    title: 'مميزات شبكني',
    subtitle: '',
  },
)

defineOptions({ name: 'HomeFeatures' })

const displayFeatures = computed(() =>
  props.features.length > 0 ? props.features : STATIC_FEATURES,
)
</script>

<style scoped>
/* ═══ شريط المزايا ═══ */
.home-features-section {
  padding: 0.9rem 0;
  background: var(--shk-color-surface);
  border-top: 1px solid var(--shk-color-border);
  border-bottom: 1px solid var(--shk-color-border);
}

.features-row {
  display: flex;
  align-items: stretch;
  justify-content: space-between;
  gap: 0;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  flex: 1;
  padding: 0.5rem 1rem;
  position: relative;
}

.feature-item + .feature-item::before {
  content: '';
  position: absolute;
  inset-block: 10%;
  inset-inline-start: 0;
  width: 1px;
  background: var(--shk-color-border-gold);
}

.feature-icon-wrap {
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--shk-color-surface-cream);
  border-radius: var(--shk-radius-lg);
  color: var(--shk-color-accent);
}

.feature-info {
  display: flex;
  flex-direction: column;
  gap: 0.05rem;
}

.feature-title {
  font-family: var(--shk-font-family-display);
  font-size: 0.9rem;
  font-weight: 800;
  color: var(--shk-color-navy-800);
  line-height: 1.3;
}

.feature-text {
  font-size: 0.74rem;
  color: var(--shk-color-ink-soft);
  line-height: 1.4;
}

@media (max-width: 960px) {
  .features-row {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 0.5rem;
  }
  .feature-item + .feature-item::before { display: none; }
}

@media (max-width: 480px) {
  .features-row { grid-template-columns: 1fr; }
}
</style>
