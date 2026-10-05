<template>
  <div>
    <!-- Hero -->
    <section class="stores-hero mb-8">
      <VContainer :max-width="'var(--shk-container-max-width)'">
        <div class="stores-hero-inner" data-aos="fade-down" data-aos-duration="800">
          <div class="stores-hero-badge mb-3">
            <VIcon icon="mdi-storefront-outline" size="15" class="me-1" />
            متاجر موثوقة
          </div>
          <h1 class="stores-hero-title mb-2">اكتشف المتاجر</h1>
          <p class="stores-hero-sub mb-0">
            تصفّح أفضل المتاجر والماركات في مكان واحد — المتاجر الموثوقة فقط.
          </p>
          <div v-if="canBecomeMerchant" class="stores-hero-actions mt-5">
            <VBtn color="accent" size="x-large" rounded="lg" class="hero-btn-primary" elevation="0" to="/store/create">
              <VIcon icon="mdi-storefront-plus-outline" class="me-2" />
              افتح متجرك على شبكني
            </VBtn>
          </div>
        </div>
      </VContainer>
      <div class="stores-decor stores-decor-1" />
      <div class="stores-decor stores-decor-2" />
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

            <!-- Search -->
            <BaseTextField
              v-model="filters.search"
              placeholder="ابحث عن متجر..."
              prepend-inner-icon="mdi-magnify"
              variant="outlined"
              class="mb-6"
              hide-details
              @keyup.enter="applyFilters"
            />

            <!-- Country Filter (Static for now, later dynamic) -->
            <div class="mb-6">
              <div class="text-subtitle-2 font-weight-bold mb-3">الدولة</div>
              <BaseSelect
                v-model="filters.country"
                :items="countryOptions"
                itemTitle="title"
                itemValue="value"
                placeholder="اختر الدولة"
                variant="outlined"
                density="compact"
                hide-details
                clearable
                @update:model-value="applyFilters"
              />
            </div>
            
            <BaseButton label="تطبيق الفلاتر" block color="primary" @click="applyFilters" />
        </BaseCard>
      </template>

      <!-- Toolbar -->
      <div class="results-toolbar d-flex flex-wrap align-center justify-space-between pa-3 mb-6 gap-4" data-aos="fade-down">
            <div class="text-body-2 text-slate-600">
              عرض <strong class="text-ink">{{ meta?.total || 0 }}</strong> متجر
            </div>

            <div class="d-flex align-center gap-4">
              <BaseSelect
                v-model="filters.sort"
                :items="sortOptions"
                itemTitle="title"
                itemValue="value"
                variant="outlined"
                density="compact"
                hide-details
                :style="{ width: '180px' }"
                @update:model-value="applyFilters"
              />

              <div class="view-toggle d-flex align-center pa-1">
                <button type="button" class="view-toggle-btn" :class="{ 'view-toggle-btn--active': viewMode === 'grid' }" @click="viewMode = 'grid'">
                  <VIcon size="20">mdi-view-grid-outline</VIcon>
                </button>
                <button type="button" class="view-toggle-btn" :class="{ 'view-toggle-btn--active': viewMode === 'list' }" @click="viewMode = 'list'">
                  <VIcon size="20">mdi-view-list-outline</VIcon>
                </button>
              </div>
            </div>
          </div>

          <!-- Loading State -->
          <VRow v-if="status === 'pending'">
            <VCol v-for="i in 6" :key="i" cols="12" :sm="viewMode === 'grid' ? 6 : 12" :md="viewMode === 'grid' ? 4 : 12">
              <BaseSkeleton type="card" :lines="3" />
            </VCol>
          </VRow>

          <!-- Error State -->
          <BaseErrorState
            v-else-if="error"
            title="تعذّر تحميل المتاجر"
            :description="error.message"
            @retry="refresh"
            class="my-8"
          />

          <!-- Empty State -->
          <BaseEmptyState
            v-else-if="!stores.length"
            icon="mdi-store-search-outline"
            title="لا توجد نتائج"
            text="لم نعثر على متاجر تطابق معايير البحث الخاصة بك."
          >
            <BaseButton label="مسح الفلاتر" variant="outline" @click="resetFilters" />
          </BaseEmptyState>

          <!-- Stores Grid/List -->
          <div v-else>
            <VRow :dense="viewMode === 'list'" class="ga-4">
              <VCol
                v-for="(store, index) in stores"
                :key="store.id"
                cols="12"
                :sm="viewMode === 'grid' ? 6 : 12"
                :md="viewMode === 'grid' ? 4 : 12"
                data-aos="fade-up"
                :data-aos-delay="(index % 12) * 100"
              >
                <StoreCard :store="store" :view-mode="viewMode" />
              </VCol>
            </VRow>

            <!-- Pagination -->
            <div v-if="meta && meta.last_page > 1" class="d-flex justify-center mt-12 mb-6">
              <VPagination
                v-model="page"
                :length="meta.last_page"
                :total-visible="7"
                active-color="primary"
                @update:model-value="applyFilters"
              />
            </div>
          </div>
    </FilterRailLayout>
  </div>
</template>

<script setup lang="ts">
import StoreCard from '~/components/feature/StoreCard.vue'
import { api } from '~/utils/http'
import { useAuthStore } from '~/stores/auth'
import { isAdminRole } from '~/utils/admin-access'
import type { PaginatedEnvelope } from '~/types/admin'
import type { MerchantStore as Store } from '~/types/merchant'
import type { PaginationMeta } from '~/types/account'
import { absoluteUrl } from '~/utils/seo'

useSeoMeta({
  title: 'المتاجر | SHBKNY',
  description: 'تصفح المتاجر واكتشف أحدث المنتجات.',
  ogTitle: 'المتاجر | SHBKNY',
  ogDescription: 'تصفح المتاجر واكتشف أحدث المنتجات على منصة شبكني.',
  ogType: 'website',
})

const siteUrl = useRuntimeConfig().public.siteUrl

useHead({
  link: () => [{ rel: 'canonical', href: absoluteUrl('/stores', siteUrl) }],
})

const route = useRoute()
const router = useRouter()

const authStore = useAuthStore()
const canBecomeMerchant = computed(
  () => !authStore.user || (!isAdminRole(authStore.user.role) && authStore.user.role !== 'store'),
)

const viewMode = ref<'grid' | 'list'>('grid')
const page = ref(Number(route.query.page) || 1)

const filters = ref({
  search: (route.query.search as string) || '',
  country: (route.query.country as string) || null,
  sort: (route.query.sort as string) || 'latest',
})

const sortOptions = [
  { title: 'الأحدث أولاً', value: 'latest' },
  { title: 'الأقدم أولاً', value: 'oldest' },
  { title: 'الأكثر منتجات', value: 'most_products' },
]

const countryOptions = [
  { title: 'السعودية', value: 'السعودية' },
  { title: 'الإمارات', value: 'الإمارات' },
  { title: 'الكويت', value: 'الكويت' },
  { title: 'مصر', value: 'مصر' },
]

const hasActiveFilters = computed(() => {
  return !!filters.value.search || !!filters.value.country || filters.value.sort !== 'latest'
})

const { data, status, error, refresh } = await useAsyncData('stores', async () => {
  const params = new URLSearchParams({ page: String(page.value), per_page: '12' })
  if (filters.value.search) params.set('search', filters.value.search)
  if (filters.value.country) params.set('country', filters.value.country)
  if (filters.value.sort) params.set('sort', filters.value.sort)

  const res = await api<PaginatedEnvelope<Store>>(`/api/v1/stores?${params.toString()}`)
  return res
}, {
  lazy: true,
  watch: [page] // Automatically refetch when page changes
})

const stores = computed(() => data.value?.data || [])
const meta = computed(() => data.value?.meta?.pagination || null)

function applyFilters() {
  if (page.value !== 1) page.value = 1 // reset page to 1 when filtering
  
  // Update URL
  const query: Record<string, string> = { page: String(page.value) }
  if (filters.value.search) query.search = filters.value.search
  if (filters.value.country) query.country = filters.value.country
  if (filters.value.sort !== 'latest') query.sort = filters.value.sort
  
  router.push({ query })
  refresh()
}

function resetFilters() {
  filters.value = {
    search: '',
    country: null,
    sort: 'latest',
  }
  applyFilters()
}
</script>

<style scoped>
/* ─── Hero ─── */
.stores-hero {
  position: relative;
  background: var(--shk-gradient-hero);
  color: #fff;
  padding-block: 3.5rem 3rem;
  overflow: hidden;
}

.stores-hero-inner {
  position: relative;
  z-index: 2;
  max-width: 620px;
}

.stores-hero-badge {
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

.stores-hero-title {
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: 800;
  color: #fff;
  line-height: 1.2;
  letter-spacing: -0.02em;
  margin: 0;
}

.stores-hero-sub {
  font-size: 0.9375rem;
  color: rgba(255, 255, 255, 0.78);
  line-height: 1.7;
}

.stores-decor {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  z-index: 1;
}
.stores-decor-1 {
  width: 420px;
  height: 420px;
  top: -180px;
  inset-inline-end: -120px;
  background: radial-gradient(circle, rgba(0, 180, 183, 0.30), transparent 65%);
}
.stores-decor-2 {
  width: 280px;
  height: 280px;
  bottom: -140px;
  inset-inline-start: -50px;
  background: radial-gradient(circle, rgba(0, 160, 187, 0.18), transparent 65%);
}

/* ─── Filters / Toolbar ─── */
.filter-sidebar {
  background: var(--shk-color-surface-soft);
}

.results-toolbar {
  background: var(--shk-color-surface-soft);
  border: 1px solid var(--shk-color-gray-200);
  border-radius: var(--shk-radius-lg);
  box-shadow: var(--shk-shadow-sm);
}

.view-toggle {
  background: var(--shk-color-background);
  border: 1px solid var(--shk-color-gray-200);
  border-radius: var(--shk-radius-lg);
  gap: 0.25rem;
}

.view-toggle-btn {
  width: 38px;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: var(--shk-radius-md);
  background: transparent;
  color: var(--shk-color-slate-600);
  cursor: pointer;
  transition: background-color var(--shk-duration-fast) ease,
              color var(--shk-duration-fast) ease,
              box-shadow var(--shk-duration-fast) ease;
}

.view-toggle-btn:hover {
  color: var(--shk-color-primary);
}

.view-toggle-btn--active {
  background: var(--shk-color-surface);
  color: var(--shk-color-primary);
  box-shadow: var(--shk-shadow-sm);
}

.view-mode-btn {
  transition: background-color var(--shk-duration-fast) ease, transform var(--shk-duration-fast) ease,
              color var(--shk-duration-fast) ease;
}

.view-mode-btn:hover {
  transform: translateY(-1px);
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
