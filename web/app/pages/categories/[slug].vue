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
        <section class="category-page-hero mb-8 shk-hero">
          <div class="category-page-hero-inner shk-hero-inner" data-aos="fade-down" data-aos-duration="800">
              <VBreadcrumbs class="category-page-breadcrumbs px-0 pt-0 mb-4">
                <VBreadcrumbsItem to="/" class="text-body-2">الرئيسية</VBreadcrumbsItem>
                <VBreadcrumbsItem>التصنيفات</VBreadcrumbsItem>
                <VBreadcrumbsItem class="text-body-2 font-weight-semibold">{{ category.name }}</VBreadcrumbsItem>
              </VBreadcrumbs>

              <div class="d-flex align-center flex-wrap ga-4">
                <div class="category-page-icon">
                  <VIcon icon="mdi-shape-outline" size="30" />
                </div>
                <div>
                  <h1 class="category-page-title mb-1">{{ category.name }}</h1>
                  <p v-if="category.description" class="category-page-sub mb-0">{{ category.description }}</p>
                </div>
              </div>
          </div>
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
                discount_percent: product.discount_percent ?? 0,
                currency: product.currency ?? 'KWD',
                main_image: product.main_image,
                stock: product.stock,
                store: product.store,
                created_at: product.created_at,
                variants: product.variants,
              })"
            />
          </VCol>
        </VRow>

        <div v-if="meta && meta.last_page > 1" class="category-pagination">
          <VPagination
            v-model="page"
            :length="meta.last_page"
            :total-visible="5"
            size="large"
            color="accent"
            density="comfortable"
            @update:model-value="goToPage"
          />
          <div class="category-pagination-caption">
            صفحة <strong>{{ meta.current_page }}</strong> من {{ meta.last_page }}
            <span class="category-pagination-sep">•</span>
            {{ meta.total }} منتج
          </div>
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

/** تغيير الصفحة فقط — watch([page]) يحمّل النتائج تلقائيًا */
function goToPage(value: number) {
  const next = Math.min(Math.max(1, Math.trunc(value) || 1), meta.value?.last_page ?? 1)
  if (next === page.value) return
  page.value = next
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

watch([page, meta], ([next, m]) => {
  if (m && m.last_page > 0 && next > m.last_page) {
    page.value = m.last_page
  }
})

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
  background: var(--shk-gradient-primary);
  color: #fff;
  border-radius: var(--shk-radius-xl);
  padding: 2.5rem 0;
  overflow: hidden;
  box-shadow: var(--shk-shadow-md);
  animation: shk-fade-in 0.5s var(--shk-ease-out) both;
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



/* ─── Toolbar ─── */
.sort-select {
  max-width: 240px;
}

.text-slate-600 {
  color: var(--shk-color-slate-600);
}

/* Pagination */
.category-pagination {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.625rem;
  margin-top: 2rem;
}

.category-pagination-caption {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8125rem;
  color: var(--shk-color-slate-500);
}

.category-pagination-caption strong {
  color: var(--shk-color-ink);
  font-weight: 700;
}

.category-pagination-sep {
  color: var(--shk-color-slate-300);
}

/* Vuetify pagination internals — تحتاج :deep لأن scope CSS لا يخترق DOM المكوّن */
.category-pagination :deep(.v-pagination .v-pagination-item) {
  margin-inline: 0.125rem;
  min-width: 2.25rem;
  height: 2.25rem;
  font-weight: 600;
  color: var(--shk-color-slate-600);
  transition: background-color 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;
}

.category-pagination :deep(.v-pagination .v-pagination-item:hover:not(.v-pagination-item--active)) {
  background: var(--shk-color-surface-mint);
  color: var(--shk-color-ink);
}

.category-pagination :deep(.v-pagination .v-pagination-item--active) {
  background: var(--shk-gradient-accent);
  color: var(--shk-color-ink);
  font-weight: 700;
  box-shadow: var(--shk-shadow-sm);
}

.category-pagination :deep(.v-pagination .v-pagination-item--active:hover) {
  background: linear-gradient(118deg, var(--shk-color-accent) 0%, var(--shk-color-accent-hover) 100%);
}
</style>