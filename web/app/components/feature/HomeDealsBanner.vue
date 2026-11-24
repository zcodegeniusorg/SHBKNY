<template>
  <section class="home-deals-banner-section">
    <div class="shk-page">
      <div class="deals-banner">
        <!-- صورة الهدية يسار — من هوية المنصة أو fallback ثابت -->
        <div class="deals-gift">
          <img :src="bannerImageSrc" :alt="title" class="deals-gift-img" />
        </div>

        <!-- النص والشارة -->
        <div class="deals-banner-center">
          <div class="deals-percent-badge">
            <VIcon icon="mdi-percent-outline" size="32" />
          </div>
          <div class="deals-banner-text">
            <span class="deals-title">{{ title }}</span>
            <span class="deals-sub">{{ subtitle }}</span>
          </div>
        </div>

        <!-- الزر يمين -->
        <NuxtLink to="/offers" class="deals-shop-btn">
          تسوّق الآن
          <VIcon icon="mdi-chevron-left" size="18" class="ms-1" />
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useAssetUrl } from '~/composables/useAssetUrl'
import { usePublicSettings } from '~/composables/usePublicSettings'

const props = withDefaults(
  defineProps<{
    title?: string
    subtitle?: string
    /** رابط صورة البانر من هوية المنصة (يُمرَّر من الصفحة إن وُجد). */
    image?: string | null
  }>(),
  {
    title: 'عروض اليوم',
    subtitle: 'تخفيضات حصرية لفترة محدودة',
    image: null,
  },
)
defineOptions({ name: 'HomeDealsBanner' })

const assetUrl = useAssetUrl()
const bannerImageSrc = computed(
  () => (props.image ? assetUrl(props.image) : '/images/deals-gift.jpg'),
)
</script>

<style scoped>
.home-deals-banner-section {
  padding: 0.75rem 0 0.35rem;
}

.deals-banner {
  position: relative;
  background: linear-gradient(135deg, #051434 0%, #0A152A 55%, #18284E 100%);
  border-radius: var(--shk-radius-xl);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 90px;
  padding: 0 1.5rem;
  box-shadow: 0 8px 32px rgba(10, 21, 42, 0.45);
  border: 1px solid rgba(223, 170, 89, 0.2);
}

/* خط ذهبي علوي */
.deals-banner::before {
  content: '';
  position: absolute;
  top: 0;
  inset-inline: 0;
  height: 2px;
  background: var(--shk-gradient-gold);
}

/* صورة الهدية */
.deals-gift {
  flex-shrink: 0;
  width: 180px;
  height: 90px;
  overflow: hidden;
  border-radius: var(--shk-radius-lg);
  align-self: stretch;
}

.deals-gift-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* المركز */
.deals-banner-center {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
}

.deals-percent-badge {
  flex-shrink: 0;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: rgba(223, 170, 89, 0.15);
  border: 1.5px solid var(--shk-color-gold-400);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--shk-color-gold-300);
}

.deals-banner-text {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.1rem;
  text-align: center;
}

.deals-title {
  font-family: var(--shk-font-family-display);
  font-size: 1.9rem;
  font-weight: 900;
  line-height: 1.1;
  background: var(--shk-gradient-gold);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.deals-sub {
  font-size: 0.82rem;
  color: rgba(255, 255, 255, 0.72);
}

/* الزر */
.deals-shop-btn {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  padding: 0.6rem 1.5rem;
  background: var(--shk-gradient-gold);
  color: var(--shk-color-navy-800);
  font-family: var(--shk-font-family-display);
  font-size: 0.95rem;
  font-weight: 800;
  text-decoration: none;
  border-radius: var(--shk-radius-lg);
  box-shadow: 0 4px 16px rgba(223, 170, 89, 0.4);
  transition: box-shadow 0.2s ease, transform 0.15s ease;
  white-space: nowrap;
}

.deals-shop-btn:hover {
  box-shadow: var(--shk-shadow-accent-strong);
  transform: translateY(-1px);
  color: var(--shk-color-navy-800);
}

@media (max-width: 860px) {
  .deals-gift { display: none; }
}

@media (max-width: 599px) {
  .deals-banner {
    flex-direction: column;
    padding: 1.2rem 1rem;
    text-align: center;
  }
  .deals-title { font-size: 1.5rem; }
}
</style>
