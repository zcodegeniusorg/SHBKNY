<template>
  <div>
    <AdminPageHeader title="المرتجعات" subtitle="طلبات الإرجاع والاستبدال في كل المتاجر (عرض وإشراف)." icon="mdi-keyboard-return" color="primary" />

    <BaseAlert v-if="!canView" type="warning" title="وصول محدود" text="صلاحياتك لا تسمح بعرض المرتجعات." class="mb-4" />

    <template v-else>
      <div class="d-flex flex-wrap ga-3 align-center mb-4">
        <VSelect v-model="filters.status" :items="statusItems" label="الحالة" variant="outlined" density="compact" hide-details style="max-width: 180px" @update:model-value="load(1)" />
        <VSelect v-model="filters.type" :items="typeItems" label="النوع" variant="outlined" density="compact" hide-details style="max-width: 160px" @update:model-value="load(1)" />
        <VTextField v-model="filters.store_id" type="number" label="رقم المتجر" dir="ltr" variant="outlined" density="compact" hide-details style="max-width: 140px" @keyup.enter="load(1)" />
        <VBtn color="primary" @click="load(1)">بحث</VBtn>
      </div>

      <BaseSkeleton v-if="loading && !rows.length" type="card" :lines="6" />
      <BaseErrorState v-else-if="error && !rows.length" title="تعذّر التحميل" :description="error" @retry="load(1)" />
      <BaseEmptyState v-else-if="!rows.length" icon="mdi-package-variant-remove" title="لا توجد مرتجعات" text="لا طلبات تطابق الفلاتر." />

      <div v-else>
        <VTable class="border rounded-lg mb-4" density="compact">
          <thead>
            <tr>
              <th class="text-right">الطلب</th>
              <th class="text-right">العميل</th>
              <th class="text-right">المتجر</th>
              <th class="text-right">النوع</th>
              <th class="text-right">الحالة</th>
              <th class="text-right">مبلغ الاسترداد</th>
              <th class="text-right">التاريخ</th>
              <th />
            </tr>
          </thead>
          <tbody>
            <tr v-for="r in rows" :key="r.id">
              <td dir="ltr" class="text-right">#{{ r.order_id }}</td>
              <td>{{ r.user?.name || '—' }}</td>
              <td>{{ r.store?.name || '—' }}</td>
              <td>{{ TYPE[r.type] || r.type }}</td>
              <td><VChip size="small" label :color="color(r.status)">{{ STATUS[r.status] || r.status }}</VChip></td>
              <td>{{ (r.refund_amount_minor / 100).toFixed(2) }} {{ r.currency }}</td>
              <td>{{ r.created_at ? new Date(r.created_at).toLocaleDateString('ar-SA') : '—' }}</td>
              <td><VBtn size="small" variant="text" @click="openDetail(r)">تفاصيل</VBtn></td>
            </tr>
          </tbody>
        </VTable>
        <VPagination v-if="lastPage > 1" v-model="page" :length="lastPage" :total-visible="7" @update:model-value="load" />
      </div>

      <VDialog v-model="detailOpen" max-width="560">
        <VCard v-if="detail" class="pa-5">
          <div class="text-h6 font-weight-bold mb-3">طلب {{ TYPE[detail.type] || detail.type }} #{{ detail.order_id }}</div>
          <div class="text-body-2 mb-1">العميل: {{ detail.user?.name || '—' }}</div>
          <div class="text-body-2 mb-1">المتجر: {{ detail.store?.name || '—' }}</div>
          <div class="text-body-2 mb-1">الحالة: {{ STATUS[detail.status] || detail.status }}</div>
          <div class="text-body-2 mb-3">السبب: {{ detail.reason || '—' }}</div>
          <div v-if="detail.resolution_note" class="text-body-2 mb-3">ملاحظة القرار: {{ detail.resolution_note }}</div>
          <div class="text-caption mb-1">البنود</div>
          <ul class="ps-5 mb-3">
            <li v-for="(it, i) in detail.items || []" :key="i" class="text-body-2">{{ it.name || it.product_name || it.order_item_id || 'بند' }} × {{ it.quantity ?? it.qty ?? 1 }}</li>
          </ul>
          <template v-if="canManage && detail.status === 'requested'">
            <VTextField v-model="amount" type="number" step="0.01" :label="`مبلغ الاسترداد (${detail.currency})`" dir="ltr" variant="outlined" density="compact" class="mb-3" hide-details="auto" />
            <VTextarea v-model="note" label="ملاحظة القرار (إلزامية عند الرفض)" rows="2" variant="outlined" density="compact" hide-details="auto" />
            <VAlert v-if="actionError" type="error" variant="tonal" density="compact" class="mt-3">{{ actionError }}</VAlert>
          </template>
          <div class="d-flex justify-end ga-2 mt-3">
            <template v-if="canManage && detail.status === 'requested'">
              <VBtn color="error" variant="tonal" :loading="acting" @click="decide('reject')">رفض</VBtn>
              <VBtn color="success" :loading="acting" @click="decide('approve')">موافقة واسترداد</VBtn>
            </template>
            <VBtn variant="text" @click="detailOpen = false">إغلاق</VBtn>
          </div>
        </VCard>
      </VDialog>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useAdmin } from '~/composables/useAdmin'
import { api, mapFetchError } from '~/utils/http'

definePageMeta({ layout: 'admin', middleware: ['admin'] })
useHead({ title: 'المرتجعات — لوحة الإدارة' })

const { can } = useAdmin()
const canView = computed(() => can('returns.view'))
const canManage = computed(() => can('returns.manage'))

const STATUS: Record<string, string> = { requested: 'بانتظار القرار', completed: 'مكتمل', rejected: 'مرفوض', cancelled: 'ملغي' }
const TYPE: Record<string, string> = { return: 'إرجاع', exchange: 'استبدال' }
const statusItems = [{ title: 'الكل', value: '' }, ...Object.entries(STATUS).map(([value, title]) => ({ title, value }))]
const typeItems = [{ title: 'الكل', value: '' }, ...Object.entries(TYPE).map(([value, title]) => ({ title, value }))]
const color = (s: string) => (s === 'completed' ? 'success' : s === 'rejected' ? 'error' : s === 'cancelled' ? 'grey' : 'warning')

const rows = ref<any[]>([])
const loading = ref(false)
const error = ref('')
const page = ref(1)
const lastPage = ref(1)
const filters = reactive({ status: '', type: '', store_id: '' })

async function load(p = page.value) {
  if (!canView.value) return
  page.value = p
  loading.value = true
  error.value = ''
  try {
    const params = new URLSearchParams({ page: String(p), per_page: '15' })
    for (const [k, v] of Object.entries(filters)) if (v) params.set(k, String(v))
    const res = await api<any>(`/api/v1/admin/returns?${params.toString()}`)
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
const amount = ref<string | number>('')
const note = ref('')
const acting = ref(false)
const actionError = ref('')

async function decide(kind: 'approve' | 'reject') {
  actionError.value = ''
  if (kind === 'reject' && note.value.trim().length < 3) {
    actionError.value = 'اكتب سبب الرفض.'
    return
  }
  if (kind === 'approve' && !(Number(amount.value) > 0)) {
    actionError.value = 'أدخل مبلغ الاسترداد.'
    return
  }
  acting.value = true
  try {
    const body = kind === 'approve'
      ? { refund_amount_minor: Math.round(Number(amount.value) * 100), note: note.value || undefined }
      : { note: note.value.trim() }
    const res = await api<any>(`/api/v1/admin/returns/${detail.value.id}/${kind}`, { method: 'POST', body })
    detail.value = res.data
    detailOpen.value = false
    await load()
  } catch (e) {
    actionError.value = mapFetchError(e).message
  } finally {
    acting.value = false
  }
}

async function openDetail(r: any) {
  amount.value = ''
  note.value = ''
  actionError.value = ''
  try {
    const res = await api<any>(`/api/v1/admin/returns/${r.id}`)
    detail.value = res.data
    detailOpen.value = true
  } catch (e) {
    error.value = mapFetchError(e).message
  }
}

onMounted(() => load(1))
</script>
