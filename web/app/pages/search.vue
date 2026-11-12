<template>
  <div class="shk-search">
    <!-- هيدر البحث -->
    <section class="search-hero">
      <VContainer :max-width="'var(--shk-container-max-width)'">
        <div class="search-hero-inner">
          <div class="search-hero-content" data-aos="fade-down" data-aos-duration="800">
            <div class="search-hero-badge mb-4">
              <VIcon icon="mdi-magnify" size="15" class="me-1" />
              نتائج البحث عبر شبكني
            </div>
            <h1 class="search-hero-title mb-3">نتائج البحث عن «{{ q }}»</h1>
            <p class="search-hero-sub mb-6">
              <template v-if="pending">جارٍ البحث...</template>
              <template v-else-if="error">{{ errorMessage }}</template>
              <template v-else-if="totalCount === 0">لم نعثر على ما يطابق بحثك — جرّب كلمات أخرى أو أقل تحديدًا.</template>
              <template v-else>عثرنا على <strong class="search-hero-strong">{{ totalCount }}</strong> نتيجة موزعة على الأقسام التالية</template>
            </p>
            <div class="search-refine d-flex flex-wrap ga-2">
              <BaseTextField
                v-model="localQuery"
                placeholder="حسّن بحثك بكلمات أخرى..."
                prepend-inner-icon="mdi-magnify"
                variant="solo"
                density="comfortable"
                hide-details
                class="search-refine-field"
                @keyup.enter="goSearch"
              />
              <BaseButton label="بحث" color="accent" min-height="48" class="search-submit-btn" @click="goSearch">
                <VIcon icon="mdi-magnify" size="18" class="me-1" />
                بحث
              </BaseButton>
            </div>
          </div>
        </div>
      </VContainer>
      <div class="search-decor search-decor-1" />
      <div class="search-decor search-decor-2" />
    </section>

    <VContainer :max-width="'var(--shk-container-max-width)'" class="py-8">
      <BaseSkeleton v-if="pending" type="article" :lines="6" />

      <BaseErrorState
        v-else-if="error"
        :code="errorCode"
        :title="'تعذّرت عملية البحث'"
        :description="errorMessage"
        @retry="refresh"
      />

      <BaseEmptyState
        v-else-if="totalCount === 0"
        icon="mdi-magnify-close"
        title="لا توجد نتائج"
        :text="'لم نعثر على ما يطابق بحثك. جرّب كلمات مختلفة أو أقل تحديدًا.'"
      >
        <NuxtLink to="/products">
          <BaseButton label="تصفّح كل المنتجات" variant="outline" />
        </NuxtLink>
      </BaseEmptyState>

      <template v-else>
        <!-- التبويبات -->
        <div class="search-tabs mb-6" data-aos="fade-down">
          <BaseButton
            v-for="tab in tabs"
            :key="tab.key"
            :label="`${tab.label} (${countFor(tab.key)})`"
            :variant="tab.key === activeType ? 'soft' : 'ghost'"
            size="small"
            color="primary"
            :class="['search-tab', tab.key === activeType && 'search-tab--active']"
            @click="activeType = tab.key"
          />
        </div>

        <!-- مصفوفة النتائج المصنّفة -->
        <div v-if="activeType === 'all'" class="d-flex flex-column ga-10">
          <section
            v-for="(group, groupIndex) in groupedSections"
            :key="group.key"
            class="search-group"
            data-aos="fade-up"
            :data-aos-delay="(groupIndex % 6) * 100"
          >
            <SectionHeading :title="group.title" />
            <VRow class="gy-4">
              <VCol
                v-for="(item, index) in group.items"
                :key="item.id"
                cols="12"
                sm="6"
                md="4"
                lg="3"
                data-aos="fade-up"
                :data-aos-delay="(index % 8) * 100"
              >
                <BaseCard hoverable class="h-100">
                  <NuxtLink :to="group.target(item)" class="d-block text-decoration-none h-100">
                    <div class="result-card-body">
                      <div class="result-icon" :class="`result-icon--${group.key}`">
                        <VIcon :icon="group.icon" size="22" />
                      </div>
                      <div class="result-meta">
                        <div class="result-name text-subtitle-2 font-weight-semibold text-on-surface text-truncate">{{ item.name }}</div>
                        <div class="result-sub text-caption text-slate-600">{{ group.subtitle(item) }}</div>
                        <div v-if="group.key === 'products' && item.price != null" class="result-price">{{ displayPrice(item.price, item.currency ?? 'KWD') }}</div>
                      </div>
                      <VIcon icon="mdi-chevron-left" size="18" class="result-arrow" />
                    </div>
                  </NuxtLink>
                </BaseCard>
              </VCol>
            </VRow>
            <template v-if="group.count > group.items.length">
              <div class="mt-3 text-end">
                <NuxtLink :to="`/search?q=${encodeURIComponent(q)}&type=${group.key}`" class="result-view-all">
                  عرض كل الـ {{ group.count }} — {{ group.title }}
                  <VIcon icon="mdi-arrow-left" size="16" />
                </NuxtLink>
              </div>
            </template>
          </section>
        </div>

        <!-- صفحة نوع محدد -->
        <template v-else>
          <div class="d-flex align-center justify-space-between flex-wrap ga-3 mb-5" data-aos="fade-down">
            <div class="text-body-2 text-slate-600">
              عرض <strong class="text-ink">{{ activeItems.length }}</strong> من
              <strong class="text-ink">{{ countFor(activeType) }}</strong> نتيجة
            </div>
            <BaseSelect
              v-if="activeType === 'products'"
              v-model="sort"
              :items="searchSortOptions"
              item-title="label"
              item-value="value"
              variant="outlined"
              density="compact"
              hide-details
              :style="{ maxWidth: '220px' }"
            />
          </div>

          <VRow v-if="activeItems.length" class="ga-4">
            <VCol
              v-for="(item, index) in activeItems"
              :key="item.id"
              cols="12"
              sm="6"
              md="4"
              lg="3"
              data-aos="fade-up"
              :data-aos-delay="(index % 12) * 100"
            >
              <BaseCard hoverable class="h-100">
                <NuxtLink :to="targetFor(activeType, item)" class="d-block text-decoration-none h-100">
                  <div class="result-card-body">
                    <div class="result-icon" :class="`result-icon--${activeType}`">
                      <VIcon :icon="iconFor(activeType)" size="22" />
                    </div>
                    <div class="result-meta">
                      <div class="result-name text-subtitle-2 font-weight-semibold text-on-surface text-truncate">{{ item.name }}</div>
                      <div class="result-sub text-caption text-slate-600 text-truncate">{{ subtitleFor(activeType, item) }}</div>
                      <div v-if="activeType === 'products' && item.price != null" class="result-price">{{ displayPrice(item.price, item.currency ?? 'KWD') }}</div>
                    </div>
                    <VIcon icon="mdi-chevron-left" size="18" class="result-arrow" />
                  </div>
                </NuxtLink>
              </BaseCard>
            </VCol>
          </VRow>
          <BaseEmptyState
            v-else
            icon="mdi-magnify-close"
            title="لا توجد نتائج من هذا النوع"
            text=""
          />

          <div v-if="paginationMeta && paginationMeta.last_page > 1" class="d-flex justify-center mt-8">
            <VPagination
              v-model="page"
              :length="paginationMeta.last_page"
              :total-visible="5"
              color="accent"
            />
          </div>
        </template>
      </template>
    </VContainer>
  </div>
</template>

<script setup lang="ts">
import type { SearchGroupedData, SearchType, SearchSort, PaginationMeta } from '~/types/catalog'
import { useSearch } from '~/composables/useSearch'
import { useAnalytics } from '~/composables/useAnalytics'
import { mapFetchError } from '~/utils/http'
import { absoluteUrl } from '~/utils/seo'
import { displayPrice } from '~/utils/money'
import type { AnalyticsPayload } from '~/types/analytics'

const route = useRoute()
const router = useRouter()
const searchApi = useSearch()
const analytics = useAnalytics()

const q = computed(() => String(route.query.q ?? ''))
const activeType = ref<SearchType>('all')
const page = ref(1)
const sort = ref<SearchSort>('relevance')

const localQuery = ref(q.value)

watch(q, (value) => {
  localQuery.value = value
})

function goSearch() {
  const term = localQuery.value.trim()
  if (!term) return
  router.push({ query: { ...route.query, q: term, type: 'all' } })
}

const searchSortOptions: Array<{ label: string; value: SearchSort }> = [
  { label: 'الأكثر صلة', value: 'relevance' },
  { label: 'الأحدث', value: 'newest' },
  { label: 'السعر: من الأقل للأعلى', value: 'price_asc' },
  { label: 'السعر: من الأعلى للأقل', value: 'price_desc' },
]

const tabs: Array<{ key: SearchType; label: string }> = [
  { key: 'all', label: 'الكل' },
  { key: 'products', label: 'المنتجات' },
  { key: 'stores', label: 'المتاجر' },
  { key: 'categories', label: 'التصنيفات' },
  { key: 'brands', label: 'العلامات' },
]

type AnyItem = {
  id: number
  name: string
  slug: string
  public_id?: string
  price?: number
  currency?: string | null
  store_name?: string | null
  description?: string | null
  parent_name?: string | null
}

const { data: envelope, pending, error, refresh } = await useAsyncData(
  () => `search-${q.value}-${activeType.value}-${page.value}-${sort.value}`,
  async () => {
    const term = q.value
    if (!term) return null
    return searchApi.search({ q: term, type: activeType.value, per_page: 12, page: page.value, sort: sort.value })
  },
  { lazy: true, watch: [q, activeType, page, sort] },
)

watch([q, activeType, sort], () => {
  page.value = 1
})

const grouped = computed<SearchGroupedData | null>(() => {
  if (activeType.value === 'all' && envelope.value && 'products' in envelope.value.data) {
    return envelope.value.data as SearchGroupedData
  }
  return null
})

const items = computed<AnyItem[]>(() => {
  if (activeType.value === 'all' || !envelope.value) return []
  return (envelope.value.data as AnyItem[]) ?? []
})

const groupItems = (key: keyof SearchGroupedData) => (grouped.value?.[key]?.items as AnyItem[]) ?? []
const groupCount = (key: keyof SearchGroupedData) => grouped.value?.[key]?.count ?? 0

function countFor(key: SearchType): number {
  if (key === 'all') return totalCount.value
  return groupCount(key)
}

const groupedSections = computed(() => {
  if (!grouped.value) return []
  return [
    { key: 'products' as const, title: 'منتجات', icon: 'mdi-package-variant-closed', items: groupItems('products'), count: groupCount('products'), target: (i: AnyItem) => `/products/${i.public_id ?? ''}`, subtitle: (i: AnyItem) => i.store_name ?? '' },
    { key: 'stores' as const, title: 'متاجر', icon: 'mdi-store-outline', items: groupItems('stores'), count: groupCount('stores'), target: (i: AnyItem) => `/stores/${i.slug}`, subtitle: (i: AnyItem) => i.description ?? 'متجر' },
    { key: 'categories' as const, title: 'تصنيفات', icon: 'mdi-shape-outline', items: groupItems('categories'), count: groupCount('categories'), target: (i: AnyItem) => `/categories/${i.slug}`, subtitle: (i: AnyItem) => i.parent_name ?? 'تصنيف' },
    { key: 'brands' as const, title: 'علامات', icon: 'mdi-copyright', items: groupItems('brands'), count: groupCount('brands'), target: (i: AnyItem) => `/search?q=${encodeURIComponent(i.name)}&type=products`, subtitle: () => 'علامة تجارية' },
  ].filter((section) => section.items.length > 0)
})

const activeItems = computed(() => items.value)

function iconFor(type: SearchType): string {
  return type === 'products' ? 'mdi-package-variant-closed' : type === 'stores' ? 'mdi-store-outline' : type === 'categories' ? 'mdi-shape-outline' : 'mdi-copyright'
}

function targetFor(type: SearchType, item: AnyItem): string {
  if (type === 'products') return `/products/${item.public_id ?? ''}`
  if (type === 'stores') return `/stores/${item.slug}`
  if (type === 'categories') return `/categories/${item.slug}`
  return `/search?q=${encodeURIComponent(item.name)}&type=products`
}

function subtitleFor(type: SearchType, item: AnyItem): string {
  if (type === 'products') return item.store_name ?? ''
  if (type === 'stores') return item.description ?? 'متجر'
  if (type === 'categories') return item.parent_name ?? 'تصنيف'
  return 'علامة تجارية'
}

const totalCount = computed(() => {
  if (!grouped.value) return items.value.length
  const groups = grouped.value
  return groups.products.count + groups.stores.count + groups.categories.count + groups.brands.count
})

const paginationMeta = computed<PaginationMeta | null>(() => {
  if (activeType.value === 'all' || !envelope.value) return null
  const meta = (envelope.value as { meta?: { pagination?: PaginationMeta } }).meta
  return meta?.pagination ?? null
})

const errorCode = computed(() => mapFetchError(error.value).code)
const errorMessage = computed(() => mapFetchError(error.value).message)

let lastTrackedQuery = ''
watch(envelope, (value) => {
  if (pending.value || value === null || !q.value || lastTrackedQuery === q.value) {
    return
  }
  lastTrackedQuery = q.value
  const payload: AnalyticsPayload = { q: q.value }
  if (activeType.value !== 'all') {
    payload.type = activeType.value
  }
  analytics.track('search', payload)
})

useSeoMeta({
  title: () => (q.value ? `بحث: ${q.value} — شبكني` : 'البحث — شبكني'),
  description: () => `نتائج البحث عن «${q.value}» على منصة شبكني.`,
  robots: 'noindex, follow',
})

const siteUrl = useRuntimeConfig().public.siteUrl

useHead({
  link: () => [{ rel: 'canonical', href: absoluteUrl('/search', siteUrl) }],
})
</script>

<style scoped>
/* ─── Hero ─── */
.search-hero {
  position: relative;
  background: var(--shk-gradient-hero);
  color: #fff;
  padding-block: 3.5rem 3rem;
  overflow: hidden;
}

.search-hero-inner {
  position: relative;
  z-index: 2;
}

.search-hero-content {
  max-width: 680px;
}

.search-hero-badge {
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

.search-hero-title {
  font-size: clamp(1.625rem, 4vw, 2.5rem);
  font-weight: 800;
  color: #fff;
  line-height: 1.2;
  letter-spacing: -0.02em;
  margin: 0;
  word-break: break-word;
}

.search-hero-sub {
  font-size: 0.9375rem;
  color: rgba(255, 255, 255, 0.78);
  line-height: 1.7;
  margin: 0;
}

.search-hero-strong {
  color: #fff;
  font-weight: 700;
}

.search-refine {
  max-width: 480px;
}

.search-refine-field {
  flex: 1 1 220px;
}

.search-submit-btn {
  border-radius: var(--shk-radius-lg) !important;
}

.search-refine-field :deep(.v-field) {
  border-radius: var(--shk-radius-lg);
  box-shadow: var(--shk-shadow-md);
}

.search-refine-field :deep(.v-field--focused) {
  box-shadow: var(--shk-shadow-accent);
}

.search-decor {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  z-index: 1;
}
.search-decor-1 {
  width: 420px;
  height: 420px;
  top: -160px;
  inset-inline-end: -120px;
  background: radial-gradient(circle, rgba(0, 180, 183, 0.30), transparent 65%);
}
.search-decor-2 {
  width: 300px;
  height: 300px;
  bottom: -150px;
  inset-inline-start: -60px;
  background: radial-gradient(circle, rgba(30, 158, 110, 0.20), transparent 65%);
}

/* ─── Tabs ─── */
.search-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem;
  padding: 0.375rem;
  background: var(--shk-color-surface-soft);
  border: 1px solid var(--shk-color-gray-300);
  border-radius: var(--shk-radius-full);
  width: fit-content;
  max-width: 100%;
}

.search-tab {
  border-radius: var(--shk-radius-full) !important;
  min-height: 38px !important;
  padding-inline: 1rem !important;
}

.search-tab--active {
  background: var(--shk-gradient-accent) !important;
  color: #fff !important;
  box-shadow: var(--shk-shadow-accent) !important;
}

/* ─── Result cards ─── */
.result-card-body {
  display: flex;
  align-items: center;
  gap: 0.875rem;
  padding: 1rem;
  height: 100%;
}

.result-icon {
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--shk-radius-lg);
  color: #fff;
  box-shadow: var(--shk-shadow-sm);
}

.result-icon--products {
  background: var(--shk-gradient-accent);
}
.result-icon--stores {
  background: linear-gradient(135deg, var(--shk-color-primary-emphasis), var(--shk-color-accent));
}
.result-icon--categories {
  background: var(--shk-gradient-primary);
}
.result-icon--brands {
  background: linear-gradient(135deg, var(--shk-color-slate-600), var(--shk-color-primary));
}

.result-meta {
  min-width: 0;
  flex: 1;
}

.result-name {
  line-height: 1.4;
}

.result-sub {
  line-height: 1.5;
  margin-top: 0.125rem;
}

.result-price {
  color: var(--shk-color-accent);
  font-weight: 700;
  font-size: 0.9375rem;
  margin-top: 0.375rem;
}

.result-arrow {
  color: var(--shk-color-slate-600);
  flex-shrink: 0;
  transition: transform var(--shk-duration-fast) var(--shk-ease-default),
              color var(--shk-duration-fast) ease;
}

.shk-card:hover .result-arrow {
  color: var(--shk-color-accent);
  transform: translateX(3px);
}

.result-view-all {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  color: var(--shk-color-accent);
  font-weight: 600;
  text-decoration: none;
  font-size: 0.875rem;
}

.result-view-all:hover {
  text-decoration: underline;
}

.search-group {
  padding-block: 0.25rem;
}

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
