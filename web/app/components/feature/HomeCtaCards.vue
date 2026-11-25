<template>
  <section class="home-cta-section">
    <div class="shk-page">
      <div class="cta-grid">

        <!-- أنشئ متجرك (يمين في RTL - كحلي) — النصوص من الإعدادات العامة -->
        <div class="cta-card cta-card--store">
          <div class="cta-card-content">
            <h3 class="cta-card-title">{{ storeCard.title }}</h3>
            <p class="cta-card-desc">{{ storeCard.subtitle }}</p>
            <NuxtLink to="/store/create" class="cta-card-btn">
              {{ storeCard.action }}
            </NuxtLink>
          </div>
          <div class="cta-card-media">
            <img :src="storeCard.image" alt="متجر إلكتروني" class="cta-card-img" />
          </div>
        </div>

        <!-- دعوة المشاهير — النصوص من الإعدادات العامة -->
        <div class="cta-card cta-card--marketer">
          <div class="cta-card-content">
            <h3 class="cta-card-title cta-card-title--gold">{{ marketerCard.title }}</h3>
            <p class="cta-card-desc">{{ marketerCard.subtitle }}</p>
            <NuxtLink to="/account/influencer" class="cta-card-btn">
              {{ marketerCard.action }}
            </NuxtLink>
          </div>
          <div class="cta-card-media cta-card-media--marketer">
            <img :src="marketerCard.image" alt="تسويق بالعمولة" class="cta-card-img" />
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useAssetUrl } from '~/composables/useAssetUrl'
import { usePublicSettings } from '~/composables/usePublicSettings'

defineOptions({ name: 'HomeCtaCards' })

// بطاقتا الدعوة: من الإعدادات العامة (تُدار من «الصور والهوية»)
// مع قيم افتراضية ثابتة إن لم تُضبط.
const site = usePublicSettings()
const assetUrl = useAssetUrl()

const storeCard = computed(() => ({
  title: site.str('site.cta_store_title') ?? 'أنشئ متجرك الآن',
  subtitle: site.str('site.cta_store_subtitle') ?? 'أطلق متجرك في دقائق وحقق مبيعات أكبر',
  action: site.str('site.cta_store_action') ?? 'افتح متجرك مجانًا',
  image: site.str('site.cta_store_image_url') ? assetUrl(site.str('site.cta_store_image_url')) : '/images/cta-store.jpg',
}))

const marketerCard = computed(() => ({
  title: celebrityCta(site.str('site.cta_marketer_title')),
  subtitle: site.str('site.cta_marketer_subtitle') ?? 'سوّق منتجات المتاجر واربح عمولة مجزية',
  action: celebrityCta(site.str('site.cta_marketer_action')),
  image: site.str('site.cta_marketer_image_url') ? assetUrl(site.str('site.cta_marketer_image_url')) : '/images/cta-marketer.jpg',
}))

function celebrityCta(value: string | null): string {
  const text = value?.trim()
  const legacy = text?.replace(/[\u064B-\u065F]/g, '')
  return !text || legacy === 'انضم كمسوق' ? 'انضم إلى المشاهير' : text
}
</script>

<style scoped>
.home-cta-section {
  padding: 0;
}

.home-cta-section .shk-page { padding-block: .45rem; }

.cta-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.85rem;
}

@media (max-width: 680px) {
  .cta-grid { grid-template-columns: 1fr; }
}

/* ═══ البطاقة الأساسية ═══ */
.cta-card {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0;
  min-height: 128px;
  border-radius: var(--shk-radius-lg);
  overflow: hidden;
  box-shadow: var(--shk-shadow-sm);
}

.cta-card--store {
  background: linear-gradient(135deg, #071a3e 0%, #0d2a5a 50%, #163672 100%);
}

.cta-card--marketer {
  background: linear-gradient(135deg, #1e1245 0%, #2e1a68 50%, #3d2080 100%);
}

.cta-card-content {
  position: relative;
  z-index: 2;
  flex: 1 1 auto;
  min-width: 0;
  padding: .65rem clamp(.65rem, 2vw, 1.5rem);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: start;
  gap: 0.4rem;
}

.cta-card-title {
  font-family: var(--shk-font-family-display);
  font-size: clamp(1.25rem, 2.35vw, 1.9rem);
  font-weight: 900;
  margin: 0;
  color: #fff;
  line-height: 1.25;
}

.cta-card-title--gold {
  background: var(--shk-gradient-gold);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.cta-card-desc {
  font-size: 0.84rem;
  color: rgba(255, 255, 255, 0.78);
  margin: 0;
  line-height: 1.5;
  max-width: 28ch;
}

.cta-card-btn {
  display: inline-flex;
  align-items: center;
  min-height: 40px;
  padding: 0.34rem .85rem;
  background: var(--shk-gradient-gold-action);
  color: var(--shk-color-navy-800);
  font-family: var(--shk-font-family-display);
  font-size: 0.88rem;
  font-weight: 800;
  text-decoration: none;
  border-radius: var(--shk-radius-lg);
  text-align: center;
}

.cta-card-btn:hover { text-decoration: underline; }

/* الصورة */
.cta-card-media {
  flex: 0 0 auto;
  width: 44%;
  max-width: 300px;
  align-self: stretch;
  overflow: hidden;
}

.cta-card-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

@media (max-width: 599px) {
  .cta-card { min-height: 112px; }
  .cta-card-media { width: 37%; }
  .cta-card-btn { min-height: 44px; }
}
</style>
