<template>
  <div>
<!-- Hero -->
    <section class="products-hero mb-8">
      <VContainer :max-width="'var(--shk-container-max-width)'">
        <div class="products-hero-inner" data-aos="fade-down" data-aos-duration="800">
          <div class="products-hero-badge mb-3">
            <VIcon icon="mdi-package-variant-closed" size="15" class="me-1" />
            متجر المنتجات
          </div>
          <h1 class="products-hero-title mb-2">تسوّق المنتجات</h1>
          <p class="products-hero-sub mb-0">
            تصفّح كل منتجات المتاجر الموثوقة — ابحث، صفِّ، ورتّب كما تريد.
          </p>
        </div>
      </VContainer>
      <div class="products-decor products-decor-1" />
      <div class="products-decor products-decor-2" />
    </section>

    <FilterRailLayout>
      <template #rail>
        <BaseCard class="pa-4 filter-sidebar" data-aos="fade-up">
            <div class="d-flex align-center justify-space-between mb-4">
              <span class="text-h6 font-weight-bold">تصفية النتائج</span>
              <BaseButton 
                v-if="hasActiveFilters" 
                label="إعادة ضبط" 
                variant="ghost" 
                size="small" 
                color="primary"
                @click="resetFilters" 
              />
            </div>

            <BaseTextField
              v-model="filters.search"
              placeholder="ابحث عن منتج..."
              prepend-inner-icon="mdi-magnify"
              variant="outlined"
              class="mb-4"
              hide-details
              @keyup.enter="applyFilters"
            />

            <div class="mb-4">
              <div class="text-subtitle-2 font-weight-bold mb-2">التصنيف</div>
              <BaseSelect
                v-model="filters.category_id"
                :items="categoryOptions"
                item-title="title"
                item-value="value"
                placeholder="كل التصنيفات"
                variant="outlined"
                density="compact"
                hide-details
                clearable
              />
            </div>

            <div class="mb-4">
              <div class="text-subtitle-2 font-weight-bold mb-2">نطاق السعر</div>
              <div class="d-flex align-center ga-2">
                <BaseTextField
                  v-model="filters.min_price"
                  type="number"
                  placeholder="من"
                  variant="outlined"
                  density="compact"
                  hide-details
                  min="0"
                  step="0.001"
                />
                <span>—</span>
                <BaseTextField
                  v-model="filters.max_price"
                  type="number"
                  placeholder="إلى"
                  variant="outlined"
                  density="compact"
                  hide-details
                  min="0"
                  step="0.001"
                />
              </div>
            </div>

            <BaseButton label="تطبيق الفلاتر" block color="primary" @click="applyFilters" />
        </BaseCard>
      </template>

      <div class="results-toolbar d-flex flex-wrap align-center justify-space-between pa-3 mb-6 gap-4" data-aos="fade-down">
            <div class="text-body-2 text-slate-600">
              عرض <strong class="text-ink">{{ meta?.total || 0 }}</strong> منتج
            </div>

            <BaseSelect
              v-model="filters.sort"
              :items="sortOptions"
              item-title="label"
              item-value="value"
              variant="outlined"
              density="compact"
              hide-details
              :style="{ maxWidth: '220px' }"
              @update:model-value="applyFilters"
            />
          </div>

          <BaseSkeleton v-if="status === 'pending'" type="article" :lines="6" />

          <BaseErrorState
            v-else-if="error"
            title="تعذّر تحميل المنتجات"
            :description="error.message"
            @retry="refresh"
            class="my-8"
          />

          <BaseEmptyState
            v-else-if="!products.length"
            icon="mdi-package-variant-remove"
            title="لا توجد منتجات"
            :text="'لم نعثر على منتجات تطابق معاييرك. جرّب تغيير الفلاتر.'"
          >
            <BaseButton label="مسح الفلاتر" variant="outline" @click="resetFilters" />
          </BaseEmptyState>

          <VRow v-else>
            <VCol
              v-for="(product, index) in products"
              :key="product.public_id"
              cols="6"
              sm="6"
              md="4"
              lg="3"
              data-aos="fade-up"
              :data-aos-delay="(index % 12) * 100"
            >
              <ProductCard :product="product" />
            </VCol>
          </VRow>

          <div v-if="meta && meta.last_page > 1" class="d-flex justify-center mt-10 mb-6">
            <VPagination
              v-model="page"
              :length="meta.last_page"
              :total-visible="7"
              active-color="primary"
              @update:model-value="applyFilters"
            />
          </div>
    </FilterRailLayout>
  </div>
</template>

<script setup lang="ts">
import type { CategoryNode, PaginationMeta } from '~/types/catalog'
import type { CategoryTreeEnvelope } from '~/types/catalog'
import type { PaginatedProductEnvelope } from '~/types/products'
import { api, mapFetchError } from '~/utils/http'
import { absoluteUrl, ldBreadcrumb, ldCollectionPage } from '~/utils/seo'

type SortValue = 'latest' | 'price-asc' | 'price-desc' | 'best-sellers'

const route = useRoute()
const router = useRouter()

const page = ref(Number(route.query.page) || 1)
const filters = ref({
  search: String(route.query.q ?? ''),
  category_id: Number(route.query.category_id) || null,
  min_price: String(route.query.min_price ?? ''),
  max_price: String(route.query.max_price ?? ''),
  sort: String(route.query.sort ?? 'latest') as SortValue,
})

const sortOptions: Array<{ label: string; value: SortValue }> = [
  { label: 'الأحدث', value: 'latest' },
  { label: 'الأكثر مبيعًا', value: 'best-sellers' },
  { label: 'السعر: من الأقل للأعلى', value: 'price-asc' },
  { label: 'السعر: من الأعلى للأقل', value: 'price-desc' },
]

const { data: treeData } = await useAsyncData<CategoryNode[]>('catalog-tree', async () => {
  const res = await api<CategoryTreeEnvelope>('/api/v1/categories')
  return res.data
}, { lazy: true })

const categoryOptions = computed(() => {
  const out: Array<{ title: string; value: number }> = []
  for (const node of treeData.value ?? []) {
    out.push({ title: node.name, value: node.id })
    for (const child of node.children ?? []) {
      out.push({ title: `— ${child.name}`, value: child.id })
    }
  }
  return out
})

const hasActiveFilters = computed(
  () =>
    !!filters.value.search ||
    !!filters.value.category_id ||
    !!filters.value.min_price ||
    !!filters.value.max_price ||
    filters.value.sort !== 'latest',
)

const { data, status, error, refresh } = await useAsyncData('products-catalog', async () => {
  const params = new URLSearchParams({ page: String(page.value), per_page: '12' })
  if (filters.value.search) params.set('search', filters.value.search)
  if (filters.value.category_id) params.set('category_id', String(filters.value.category_id))
  if (filters.value.min_price) params.set('min_price', filters.value.min_price)
  if (filters.value.max_price) params.set('max_price', filters.value.max_price)
  if (filters.value.sort !== 'latest') params.set('sort', filters.value.sort)

  const res = await api<PaginatedProductEnvelope>(`/api/v1/products?${params.toString()}`)
  return res
}, { lazy: true, watch: [page] })

const products = computed(() => data.value?.data ?? [])
const meta = computed<PaginationMeta | null>(() => data.value?.meta?.pagination ?? null)
const errorMessage = computed(() => mapFetchError(error.value).message)

function applyFilters() {
  if (page.value !== 1) page.value = 1

  const query: Record<string, string> = { page: String(page.value) }
  if (filters.value.search) query.q = filters.value.search
  if (filters.value.category_id) query.category_id = String(filters.value.category_id)
  if (filters.value.min_price) query.min_price = filters.value.min_price
  if (filters.value.max_price) query.max_price = filters.value.max_price
  if (filters.value.sort !== 'latest') query.sort = filters.value.sort

  router.push({ query })
  refresh()
}

function resetFilters() {
  filters.value = {
    search: '',
    category_id: null,
    min_price: '',
    max_price: '',
    sort: 'latest',
  }
  applyFilters()
}

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl

useSeoMeta({
  title: 'تسوّق المنتجات — شبكني',
  description: 'تصفّح كل المنتجات من المتاجر الموثوقة على منصة شبكني — ابحث وصفِّ ورتّب حسب السعر والأحدث.',
  ogTitle: 'تسوّق المنتجات — شبكني',
  ogDescription: 'تصفّح كل المنتجات من المتاجر الموثوقة على منصة شبكني.',
  ogType: 'website',
})

useHead({
  link: () => [{ rel: 'canonical', href: absoluteUrl('/products', siteUrl) }],
  script: () => [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(
        ldCollectionPage({ name: 'تسوّق المنتجات', slug: 'products', description: 'كل المنتجات من المتاجر الموثوقة على منصة شبكني.' }, siteUrl, '/products'),
      ),
      key: 'ld-products-page',
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(
        ldBreadcrumb(
          [
            { name: 'الرئيسية', path: '/' },
            { name: 'المنتجات', path: '/products' },
          ],
          siteUrl,
        ),
      ),
      key: 'ld-products-breadcrumb',
    },
  ],
})
</script>

<style scoped>
/* ─── Hero ─── */
.products-hero {
  position: relative;
  background: var(--shk-gradient-hero);
  color: #fff;
  padding-block: 3.5rem 3rem;
  overflow: hidden;
}

.products-hero-inner {
  position: relative;
  z-index: 2;
  max-width: 620px;
}

.products-hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  background: var(--shk-glass-bg-strong);
  border: 1px solid var(--shk-glass-border-strong);
  color: var(--shk-color-accent-vivid);
  font-size: 0.8125rem;
  font-weight: 600;
  padding: 0.375rem 0.875rem;
  border-radius: var(--shk-radius-full);
  backdrop-filter: blur(8px);
  letter-spacing: 0.02em;
}

.products-hero-title {
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: 800;
  color: #fff;
  line-height: 1.2;
  letter-spacing: -0.02em;
  margin: 0;
}

.products-hero-sub {
  font-size: 0.9375rem;
  color: rgba(255, 255, 255, 0.78);
  line-height: 1.7;
}

.products-decor {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  z-index: 1;
}
.products-decor-1 {
  width: 420px;
  height: 420px;
  top: -180px;
  inset-inline-end: -120px;
  background: radial-gradient(circle, rgba(0, 180, 183, 0.30), transparent 65%);
}
.products-decor-2 {
  width: 280px;
  height: 280px;
  bottom: -140px;
  inset-inline-start: -50px;
  background: radial-gradient(circle, rgba(0, 160, 187, 0.18), transparent 65%);
}

/* ─── Filters ─── */
.filter-sidebar {
  background: var(--shk-color-surface-soft);
}

.price-range .range-sep {
  color: var(--shk-color-slate-600);
}

.range-sep {
  flex-shrink: 0;
}

/* ─── Toolbar ─── */
.results-toolbar {
  background: var(--shk-color-surface-soft);
  border: 1px solid var(--shk-color-gray-200);
  border-radius: var(--shk-radius-lg);
  box-shadow: var(--shk-shadow-sm);
}

/* Skeleton */
.skeleton-item { animation: shk-pulse 1.5s ease-in-out infinite; }

/* Pagination */
.v-pagination .active {
  background: var(--shk-gradient-accent);
  color: #fff;
}

.v-pagination .active:hover {
  background: var(--shk-color-accent-hover);
  box-shadow: var(--shk-shadow-accent);
}
</style>