<template>
  <VContainer :max-width="'var(--shk-container-max-width)'" class="product-page py-6">
    <!-- Loading -->
    <VRow v-if="status === 'pending'">
      <VCol cols="12" md="6"><BaseSkeleton type="media" class="mb-4" /></VCol>
      <VCol cols="12" md="6">
        <BaseSkeleton type="list" :lines="4" />
        <BaseSkeleton type="card" :lines="2" class="mt-4" />
      </VCol>
    </VRow>

    <!-- Error -->
    <BaseErrorState
      v-else-if="error || !product"
      title="المنتج غير موجود"
      :description="error?.message || 'لم نتمكن من العثور على هذا المنتج.'"
      class="my-12"
    />

    <!-- Product -->
    <template v-else>
      <VBreadcrumbs class="px-0 pt-4 pb-2" data-aos="fade-down">
        <VBreadcrumbsItem to="/">الرئيسية</VBreadcrumbsItem>
        <VBreadcrumbsItem
          v-if="product.categories?.[0]"
          :to="`/categories/${product.categories[0].slug}`"
        >
          {{ product.categories[0].name }}
        </VBreadcrumbsItem>
        <VBreadcrumbsItem class="font-weight-semibold">{{ product.name }}</VBreadcrumbsItem>
      </VBreadcrumbs>

      <VRow>
        <!-- Gallery -->
        <VCol cols="12" md="6" data-aos="fade-up">
          <BaseCard class="pa-4 shadow-sm">
            <VImg
              :src="activeImage"
              :alt="product.name"
              class="gallery-main rounded-lg"
              height="420"
              cover
              @click="zoomOpen = true"
              :style="{ viewTransitionName: productImageTransitionName, cursor: 'zoom-in' }"
            >
              <template #error>
                <div class="d-flex align-center justify-center gallery-main" style="height: 420px;">
                  <VIcon size="64" class="text-slate-600">mdi-image-outline</VIcon>
                </div>
              </template>
            </VImg>

            <div v-if="gallery.length > 1" class="d-flex gap-2 mt-3 overflow-x-auto">
              <button
                v-for="(img, i) in gallery"
                :key="i"
                type="button"
                class="gallery-thumb rounded-lg pa-0"
                :class="{ 'gallery-thumb--active': i === activeIndex }"
                @click="selectImage(i)"
              >
                <VImg :src="img" cover width="72" height="72" />
              </button>
            </div>
          </BaseCard>

          <!-- Video -->
          <VCard v-if="activeVideo" class="mt-4 pa-2">
            <video :src="activeVideoUrl" controls class="rounded-lg w-100" style="max-height: 320px;" />
          </VCard>
        </VCol>

        <!-- Summary -->
        <VCol cols="12" md="6" data-aos="fade-up" data-aos-delay="100">
          <div class="product-summary">
            <div class="d-flex align-center gap-2 mb-2 flex-wrap">
              <BaseBadge
                v-for="cat in product.categories ?? []"
                :key="cat.id"
                :label="cat.name"
                color="primary-soft"
                text-color="primary"
                size="small"
              />
            </div>

            <h1 class="text-h4 font-weight-bold text-ink mb-1">{{ product.name }}</h1>

            <NuxtLink
              v-if="product.store"
              :to="`/stores/${product.store.slug}`"
              class="store-chip-card d-inline-flex align-center ga-3 pa-3 mt-3 mb-2 rounded-lg text-decoration-none"
            >
              <span class="store-chip-avatar d-flex align-center justify-center">
                <VIcon size="20" color="accent">mdi-store-outline</VIcon>
              </span>
              <span class="d-flex flex-column align-start lh-sm">
                <span class="text-caption text-slate-600">المتجر</span>
                <span class="text-subtitle-1 text-primary font-weight-bold">{{ product.store.name }}</span>
              </span>
              <VIcon size="20" class="store-chip-arrow">mdi-chevron-left</VIcon>
            </NuxtLink>

            <!-- Price -->
            <div class="d-flex align-end gap-3 mt-4 mb-3">
              <span class="text-h4 font-weight-bold purchase-price" :class="{ 'purchase-price--sale': hasDiscount }">
                {{ displayPrice(currentPrice, product.currency) }}
              </span>
              <span
                v-if="hasDiscount"
                class="text-h6 text-slate-600 text-decoration-line-through"
              >
                {{ displayPrice(currentPricePrev, product.currency) }}
              </span>
              <BaseBadge
                v-if="hasDiscount"
                :label="`خصم ${currentDiscount}%`"
                color="sale-soft"
                class="mb-2 discount-pill"
              />
            </div>

            <!-- Variants -->
            <div v-if="activeVariants.length" class="mb-4">
              <div class="text-subtitle-2 font-weight-bold text-ink mb-2">الخيارات المتاحة</div>
              <div class="d-flex flex-wrap gap-2">
                <button
                  v-for="variant in availableVariants"
                  :key="variant.id"
                  type="button"
                  class="option-chip"
                  :class="{ 'option-chip--selected': selectedVariantId === variant.id, 'option-chip--unavailable': !variant.has_stock }"
                  :aria-pressed="selectedVariantId === variant.id"
                  :disabled="!variant.has_stock"
                  @click="selectVariant(variant)"
                >{{ variantLabel(variant) }}</button>
              </div>
            </div>

            <!-- Stock -->
            <div class="mb-4">
              <span
                v-if="currentStock > 0"
                class="text-subtitle-2 font-weight-medium"
                :class="isLowStock ? 'text-warning' : 'text-success'"
              >
                <VIcon size="16" class="me-1">{{ isLowStock ? 'mdi-alert-outline' : 'mdi-check-circle-outline' }}</VIcon>
                {{ isLowStock ? 'متوفر بكميات محدودة' : 'متوفر' }} ({{ currentStock }})
              </span>
              <span v-else class="text-subtitle-2 font-weight-medium text-error">
                <VIcon size="16" class="me-1">mdi-close-circle-outline</VIcon>
                غير متوفر حاليًا
              </span>
            </div>

            <!-- Quantity + Actions -->
            <div class="d-flex align-center flex-wrap gap-3 mb-6">
              <div class="qty-stepper d-flex align-center">
                <button type="button" class="qty-btn" :disabled="quantity <= 1" @click="quantity--">
                  <VIcon size="18">mdi-minus</VIcon>
                </button>
                <span class="qty-value text-body-1 font-weight-bold">{{ quantity }}</span>
                <button type="button" class="qty-btn" :disabled="quantity >= currentStock" @click="quantity++">
                  <VIcon size="18">mdi-plus</VIcon>
                </button>
              </div>

              <BaseButton
                ref="mainPurchaseButton"
                color="accent"
                class="product-cta"
                :disabled="cannotAddToCart"
                :loading="adding"
                @click="addToCart"
              >
                <VIcon icon="mdi-cart-outline" size="20" class="me-2" />
                أضف إلى السلة
              </BaseButton>
            </div>

            <p v-if="needsVariant" class="text-warning mb-4">اختر أحد الخيارات أولاً</p>

            <p v-if="product.short_description" class="text-body-1 text-slate-700">
              {{ product.short_description }}
            </p>

            <!-- مزايا الثقة -->
            <div class="product-perks d-flex flex-wrap gap-3 mt-6 pt-4 border-t">
              <div v-for="perk in perks" :key="perk.label" class="perk-item">
                <VIcon :icon="perk.icon" size="18" class="perk-icon" />
                <span class="text-caption">{{ perk.label }}</span>
              </div>
            </div>
          </div>
        </VCol>
      </VRow>

      <!-- Description & Specs -->
      <VRow class="mt-6">
        <VCol cols="12" md="8" data-aos="fade-up">
          <BaseCard class="pa-6 h-100">
            <h3 class="text-h6 font-weight-bold text-ink mb-3">الوصف</h3>
            <div class="whitespace-pre-wrap leading-relaxed text-body-1 text-slate-700">
              {{ product.full_description || product.description || 'لا يوجد وصف لهذا المنتج.' }}
            </div>
          </BaseCard>
        </VCol>

        <VCol cols="12" md="4" data-aos="fade-up" data-aos-delay="100">
          <BaseCard class="pa-6">
            <h3 class="text-h6 font-weight-bold text-ink mb-3">المواصفات</h3>
            <VList density="compact" class="bg-transparent">
              <VListItem v-if="product.sku" class="px-0">
                <VListItemTitle class="d-flex justify-space-between">
                  <span class="text-slate-600">رمز المنتج</span>
                  <span class="text-ink font-weight-medium" dir="ltr">{{ product.sku }}</span>
                </VListItemTitle>
              </VListItem>
              <VListItem v-if="product.weight_grams" class="px-0">
                <VListItemTitle class="d-flex justify-space-between">
                  <span class="text-slate-600">الوزن</span>
                  <span class="text-ink font-weight-medium">{{ product.weight_grams }} غم</span>
                </VListItemTitle>
              </VListItem>
              <VListItem v-if="dimensionsLabel" class="px-0">
                <VListItemTitle class="d-flex justify-space-between">
                  <span class="text-slate-600">الأبعاد</span>
                  <span class="text-ink font-weight-medium">{{ dimensionsLabel }}</span>
                </VListItemTitle>
              </VListItem>
              <VListItem class="px-0">
                <VListItemTitle class="d-flex justify-space-between">
                  <span class="text-slate-600">مدة التجهيز</span>
                  <span class="text-ink font-weight-medium">{{ product.lead_time_days }} يوم</span>
                </VListItemTitle>
              </VListItem>
              <VListItem v-if="product.warranty" class="px-0">
                <VListItemTitle class="d-flex flex-column align-start">
                  <span class="text-slate-600 mb-1">الضمان</span>
                  <span class="text-ink font-weight-medium whitespace-pre-wrap">{{ product.warranty }}</span>
                </VListItemTitle>
              </VListItem>
            </VList>
          </BaseCard>
        </VCol>
      </VRow>
      <!-- Recommended By (Promoters) -->
      <div v-if="product.promoters && product.promoters.length > 0" class="mt-10" data-aos="fade-down">
        <div class="d-flex align-center justify-space-between mb-6">
          <div>
            <h2 class="text-h5 font-weight-bold text-ink">ينصح به</h2>
            <p class="text-slate-600 mt-1">مشاهير يستخدمون ويروجون لهذا المنتج</p>
          </div>
        </div>
        <VRow>
          <VCol
            v-for="(promoter, index) in product.promoters"
            :key="promoter.username"
            cols="12"
            sm="6"
            md="4"
            lg="3"
            data-aos="fade-up"
            :data-aos-delay="(index % 8) * 100"
          >
            <InfluencerCard :influencer="promoter" />
          </VCol>
        </VRow>
      </div>

      <!-- Related (قسم 26) -->
      <div class="mt-10" data-aos="fade-up">
        <ProductRelatedSection :product-id="product.public_id" />
      </div>

      <!-- Image Zoom -->
      <VDialog v-model="zoomOpen" max-width="900" transition="scale-transition">
        <VCard>
          <VBtn icon variant="text" size="small" class="ma-2 ms-auto" @click="zoomOpen = false">
            <VIcon>mdi-close</VIcon>
          </VBtn>
          <VImg :src="activeImage" :alt="product.name" max-height="80vh" contain />
        </VCard>
      </VDialog>

      <div class="mobile-purchase-bar" :class="{ 'mobile-purchase-bar--visible': showMobilePurchaseBar }" :inert="showMobilePurchaseBar ? undefined : true" :aria-hidden="!showMobilePurchaseBar">
        <span class="font-weight-bold purchase-price" :class="{ 'purchase-price--sale': hasDiscount }">{{ displayPrice(currentPrice, product.currency) }}</span>
        <BaseButton class="product-cta" color="accent" :disabled="cannotAddToCart" :loading="adding" @click="addToCart">
          أضف إلى السلة
        </BaseButton>
        <span v-if="needsVariant" class="text-caption">اختر أحد الخيارات أولاً</span>
      </div>
    </template>
  </VContainer>
</template>

<script setup lang="ts">
import { effectivePricing, variantAttributeLabel } from '~/utils/variants'
import { api } from '~/utils/http'
import type { Product, ProductVariant } from '~/types/products'
import { displayPrice } from '~/utils/money'
import { absoluteAsset, absoluteUrl, ldBreadcrumb, ldProduct } from '~/utils/seo'
import { useAuthStore } from '~/stores/auth'
import { useCartStore } from '~/stores/cart'

const route = useRoute()
const router = useRouter()
const publicId = route.params.public_id as string
const authStore = useAuthStore()
const cartStore = useCartStore()

const { data, status, error } = await useAsyncData(`product-${publicId}`, async () => {
  const res = await api<{ data: Product }>(`/api/v1/products/${publicId}`)
  return res.data
}, { lazy: true })

const product = computed(() => data.value ?? null)
const productImageTransitionName = computed(() => product.value?.public_id
  ? `product-${Array.from(product.value.public_id).map(char => char.codePointAt(0)!.toString(16)).join('-')}`
  : 'none')
const mainPurchaseButton = ref<{ $el: HTMLElement } | null>(null)
const showMobilePurchaseBar = ref(false)
let purchaseObserver: IntersectionObserver | undefined
onMounted(() => {
  watch(mainPurchaseButton, (button) => {
    purchaseObserver?.disconnect()
    showMobilePurchaseBar.value = false
    if (!button || typeof IntersectionObserver === 'undefined') return
    purchaseObserver = new IntersectionObserver(([entry]) => {
      if (entry) showMobilePurchaseBar.value = !entry.isIntersecting
    })
    purchaseObserver.observe(button.$el)
  }, { immediate: true, flush: 'post' })
})
onBeforeUnmount(() => purchaseObserver?.disconnect())

const activeVideo = computed(() => (product.value?.videos?.length ? product.value.videos[0] : null))

const activeVideoUrl = computed(() => (activeVideo.value ? assetUrl(activeVideo.value.url) : ''))

const assetUrl = useAssetUrl()

const activeIndex = ref(0)
const selectedVariantId = ref<number | null>(null)
const quantity = ref(1)
const zoomOpen = ref(false)
const adding = ref(false)

const gallery = computed<string[]>(() => {
  const images = (product.value?.images ?? [])
    .map((img) => assetUrl(img.path))
    .filter((p): p is string => !!p)
  if (product.value?.main_image && !images.includes(product.value.main_image)) {
    return [assetUrl(product.value.main_image), ...images]
  }
  return images.length
    ? images
    : product.value?.main_image
      ? [assetUrl(product.value.main_image)]
      : []
})

const activeVariants = computed<ProductVariant[]>(() =>
  (product.value?.variants ?? []).filter((v) => v.is_active),
)

const availableVariants = computed<ProductVariant[]>(() => activeVariants.value)

const selectedVariant = computed<ProductVariant | null>(
  () => activeVariants.value.find((v) => v.id === selectedVariantId.value) ?? null,
)

watch(
  availableVariants,
  (variants) => {
    if (variants.length && selectedVariantId.value === null) {
      selectedVariantId.value = variants.find((v) => v.has_stock)?.id ?? variants[0]!.id
    }
  },
  { immediate: true },
)

const activeImage = computed<string>(() => {
  if (selectedVariant.value?.image) return assetUrl(selectedVariant.value.image)
  return gallery.value[activeIndex.value] ?? ''
})

const currentStock = computed<number>(() => {
  if (selectedVariant.value) return selectedVariant.value.stock
  return product.value?.available_stock ?? product.value?.stock ?? 0
})

const isLowStock = computed<boolean>(() => {
  const alert = selectedVariant.value?.stock_alert ?? product.value?.stock_alert ?? 0
  return currentStock.value > 0 && currentStock.value <= alert
})

const priceSource = computed(() => (product.value ? effectivePricing(product.value, selectedVariant.value ?? null) : null))
const currentPrice = computed(() => priceSource.value?.price ?? '')
const currentPricePrev = computed(() => priceSource.value?.price_prev ?? '')
const currentDiscount = computed(() => priceSource.value?.discount_percent ?? 0)
const hasDiscount = computed(() => currentDiscount.value > 0 && !!currentPricePrev.value)
const needsVariant = computed(() => activeVariants.value.length > 0 && !selectedVariant.value)
const cannotAddToCart = computed(() => needsVariant.value || currentStock.value <= 0)

const dimensionsLabel = computed<string>(() => {
  const d = product.value?.dimensions
  if (!d) return ''
  const parts = [d.length_cm, d.width_cm, d.height_cm].filter((v): v is number => v !== null)
  return parts.length ? `${parts.join(' × ')} سم` : ''
})

function selectImage(index: number): void {
  activeIndex.value = index
}

function selectVariant(variant: ProductVariant): void {
  selectedVariantId.value = variant.id
  quantity.value = 1
}

function variantLabel(variant: ProductVariant): string {
  if (variant.attributes && Object.keys(variant.attributes).length > 0) {
    return Object.entries(variant.attributes).map(([key, value]) => `${variantAttributeLabel(key)}: ${value}`).join(' — ')
  }
  return `الخيار ${variant.id}`
}

async function addToCart(): Promise<void> {
  if (cannotAddToCart.value || adding.value) return
  if (!authStore.isAuthenticated) {
    await router.push({ path: '/login', query: { redirect: route.fullPath } })
    return
  }

  adding.value = true
  try {
    await cartStore.add({
      productId: product.value!.id,
      variantId: selectedVariant.value?.id ?? null,
      quantity: quantity.value,
    })
  } finally {
    adding.value = false
  }
}

const perks = [
  { label: 'شحن سريع', icon: 'mdi-truck-fast-outline' },
  { label: 'إرجاع سهل', icon: 'mdi-rotate-left' },
  { label: 'دفع آمن', icon: 'mdi-shield-lock-outline' },
]

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const apiBase = config.public.apiBase

type ProductSeo = {
  title?: string
  description?: string
  canonical?: string
  og_title?: string
  og_description?: string
  og?: { title?: string; description?: string; image?: string }
}
const productSeo = computed<ProductSeo>(() => (product.value?.seo ?? {}) as ProductSeo)

const seoMeta = computed(() => {
  const p = product.value
  const seo = productSeo.value
  const image = p?.main_image ? absoluteAsset(p.main_image, apiBase) : ''
  return {
    canonical: seo.canonical || absoluteUrl(`/products/${publicId}`, siteUrl),
    title: seo.title || (p ? `${p.name} | SHBKNY` : 'منتج | SHBKNY'),
    description: seo.description || p?.short_description || p?.description || '',
    ogTitle: seo.og?.title || seo.og_title || p?.name || undefined,
    ogDescription: seo.og?.description || seo.og_description || p?.short_description || p?.description || '',
    ogImage: seo.og?.image || image || undefined,
  }
})

useSeoMeta({
  title: () => seoMeta.value.title,
  description: () => seoMeta.value.description,
  ogTitle: () => seoMeta.value.ogTitle,
  ogDescription: () => seoMeta.value.ogDescription,
  ogType: 'website',
  ogImage: () => seoMeta.value.ogImage,
  ogImageAlt: () => product.value?.name,
})

useHead({
  link: () => [{ rel: 'canonical', href: seoMeta.value.canonical }],
  script: () =>
    product.value
      ? [
          { type: 'application/ld+json', innerHTML: JSON.stringify(ldProduct(product.value, siteUrl, apiBase)), key: 'ld-product' },
          {
            type: 'application/ld+json',
            innerHTML: JSON.stringify(
              ldBreadcrumb(
                [
                  { name: 'الرئيسية', path: '/' },
                  ...(product.value.categories?.map((category) => ({ name: category.name, path: `/categories/${category.slug}` })) ?? []),
                  { name: product.value.name },
                ],
                siteUrl,
              ),
            ),
            key: 'ld-product-breadcrumb',
          },
        ]
      : [],
})
</script>

<style scoped>
.gallery-thumb {
  cursor: pointer;
  flex-shrink: 0;
  border: 2px solid transparent;
  border-radius: var(--shk-radius-lg);
  overflow: hidden;
  transition: transform 200ms ease;
}

.gallery-thumb:hover {
  transform: scale(1.05);
}

.gallery-thumb--active {
  border-color: var(--shk-color-accent);
  box-shadow: var(--shk-shadow-accent);
}

.whitespace-pre-wrap {
  white-space: pre-wrap;
}

.leading-relaxed {
  line-height: 1.625;
}

.text-decoration-line-through {
  text-decoration: line-through;
}

/* Summary column */
.product-summary {
  height: 100%;
}

@media (min-width: 960px) {
  .product-summary {
    position: sticky;
    top: 84px;
  }
}

/* Quantity stepper */
.qty-stepper {
  border: 1px solid var(--shk-color-gray-300);
  border-radius: var(--shk-radius-lg);
  background: var(--shk-color-surface-soft);
  overflow: hidden;
  height: 48px;
}

.qty-btn {
  width: 44px;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  color: var(--shk-color-primary);
  cursor: pointer;
}

.qty-btn:hover:not(:disabled) {
  background: var(--shk-color-primary-soft);
}

.qty-btn:disabled {
  color: var(--shk-color-gray-400);
  cursor: not-allowed;
}

.qty-value {
  min-width: 44px;
  text-align: center;
}

/* CTA buttons */
.product-cta {
  min-width: 148px;
}

/* Trust perks */
.product-perks {
  border-color: var(--shk-color-gray-200) !important;
}

/* Store chip */
.store-chip-card {
  background: var(--shk-color-surface-soft);
  border: 1px solid var(--shk-color-gray-200);
  transition: transform 200ms ease;
}

.store-chip-card:hover {
  border-color: var(--shk-color-accent);
  box-shadow: var(--shk-shadow-sm);
  transform: translateY(-2px);
}

.store-chip-card:hover .store-chip-arrow {
  transform: translateX(-3px);
}

.store-chip-avatar {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: var(--shk-radius-lg);
  background: var(--shk-color-accent-soft);
}

.store-chip-arrow {
  color: var(--shk-color-slate-600);
  transition: transform var(--shk-duration-fast) ease;
}

.perk-item {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.875rem;
  background: var(--shk-color-surface-soft);
  border: 1px solid var(--shk-color-gray-200);
  border-radius: var(--shk-radius-full);
}

.perk-icon {
  color: var(--shk-color-accent);
}

.border-t {
  border-top-width: 1px;
  border-top-style: solid;
}

/* Description and specs cards */
.specs-card,
.description-card {
  border-radius: var(--shk-radius-lg);
  background: var(--shk-color-surface);
}

.specs-card:hover,
.description-card:hover {
  box-shadow: var(--shk-shadow-sm);
}
.mobile-purchase-bar { display: none; transform: translateY(100%); transition: transform 200ms ease; pointer-events: none; }
.mobile-purchase-bar--visible { transform: translateY(0); pointer-events: auto; }
@media (max-width: 839.98px) {
  .product-page { padding-bottom: calc(112px + env(safe-area-inset-bottom)) !important; }
  .mobile-purchase-bar {
    display: flex;
    position: fixed;
    inset-inline: 0;
    bottom: 0;
    z-index: var(--shk-z-sticky);
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 0.5rem;
    padding: 12px 16px calc(12px + env(safe-area-inset-bottom));
    background: var(--shk-color-surface, #fff);
    box-shadow: 0 -2px 12px rgba(0, 0, 0, 0.1);
  }
}

.purchase-price { color: #00243C; }
.purchase-price--sale { color: #C7362E; }
.discount-pill { background: #FBEAE9 !important; color: #C7362E !important; border-radius: 999px; }
.option-chip { min-height: 44px; min-width: 52px; padding: 8px 12px; border: 1px solid #E7ECEF; border-radius: 10px; background: white; color: #00243C; cursor: pointer; }
.option-chip--selected { border: 2px solid #007F91; background: #EAF7F9; color: #007F91; font-weight: 700; }
.option-chip--unavailable { color: #657482; text-decoration: line-through; border-style: dashed; cursor: not-allowed; }
.product-cta { background: #007F91 !important; color: white !important; font-size: 16px; font-weight: 700 !important; border-radius: 12px !important; }
.mobile-purchase-bar .product-cta { height: 52px; }
@media (prefers-reduced-motion: reduce) {
  .product-page :deep(*) { transition: none !important; animation: none !important; }
}
</style>

<style>
::view-transition-group(*) { animation-duration: 200ms; }
@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*) { animation: none !important; }
}
</style>
