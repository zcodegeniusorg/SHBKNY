<template>
  <div>
    <!-- Page header -->
    <div class="d-flex align-center justify-space-between flex-wrap gap-4 mb-6" data-aos="fade-down" data-aos-duration="800">
      <div class="d-flex align-center ga-3">
        <div class="shk-section-icon">
          <VIcon size="22">mdi-package-variant-closed</VIcon>
        </div>
        <div>
          <div class="text-h6 font-weight-bold">منتجات متجري</div>
          <p class="text-body-2 text-slate-600 mb-0">إدارة المنتجات والتراكيب والأسعار والمخزون.</p>
        </div>
      </div>
      <BaseButton
        label="منتج جديد"
        color="primary"
        prepend-icon="mdi-plus"
        to="/account/store/products/create"
        min-height="44"
      />
    </div>

    <BaseAlert
      v-if="alert"
      :model-value="!!alert"
      :type="alertType"
      :title="alertType === 'success' ? 'تمت العملية' : 'حدث خطأ'"
      :text="alert"
      class="mb-4"
      dismissible
      @update:model-value="alert = ''"
    />

    <!-- Toolbar -->
    <div class="results-toolbar d-flex flex-wrap gap-4 align-center pa-3 mb-6" data-aos="fade-down">
      <BaseTextField
        v-model="filters.search"
        placeholder="بحث بالاسم أو الرابط أو SKU..."
        clearable
        prepend-inner-icon="mdi-magnify"
        hide-details
        class="flex-grow-1"
        style="max-width: 360px;"
        @keyup.enter="load(1)"
      />
      <BaseSelect
        v-model="filters.status"
        label="الحالة"
        :items="statusOptions"
        item-title="text"
        item-value="value"
        hide-details
        class="flex-shrink-0"
        style="max-width: 180px;"
        @update:model-value="load(1)"
      />
      <BaseButton label="بحث" prepend-icon="mdi-magnify" @click="load(1)" />
    </div>

    <BaseSkeleton v-if="loading && !products.length" type="card" :lines="5" />

    <BaseErrorState
      v-else-if="error && !products.length"
      title="تعذّر تحميل المنتجات"
      :description="error"
      @retry="load(1)"
    />

    <BaseEmptyState
      v-else-if="!products.length"
      icon="mdi-package-variant-remove"
      title="لا توجد منتجات"
      text="لم يتم العثور على أي منتج يطابق المعايير."
    >
      <BaseButton label="إضافة منتج" color="primary" prepend-icon="mdi-plus" to="/account/store/products/create" />
    </BaseEmptyState>

    <div v-else>
      <BaseCard class="mb-6 overflow-hidden" data-aos="fade-up">
        <VTable class="shk-products-table">
          <thead>
          <tr>
            <th class="text-center" style="width: 64px;">الصورة</th>
            <th class="text-right">المنتج</th>
            <th class="text-right">السعر</th>
            <th class="text-right">المخزون</th>
            <th class="text-right">الحالة</th>
            <th class="text-left text-nowrap" style="width: 1%;">إجراءات</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="product in products" :key="product.id">
            <td class="text-center">
              <div class="product-thumb d-flex align-center justify-center">
                <VImg
                  v-if="product.main_image"
                  :src="assetUrl(product.main_image)"
                  cover
                />
                <VIcon v-else size="22" class="text-slate-600">mdi-image-off-outline</VIcon>
              </div>
            </td>
            <td>
              <div class="d-flex flex-column align-start min-w-0">
                <NuxtLink :to="`/account/store/products/${product.id}`" class="font-weight-bold text-decoration-none text-ink product-name">
                  {{ product.name }}
                </NuxtLink>
                <span class="text-caption text-slate-600 sku" dir="ltr">{{ product.sku || '—' }}</span>
              </div>
            </td>
            <td class="text-body-1 font-weight-bold text-primary text-nowrap">
              {{ displayPrice(product.price, product.currency) }}
            </td>
            <td class="text-caption text-slate-600 text-nowrap">
              {{ product.stock }} <template v-if="(product.variants?.length ?? 0) > 0">/ {{ product.variants?.length }} تركيبة</template>
            </td>
            <td>
              <BaseBadge :label="statusLabel(product.status)" :color="statusColor(product.status)" text-color="on-primary" size="small" />
            </td>
            <td class="text-left">
              <div class="d-flex align-center justify-end gx-1 text-nowrap">
                <VBtn :to="`/account/store/products/${product.id}`" variant="tonal" size="small" prepend-icon="mdi-pencil-outline">
                  تعديل
                </VBtn>
                <VBtn v-if="product.status !== 'active'" color="success" variant="tonal" size="small" :loading="acting(product, 'publish')" @click="publish(product)">
                  نشر
                </VBtn>
                <VBtn v-if="product.status !== 'archived'" color="warning" variant="tonal" size="small" :loading="acting(product, 'archive')" @click="archive(product)">
                  أرشفة
                </VBtn>
                <VBtn v-if="product.status === 'archived'" color="primary" variant="tonal" size="small" :loading="acting(product, 'restore')" @click="restore(product)">
                  استعادة
                </VBtn>
                <VBtn variant="tonal" size="small" :loading="acting(product, 'copy')" @click="copy(product)">
                  نسخ
                </VBtn>
                <VBtn color="error" variant="tonal" size="small" :loading="acting(product, 'delete')" @click="remove(product)">
                  حذف
                </VBtn>
              </div>
            </td>
          </tr>
        </tbody>
        </VTable>
      </BaseCard>

      <div v-if="meta && meta.last_page > 1" class="d-flex justify-center mt-6">
        <VPagination
          :model-value="meta.current_page"
          :length="meta.last_page"
          rounded
          @update:model-value="load(Number($event))"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { api, mapFetchError } from '~/utils/http'
import type { Product } from '~/types/products'
import type { PaginatedEnvelope } from '~/types/admin'
import type { PaginationMeta } from '~/types/account'
import { displayPrice } from '~/utils/money'

const assetUrl = useAssetUrl()

definePageMeta({ layout: 'merchant', middleware: 'merchant' })

useHead({ title: 'منتجات متجري — شبكني' })

const products = ref<Product[]>([])
const meta = ref<PaginationMeta | null>(null)
const loading = ref(false)
const error = ref('')
const alert = ref('')
const alertType = ref<'success' | 'error'>('success')
const actingKey = ref('')

const filters = reactive({ search: '', status: '' })

const statusOptions = [
  { text: 'كل الحالات', value: '' },
  { text: 'مسودة', value: 'draft' },
  { text: 'نشط', value: 'active' },
  { text: 'مؤقت', value: 'paused' },
  { text: 'مؤرشف', value: 'archived' },
  { text: 'المحذوفة', value: 'trashed' },
]

function acting(product: Product, action: string): boolean {
  return actingKey.value === `${product.id}:${action}`
}

function perform(product: Product, action: string): void {
  actingKey.value = `${product.id}:${action}`
}

function done(): void {
  actingKey.value = ''
}

function statusLabel(status: string): string {
  const map: Record<string, string> = {
    draft: 'مسودة',
    active: 'نشط',
    paused: 'مؤقت',
    archived: 'مؤرشف',
  }
  return map[status] ?? status
}

function statusColor(status: string): string {
  const map: Record<string, string> = {
    draft: 'info',
    active: 'success',
    paused: 'warning',
    archived: 'warning',
  }
  return map[status] ?? 'info'
}

async function load(page = 1): Promise<void> {
  loading.value = true
  error.value = ''
  try {
    const params = new URLSearchParams({ page: String(page), per_page: '12' })
    if (filters.status) params.set('status', filters.status)
    if (filters.search.trim()) params.set('search', filters.search.trim())

    const res = await api<PaginatedEnvelope<Product>>(
      `/api/v1/account/store/products?${params.toString()}`,
    )
    products.value = res.data
    meta.value = res.meta.pagination
  } catch (err) {
    error.value = mapFetchError(err).message
  } finally {
    loading.value = false
  }
}

function caught(err: unknown): void {
  alertType.value = 'error'
  alert.value = mapFetchError(err).message
}

async function mutate(path: string, label: string): Promise<Product | null> {
  try {
    const res = await api<{ data: Product }>(path, { method: 'POST' })
    alert.value = label
    alertType.value = 'success'
    void load()
    return res.data
  } catch (err) {
    caught(err)
    return null
  }
}

async function publish(product: Product): Promise<void> {
  perform(product, 'publish')
  try {
    await mutate(`/api/v1/account/store/products/${product.id}/publish`, `تم نشر «${product.name}».`)
  } finally {
    done()
  }
}

async function archive(product: Product): Promise<void> {
  perform(product, 'archive')
  try {
    await mutate(`/api/v1/account/store/products/${product.id}/archive`, `تمت أرشفة «${product.name}».`)
  } finally {
    done()
  }
}

async function restore(product: Product): Promise<void> {
  perform(product, 'restore')
  try {
    await mutate(`/api/v1/account/store/products/${product.id}/restore`, `تمت استعادة «${product.name}».`)
  } finally {
    done()
  }
}

async function copy(product: Product): Promise<void> {
  perform(product, 'copy')
  try {
    const res = await api<{ data: Product }>(`/api/v1/account/store/products/${product.id}/copy`, { method: 'POST' })
    alert.value = `تم إنشاء نسخة «${res.data.name}» كمسودة.`
    alertType.value = 'success'
    void load()
  } catch (err) {
    caught(err)
  } finally {
    done()
  }
}

async function remove(product: Product): Promise<void> {
  perform(product, 'delete')
  try {
    await api<void>(`/api/v1/account/store/products/${product.id}`, { method: 'DELETE' })
    alert.value = `تم حذف «${product.name}».`
    alertType.value = 'success'
    void load()
  } catch (err) {
    caught(err)
  } finally {
    done()
  }
}

onMounted(() => void load())
</script>

<style scoped>
.shk-section-icon {
  width: 49px;
  height: 49px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--shk-radius-lg);
  background: var(--shk-color-primary-soft);
  color: var(--shk-color-primary);
}

.results-toolbar {
  background: var(--shk-color-surface-soft);
  border: 1px solid var(--shk-color-gray-200);
  border-radius: var(--shk-radius-lg);
  box-shadow: var(--shk-shadow-sm);
}

.shk-products-table :deep(th) {
  background: var(--shk-color-surface-soft);
  font-weight: 700;
  font-size: 0.8125rem;
  color: var(--shk-color-ink);
  letter-spacing: 0.02em;
}

.shk-products-table :deep(tbody tr) {
  transition: background-color var(--shk-duration-fast) ease;
}

.shk-products-table :deep(tbody tr:hover) {
  background: var(--shk-color-surface-soft);
}

.product-thumb {
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  margin-inline: auto;
  border-radius: var(--shk-radius-md);
  background: var(--shk-color-gray-100);
  border: 1px solid var(--shk-color-gray-200);
  overflow: hidden;
  transition: border-color var(--shk-duration-fast) ease,
              box-shadow var(--shk-duration-fast) ease;
}

.shk-products-table :deep(tbody tr:hover) .product-thumb {
  border-color: var(--shk-color-accent);
  box-shadow: var(--shk-shadow-accent);
}

.product-name {
  transition: color var(--shk-duration-fast) ease;
}

.shk-products-table :deep(tbody tr:hover) .product-name {
  color: var(--shk-color-primary);
}

.sku {
  direction: ltr;
  text-align: right;
  line-height: 1.4;
}

.min-w-0 {
  min-width: 0;
}
</style>