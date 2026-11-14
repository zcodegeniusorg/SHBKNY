<template>
  <div class="shk-category">
    <VContainer :max-width="'var(--shk-container-max-width)'" class="py-8">
      <BaseSkeleton v-if="pending" type="article" :lines="6" />

      <BaseErrorState
        v-else-if="!category"
        :code="errorCode"
        :title="'التصنيف غير متاح'"
        :description="errorMessage"
        @retry="refresh"
      />

      <template v-else>
        <!-- هيدر التصنيف -->
        <section class="category-page-hero mb-8">
          <VContainer :max-width="'var(--shk-container-max-width)'">
            <div class="category-page-hero-inner" data-aos="fade-down" data-aos-duration="800">
              <VBreadcrumbs class="category-page-breadcrumbs px-0 pt-0 mb-4">
                <VBreadcrumbsItem to="/" class="text-body-2">الرئيسية</VBreadcrumbsItem>
                <VBreadcrumbsItem>التصنيفات</VBreadcrumbsItem>
                <VBreadcrumbsItem class="text-body-2 font-weight-semibold">{{ category.name }}</VBreadcrumbsItem>
              </VBreadcrumbs>

              <div class="d-flex align-center flex-wrap ga-4">
                <div class="category-page-icon">
                  <img v-if="category.image_url" :src="category.image_url" alt="" class="category-thumb" >
                  <VIcon v-else icon="mdi-shape-outline" size="30" />
                </div>
                <div>
                  <h1 class="category-page-title mb-1">{{ category.name }}</h1>
                  <p v-if="category.description" class="category-page-sub mb-0">{{ category.description }}</p>
                </div>
              </div>
            </div>
          </VContainer>
          <div class="category-page-decor category-page-decor-1" />
          <div class="category-page-decor category-page-decor-2" />
        </section>

        <!-- شريط الأدوات -->
        <div class="d-flex align-center justify-space-between flex-wrap ga-3 mb-6" data-aos="fade-down">
          <div class="text-body-2 text-slate-600">
            عرض <strong class="text-ink">{{ products.length }}</strong> منتج في هذا التصنيف
          </div>
          <div class="d-flex align-center ga-3">
            <BaseSelect
              v-model="sort"
              label="الترتيب"
              :items="sortOptions"
              item-title="label"
              item-value="value"
              clearable
              class="sort-select"
            />
            <BaseButton
              v-if="hasFilters"
              label="مسح الفلاتر"
              variant="ghost"
              size="small"
              color="primary"
              @click="clearFilters"
            />
          </div>
        </div>

        <BaseEmptyState
          v-if="!products.length && !loading"
          icon="mdi-package-variant-remove"
          title="لا توجد منتجات في هذا التصنيف"
          text="جرّب تصنيفًا آخر أو أعد ضبط الفلاتر."
        />

        <VRow v-else>
          <VCol
            v-for="(product, index) in products"
            :key="product.id"
            cols="6"
            sm="6"
            md="4"
            lg="3"
            data-aos="fade-up"
            :data-aos-delay="(index % 12) * 100"
          >
            <ProductCard
              :product="productFromBrief({
                id: product.id,
                public_id: product.public_id,
                slug: product.slug,
                name: product.name,
                price: product.price,
                price_minor: product.price_minor,
                price_prev_minor: product.price_prev_minor,
                discount_percent: product.discount_percent ?? undefined,
                currency: product.currency,
                stock: product.stock,
                main_image: product.main_image,
                store: product.store,
                created_at: product.created_at,
              })"
            />
          </VCol>
        </VRow>

        <div v-if="meta && meta.last_page > 1" class="d-flex justify-center mt-8">
          <VPagination
            v-model="page"
            :length="meta.last_page"
            :total-visible="5"
            color="accent"
          />
        </div>
      </template>
    </VContainer>
  </div>
</template>

<script setup lang="ts">
import type { CatalogCategory, CatalogProduct, PaginationMeta, SearchSort } from '~/types/catalog'
import type { ApiEnvelope } from '~/types/auth'
import { api, mapFetchError } from '~/utils/http'
import { productFromBrief } from '~/utils/minimal-product'
import { absoluteUrl, ldBreadcrumb, ldCategoryPage } from '~/utils/seo'

const route = useRoute()

const categorySlug = computed(() => String(route.params.slug ?? ''))
const page = ref(1)
const sort = ref<SearchSort | null>(null)

const sortOptions: Array<{ label: string; value: SearchSort }> = [
  { label: 'الأحدث', value: 'newest' },
  { label: 'السعر: من الأقل للأعلى', value: 'price_asc' },
  { label: 'السعر: من الأعلى للأقل', value: 'price_desc' },
]

interface BrowseEnvelope {
  data: CatalogProduct[]
  meta: { pagination?: PaginationMeta; category?: CatalogCategory }
  errors: unknown[]
}

const { data, pending, error, refresh } = await useAsyncData<BrowseEnvelope | null>(
  () => `category-browse-${categorySlug.value}-${page.value}-${sort.value ?? ''}`,
  async () => {
    const slug = categorySlug.value
    if (!slug) return null
    const params = new URLSearchParams()
    params.set('page', String(page.value))
    if (sort.value) params.set('sort', sort.value)
    return api<BrowseEnvelope>(`/api/v1/categories/${encodeURIComponent(slug)}?${params.toString()}`)
  },
  { lazy: true, watch: [categorySlug, page, sort] },
)

const products = computed<CatalogProduct[]>(() => data.value?.data ?? [])
const meta = computed<PaginationMeta | null>(() => data.value?.meta.pagination ?? null)
const category = computed<CatalogCategory | null>(() => data.value?.meta.category ?? null)
const loading = computed(() => pending.value)

const hasFilters = computed(() => sort.value !== null)
const errorCode = computed(() => mapFetchError(error.value).code)
const errorMessage = computed(() => {
  if (mapFetchError(error.value).status === 404) {
    return 'لم يتم العثور على هذا التصنيف أو أنه غير متاح حاليًا.'
  }
  return mapFetchError(error.value).message
})

function clearFilters() {
  sort.value = null
  page.value = 1
}

watch(sort, () => {
  page.value = 1
})

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl

useSeoMeta({
  title: () => (category.value ? (category.value.meta_title || `${category.value.name} — شبكني`) : 'تصنيف — شبكني'),
  description: () => category.value?.meta_description || category.value?.description || '',
  ogTitle: () => category.value?.name,
  ogDescription: () => category.value?.meta_description || category.value?.description || '',
  ogType: 'website',
})

useHead({
  link: () => [{ rel: 'canonical', href: absoluteUrl(`/categories/${categorySlug.value}`, siteUrl) }],
  script: () =>
    category.value
      ? [
          { type: 'application/ld+json', innerHTML: JSON.stringify(ldCategoryPage(category.value, siteUrl)), key: 'ld-category' },
          {
            type: 'application/ld+json',
            innerHTML: JSON.stringify(
              ldBreadcrumb(
                [
                  { name: 'الرئيسية', path: '/' },
                  { name: 'التصنيفات', path: '/categories' },
                  { name: category.value.name },
                ],
                siteUrl,
              ),
            ),
            key: 'ld-category-breadcrumb',
          },
        ]
      : [],
})
</script>

<style scoped>
/* ─── Category hero ─── */
.category-page-hero {
  position: relative;
  background: var(--shk-gradient-hero);
  color: #fff;
  border-radius: var(--shk-radius-xl);
  padding: 2rem 0;
  overflow: hidden;
  box-shadow: var(--shk-shadow-md);
  animation: shk-fade-in 0.5s var(--shk-ease-out) both;
}

.category-page-hero .v-container {
  position: relative;
}

.category-page-hero-inner {
  position: relative;
  z-index: 2;
}

.category-page-breadcrumbs :deep(.v-breadcrumbs-item--link) {
  color: rgba(255, 255, 255, 0.75);
  text-decoration: none;
}

.category-page-breadcrumbs :deep(.v-breadcrumbs-item--link:hover) {
  color: #fff;
  text-decoration: underline;
}

.category-page-breadcrumbs :deep(.v-breadcrumbs-divider) {
  color: rgba(255, 255, 255, 0.4);
}

.category-page-breadcrumbs .font-weight-semibold {
  color: #fff;
}

.category-page-icon {
  width: 64px;
  height: 64px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--shk-radius-full);
  background: var(--shk-gradient-accent);
  color: #fff;
  box-shadow: var(--shk-shadow-accent);
  overflow: hidden;
}

.category-thumb {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.category-page-title {
  font-size: clamp(1.625rem, 4vw, 2.25rem);
  font-weight: 800;
  color: #fff;
  line-height: 1.2;
  letter-spacing: -0.02em;
  margin: 0;
}

.category-page-sub {
  font-size: 0.9375rem;
  color: rgba(255, 255, 255, 0.75);
  line-height: 1.7;
  max-width: 560px;
}

.category-page-decor {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  z-index: 1;
}
.category-page-decor-1 {
  width: 300px;
  height: 300px;
  top: -120px;
  inset-inline-end: -80px;
  background: radial-gradient(circle, rgba(0, 180, 183, 0.28), transparent 65%);
}
.category-page-decor-2 {
  width: 220px;
  height: 220px;
  bottom: -100px;
  inset-inline-start: 30%;
  background: radial-gradient(circle, rgba(0, 160, 187, 0.15), transparent 70%);
}

/* ─── Toolbar ─── */
.sort-select {
  max-width: 240px;
}

.text-slate-600 {
  color: var(--shk-color-slate-600);
}

/* Pagination */
.v-pagination .active {
  background: var(--shk-gradient-accent);
  color: #fff;
}
</style>