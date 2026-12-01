<template>
  <div>
    <AdminPageHeader title="الطلبات" subtitle="كل طلبات المنصة: تفاصيل، تغيير الحالة، إلغاء، استرداد، وملاحظات داخلية." icon="mdi-receipt-text-outline" color="primary" />

    <BaseAlert v-if="!canView" type="warning" title="وصول محدود" text="صلاحياتك لا تسمح بعرض الطلبات." class="mb-4" />

    <template v-else>
      <BaseAlert v-if="notice" type="success" :text="notice" class="mb-4" />

      <div class="d-flex flex-wrap ga-3 align-center mb-5">
        <VTextField v-model="filters.search" label="رقم الطلب أو العميل" variant="outlined" density="compact" hide-details prepend-inner-icon="mdi-magnify" style="max-width: 280px" @keyup.enter="load(1)" />
        <VSelect v-model="filters.status" :items="statusItems" label="الحالة" variant="outlined" density="compact" hide-details style="max-width: 180px" @update:model-value="load(1)" />
        <VSelect v-model="filters.payment_status" :items="payStatusItems" label="الدفع" variant="outlined" density="compact" hide-details style="max-width: 160px" @update:model-value="load(1)" />
        <VSelect v-model="filters.payment_method" :items="methodItems" label="طريقة الدفع" variant="outlined" density="compact" hide-details style="max-width: 170px" @update:model-value="load(1)" />
        <VTextField v-model="filters.from" type="date" label="من" variant="outlined" density="compact" hide-details style="max-width: 160px" @update:model-value="load(1)" />
        <VTextField v-model="filters.to" type="date" label="إلى" variant="outlined" density="compact" hide-details style="max-width: 160px" @update:model-value="load(1)" />
        <VBtn color="primary" @click="load(1)">بحث</VBtn>
      </div>

      <BaseSkeleton v-if="loading && !orders.length" type="card" :lines="6" />
      <BaseErrorState v-else-if="error && !orders.length" title="تعذّر التحميل" :description="error" @retry="load(1)" />
      <BaseEmptyState v-else-if="!orders.length" icon="mdi-receipt-text-remove-outline" title="لا توجد طلبات" text="لا طلبات تطابق الفلاتر." />

      <div v-else>
        <VTable class="border rounded-lg mb-4" density="compact">
          <thead>
            <tr>
              <th class="text-right">الطلب</th>
              <th class="text-right">العميل</th>
              <th class="text-right">المتاجر</th>
              <th class="text-right">الإجمالي</th>
              <th class="text-right">الدفع</th>
              <th class="text-right">الحالة</th>
              <th class="text-right">التاريخ</th>
              <th />
            </tr>
          </thead>
          <tbody>
            <tr v-for="o in orders" :key="o.id">
              <td><span dir="ltr">{{ o.order_number }}</span></td>
              <td>{{ o.customer?.name || o.shipping_address?.name || '—' }}</td>
              <td>{{ (o.sub_orders || []).map((s: any) => s.store?.name).filter(Boolean).join('، ') || '—' }}</td>
              <td>{{ o.total }} {{ o.currency }}</td>
              <td>{{ methodLabel(o.payment_method) }} · {{ payLabel(o.payment_status) }}</td>
              <td><VChip size="small" :color="statusColor(o.status)">{{ statusLabel(o.status) }}</VChip></td>
              <td class="text-caption">{{ fmt(o.created_at) }}</td>
              <td><VBtn size="small" variant="tonal" @click="openDetail(o.id)">تفاصيل</VBtn></td>
            </tr>
          </tbody>
        </VTable>
        <VPagination v-if="lastPage > 1" v-model="page" :length="lastPage" :total-visible="7" @update:model-value="load" />
      </div>
    </template>

    <!-- تفاصيل الطلب -->
    <VDialog v-model="detailOpen" max-width="900" scrollable>
      <VCard class="pa-5" v-if="detail">
        <div class="d-flex align-center ga-3 mb-3">
          <div class="text-h6 font-weight-bold">طلب <span dir="ltr">{{ detail.order_number }}</span></div>
          <VChip size="small" :color="statusColor(detail.status)">{{ statusLabel(detail.status) }}</VChip>
          <VSpacer />
          <VBtn icon="mdi-close" variant="text" @click="detailOpen = false" />
        </div>

        <VAlert v-if="actionError" type="error" variant="tonal" density="compact" class="mb-3">{{ actionError }}</VAlert>

        <VRow dense class="mb-2">
          <VCol cols="12" md="6">
            <div class="text-subtitle-2 mb-1">العميل</div>
            <div>{{ detail.customer?.name || '—' }}</div>
            <div class="text-caption" dir="ltr">{{ detail.customer?.email }} {{ detail.customer?.phone }}</div>
          </VCol>
          <VCol cols="12" md="6">
            <div class="text-subtitle-2 mb-1">عنوان التوصيل</div>
            <div class="text-body-2">{{ addressText(detail.shipping_address) }}</div>
          </VCol>
          <VCol cols="12" md="6">
            <div class="text-subtitle-2 mb-1">الدفع</div>
            <div class="text-body-2">{{ methodLabel(detail.payment_method) }} · {{ payLabel(detail.payment_status) }}</div>
            <div v-if="detail.coupon_code" class="text-caption">كوبون: {{ detail.coupon_code }}</div>
          </VCol>
          <VCol cols="12" md="6">
            <div class="text-subtitle-2 mb-1">المبالغ</div>
            <div class="text-body-2">المنتجات {{ detail.subtotal }} · الشحن {{ detail.shipping_fee }} · الخصم {{ detail.discount }}</div>
            <div class="font-weight-bold">الإجمالي {{ detail.total }} {{ detail.currency }}</div>
          </VCol>
        </VRow>

        <VDivider class="my-3" />

        <div v-for="s in detail.sub_orders || []" :key="s.id" class="mb-4 pa-3 border rounded-lg">
          <div class="d-flex flex-wrap align-center ga-2 mb-2">
            <div class="font-weight-bold">{{ s.store?.name }}</div>
            <VChip size="x-small" :color="statusColor(s.status)">{{ statusLabel(s.status) }}</VChip>
            <VChip size="x-small" variant="tonal">{{ payLabel(s.payment_status) }}</VChip>
            <span v-if="s.invoice" class="text-caption">فاتورة <span dir="ltr">{{ s.invoice.number }}</span></span>
            <VSpacer />
            <span class="font-weight-bold">{{ s.total }} {{ s.currency }}</span>
          </div>
          <ul class="text-body-2 mb-2 ps-4">
            <li v-for="it in s.items || []" :key="it.id">{{ it.product_name }} × {{ it.quantity }} — {{ it.line_total }}</li>
          </ul>
          <div v-if="canManage" class="d-flex flex-wrap ga-2">
            <VBtn v-for="t in nextStatuses(s.status)" :key="t" size="small" variant="tonal" @click="askTransition(s, t)">{{ statusLabel(t) }}</VBtn>
            <VBtn v-if="canCollect(s)" size="small" variant="tonal" color="success" @click="askCollect(s)">تم استلام الكاش</VBtn>
            <VBtn v-if="canCancel(s.status)" size="small" variant="tonal" color="error" @click="askCancel(s, 'cancel')">إلغاء</VBtn>
            <VBtn v-if="canRefund(s.status)" size="small" variant="tonal" color="error" @click="askCancel(s, 'refund')">استرداد</VBtn>
          </div>
          <details v-if="(s.status_history || []).length" class="mt-2">
            <summary class="text-caption">سجل الحالات</summary>
            <ul class="text-caption ps-4">
              <li v-for="h in s.status_history" :key="h.id">{{ statusLabel(h.from_status) }} ← {{ statusLabel(h.to_status) }} · {{ fmt(h.created_at) }}<span v-if="h.note"> · {{ h.note }}</span></li>
            </ul>
          </details>
        </div>

        <div class="text-subtitle-2 mb-2">ملاحظات داخلية (لا يراها العميل ولا التاجر)</div>
        <div v-if="canManage" class="d-flex ga-2 mb-3">
          <VTextField v-model="noteBody" label="اكتب ملاحظة" variant="outlined" density="compact" hide-details @keyup.enter="addNote" />
          <VBtn color="primary" :loading="noteSaving" :disabled="!noteBody.trim()" @click="addNote">إضافة</VBtn>
        </div>
        <div v-if="!(detail.internal_notes || []).length" class="text-caption text-medium-emphasis">لا ملاحظات.</div>
        <div v-for="n in detail.internal_notes || []" :key="n.id" class="text-body-2 mb-2">
          {{ n.body }} <span class="text-caption text-medium-emphasis">— {{ n.author || '—' }} · {{ fmt(n.created_at) }}</span>
        </div>
      </VCard>
    </VDialog>

    <AdminConfirmDialog
      v-model="dlg.open"
      :title="dlg.title"
      :text="dlg.text"
      :field="dlg.field"
      :color="dlg.color"
      :confirm-label="dlg.label"
      :loading="dlg.loading"
      :error="dlg.error"
      @confirm="runAction"
    />
  </div>
</template>

<script setup lang="ts">
import { useAdmin } from '~/composables/useAdmin'
import { api, mapFetchError } from '~/utils/http'

definePageMeta({ layout: 'admin', middleware: ['admin'] })
useHead({ title: 'الطلبات — لوحة الإدارة' })

const { can } = useAdmin()
const canView = computed(() => can('orders.view'))
const canManage = computed(() => can('orders.manage'))

const STATUS: Record<string, string> = {
  draft: 'مسودة', pending_payment: 'بانتظار الدفع', paid: 'مدفوع', processing: 'قيد التجهيز', shipped: 'تم الشحن',
  delivered: 'تم التسليم', completed: 'مكتمل', cancelled: 'ملغي', refunded: 'مسترد', partially_refunded: 'مسترد جزئيًا', disputed: 'متنازع عليه',
}
const PAY: Record<string, string> = { unpaid: 'غير مدفوع', paid: 'مدفوع', failed: 'فشل', refunded: 'مسترد', partially_refunded: 'مسترد جزئيًا' }
const METHOD: Record<string, string> = { card: 'بطاقة', cod: 'عند الاستلام', wallet: 'محفظة' }
const statusLabel = (s?: string | null) => (s ? STATUS[s] || s : '—')
const payLabel = (s?: string | null) => (s ? PAY[s] || s : '—')
const methodLabel = (s?: string | null) => (s ? METHOD[s] || s : '—')
function statusColor(s: string) {
  if (['completed', 'delivered', 'paid'].includes(s)) return 'success'
  if (['cancelled', 'refunded', 'partially_refunded', 'disputed'].includes(s)) return 'error'
  if (['processing', 'shipped'].includes(s)) return 'info'
  return 'warning'
}
const fmt = (d?: string) => (d ? new Date(d).toLocaleString('ar-SA') : '—')

const statusItems = [{ title: 'الكل', value: '' }, ...Object.entries(STATUS).map(([value, title]) => ({ title, value }))]
const payStatusItems = [{ title: 'الكل', value: '' }, ...Object.entries(PAY).map(([value, title]) => ({ title, value }))]
const methodItems = [{ title: 'الكل', value: '' }, ...Object.entries(METHOD).map(([value, title]) => ({ title, value }))]

// مرآة لخريطة الانتقالات في OrderStatusMachine (الخادم يرفض أي انتقال غير مسموح).
const NEXT: Record<string, string[]> = {
  pending_payment: ['paid'],
  paid: ['processing'],
  processing: ['shipped'],
  shipped: ['delivered'],
  delivered: ['completed', 'disputed'],
  disputed: ['completed'],
}
const nextStatuses = (s: string) => NEXT[s] || []
const canCollect = (s: any) => detail.value?.payment_method === 'cod' && s.payment_status !== 'paid' && ['shipped', 'delivered', 'completed'].includes(s.status)
const canCancel = (s: string) => ['pending_payment', 'paid', 'processing'].includes(s)
const canRefund = (s: string) => ['paid', 'delivered', 'disputed', 'completed'].includes(s)

const orders = ref<any[]>([])
const loading = ref(false)
const error = ref('')
const page = ref(1)
const lastPage = ref(1)
const notice = ref('')
const filters = reactive({ search: '', status: '', payment_status: '', payment_method: '', from: '', to: '' })

async function load(p = page.value) {
  if (!canView.value) return
  page.value = p
  loading.value = true
  error.value = ''
  try {
    const params = new URLSearchParams({ page: String(p), per_page: '15' })
    for (const [k, v] of Object.entries(filters)) if (v) params.set(k, v)
    const res = await api<any>(`/api/v1/admin/orders?${params.toString()}`)
    orders.value = res.data || []
    lastPage.value = res.meta?.pagination?.last_page || 1
  } catch (e) {
    error.value = mapFetchError(e).message
  } finally {
    loading.value = false
  }
}

const detailOpen = ref(false)
const detail = ref<any>(null)
const actionError = ref('')

async function openDetail(id: number) {
  actionError.value = ''
  try {
    const res = await api<any>(`/api/v1/admin/orders/${id}`)
    detail.value = res.data
    detailOpen.value = true
  } catch (e) {
    error.value = mapFetchError(e).message
  }
}

function addressText(a: any) {
  if (!a) return '—'
  return [a.name, a.phone, a.line1 || a.address, a.city, a.region, a.country].filter(Boolean).join(' · ') || '—'
}

type Act = 'transition' | 'cancel' | 'refund' | 'collect'
const dlg = reactive({
  open: false, loading: false, error: '', act: 'transition' as Act, sub: null as any, to: '',
  title: '', text: '', field: 'none' as 'none' | 'reason', color: 'primary', label: 'تأكيد',
})

function askTransition(s: any, to: string) {
  Object.assign(dlg, { act: 'transition', sub: s, to, error: '', title: `نقل الطلب إلى «${statusLabel(to)}»`, text: s.store?.name || '', field: 'none', color: 'primary', label: 'تأكيد' })
  dlg.open = true
}
function askCollect(s: any) {
  Object.assign(dlg, { act: 'collect', sub: s, to: '', error: '', title: 'تأكيد استلام الكاش', text: 'يحوّل الدفع إلى مدفوع ويسجّل القيود والفاتورة.', field: 'none', color: 'success', label: 'تأكيد' })
  dlg.open = true
}
function askCancel(s: any, act: 'cancel' | 'refund') {
  const refund = act === 'refund'
  Object.assign(dlg, {
    act, sub: s, to: '', error: '',
    title: refund ? 'استرداد الطلب' : 'إلغاء الطلب',
    text: refund ? 'يعكس القيود المالية ويصدر إشعار دائن ويعيد المخزون. اكتب السبب.' : 'يعيد المخزون. اكتب السبب.',
    field: 'reason', color: 'error', label: refund ? 'استرداد' : 'إلغاء',
  })
  dlg.open = true
}

async function runAction(value: string) {
  dlg.loading = true
  dlg.error = ''
  const base = `/api/v1/admin/sub-orders/${dlg.sub.id}`
  try {
    let res: any
    if (dlg.act === 'collect') res = await api<any>(`${base}/cod-collected`, { method: 'POST', body: {} })
    else if (dlg.act === 'transition') res = await api<any>(`${base}/transition`, { method: 'POST', body: { status: dlg.to } })
    else res = await api<any>(`${base}/${dlg.act}`, { method: 'POST', body: { reason: value } })
    detail.value = res.data
    dlg.open = false
    notice.value = 'تم تنفيذ الإجراء.'
    await load()
  } catch (e) {
    dlg.error = mapFetchError(e).message
  } finally {
    dlg.loading = false
  }
}

const noteBody = ref('')
const noteSaving = ref(false)
async function addNote() {
  if (!detail.value || !noteBody.value.trim()) return
  noteSaving.value = true
  actionError.value = ''
  try {
    const res = await api<any>(`/api/v1/admin/orders/${detail.value.id}/notes`, { method: 'POST', body: { body: noteBody.value.trim() } })
    detail.value = res.data
    noteBody.value = ''
  } catch (e) {
    actionError.value = mapFetchError(e).message
  } finally {
    noteSaving.value = false
  }
}

onMounted(() => load(1))
</script>
