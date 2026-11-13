<template>
  <div class="product-card-wrapper pa-2">
    <NuxtLink :to="productHref" class="product-card-link" :aria-label="product.name" @click.capture="prepareImageTransition">
      <div class="product-card" :class="{ 'product-card--out-of-stock': isOutOfStock }">

        <!-- صورة المنتج -->
        <div class="product-image-wrap">
          <VImg
            v-if="product.main_image"
            :src="imageSrc"
            :alt="product.name"
            contain
            loading="lazy"
            class="product-image"
          />
          <div v-else class="product-image product-image--placeholder d-flex align-center justify-center">
            <VIcon size="52" class="product-placeholder-icon">mdi-image-outline</VIcon>
          </div>

          <!-- تدرج الصورة السفلي -->


          <!-- شارة القسم (عروض اليوم / جديد) -->
          <div
            v-if="showSectionBadge"
            class="product-badge product-badge--section"
            :class="`product-badge--${badgeTone}`"
          >
            <VIcon size="11" class="me-0.5">{{ badgeIcon }}</VIcon>
            {{ badge }}
          </div>

          <!-- شارة الخصم -->
          <div
            v-if="(product.discount_percent ?? 0) > 0 && !showSectionBadge"
            class="product-badge product-badge--discount"
            :class="{ 'product-badge--stacked': showSectionBadge }"
          >
            <VIcon size="11" class="me-0.5">mdi-tag</VIcon>
            خصم {{ product.discount_percent }}%
          </div>

          <!-- شارة نفاد المخزون -->
          <div v-if="isOutOfStock" class="product-badge product-badge--out-of-stock">
            نفذ المخزون
          </div>

          <!-- زر الإضافة للمفضلة -->
          <button class="product-wishlist-btn" aria-label="إضافة للمفضلة" @click.prevent>
            <VIcon size="18">mdi-heart-outline</VIcon>
          </button>
        </div>

        <!-- محتوى الكارد -->
        <div class="product-body">
          <!-- اسم المتجر -->
          <div v-if="product.store" class="product-store">
            <VIcon size="11" class="me-1 product-store-icon">mdi-storefront-outline</VIcon>
            {{ product.store.name }}
          </div>

          <!-- اسم المنتج -->
          <div class="product-name">{{ product.name }}</div>

          <!-- العلامة التجارية -->
          <div v-if="product.brand" class="product-brand">{{ product.brand.name }}</div>

          <!-- الأسعار -->
          <div class="product-pricing">
            <span class="product-price" :class="{ 'product-price--sale': (product.discount_percent ?? 0) > 0 }">
              {{ displayPrice(product.price, product.currency) }}
            </span>
            <span
              v-if="product.price_prev && Number(product.price_prev) > 0 && (product.discount_percent ?? 0) > 0"
              class="product-price-prev"
            >
              {{ displayPrice(product.price_prev, product.currency) }}
            </span>
          </div>

          <!-- المشاهير المروجين -->
          <div v-if="product.promoters?.length" class="product-promoters d-flex align-center mt-3 pt-3 border-t">
            <template v-if="product.promoters && product.promoters.length > 0">
              <span class="text-caption text-slate-500 me-2" style="font-size: 10px !important;">ينصح به:</span>
              <div class="d-flex align-center flex-wrap ga-1">
                <div
                  v-for="(promoter, idx) in product.promoters.slice(0, 3)"
                  :key="idx"
                  class="promoter-avatar-wrap"
                  :title="promoter.display_name"
                  @click.prevent.stop="$router.push(`/${promoter.username}`)"
                >
                  <img
                    v-if="promoterAvatar(promoter)"
                    :src="promoterAvatar(promoter)"
                    class="promoter-avatar-img" loading="lazy"
                    :alt="promoter.display_name"
                    @error="onAvatarError"
                  />
                  <span v-else class="promoter-avatar-fallback">
                    <VIcon size="12">mdi-account</VIcon>
                  </span>
                </div>
                <div v-if="product.promoters.length > 3" class="text-caption text-primary ms-1" style="font-size: 10px !important;">
                  +{{ product.promoters.length - 3 }}
                </div>
              </div>
            </template>
          </div>
        </div>
      </div>
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
import type { InfluencerCardRef } from '~/types/influencer'
import type { Product } from '~/types/products'
import { displayPrice } from '~/utils/money'

const props = withDefaults(
  defineProps<{
    product: Product
    /** شارة اختيارية فوق صورة المنتج (مثال: "عرض اليوم" أو "جديد"). */
    badge?: string | null
    /** نبرة الشارة: `discount` أحمر، `accent` بلون العلامة، `info` محايد. */
    badgeTone?: 'discount' | 'accent' | 'info'
  }>(),
  {
    badge: null,
    badgeTone: 'discount',
  },
)

const showSectionBadge = computed(() => props.badge && (props.badgeTone !== 'discount' || (props.product.discount_percent ?? 0) <= 0))

const assetUrl = useAssetUrl()
const imageSrc = computed(() => assetUrl(props.product.main_image))
const isOutOfStock = computed(() => (props.product.stock ?? 1) === 0)

const badgeIcon = computed(() => {
  if (props.badgeTone === 'info') return 'mdi-new-box'
  if (props.badgeTone === 'accent') return 'mdi-new-box'

  return 'mdi-lightning-bolt'
})

const productHref = computed(() =>
  props.product.public_id ? `/products/${props.product.public_id}` : '',
)

// Assign synchronously before NuxtLink navigates: the same product can appear
// in several home rows, but a transition snapshot must never contain duplicates.
function prepareImageTransition(event: MouseEvent) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  if ((event.target as Element).closest('button, .promoter-avatar-wrap') || !props.product.public_id) return
  if (!('startViewTransition' in document) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  document.querySelectorAll<HTMLElement>('[data-product-transition]').forEach((image) => {
    image.style.removeProperty('view-transition-name')
    image.removeAttribute('data-product-transition')
  })
  const image = (event.currentTarget as HTMLElement).querySelector<HTMLElement>('.product-image')
  if (image) {
    const id = Array.from(props.product.public_id).map(char => char.codePointAt(0)!.toString(16)).join('-')
    image.style.setProperty('view-transition-name', `product-${id}`)
    image.setAttribute('data-product-transition', '')
  }
}

/*
 * `promoter.avatar` coming from the API is a relative path like
 * `/storage/avatars/x.jpg`; `main_image` above goes through `assetUrl()` but
 * this one was passed raw, so the browser resolved it against the Nuxt origin
 * (port 3000) and the "ينصح به" chip showed a broken/incorrect image.
 */
function promoterAvatar(promoter: InfluencerCardRef): string | undefined {
  return assetUrl(promoter.avatar) || undefined
}

function onAvatarError(e: Event) {
  const img = e.target as HTMLImageElement
  img.style.display = 'none'
  const fallback = img.nextElementSibling as HTMLElement | null
  if (fallback) fallback.style.display = 'inline-flex'
}
</script>

<style scoped>
/* ─── Wrapper ─── */
.product-card-wrapper {
  height: 100%;
}

.product-card-link {
  text-decoration: none;
  display: block;
  height: 100%;
}

/* ─── Card ─── */
.product-card {
  position: relative;
  background: #ffffff;
  border-radius: 20px;
  border: 1px solid rgba(0, 36, 60, 0.04);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
  transition: transform 120ms ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.03);
  padding: 8px;
}

.product-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 160, 187, 0.08), 0 8px 16px rgba(0, 36, 60, 0.04);
  border-color: rgba(0, 160, 187, 0.3);
}

.product-card:hover .product-wishlist-btn {
  opacity: 1;
  transform: scale(1);
}

.product-card:hover .product-image {
  transform: scale(1.05);
}

/* نفاد المخزون */
.product-card--out-of-stock {
  opacity: 0.75;
}

/* ─── Image ─── */
.product-image-wrap {
  position: relative;
  overflow: hidden;
  flex-shrink: 0;
  border-radius: 14px;
  background: #f8f9fa;
  margin-bottom: 8px;
}

.product-image {
  transition: transform 200ms ease;
  display: block;
}

.product-image--placeholder {
  height: 200px;
  background: #F7F9FA;
}

.product-placeholder-icon {
  color: var(--shk-color-gray-400);
}

/* تدرج أسفل الصورة */
.product-image-overlay {
  position: absolute;
  inset: 0;
  background: #F7F9FA;
  pointer-events: none;
}

/* ─── Badges ─── */
.product-badge {
  position: absolute;
  top: 10px;
  inset-inline-start: 10px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  font-size: 0.7rem;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: var(--shk-radius-full);
  letter-spacing: 0.01em;
  white-space: nowrap;
}

.product-badge--discount {
  background: #F7F9FA;
  color: #fff;
  box-shadow: 0 2px 8px rgba(198, 40, 40, 0.35);
}

.product-badge--stacked {
  top: 42px;
}

.product-badge--accent {
  background: #F7F9FA;
  color: #fff;
  box-shadow: 0 2px 8px rgba(0, 127, 160, 0.32);
}

.product-badge--info {
  background: rgba(14, 24, 32, 0.78);
  color: #fff;
  backdrop-filter: blur(4px);
}

.product-badge--out-of-stock {
  background: rgba(14, 24, 32, 0.7);
  color: #fff;
  backdrop-filter: blur(4px);
}

/* ─── Wishlist btn ─── */
.product-wishlist-btn {
  position: absolute;
  top: 10px;
  inset-inline-end: 10px;
  z-index: 3;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.92);
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--shk-color-slate-600);
  opacity: 0;
  transform: scale(0.8);
  transition:
    opacity var(--shk-duration-fast) ease,
    transform var(--shk-duration-fast) var(--shk-ease-spring);
  backdrop-filter: blur(6px);
  box-shadow: var(--shk-shadow-sm);
}

.product-wishlist-btn:hover {
  color: #e53935;
  background: #fff;
}

/* ─── Body ─── */
.product-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 4px 8px 8px;
  gap: 4px;
  background: transparent;
}

/* اسم المتجر */
.product-store {
  display: flex;
  align-items: center;
  font-size: 0.75rem;
  color: var(--shk-color-accent);
  font-weight: 700;
  letter-spacing: 0.02em;
}

.product-store-icon {
  opacity: 0.9;
}

/* اسم المنتج */
.product-name {
  font-size: 0.95rem;
  font-weight: 800;
  color: var(--shk-color-ink);
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-top: 4px;
}

/* العلامة التجارية */
.product-brand {
  font-size: 0.75rem;
  color: var(--shk-color-slate-600);
  font-weight: 500;
}

/* ─── Pricing ─── */
.product-pricing {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: auto;
  padding-top: 12px;
}

.product-price {
  font-size: 1.15rem;
  font-weight: 900;
  color: var(--shk-color-primary);
  letter-spacing: -0.01em;
  line-height: 1;
}

.product-price-prev {
  font-size: 0.78rem;
  color: var(--shk-color-slate-600);
  text-decoration: line-through;
  font-weight: 500;
}

/* ─── Focus ─── */
.product-card-link:focus-visible .product-card {
  outline: 2px solid var(--shk-color-accent);
  outline-offset: 3px;
}

/* ─── Promoter Avatar ─── */
.promoter-avatar-wrap {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  overflow: hidden;
  border: 1.5px solid rgba(0, 36, 60, 0.12);
  background: var(--shk-color-gray-200);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  transition: transform 0.15s ease;
}

.promoter-avatar-wrap:hover { transform: scale(1.15); z-index: 1; }
.promoter-avatar-img { width: 100%; height: 100%; object-fit: cover; display: block; }
.promoter-avatar-fallback { display: inline-flex; align-items: center; justify-content: center; color: var(--shk-color-slate-500); }

.product-card { border: 1px solid #E7ECEF; border-radius: 14px; background: white; box-shadow: none; padding: 0; }
.product-card:hover { transform: none; box-shadow: none; border-color: #E7ECEF; }
.product-image-wrap { aspect-ratio: 1 / 1; background: #F7F9FA; border-radius: 0; margin: 0; padding: 12px; }
.product-image { width: 100%; height: 100%; }
.product-image--placeholder { height: 100%; background: #F7F9FA; }
.product-card:hover .product-image { transform: none; }
.product-badge { font-size: 12px; font-weight: 700; right: 10px; left: auto; inset-inline-start: auto; }
.product-badge--discount { background: #C7362E; color: white; box-shadow: none; }
.product-badge--accent { background: #007F91; box-shadow: none; }
.product-wishlist-btn { inset-inline-end: auto; left: 10px; }
.product-body { padding: 12px; }
.product-store { color: #657482; font-size: 12px; font-weight: 400; display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.product-name { font-size: 14px; font-weight: 500; color: #00243C; }
.product-price { font-size: 16px; font-weight: 700; color: #00243C; }
.product-price--sale { color: #C7362E; }
.product-price-prev { font-size: 12px; color: #657482; }
.product-card-link:active .product-card { transform: scale(.98); }
@media (prefers-reduced-motion: reduce) {
  .product-card-wrapper :deep(*) { transition: none !important; animation: none !important; }
  .product-card-link:active .product-card { transform: none; }
}
</style>
