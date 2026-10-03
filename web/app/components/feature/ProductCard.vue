<template>
  <div class="product-card-wrapper pa-2">
    <NuxtLink :to="productHref" class="product-card-link" :aria-label="product.name">
      <div class="product-card" :class="{ 'product-card--out-of-stock': isOutOfStock }">

        <!-- صورة المنتج -->
        <div class="product-image-wrap">
          <VImg
            v-if="product.main_image"
            :src="imageSrc"
            :alt="product.name"
            cover
            height="200"
            class="product-image"
          />
          <div v-else class="product-image product-image--placeholder d-flex align-center justify-center">
            <VIcon size="52" class="product-placeholder-icon">mdi-image-outline</VIcon>
          </div>

          <!-- تدرج الصورة السفلي -->
          <div class="product-image-overlay" />

          <!-- شارة القسم (عروض اليوم / جديد) -->
          <div
            v-if="badge"
            class="product-badge product-badge--section"
            :class="`product-badge--${badgeTone}`"
          >
            <VIcon size="11" class="me-0.5">{{ badgeIcon }}</VIcon>
            {{ badge }}
          </div>

          <!-- شارة الخصم -->
          <div
            v-if="(product.discount_percent ?? 0) > 0"
            class="product-badge product-badge--discount"
            :class="{ 'product-badge--stacked': badge }"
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
            <span class="product-price">
              {{ displayPrice(product.price, product.currency) }}
            </span>
            <span
              v-if="(product.price_prev_minor ?? 0) > 0 && (product.discount_percent ?? 0) > 0"
              class="product-price-prev"
            >
              {{ displayPrice(Math.round((product.price_prev_minor ?? 0) / 100), product.currency) }}
            </span>
          </div>

          <!-- المشاهير المروجين (مساحة محجوزة لتوحيد طول الكروت) -->
          <div class="product-promoters d-flex align-center mt-3 pt-3 border-t" style="min-height: 45px;">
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
                    class="promoter-avatar-img"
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

          <!-- زر التفاصيل — يفتح صفحة المنتج -->
          <button
            class="product-details-btn"
            aria-label="عرض التفاصيل"
            @click.prevent.stop="goToProduct"
          >
            <VIcon size="16" class="me-1">mdi-eye-outline</VIcon>
            <span>التفاصيل</span>
          </button>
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

const router = useRouter()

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

function goToProduct(): void {
  if (!props.product.public_id) return
  void router.push(`/products/${props.product.public_id}`)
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
  background: var(--shk-color-surface);
  border-radius: var(--shk-radius-xl);
  border: 1px solid rgba(0, 36, 60, 0.08);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
  transition:
    transform var(--shk-duration-base) var(--shk-ease-spring),
    box-shadow var(--shk-duration-base) var(--shk-ease-default),
    border-color var(--shk-duration-base) ease;
  box-shadow: var(--shk-shadow-sm);
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shk-shadow-lg);
  border-color: rgba(0, 160, 187, 0.25);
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
}

.product-image {
  transition: transform var(--shk-duration-slow) var(--shk-ease-default);
  display: block;
}

.product-image--placeholder {
  height: 200px;
  background: linear-gradient(135deg, var(--shk-color-surface-soft) 0%, var(--shk-color-gray-200) 100%);
}

.product-placeholder-icon {
  color: var(--shk-color-gray-400);
}

/* تدرج أسفل الصورة */
.product-image-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    transparent 50%,
    rgba(0, 20, 36, 0.10) 100%
  );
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
  background: linear-gradient(135deg, #e53935, #c62828);
  color: #fff;
  box-shadow: 0 2px 8px rgba(198, 40, 40, 0.35);
}

.product-badge--stacked {
  top: 42px;
}

.product-badge--accent {
  background: linear-gradient(135deg, #00a0bb, #007fa0);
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
    transform var(--shk-duration-fast) var(--shk-ease-spring),
    color var(--shk-duration-fast) ease,
    background var(--shk-duration-fast) ease;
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
  padding: 12px 14px 14px;
  gap: 3px;
}

/* اسم المتجر */
.product-store {
  display: flex;
  align-items: center;
  font-size: 0.7rem;
  color: var(--shk-color-accent);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.product-store-icon {
  opacity: 0.75;
}

/* اسم المنتج */
.product-name {
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--shk-color-ink);
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-top: 2px;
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
  align-items: baseline;
  gap: 6px;
  flex-wrap: wrap;
  margin-top: auto;
  padding-top: 8px;
}

.product-price {
  font-size: 1.05rem;
  font-weight: 800;
  color: var(--shk-color-primary);
  letter-spacing: -0.02em;
  line-height: 1;
}

.product-price-prev {
  font-size: 0.78rem;
  color: var(--shk-color-slate-600);
  text-decoration: line-through;
  font-weight: 500;
}

/* ─── Details btn ─── */
.product-details-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 9px 0;
  margin-top: 10px;
  border-radius: var(--shk-radius-lg);
  border: none;
  background: var(--shk-gradient-accent);
  color: #fff;
  font-size: 0.8125rem;
  font-weight: 700;
  cursor: pointer;
  transition:
    background var(--shk-duration-fast) ease,
    transform var(--shk-duration-fast) var(--shk-ease-spring),
    box-shadow var(--shk-duration-fast) ease;
  box-shadow: 0 3px 12px rgba(0, 160, 187, 0.28);
  font-family: inherit;
}

.product-details-btn:hover {
  background: linear-gradient(135deg, #007fa0 0%, #009a9c 100%);
  box-shadow: 0 5px 18px rgba(0, 160, 187, 0.4);
  transform: translateY(-1px);
}

.product-details-btn:active {
  transform: translateY(0);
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
</style>