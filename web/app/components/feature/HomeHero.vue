<template>
  <section class="home-hero">
    <!-- الخلفية -->
    <div class="hero-bg" :style="heroBgStyle" />
    <div class="hero-overlay" />

    <!-- المحتوى الداخلي -->
    <div class="hero-inner">

      <!-- النص (يمين في RTL) -->
      <div class="hero-content">
        <h1 class="hero-title">SHBKNY</h1>
        <p class="hero-subtitle-ar">المنصة التجارية <span class="hero-subtitle-gold">الشاملة</span></p>

        <div class="hero-actions-row">
          <NuxtLink to="/products" class="hero-action hero-action--shop">
            <VIcon icon="mdi-cart-outline" size="18" class="me-1" />
            تسوّق
          </NuxtLink>
          <NuxtLink to="/stores/create" class="hero-action hero-action--store">
            <VIcon icon="mdi-store-outline" size="18" class="me-1" />
            أفتح متجرك
          </NuxtLink>
          <NuxtLink to="/account/influencer" class="hero-action hero-action--market">
            <VIcon icon="mdi-bullhorn-outline" size="18" class="me-1" />
            سوّق واربح
          </NuxtLink>
        </div>

        <NuxtLink to="/products" class="hero-cta">
          ابدأ الآن ›
        </NuxtLink>
      </div>

      <!-- هاتف التطبيق بإطار فريم (اليسار الفيزيائي) -->
      <div class="hero-phone-side">
        <div class="hero-phone-frame">
          <!-- الشاشة: واجهة التطبيق مبنية بالكامل (مطابقة للمصمم) -->
          <div class="hero-phone-screen" role="img" aria-label="تطبيق SHBKNY">
            <!-- شريط الحالة -->
            <div class="hero-app-status">
              <span class="hero-app-clock">12:47</span>
              <span class="hero-app-sys">
                <VIcon size="12" icon="mdi-cellular" />
                <VIcon size="12" icon="mdi-battery-80" />
              </span>
            </div>

            <!-- الشعار SK -->
            <div class="hero-app-brand">
              <span class="hero-app-badge">SK</span>
              <span class="hero-app-name">SHBKNY</span>
              <span class="hero-app-tag">تطبيق المتاجر والمسوقين والخدمات</span>
            </div>

            <!-- الأيقونات الذهبية 2×2 -->
            <div class="hero-app-grid">
              <button v-for="tile in appTiles" :key="tile.label" type="button" class="hero-app-tile">
                <VIcon :icon="tile.icon" size="22" class="hero-app-tile-icon" />
                <span class="hero-app-tile-label">{{ tile.label }}</span>
              </button>
            </div>

            <!-- البحث -->
            <div class="hero-app-search">
              <VIcon size="16" icon="mdi-magnify" />
              <span>ابحث عن منتج أو متجر…</span>
            </div>

            <span class="hero-app-homebar" />
          </div>

          <span class="hero-phone-notch" />
          <span class="hero-phone-side-btn hero-phone-side-btn--r1" />
          <span class="hero-phone-side-btn hero-phone-side-btn--r2" />
          <span class="hero-phone-side-btn hero-phone-side-btn--l" />
        </div>
        <div class="hero-phone-glow" />
      </div>
    </div>

    <!-- أسهم التنقل -->
    <button class="hero-arrow hero-arrow--start" aria-label="السابق" @click="prev">
      <VIcon icon="mdi-chevron-left" size="22" />
    </button>
    <button class="hero-arrow hero-arrow--end" aria-label="التالي" @click="next">
      <VIcon icon="mdi-chevron-right" size="22" />
    </button>

    <!-- النقاط -->
    <div class="hero-dots">
      <button
        v-for="n in Math.max(slideCount, 4)"
        :key="n"
        class="hero-dot"
        :class="{ 'hero-dot--active': n - 1 === current }"
        :aria-label="`الشريحة ${n}`"
        @click="goTo(n - 1)"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import { useAssetUrl } from '~/composables/useAssetUrl'
import { usePublicSettings } from '~/composables/usePublicSettings'
import type { HomeBanner, HomeHeroTile } from '~/types/home'

const props = withDefaults(
  defineProps<{
    banners?: HomeBanner[]
    banner?: HomeBanner | null
    tiles?: HomeHeroTile[]
    categories?: Array<{ id: number; name: string; slug: string; icon?: string | null }>
    canBecomeMerchant?: boolean
  }>(),
  { banners: () => [], banner: null, tiles: () => [], categories: () => [], canBecomeMerchant: true },
)

// أيقونات واجهة الهاتف داخل الفريم
const appTiles = [
  { icon: 'mdi-cart-outline', label: 'تسوّق' },
  { icon: 'mdi-store-outline', label: 'متجري' },
  { icon: 'mdi-bullhorn-outline', label: 'مسوّق' },
  { icon: 'mdi-cog-outline', label: 'خدمات' },
]

const slides = computed<HomeBanner[]>(() => {
  const list = props.banners.filter((b) => b.is_active && b.image_desktop)
  if (list.length) return list
  return props.banner ? [props.banner] : []
})

const slideCount = computed(() => slides.value.length || 1)
const current = ref(0)

// خلفية الـHero: صورة الـSlider النشط إن وُجد، وإلا خلفية الواجهة المُدارة
// من «الصور والهوية»، وإلا الصورة الافتراضية الثابتة.
const site = usePublicSettings()
const assetUrl = useAssetUrl()
const adminHeroBg = computed(() => {
  const path = site.str('site.hero_background_url')
  return path ? assetUrl(path) : null
})

const heroBgStyle = computed(() => {
  const active = slides.value[current.value]
  const image = active?.image_desktop ?? adminHeroBg.value
  return image
    ? { backgroundImage: `url(${image})` }
    : { backgroundImage: 'url(/images/hero-skyline.jpg)' }
})

function next(): void {
  current.value = (current.value + 1) % Math.max(slides.value.length, 1)
}
function prev(): void {
  const total = Math.max(slides.value.length, 1)
  current.value = (current.value - 1 + total) % total
}
function goTo(index: number): void {
  current.value = index
}

// Auto-slide
let autoTimer: ReturnType<typeof setInterval> | null = null
onMounted(() => {
  autoTimer = setInterval(next, 4500)
})
onBeforeUnmount(() => { if (autoTimer) clearInterval(autoTimer) })
</script>

<style scoped>
/* ═══ الهيكل الرئيسي ═══ */
.home-hero {
  position: relative;
  overflow: hidden;
  background: var(--shk-color-navy-800);
  min-height: 360px;
  display: flex;
  align-items: stretch;
  isolation: isolate;
}

/* الخلفية */
.hero-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center 50%;
  z-index: -3;
  transition: background-image 0.6s ease;
}

/* الطبقة الداكنة المائلة */
.hero-overlay {
  position: absolute;
  inset: 0;
  z-index: -2;
  background: linear-gradient(
    to left,
    rgba(5, 15, 33, 0.18) 0%,
    rgba(5, 15, 33, 0.52) 35%,
    rgba(5, 15, 33, 0.82) 65%,
    rgba(5, 15, 33, 0.95) 100%
  );
}

/* الإطار الذهبي */
.hero-gold-border {
  position: absolute;
  inset-inline: 0;
  height: 3px;
  background: var(--shk-gradient-gold);
  z-index: 2;
  opacity: 0.9;
}
.hero-gold-border--top { top: 0; }
.hero-gold-border--bottom { bottom: 42px; }

/* المحتوى */
.hero-inner {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: var(--shk-container-max-width);
  margin-inline: auto;
  padding-inline: 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  min-height: 340px;
}

/* ═══ هاتف التطبيق بإطار فريم (اليسار الفيزيائي) ═══ */
.hero-phone-side {
  flex: 0 0 auto;
  width: clamp(190px, 23%, 265px);
  align-self: flex-end;
  position: relative;
  z-index: 3;
  perspective: 1200px;
  transform-style: preserve-3d;
  margin-bottom: -15px;
}

/* هيكل الهاتف المعدني بزاوية 3D مماثلة للصورة */
.hero-phone-frame {
  position: relative;
  padding: 13px;
  border-radius: 46px;
  background: linear-gradient(152deg, #3a3a44 0%, #17171d 30%, #08080b 55%, #2a2a32 100%);
  transform: rotateY(-14deg) rotateX(8deg) rotateZ(-7deg);
  transform-origin: center bottom;
  box-shadow:
    -18px 24px 45px rgba(0, 0, 0, 0.75),
    -6px 12px 20px rgba(0, 0, 0, 0.5),
    inset 0 1px 2px rgba(255, 255, 255, 0.4),
    inset 0 -1px 2px rgba(0, 0, 0, 0.8),
    0 0 0 1px rgba(255, 255, 255, 0.1);
  transition: transform 0.4s ease, box-shadow 0.4s ease;
}

.hero-phone-frame:hover {
  transform: rotateY(-10deg) rotateX(5deg) rotateZ(-4deg) translateY(-6px);
  box-shadow:
    -22px 30px 55px rgba(0, 0, 0, 0.85),
    -8px 16px 25px rgba(0, 0, 0, 0.6),
    inset 0 1px 2px rgba(255, 255, 255, 0.45);
}

/* الشاشة — واجهة التطبيق مبنية بالـ CSS (مطابقة للمصمم) */
.hero-phone-screen {
  position: relative;
  border-radius: 33px;
  overflow: hidden;
  background: linear-gradient(172deg, #0e1c3a 0%, #14264a 46%, #35508c 78%, #8a6a45 100%);
  box-shadow: inset 0 0 0 3px #000;
  display: flex;
  flex-direction: column;
  font-family: var(--shk-font-family-display);
}

/* شريط الحالة */
.hero-app-status {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.5rem 1rem 0;
  font-size: 8.5px;
  color: rgba(255, 255, 255, 0.85);
}

.hero-app-sys {
  display: inline-flex;
  gap: 3px;
  align-items: center;
}

/* شعار SK داخل الشاشة */
.hero-app-brand {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 0.85rem 0 0.9rem;
}

.hero-app-badge {
  font-family: var(--shk-font-family-brand);
  font-style: italic;
  font-weight: 900;
  font-size: 26px;
  line-height: 1;
  background: var(--shk-gradient-gold);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 2px 5px rgba(223, 170, 89, 0.55));
}

.hero-app-name {
  font-family: var(--shk-font-family-brand);
  font-weight: 800;
  font-size: 12.5px;
  letter-spacing: 0.14em;
  color: #fff;
}

.hero-app-tag {
  font-size: 7.5px;
  color: var(--shk-color-gold-200);
}

/* الأيقونات الذهبية 2×2 */
.hero-app-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  padding-inline: 11px;
}

.hero-app-tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  padding: 9px 4px 8px;
  border: none;
  border-radius: 11px;
  background: linear-gradient(135deg, #f3cf76 0%, #d8ab4c 45%, #b98732 100%);
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.5);
  cursor: default;
}

.hero-app-tile-icon {
  color: #fff;
  filter: drop-shadow(0 1px 1.5px rgba(90, 55, 0, 0.6));
}

.hero-app-tile-label {
  font-size: 8.5px;
  font-weight: 700;
  color: #402c08;
}

/* سطر البحث داخل الشاشة */
.hero-app-search {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 9px 11px 0;
  padding: 6px 9px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.16);
  color: rgba(255, 255, 255, 0.65);
  font-size: 7.5px;
}

.hero-app-search .mdi-magnify {
  color: var(--shk-color-gold-300);
}

/* شريط الهوم أسفل الشاشة */
.hero-app-homebar {
  align-self: center;
  width: 34%;
  height: 3px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.45);
  margin: 10px 0 7px;
}

/* النوتش (الجزيرة) أعلى الشاشة */
.hero-phone-notch {
  position: absolute;
  top: 19px;
  left: 50%;
  transform: translateX(-50%);
  width: 36%;
  height: 15px;
  border-radius: 10px;
  background: #000;
  box-shadow: inset 0 0 5px rgba(255, 255, 255, 0.18);
  pointer-events: none;
}

/* أزرار جانبية على الهيكل */
.hero-phone-side-btn {
  position: absolute;
  border-radius: 3px;
  background: linear-gradient(90deg, #45454e, #17171c);
}
.hero-phone-side-btn--l  { left: -3px;  top: 24%; width: 3px; height: 52px; }
.hero-phone-side-btn--r1 { right: -3px; top: 21%; width: 3px; height: 30px; }
.hero-phone-side-btn--r2 { right: -3px; top: 33%; width: 3px; height: 44px; }

/* توهج ذهبي أرضي */
.hero-phone-glow {
  position: absolute;
  left: -10%;
  right: -10%;
  bottom: -16%;
  height: 64px;
  background: radial-gradient(ellipse at center, rgba(223, 170, 89, 0.4), transparent 70%);
  filter: blur(12px);
  z-index: -1;
}

/* ═══ النص ═══ */
.hero-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: right;
  gap: 0.5rem;
  padding-block: 2rem;
}

.hero-title {
  font-family: var(--shk-font-family-brand);
  font-size: clamp(2.2rem, 4.5vw, 3.5rem);
  font-weight: 900;
  letter-spacing: 0.08em;
  line-height: 1;
  margin: 0;
  color: #fff;
  text-shadow: 0 4px 20px rgba(0, 0, 0, 0.6);
}

.hero-subtitle-ar {
  font-family: var(--shk-font-family-display);
  font-size: clamp(1.3rem, 2.5vw, 2rem);
  font-weight: 800;
  line-height: 1.3;
  margin: 0;
  color: #fff;
  text-shadow: 0 3px 14px rgba(0, 0, 0, 0.5);
}

.hero-subtitle-gold {
  background: var(--shk-gradient-gold);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* الأزرار الثلاثة */
.hero-actions-row {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-top: 0.4rem;
  flex-wrap: wrap;
}

.hero-action {
  display: inline-flex;
  align-items: center;
  padding: 0.4rem 1rem;
  border-radius: var(--shk-radius-full);
  font-family: var(--shk-font-family-display);
  font-size: 0.9rem;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
  transition: all 0.2s ease;
}

.hero-action--shop {
  background: rgba(255,255,255,0.12);
  border: 1px solid rgba(255,255,255,0.3);
  color: #fff;
  backdrop-filter: blur(6px);
}
.hero-action--shop:hover { background: rgba(255,255,255,0.22); }

.hero-action--store {
  background: rgba(255,255,255,0.12);
  border: 1px solid rgba(255,255,255,0.3);
  color: #fff;
  backdrop-filter: blur(6px);
}
.hero-action--store:hover { background: rgba(255,255,255,0.22); }

.hero-action--market {
  background: rgba(255,255,255,0.12);
  border: 1px solid rgba(255,255,255,0.3);
  color: #fff;
  backdrop-filter: blur(6px);
}
.hero-action--market:hover { background: rgba(255,255,255,0.22); }

/* زر ابدأ الآن */
.hero-cta {
  display: inline-flex;
  align-items: center;
  margin-top: 0.5rem;
  padding: 0.65rem 2rem;
  background: var(--shk-gradient-gold);
  color: var(--shk-color-navy-800);
  font-family: var(--shk-font-family-display);
  font-size: 1.05rem;
  font-weight: 900;
  text-decoration: none;
  border-radius: var(--shk-radius-lg);
  box-shadow: 0 6px 24px rgba(223, 170, 89, 0.5);
  transition: box-shadow 0.2s ease, transform 0.15s ease;
}

.hero-cta:hover {
  box-shadow: 0 10px 32px rgba(223, 170, 89, 0.65);
  transform: translateY(-2px);
  color: var(--shk-color-navy-800);
}

/* ═══ الأسهم ═══ */
.hero-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1.5px solid rgba(255, 255, 255, 0.4);
  background: rgba(10, 21, 42, 0.45);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 4;
  backdrop-filter: blur(6px);
  transition: background 0.2s ease, border-color 0.2s ease;
}

.hero-arrow:hover {
  background: rgba(223, 170, 89, 0.9);
  border-color: var(--shk-color-gold-300);
  color: var(--shk-color-navy-800);
}

.hero-arrow--start { inset-inline-start: 20px; }
.hero-arrow--end { inset-inline-end: 20px; }

/* ═══ النقاط ═══ */
.hero-dots {
  position: absolute;
  bottom: 16px;
  inset-inline: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  z-index: 4;
}

.hero-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: none;
  cursor: pointer;
  background: rgba(255, 255, 255, 0.45);
  padding: 0;
  transition: background 0.2s ease, transform 0.2s ease;
}

.hero-dot--active {
  background: var(--shk-color-gold-400);
  transform: scale(1.25);
  width: 28px;
  border-radius: var(--shk-radius-full);
}

/* ═══ استجابة ═══ */
@media (max-width: 959px) {
  .home-hero { min-height: 280px; }
  .hero-inner { padding-inline: 1rem; gap: 1rem; }
  .hero-phone-side { width: clamp(130px, 18%, 180px); }
}

@media (max-width: 599px) {
  .home-hero { min-height: 240px; }
  .hero-phone-side { display: none; }
  .hero-content { align-items: center; text-align: center; padding-block: 1.5rem; }
  .hero-actions-row { justify-content: center; }
  .hero-title { font-size: 1.8rem; }
  .hero-subtitle-ar { font-size: 1.1rem; }
}
</style>
