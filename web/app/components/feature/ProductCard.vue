<template>
    <NuxtLink :to="productHref" class="product-card-link" :aria-label="product.name">
      <div class="product-card" :class="{ 'product-card--out-of-stock': isOutOfStock }">

        <!-- صورة المنتج -->
        <div class="product-image-wrap">
          <VImg
            v-if="product.main_image"
            :src="imageSrc"
            :alt="product.name"
            cover
            height="170"
            class="product-image"
          />
          <div v-else class="product-image product-image--placeholder d-flex align-center justify-center">
            <VIcon size="48" class="product-placeholder-icon">mdi-image-outline</VIcon>
          </div>

          <!-- شارة الخصم (يمين) -->
          <div
            v-if="(product.discount_percent ?? 0) > 0"
            class="product-badge product-badge--discount"
            :style="{ insetInlineStart: '10px', top: '10px' }"
          >
            -{{ product.discount_percent }}%
          </div>

          <!-- heart top-left -->
          <button
            class="product-wishlist-btn"
            aria-label="إضافة للمفضلة" @click.prevent
            :style="{ position: 'absolute', top: '10px', insetInlineEnd: '10px' }"
          >
            <VIcon size="18">mdi-heart-outline</VIcon>
          </button>
        </div>

        <!-- محتوى الكارد -->
        <div class="product-body">
          <!-- اسم المنتج -->
          <div class="product-name">{{ product.name }}</div>

          <!-- وصف قصير (2 line clamp) -->
          <div
            v-if="product.short_description"
            class="product-short-description"
            :style="{ display: '-webkit-box', '-webkit-line-clamp': 2, '-webkit-box-orient': 'vertical', overflow: 'hidden', color: '#6B7280', fontFamily: 'Tajawal, sans-serif', fontSize: '12.5px', fontWeight: '500', marginBottom: '8px', lineHeight: '1.4' }"
          >
            {{ product.short_description }}
          </div>

          <!-- Row: rating (gold star + value + (count)) + struck old price + bold new price -->
          <div
            v-if="product.price || product.rating !== undefined || (product.reviews_count ?? 0) > 0 || product.price_prev"
            class="product-pricing"
            :style="{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '6px' }"
          >
            <!-- rating row: gold star + value + (count) -->
            <div
              class="product-rating-row"
              :style="{ display: 'flex', alignItems: 'center', fontFamily: 'Tajawal, sans-serif' }"
            >
              <VIcon
                class="product-rating-star"
                size="14"
                :style="{ color: '#F7CF74' }"
              >mdi-star-outline</VIcon>
              <span
                v-if="product.rating !== undefined"
                class="product-rating-value"
                :style="{ color: '#F7CF74' }"
              >
                {{ product.rating }}
              </span>
              <span
                v-if="(product.reviews_count ?? 0) > 0"
                class="product-rating-count"
                :style="{ color: '#6B7280', fontFamily: 'Tajawal, sans-serif', fontSize: '11px' }"
              >
                ({{ product.reviews_count }})
              </span>
            </div>

            <!-- struck old price + bold new price -->
            <div
              v-if="product.price_prev && Number(product.price_prev) > 0 && (product.discount_percent ?? 0) > 0"
              class="product-price-prev"
              :style="{ color: '#6B7280', fontFamily: 'Tajawal, sans-serif', fontSize: '12px', fontWeight: '400', textDecoration: 'line-through', marginRight: '4px', flexShrink: '0' }"
            >
              {{ displayPrice(product.price_prev, product.currency) }}
            </div>

            <span
              v-if="product.price"
              class="product-price-current"
              :style="{ color: '#101418', fontFamily: 'Tajawal, sans-serif', fontSize: '14px', fontWeight: '700' }"
            >
              {{ displayPrice(product.price, product.currency) }}
            </span>
          </div>

          <!-- زر الإضافة للسلة -->
          <button
            class="product-cart-btn"
            :disabled="isOutOfStock || adding"
            :aria-label="`أضف ${product.name} إلى السلة`"
            @click.prevent.stop="addToCart"
            :style="{ width: '100%', marginTop: '8px' }"
          >
            <VIcon size="16" class="me-1">mdi-cart-outline</VIcon>
            {{ adding ? 'جارٍ الإضافة…' : 'أضف إلى السلة' }}
          </button>
        </div>
      </div>
    </NuxtLink>
  </template>

<script setup lang="ts">
import type { Product } from '~/types/products'
import { ref } from 'vue'
import { displayPrice } from '~/utils/money'
import { useCartStore } from '~/stores/cart'

const props = withDefaults(
  defineProps<{
    product: Product
    /** شارة اختيابية فوق صورة المنتج (مثال: "عرض اليوم" أو "جديد"). */
    badge?: string | null
    /** نبرة الشارة: `discount` أحمر، `accent` ذهبي، `info` محايد. */
    badgeTone?: 'discount' | 'accent' | 'info'
  }>(),
  {
    badge: null,
    badgeTone: 'accent',
  },
)

const cartStore = useCartStore()
const assetUrl = useAssetUrl()
const router = useRouter()
const imageSrc = computed(() => assetUrl(props.product.main_image))
const isOutOfStock = computed(() => (props.product.stock ?? 1) === 0)
const adding = ref(false)

const productHref = computed(() =>
  props.product.public_id ? `/products/${props.product.public_id}` : '',
)

/**
 * أرخص تركيبة نشطة بها مخزون — تُضاف فورًا من البطاقة (متجر/أقسام/رئيسية).
 * الخادم يُرجع `variants` المختصرة من الموارد العامة؛ إن لم تكن محمَّلة
 * (مصدر قديم مثل المفضلة) نعود إلى السلوك الآمن: فتح صفحة المنتج.
 */
const purchasableVariant = computed(() => {
  const options = (props.product.variants ?? []).filter(
    (v) => v.is_active && (v.has_stock || v.stock > 0),
  )
  if (options.length === 0) return null
  return options.reduce((best, v) => (v.price_minor < best.price_minor ? v : best))
})

async function addToCart(): Promise<void> {
  if (isOutOfStock.value || adding.value) return
  adding.value = true
  try {
    if (purchasableVariant.value) {
      await cartStore.add({
        productId: props.product.id,
        variantId: purchasableVariant.value.id,
      })
    } else if (!props.product.public_id) {
      cartStore.flash('هذا المنتج غير متوفّر حاليًا.', 'error')
    } else {
      // منتج له تركيبات (أو بلا بيانات تركيبات) — يُختر من صفحته.
      cartStore.flash('اختر الخيار (مقاس/لون) من صفحة المنتج أولًا.')
      await router.push(productHref.value)
    }
  } catch {
    /* رسالة الخطأ الدقيقة تظهر عبر شريط التنبيه */
  } finally {
    adding.value = false
  }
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

.product-card {
  position: relative;
  background: var(--shk-color-surface);
  border-radius: var(--shk-radius-xl);
  border: 1px solid var(--shk-color-border);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
  transition:
    transform 0.3s var(--shk-ease-out),
    box-shadow 0.3s ease,
    border-color 0.3s ease;
  box-shadow: var(--shk-shadow-xs);
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shk-shadow-lg);
  border-color: var(--shk-color-border-gold);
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
  opacity: 0.72;
}

/* ─── Image ─── */
.product-image-wrap {
  position: relative;
  overflow: hidden;
  flex-shrink: 0;
  border-radius: calc(var(--shk-radius-xl) - 1px);
  background: var(--shk-color-surface-soft);
  margin: 6px 6px 0;
}

.product-image {
  transition: transform 0.5s var(--shk-ease-out);
  display: block;
}

.product-image--placeholder {
  height: 170px;
  background: linear-gradient(135deg, #f4f2f0 0%, #eae7e3 100%);
}

.product-placeholder-icon {
  color: var(--shk-color-gray-400);
}

/* ─── Wishlist heart top-left ─── */
.product-wishlist-btn {
  position: absolute;
  top: 10px;
  inset-inline-end: 10px;
  background: transparent;
  border: none;
  padding: 0;
  cursor: pointer;
  z-index: 2;
}

.product-wishlist-btn VIcon {
  color: rgba(255, 255, 255, 0.7);
  transition: color 0.2s ease;
}

.product-card:hover .product-wishlist-btn VIcon {
  color: #ff5c5c;
}

/* ─── Badges ─── */
.product-badge {
  position: absolute;
  top: 10px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  font-size: 0.7rem;
  font-weight: 800;
  padding: 3px 9px;
  border-radius: var(--shk-radius-full);
  letter-spacing: 0.01em;
  white-space: nowrap;
}

.product-badge--discount {
  inset-inline-start: 10px;
  background: linear-gradient(135deg, #e11d1d, #a50f0f);
  color: #fff;
  box-shadow: 0 2px 8px rgba(165, 15, 15, 0.35);
}

/* ─── Product name ─── */
.product-name {
  font-size: 14px;
  font-weight: 700;
  color: '#101418';
  font-family: 'Tajawal', sans-serif;
  text-align: center;
  margin: 8px 0;
  height: 36px;
  overflow: hidden;
}

/* ─── Short description ─── */
.product-short-description {
  -webkit-box-sizing: border-box;
  margin: 0 8px 8px;
}

/* ─── Pricing ─── */
.product-pricing {
  padding: 0 8px 8px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.product-rating-row {
  display: flex;
  align-items: center;
  font-family: 'Tajawal', sans-serif;
}

.product-rating-star {
  width: 14px;
  height: 14px;
  margin-right: 4px;
}

.product-rating-value {
  color: #F7CF74;
  font-family: 'Tajawal', sans-serif;
  font-size: 13px;
  font-weight: 700;
  margin: 0 4px;
}

.product-rating-count {
  color: #6B7280;
  font-family: 'Tajawal', sans-serif;
  font-size: 11px;
}

/* Old price struck through */
.product-price-prev {
  color: #6B7280;
  font-family: 'Tajawal', sans-serif;
  font-size: 12px;
  font-weight: 400;
  text-decoration: line-through;
  margin-right: 4px;
}

/* Current price bold */
.product-price-current {
  color: #101418;
  font-family: 'Tajawal', sans-serif;
  font-size: 14px;
  font-weight: 700;
}

/* ─── Cart button ─── */
.product-cart-btn {
  width: 100%;
  margin-top: 8px;
  background: linear-gradient(135deg, #F7CF74, #DDA94B);
  color: #0B1620;
  border: none;
  border-radius: var(--shk-radius-full, 9px);
  font-family: 'Tajawal', sans-serif;
  font-size: 14px;
  font-weight: 600;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.product-cart-btn:hover {
  transform: scale(1.02);
}

.product-cart-btn:active {
  transform: scale(0.98);
}

.product-cart-btn VIcon {
  margin-right: 6px;
  font-size: 16px;
}
</style>