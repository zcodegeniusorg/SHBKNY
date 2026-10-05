<template>
  <div>
    <!-- Loading State -->
    <VContainer v-if="status === 'pending'" class="py-8">
      <BaseSkeleton type="media" class="mb-4" />
      <BaseSkeleton type="list" :lines="3" />
    </VContainer>

    <!-- Error State -->
    <BaseErrorState
      v-else-if="error || !store"
      title="متجر غير موجود"
      :description="error?.message || 'لم نتمكن من العثور على هذا المتجر.'"
      class="my-12"
    />

    <!-- Store Profile -->
    <div v-else>
      <VContainer :max-width="'var(--shk-container-max-width)'" class="mt-2">
        <VBreadcrumbs class="px-0 pt-2 pb-4">
          <VBreadcrumbsItem to="/">الرئيسية</VBreadcrumbsItem>
          <VBreadcrumbsItem to="/stores">المتاجر</VBreadcrumbsItem>
          <VBreadcrumbsItem class="font-weight-semibold">{{ store.name }}</VBreadcrumbsItem>
        </VBreadcrumbs>
      </VContainer>

      <!-- Store Header (Cover & Logo) -->
      <section class="store-header position-relative overflow-hidden">
        <VImg
          :src="coverSrc"
          cover
          class="store-cover"
height="250"
    :style="{ transition: 'transform var(--shk-duration-fast) ease' }"
  />
        
        <VContainer class="store-header-content position-relative" :max-width="'var(--shk-container-max-width)'" data-aos="fade-up" data-aos-duration="800">
          <VRow align="end" class="mt-n16">
            <VCol cols="12" sm="auto" class="text-center text-sm-right mb-4 mb-sm-0">
              <div class="store-logo-wrap">
                <VAvatar size="120" class="store-logo elevation-6 bg-surface">
                  <VImg v-if="logoSrc" :src="logoSrc" />
                  <VIcon v-else size="64" class="text-slate-600">mdi-store-outline</VIcon>
                </VAvatar>
              </div>
            </VCol>
            
            <VCol cols="12" sm="" class="pb-2 text-center text-sm-right">
              <div class="d-flex flex-column flex-sm-row align-center justify-space-between mb-2">
                <div>
                  <h1 class="text-h4 font-weight-bold text-ink mb-1 d-flex align-center justify-center justify-sm-start">
                    {{ store.name }}
                    <VIcon v-if="isVerified" icon="mdi-check-decagram" size="24" color="info" class="ms-2" title="متجر موثق" />
                  </h1>
                  <div class="text-subtitle-1 text-slate-600 mb-2">
                    <VIcon size="18" class="me-1">mdi-map-marker-outline</VIcon>
                    {{ locationLabel }}
                  </div>
                  <div class="d-flex flex-wrap gap-2 justify-center justify-sm-start mb-3">
                     <BaseBadge
                        v-for="cat in store.categories"
                        :key="cat.id"
                        :label="cat.name"
                        color="primary-soft"
                        text-color="primary"
                        size="small"
                      />
                  </div>
                </div>

                <div class="d-flex align-center gap-3">
                  <BaseButton
                    v-if="!isOwner"
                    :label="followStore.isFollowed.value ? 'متابَع' : 'متابعة'"
                    :variant="followStore.isFollowed.value ? 'outline' : 'solid'"
                    :color="followStore.isFollowed.value ? 'primary' : 'accent'"
                    :loading="followStore.loading.value"
                    @click="followStore.toggle"
                  >
                    <VIcon :icon="followStore.isFollowed.value ? 'mdi-check' : 'mdi-plus'" size="18" class="me-1" />
                    {{ followStore.isFollowed.value ? 'متابَع' : 'متابعة' }}
                  </BaseButton>
                  <!-- Social Links -->
                  <div v-if="store.socials" class="d-flex gap-2">
                    <VBtn v-if="store.socials.facebook" icon size="small" variant="text" :href="store.socials.facebook" target="_blank">
                      <VIcon color="#1877F2">mdi-facebook</VIcon>
                    </VBtn>
                    <VBtn v-if="store.socials.instagram" icon size="small" variant="text" :href="store.socials.instagram" target="_blank">
                      <VIcon color="#E4405F">mdi-instagram</VIcon>
                    </VBtn>
                    <VBtn v-if="store.socials.twitter" icon size="small" variant="text" :href="store.socials.twitter" target="_blank">
                      <VIcon color="#1DA1F2">mdi-twitter</VIcon>
                    </VBtn>
                  </div>
                </div>
              </div>

              <!-- إحصائيات المتجر -->
              <div class="store-stats d-flex justify-center justify-sm-start gap-6 pt-3 mt-2">
                <div class="store-stat-item text-center">
                  <div class="store-stat-value">{{ store.products_count || 0 }}</div>
                  <div class="store-stat-label">المنتجات</div>
                </div>
                <div class="store-stat-item text-center">
                  <div class="store-stat-value">{{ followStore.followersCount.value || 0 }}</div>
                  <div class="store-stat-label">المتابعون</div>
                </div>
                <div class="store-stat-item text-center">
                  <div class="store-stat-value d-flex align-center justify-center" :class="isVerified ? 'text-accent' : 'text-slate-600'">
                    <VIcon v-if="isVerified" size="16" color="accent" class="me-1">mdi-check-decagram</VIcon>
                    {{ isVerified ? 'موثّق' : '—' }}
                  </div>
                  <div class="store-stat-label">حالة المتجر</div>
                </div>
              </div>
            </VCol>
          </VRow>
        </VContainer>
      </section>

      <!-- شرائط ترويج المتجر (نشطة ضمن نافذتها الزمنية) — أعلى المحتوى، قبل البانرات -->
      <PromoStripBar
        v-if="store.promo_strips?.length"
        :strips="store.promo_strips"
        :scope="store.id"
      />

        <!-- قسم النبذة والسياسات + قسم البانر: كل واحد يأخذ عمود -->
      <VContainer :max-width="'var(--shk-container-max-width)'" class="mt-4 mb-4">
        <VRow class="store-top-columns">
          <VCol cols="12" md="6" data-aos="fade-up" data-aos-duration="800">
            <BaseCard class="pa-6 mb-4">
              <h3 class="text-h6 font-weight-bold mb-4">نبذة عن المتجر</h3>
              <div class="text-body-1 text-slate-700 whitespace-pre-wrap leading-relaxed">
                {{ store.full_description || store.description || 'لا يوجد وصف متاح لهذا المتجر حالياً.' }}
              </div>
            </BaseCard>
            <BaseCard class="pa-6">
              <h3 class="text-h6 font-weight-bold mb-4">السياسات</h3>
              <VExpansionPanels variant="accordion">
                <VExpansionPanel v-if="store.shipping_policy" title="سياسة الشحن والتوصيل">
                  <VExpansionPanelText class="text-body-2 text-slate-700 whitespace-pre-wrap pt-4">
                    {{ store.shipping_policy }}
                  </VExpansionPanelText>
                </VExpansionPanel>
                <VExpansionPanel v-if="store.return_policy" title="سياسة الاسترجاع">
                  <VExpansionPanelText class="text-body-2 text-slate-700 whitespace-pre-wrap pt-4">
                    {{ store.return_policy }}
                  </VExpansionPanelText>
                </VExpansionPanel>
                <VExpansionPanel v-if="store.replacement_policy" title="سياسة الاستبدال">
                  <VExpansionPanelText class="text-body-2 text-slate-700 whitespace-pre-wrap pt-4">
                    {{ store.replacement_policy }}
                  </VExpansionPanelText>
                </VExpansionPanel>
                <VExpansionPanel v-if="store.warranty_policy" title="سياسة الضمان">
                  <VExpansionPanelText class="text-body-2 text-slate-700 whitespace-pre-wrap pt-4">
                    {{ store.warranty_policy }}
                  </VExpansionPanelText>
                </VExpansionPanel>
              </VExpansionPanels>
              <BaseEmptyState
                v-if="!hasPolicies"
                icon="mdi-file-document-outline"
                title="لا توجد سياسات بعد"
                text="لم يقم المتجر بإضافة أي سياسات هذه الأقسام."
              />
            </BaseCard>
          </VCol>
          <VCol cols="12" md="6" data-aos="fade-up" data-aos-delay="150" data-aos-duration="800">
            <BannerSlider
              v-if="store.banners?.length"
              :banners="store.banners"
              contained
              :height="320"
            />
            <BaseCard v-else class="pa-6 h-100 d-flex align-center justify-center">
              <div class="text-body-2 text-slate-500">لا يوجد بانر للمتجر</div>
            </BaseCard>
          </VCol>
        </VRow>
      </VContainer>

      <VContainer :max-width="'var(--shk-container-max-width)'" class="mt-4 mb-12">
        <!-- قسم المنتجات: أول قسم في الصفحة -->
        <section class="store-products-section mb-8">
          <div class="d-flex align-center justify-space-between mb-4">
            <div class="d-flex align-center gap-2">
              <div class="store-section-bar" />
              <h2 class="text-h5 font-weight-bold text-ink">المنتجات</h2>
            </div>
          </div>

          <!-- Loading State -->
          <div v-if="productsStatus === 'pending'" class="py-8">
            <VRow>
              <VCol v-for="i in 4" :key="i" cols="6" sm="4" md="3">
                <BaseSkeleton type="card" :lines="3" />
              </VCol>
            </VRow>
          </div>

          <!-- Empty State -->
          <BaseEmptyState
            v-else-if="storeProducts.length === 0"
            icon="mdi-package-variant-closed"
            title="لا توجد منتجات معروضة حاليًا"
            :text="isOwner ? 'أنشئ منتجًا وانشره (بحالة «نشط») ليظهر للعملاء هنا.' : 'لم يقم المتجر بنشر منتجات بعد.'"
          />

          <!-- Products Grid -->
          <template v-else>
            <div class="d-flex flex-wrap align-center justify-space-between mb-6 gap-4">
              <div class="text-body-2 text-slate-600">
                عرض <strong class="text-ink">{{ storeProductsTotal }}</strong> منتج
              </div>
              <BaseSelect
                v-model="storeProductsSort"
                :items="storeSortOptions"
                item-title="label"
                item-value="value"
                variant="outlined"
                density="compact"
                hide-details
                :style="{ maxWidth: '220px' }"
              />
            </div>

            <VRow class="products-grid">
              <VCol
              v-for="(product, index) in storeProducts"
              :key="product.public_id"
              cols="6"
              sm="6"
              md="4"
              lg="3"
              class="pa-3"
              data-aos="fade-up"
              :data-aos-delay="(index % 12) * 100"
            >
              <ProductCard :product="product" />
            </VCol>
            </VRow>

            <div
              v-if="storeProductsMeta && storeProductsMeta.last_page > 1"
              class="d-flex justify-center mt-8 mb-4"
            >
              <VPagination
                v-model="storeProductsPage"
                :length="storeProductsMeta.last_page"
                :total-visible="5"
                color="accent"
              />
            </div>
          </template>
        </section>

        <!-- الأقسام التلقائية بعد قسم المنتجات -->
        <template v-if="storeSections.length">
          <VRow class="store-sections mb-8">
            <VCol v-for="section in storeSections" :key="section.type" cols="12" class="store-section-item">
              <div class="d-flex align-center justify-space-between mb-4">
                <h2 class="text-h6 font-weight-bold text-ink">{{ section.title }}</h2>
              </div>

              <VRow v-if="section.products.length" class="store-section-products">
                <VCol
                  v-for="(product, index) in section.products"
                  :key="product.public_id || product.id"
                  cols="6"
                  sm="4"
                  md="4"
                  lg="3"
                  class="pa-2"
                  data-aos="fade-up"
                  :data-aos-delay="(index % 8) * 100"
                >
                  <ProductCard :product="product" />
                </VCol>
              </VRow>

              <BaseEmptyState
                v-else
                icon="mdi-package-variant-closed"
                title="لا توجد عناصر في هذا القسم حاليًا"
                class="py-6"
              />
            </VCol>
          </VRow>
        </template>

        <!-- علامات المتجر التجارية -->
        <VContainer
          v-if="store.brands?.length"
          :max-width="'var(--shk-container-max-width)'"
          class="mt-6 mb-4"
        >
          <div class="store-brands-heading text-body-1 font-weight-bold mb-4 text-ink d-flex align-center gap-2">
            <div class="store-brands-bar" />
            العلامات التجارية في هذا المتجر
          </div>
          <div class="d-flex flex-wrap gap-3">
            <div
              v-for="brand in store.brands"
              :key="brand.id"
              class="store-brand-chip pa-2 d-flex align-center ga-2"
            >
              <VImg
                v-if="brand.logo_url"
                :src="brand.logo_url"
                :alt="brand.name"
                width="32"
                height="32"
                cover
                class="rounded"
              />
              <span class="text-body-2 font-weight-semibold text-on-surface">{{ brand.name }}</span>
            </div>
          </div>
        </VContainer>

      </VContainer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { api } from '~/utils/http'
import type { StoreDetail } from '~/types/merchant'
import type { PaginatedProductEnvelope } from '~/types/products'
import { useAuthStore } from '~/stores/auth'
import { useFollowStore } from '~/composables/useFollowStore'
import { absoluteAsset, absoluteUrl, ldBreadcrumb, ldStore, ldStorePage } from '~/utils/seo'

const route = useRoute()
const slug = route.params.slug as string
const authStore = useAuthStore()

const { data, status, error } = await useAsyncData(`store-${slug}`, async () => {
  // Use useFetch/api instead of useAsyncData directly to properly handle redirect responses (301)
  // For simplicity, assuming the API correctly handles the 301 and the fetch library follows it.
  const res = await api<{ data: StoreDetail }>(`/api/v1/stores/${slug}`)
  return res.data
}, { lazy: true })

const storeProductsPage = ref(1)
const storeProductsSort = ref<'latest' | 'price-asc' | 'price-desc'>('latest')
const storeSortOptions = [
  { label: 'الأحدث', value: 'latest' },
  { label: 'السعر: من الأقل للأعلى', value: 'price-asc' },
  { label: 'السعر: من الأعلى للأقل', value: 'price-desc' },
]

const { data: storeProductsData, status: productsStatus } = await useAsyncData(
  `store-products-${slug}`,
  async () => {
    const storeId = data.value?.id
    if (!storeId) {
      return { products: [], total: 0, meta: null }
    }
    const params = new URLSearchParams({
      store_id: String(storeId),
      page: String(storeProductsPage.value),
      per_page: '12',
    })
    if (storeProductsSort.value !== 'latest') params.set('sort', storeProductsSort.value)
    const res = await api<PaginatedProductEnvelope>(`/api/v1/products?${params.toString()}`)
    return {
      products: res.data,
      total: res.meta?.pagination?.total ?? res.data.length,
      meta: res.meta?.pagination ?? null,
    }
  },
  {
    lazy: true,
    default: () => ({ products: [], total: 0, meta: null }),
    // إعادة الجلب عند تغيّر الصفحة/الترتيب، وعند اكتمال تحميل بيانات المتجر
    // (lazy يجعل fetch المنتجات يبدأ قبل معرفة store_id، فبدون مراقبة data
    //  يعود صفر نتائج ولا يُحدَّث أبدًا أثناء التنقل client-side).
    watch: [storeProductsPage, storeProductsSort, data],
  },
)

const storeProducts = computed(() => storeProductsData.value.products ?? [])
const storeProductsTotal = computed(() => storeProductsData.value.total ?? 0)
const storeProductsMeta = computed(() => storeProductsData.value.meta ?? null)

const store = computed(() => data.value)
const storeSections = computed(() => store.value?.sections ?? [])

// Setup Follow Store composable if store is loaded
const followStore = computed(() => {
   if (store.value) {
     return useFollowStore(slug, store.value.is_followed ?? false, store.value.followers_count ?? 0)
   }
   // Return a dummy object if store is not loaded to prevent errors in template
   return {
     isFollowed: ref(false),
     followersCount: ref(0),
     loading: ref(false),
     toggle: () => {},
   }
})


const isOwner = computed(() => {
  return authStore.isAuthenticated && authStore.user?.id === store.value?.owner?.id
})

const isVerified = computed(() => {
  return store.value?.badges?.some(b => b.badge === 'verified' && b.type === 'performance')
})

const locationLabel = computed(() => {
  if (store.value?.region && store.value?.country) {
    return `${store.value.region}، ${store.value.country}`
  }
  return store.value?.country || store.value?.region || 'غير محدد'
})

const hasPolicies = computed(() => {
  return !!(store.value?.shipping_policy || store.value?.return_policy || store.value?.replacement_policy || store.value?.warranty_policy)
})

const dayTranslations: Record<string, string> = {
  sunday: 'الأحد',
  monday: 'الإثنين',
  tuesday: 'الثلاثاء',
  wednesday: 'الأربعاء',
  thursday: 'الخميس',
  friday: 'الجمعة',
  saturday: 'السبت',
}

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const apiBase = config.public.apiBase

const assetUrl = useAssetUrl()

// الحقول المطلقة من الـAPI (`*_url`) هي المصدر الأول لأنها حسابتها الخادم
// على الـdisk الفعلي؛ نُسقط للمسار الخام فقط إن غابت.
const storeImage = computed(() => {
  if (!store.value) return undefined
  return (
    store.value.cover_url
    || store.value.logo_url
    || absoluteAsset(store.value.cover_path || store.value.logo_path, apiBase)
    || undefined
  )
})

const coverSrc = computed(
  () =>
    store.value?.cover_url
    || store.value?.logo_url
    || assetUrl(store.value?.cover_path)
    || assetUrl(store.value?.logo_path)
    || '/images/placeholders/store-cover.svg',
)
const logoSrc = computed(
  () => store.value?.logo_url || assetUrl(store.value?.logo_path),
)

useSeoMeta({
  title: () => (store.value ? `${store.value.name} | SHBKNY` : 'متجر | SHBKNY'),
  description: () => store.value?.description || '',
  ogTitle: () => store.value?.name,
  ogDescription: () => store.value?.description || '',
  ogType: 'website',
  ogImage: () => storeImage.value,
  ogImageAlt: () => store.value?.name,
})

useHead({
  link: () => [{ rel: 'canonical', href: absoluteUrl(`/stores/${slug}`, siteUrl) }],
  script: () =>
    store.value
      ? [
          { type: 'application/ld+json', innerHTML: JSON.stringify(ldStore(store.value, siteUrl, apiBase)), key: 'ld-store' },
          {
            type: 'application/ld+json',
            innerHTML: JSON.stringify(
              ldBreadcrumb(
                [
                  { name: 'الرئيسية', path: '/' },
                  { name: 'المتاجر', path: '/stores' },
                  { name: store.value.name },
                ],
                siteUrl,
              ),
            ),
            key: 'ld-store-breadcrumb',
          },
          { type: 'application/ld+json', innerHTML: JSON.stringify(ldStorePage(store.value, siteUrl)), key: 'ld-store-page' },
        ]
      : [],
})
</script>

<style scoped>
@keyframes shp-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ─── Cover ─── */
.store-cover {
  background-color: var(--shk-color-gray-100);
  transition: transform var(--shk-duration-slow) ease;
  display: block;
}

/* تدرج أسفل الكفر */
.store-header {
  background: var(--shk-color-surface);
  box-shadow: var(--shk-shadow-sm);
}

.store-header::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    rgba(0, 36, 60, 0.22) 0%,
    transparent 50%,
    rgba(255,255,255,0.6) 100%
  );
  pointer-events: none;
}

/* ─── Logo ─── */
.store-logo-wrap {
  display: inline-block;
  position: relative;
  padding: 4px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--shk-color-accent-soft), var(--shk-color-accent));
}

.store-logo {
  border: 4px solid #fff !important;
  transition: transform var(--shk-duration-base) var(--shk-ease-spring);
  box-shadow: var(--shk-shadow-md) !important;
}

.store-logo:hover {
  transform: scale(1.04);
}

/* ─── Stats ─── */
.store-stats {
  border-top: 1px solid var(--shk-color-gray-200);
  padding-top: 1rem;
  animation: shp-fade-in 0.5s var(--shk-ease-out) both;
}

.store-stat-item {
  min-width: 64px;
}

.store-stat-value {
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--shk-color-ink);
  letter-spacing: -0.03em;
  line-height: 1;
}

.store-stat-label {
  font-size: 0.75rem;
  color: var(--shk-color-slate-600);
  margin-top: 0.25rem;
  font-weight: 500;
}

/* ─── Tabs ─── */
.store-tabs :deep(.v-tab) {
  font-weight: 600;
  letter-spacing: 0;
}

.store-tabs :deep(.v-tab--selected) {
  color: var(--shk-color-primary);
}

.store-tabs :deep(.v-tabs-slider) {
  background: var(--shk-gradient-accent);
  border-radius: var(--shk-radius-full);
}

/* ─── Brand chips ─── */
.store-brand-chip {
  background: var(--shk-color-surface);
  border: 1.5px solid rgba(0, 36, 60, 0.09);
  border-radius: var(--shk-radius-full);
  transition:
    box-shadow var(--shk-duration-fast) ease,
    border-color var(--shk-duration-fast) ease,
    transform var(--shk-duration-fast) ease;
  cursor: default;
}

.store-brand-chip:hover {
  box-shadow: var(--shk-shadow-sm);
  border-color: var(--shk-color-accent-soft);
  transform: translateY(-1px);
}

/* ─── Brands heading bar ─── */

.store-section-bar {
  width: 4px;
  height: 22px;
  border-radius: var(--shk-radius-full);
  background: var(--shk-gradient-accent);
  flex-shrink: 0;
}

.store-brands-bar {
  width: 4px;
  height: 22px;
  border-radius: var(--shk-radius-full);
  background: var(--shk-gradient-accent);
  flex-shrink: 0;
}

.whitespace-pre-wrap { white-space: pre-wrap; }
.leading-relaxed { line-height: 1.625; }

/* ─── Products grid spacing ─── */
.products-grid {
  margin: -12px;
}

.products-grid > .v-col {
  padding: 12px !important;
}

/* ─── Store sections above tabs ─── */
.store-section-item + .store-section-item {
  margin-top: var(--shk-space-5xl);
  padding-top: var(--shk-space-5xl);
  border-top: 1px solid rgba(0, 36, 60, 0.06);
}

.store-section-products {
  margin: -8px;
}

.store-section-products > .v-col {
  padding: 8px !important;
}

</style>
