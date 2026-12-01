<template>
  <div>
    <AdminPageHeader title="الفواتير" subtitle="فواتير كل المتاجر وإشعارات الدائن (عرض)." icon="mdi-file-document-outline" color="primary" />

    <BaseAlert v-if="!canView" type="warning" title="وصول محدود" text="صلاحياتك لا تسمح بعرض الفواتير." class="mb-4" />

    <template v-else>
      <VTabs v-model="tab" class="mb-4" @update:model-value="load(1)">
        <VTab value="invoices">الفواتير</VTab>
        <VTab value="credit-notes">إشعارات الدائن</VTab>
      </VTabs>

      <div v-if="tab === 'invoices'" class="d-flex flex-wrap ga-3 align-center mb-4">
        <VTextField v-model="filters.search" label="رقم الفاتورة أو الاسم" variant="outlined" density="compact" hide-details prepend-inner-icon="mdi-magnify" style="max-width: 260px" @keyup.enter="load(1)" />
        <VTextField v-model="filters.store_id" type="number" label="رقم المتجر" dir="ltr" variant="outlined" density="compact" hide-details style="max-width: 140px" @keyup.enter="load(1)" />
        <VTextField v-model="filters.from" type="date" label="من" variant="outlined" density="compact" hide-details style="max-width: 160px" />
        <VTextField v-model="filters.to" type="date" label="إلى" variant="outlined" density="compact" hide-details style="max-width: 160px" />
        <VBtn color="primary" @click="load(1)">بحث</VBtn>
      </div>

      <BaseSkeleton v-if="loading && !rows.length" type="card" :lines="6" />
      <BaseErrorState v-else-if="error && !rows.length" title="تعذّر التحميل" :description="error" @retry="load(1)" />
      <BaseEmptyState v-else-if="!rows.length" icon="mdi-file-remove-outline" title="لا توجد نتائج" text="لا سجلات تطابق الفلاتر." />

      <div v-else>
        <VTable v-if="tab === 'invoices'" class="border rounded-lg mb-4" density="compact">
          <thead>
            <tr>
              <th class="text-right">الرقم</th>
              <th class="text-right">المتجر</th>
              <th class="text-right">المشتري</th>
              <th class="text-right">الإجمالي</th>
              <th class="text-right">الدفع</th>
              <th class="text-right">التاريخ</th>
              <th class="text-right">إشعارات دائن</th>
              <th />
            </tr>
          </thead>
          <tbody>
            <tr v-for="r in rows" :key="r.id">
              <td dir="ltr" class="text-right">{{ r.number }}</td>
              <td>{{ r.store?.name || r.seller_name || '—' }}</td>
              <td>{{ r.buyer_name || '—' }}</td>
              <td>{{ r.total }} {{ r.currency }}</td>
              <td>{{ r.payment_method || '—' }}</td>
              <td>{{ fmt(r.issued_at || r.created_at) }}</td>
              <td>{{ r.credit_notes?.length || 0 }}</td>
              <td><VBtn size="small" variant="text" @click="openDetail(r)">تفاصيل</VBtn></td>
            </tr>
          </tbody>
        </VTable>

        <VTable v-else class="border rounded-lg mb-4" density="compact">
          <thead>
            <tr>
              <th class="text-right">الرقم</th>
              <th class="text-right">الفاتورة</th>
              <th class="text-right">المبلغ</th>
              <th class="text-right">السبب</th>
              <th class="text-right">التاريخ</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="r in rows" :key="r.id">
              <td dir="ltr" class="text-right">{{ r.number }}</td>
              <td dir="ltr" class="text-right">{{ r.invoice?.number || '—' }}</td>
              <td>{{ r.total ?? r.amount ?? '—' }} {{ r.currency }}</td>
              <td>{{ r.reason || '—' }}</td>
              <td>{{ fmt(r.issued_at || r.created_at) }}</td>
            </tr>
          </tbody>
        </VTable>
        <VPagination v-if="lastPage > 1" v-model="page" :length="lastPage" :total-visible="7" @update:model-value="load" />
      </div>

      <VDialog v-model="detailOpen" max-width="640">
        <VCard v-if="detail" class="pa-5">
          <div class="text-h6 font-weight-bold mb-3" dir="ltr">{{ detail.number }}</div>
          <div class="text-body-2 mb-1">البائع: {{ detail.seller_name || '—' }}</div>
          <div class="text-body-2 mb-1">المشتري: {{ detail.buyer_name || '—' }} {{ detail.buyer_phone || '' }}</div>
          <div class="text-body-2 mb-3">طريقة الدفع: {{ detail.payment_method || '—' }}</div>
          <VTable density="compact" class="border rounded-lg mb-3">
            <thead><tr><th class="text-right">البند</th><th class="text-right">الكمية</th><th class="text-right">السعر</th></tr></thead>
            <tbody>
              <tr v-for="(it, i) in detail.items || []" :key="i">
                <td>{{ it.name || it.product_name || '—' }}</td>
                <td>{{ it.quantity ?? it.qty ?? '—' }}</td>
                <td>{{ it.price ?? it.unit_price ?? '—' }}</td>
              </tr>
            </tbody>
          </VTable>
          <div class="text-body-2">المجموع الفرعي: {{ detail.subtotal }} · الشحن: {{ detail.shipping_fee }} · الخصم: {{ detail.discount }}</div>
          <div class="text-subtitle-1 font-weight-bold mt-1">الإجمالي: {{ detail.total }} {{ detail.currency }}</div>
          <div class="d-flex justify-end mt-4"><VBtn variant="text" @click="detailOpen = false">إغلاق</VBtn></div>
        </VCard>
      </VDialog>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useAdmin } from '~/composables/useAdmin'
import { api, mapFetchError } from '~/utils/http'

definePageMeta({ layout: 'admin', middleware: ['admin'] })
useHead({ title: 'الفواتير — لوحة الإدارة' })

const { can } = useAdmin()
const canView = computed(() => can('invoices.view'))

const tab = ref<'invoices' | 'credit-notes'>('invoices')
const rows = ref<any[]>([])
const loading = ref(false)
const error = ref('')
const page = ref(1)
const lastPage = ref(1)
const filters = reactive({ search: '', store_id: '', from: '', to: '' })
const fmt = (d?: string) => (d ? new Date(d).toLocaleDateString('ar-SA') : '—')

async function load(p = page.value) {
  if (!canView.value) return
  page.value = p
  loading.value = true
  error.value = ''
  try {
    const params = new URLSearchParams({ page: String(p), per_page: '15' })
    if (tab.value === 'invoices') for (const [k, v] of Object.entries(filters)) if (v) params.set(k, String(v))
    const path = tab.value === 'invoices' ? 'invoices' : 'credit-notes'
    const res = await api<any>(`/api/v1/admin/${path}?${params.toString()}`)
    rows.value = res.data || []
    lastPage.value = res.meta?.pagination?.last_page || 1
  } catch (e) {
    error.value = mapFetchError(e).message
  } finally {
    loading.value = false
  }
}

const detailOpen = ref(false)
const detail = ref<any>(null)
async function openDetail(r: any) {
  try {
    const res = await api<any>(`/api/v1/admin/invoices/${r.id}`)
    detail.value = res.data
    detailOpen.value = true
  } catch (e) {
    error.value = mapFetchError(e).message
  }
}

onMounted(() => load(1))
</script>
