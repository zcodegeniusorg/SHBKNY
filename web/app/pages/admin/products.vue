<template>
  <div>
    <AdminPageHeader title="المنتجات" subtitle="منتجات كل المتاجر: تعديل، إخفاء بسبب، حذف واستعادة، وعمليات جماعية." icon="mdi-package-variant-closed" color="primary" />

    <BaseAlert v-if="!canView" type="warning" title="وصول محدود" text="صلاحياتك لا تسمح بعرض المنتجات." class="mb-4" />

    <template v-else>
      <BaseAlert v-if="notice" type="success" :text="notice" class="mb-4" />

      <div class="d-flex flex-wrap ga-3 align-center mb-4">
        <VTextField v-model="filters.search" label="اسم المنتج أو SKU" variant="outlined" density="compact" hide-details prepend-inner-icon="mdi-magnify" style="max-width: 260px" @keyup.enter="load(1)" />
        <VTextField v-model="filters.store_id" type="number" label="رقم المتجر" dir="ltr" variant="outlined" density="compact" hide-details style="max-width: 140px" @keyup.enter="load(1)" />
        <VSelect v-model="filters.status" :items="statusItems" label="الحالة" variant="outlined" density="compact" hide-details style="max-width: 160px" @update:model-value="load(1)" />
        <VSelect v-model="filters.trashed" :items="trashItems" label="المحذوف" variant="outlined" density="compact" hide-details style="max-width: 160px" @update:model-value="load(1)" />
        <VCheckbox v-model="filters.hidden" label="المخفي فقط" density="compact" hide-details @update:model-value="load(1)" />
        <VBtn color="primary" @click="load(1)">بحث</VBtn>
      </div>

      <div v-if="canManage && selected.length" class="d-flex flex-wrap ga-2 align-center mb-4 pa-3 border rounded-lg">
        <span class="text-body-2">المحدد: {{ selected.length }}</span>
        <VBtn size="small" variant="tonal" color="warning" @click="askBulk('hide')">إخفاء</VBtn>
        <VBtn size="small" variant="tonal" @click="askBulk('unhide')">رفع الإخفاء</VBtn>
        <VBtn size="small" variant="tonal" @click="askBulk('archive')">أرشفة</VBtn>
        <VBtn size="small" variant="tonal" color="error" @click="askBulk('delete')">حذف</VBtn>
      </div>

      <BaseSkeleton v-if="loading && !products.length" type="card" :lines="6" />
      <BaseErrorState v-else-if="error && !products.length" title="تعذّر التحميل" :description="error" @retry="load(1)" />
      <BaseEmptyState v-else-if="!products.length" icon="mdi-package-variant-remove" title="لا توجد منتجات" text="لا منتجات تطابق الفلاتر." />

      <div v-else>
        <VTable class="border rounded-lg mb-4" density="compact">
          <thead>
            <tr>
              <th v-if="canManage" style="width: 40px"><VCheckbox :model-value="allSelected" density="compact" hide-details @update:model-value="toggleAll" /></th>
              <th class="text-right">المنتج</th>
              <th class="text-right">المتجر</th>
              <th class="text-right">السعر</th>
              <th class="text-right">المخزون</th>
              <th class="text-right">الحالة</th>
              <th class="text-right">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="p in products" :key="p.id">
              <td v-if="canManage"><VCheckbox v-model="selected" :value="p.id" density="compact" hide-details /></td>
              <td>
                <div class="font-weight-bold">{{ p.name }}</div>
                <div class="text-caption text-medium-emphasis" dir="ltr">{{ p.sku || p.slug }}</div>
              </td>
              <td>{{ p.store?.name || '—' }}</td>
              <td>{{ p.price }} {{ p.currency }}</td>
              <td>{{ p.stock }}</td>
              <td>
                <VChip v-if="p.deleted_at" size="small" color="error" label>محذوف</VChip>
                <VChip v-else size="small" :color="statusColor(p.status)" label>{{ STATUS[p.status] || p.status }}</VChip>
                <VChip v-if="p.admin_hidden" size="small" color="warning" label class="ms-1" :title="p.admin_hidden_reason">مخفي بقرار الإدارة</VChip>
              </td>
              <td class="text-no-wrap">
                <template v-if="canManage">
                  <template v-if="p.deleted_at">
                    <VBtn size="small" variant="text" color="primary" @click="askOne('restore', p)">استعادة</VBtn>
                  </template>
                  <template v-else>
                    <VBtn size="small" variant="text" @click="openEdit(p)">تعديل</VBtn>
                    <VBtn v-if="!p.admin_hidden" size="small" variant="text" color="warning" @click="askOne('hide', p)">إخفاء</VBtn>
                    <VBtn v-else size="small" variant="text" @click="askOne('unhide', p)">رفع الإخفاء</VBtn>
                    <VBtn size="small" variant="text" color="error" @click="askOne('delete', p)">حذف</VBtn>
                  </template>
                </template>
              </td>
            </tr>
          </tbody>
        </VTable>
        <VPagination v-if="lastPage > 1" v-model="page" :length="lastPage" :total-visible="7" @update:model-value="load" />
      </div>

      <VDialog v-model="editOpen" max-width="560">
        <VCard class="pa-5">
          <div class="text-h6 font-weight-bold mb-4">تعديل المنتج</div>
          <VTextField v-model="form.name" label="الاسم" variant="outlined" density="compact" class="mb-3" hide-details="auto" />
          <div class="d-flex ga-3 mb-3">
            <VTextField v-model="form.price" type="number" label="السعر" dir="ltr" variant="outlined" density="compact" hide-details="auto" />
            <VTextField v-model="form.price_prev" type="number" label="السعر قبل الخصم" dir="ltr" variant="outlined" density="compact" hide-details="auto" />
          </div>
          <div class="d-flex ga-3 mb-3">
            <VTextField v-model="form.stock" type="number" label="المخزون" dir="ltr" variant="outlined" density="compact" hide-details="auto" />
            <VTextField v-model="form.sku" label="SKU" dir="ltr" variant="outlined" density="compact" hide-details="auto" />
          </div>
          <VTextarea v-model="form.short_description" label="وصف مختصر" rows="2" variant="outlined" density="compact" hide-details="auto" />
          <VAlert v-if="editError" type="error" variant="tonal" density="compact" class="mt-3">{{ editError }}</VAlert>
          <div class="d-flex justify-end ga-3 mt-5">
            <VBtn variant="text" :disabled="saving" @click="editOpen = false">إلغاء</VBtn>
            <VBtn color="primary" :loading="saving" @click="saveEdit">حفظ</VBtn>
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
    </template>
  </div>
</template>

<script setup lang="ts">
import { useAdmin } from '~/composables/useAdmin'
import { api, mapFetchError } from '~/utils/http'

definePageMeta({ layout: 'admin', middleware: ['admin'] })
useHead({ title: 'المنتجات — لوحة الإدارة' })

const { can } = useAdmin()
const canView = computed(() => can('products.view'))
const canManage = computed(() => can('products.manage'))

const STATUS: Record<string, string> = { draft: 'مسودة', active: 'منشور', paused: 'موقوف', archived: 'مؤرشف' }
const statusItems = [{ title: 'الكل', value: '' }, ...Object.entries(STATUS).map(([value, title]) => ({ title, value }))]
const trashItems = [{ title: 'بدون المحذوف', value: '' }, { title: 'مع المحذوف', value: 'with' }, { title: 'المحذوف فقط', value: 'only' }]
const statusColor = (s: string) => (s === 'active' ? 'success' : s === 'paused' ? 'warning' : s === 'archived' ? 'grey' : 'info')

const products = ref<any[]>([])
const loading = ref(false)
const error = ref('')
const page = ref(1)
const lastPage = ref(1)
const notice = ref('')
const selected = ref<number[]>([])
const filters = reactive({ search: '', store_id: '', status: '', trashed: '', hidden: false })

const allSelected = computed(() => products.value.length > 0 && selected.value.length === products.value.length)
function toggleAll(v: boolean | null) {
  selected.value = v ? products.value.map((p) => p.id) : []
}

async function load(p = page.value) {
  if (!canView.value) return
  page.value = p
  loading.value = true
  error.value = ''
  selected.value = []
  try {
    const params = new URLSearchParams({ page: String(p), per_page: '15' })
    if (filters.search) params.set('search', filters.search)
    if (filters.store_id) params.set('store_id', String(filters.store_id))
    if (filters.status) params.set('status', filters.status)
    if (filters.trashed) params.set('trashed', filters.trashed)
    if (filters.hidden) params.set('hidden', '1')
    const res = await api<any>(`/api/v1/admin/products?${params.toString()}`)
    products.value = res.data || []
    lastPage.value = res.meta?.pagination?.last_page || 1
  } catch (e) {
    error.value = mapFetchError(e).message
  } finally {
    loading.value = false
  }
}

const editOpen = ref(false)
const editError = ref('')
const saving = ref(false)
const editId = ref(0)
const form = reactive({ name: '', price: '' as string | number, price_prev: '' as string | number, stock: '' as string | number, sku: '', short_description: '' })

function openEdit(p: any) {
  editId.value = p.id
  editError.value = ''
  Object.assign(form, {
    name: p.name, price: p.price ?? '', price_prev: p.price_prev ?? '', stock: p.stock ?? 0,
    sku: p.sku || '', short_description: p.short_description || '',
  })
  editOpen.value = true
}

async function saveEdit() {
  saving.value = true
  editError.value = ''
  try {
    const body: Record<string, unknown> = {
      name: form.name, stock: Number(form.stock), sku: form.sku || null, short_description: form.short_description || null,
    }
    if (form.price !== '') body.price = Number(form.price)
    body.price_prev = form.price_prev === '' ? null : Number(form.price_prev)
    await api<any>(`/api/v1/admin/products/${editId.value}`, { method: 'PUT', body })
    editOpen.value = false
    notice.value = 'تم حفظ المنتج.'
    await load()
  } catch (e) {
    editError.value = mapFetchError(e).message
  } finally {
    saving.value = false
  }
}

type Act = 'hide' | 'unhide' | 'delete' | 'restore' | 'archive'
const dlg = reactive({
  open: false, loading: false, error: '', act: 'hide' as Act, target: null as any, bulk: false,
  title: '', text: '', field: 'none' as 'none' | 'reason', color: 'primary', label: 'تأكيد',
})
const LABELS: Record<Act, string> = { hide: 'إخفاء', unhide: 'رفع الإخفاء', delete: 'حذف', restore: 'استعادة', archive: 'أرشفة' }

function openDlg(act: Act, bulk: boolean, target: any) {
  Object.assign(dlg, {
    act, bulk, target, error: '',
    title: bulk ? `${LABELS[act]} ${selected.value.length} منتج` : `${LABELS[act]}: ${target.name}`,
    text: act === 'hide' ? 'يتحول المنتج إلى موقوف ولا يستطيع التاجر إعادة نشره. اكتب السبب.' : act === 'delete' ? 'حذف ناعم، يمكن استعادته لاحقًا.' : '',
    field: act === 'hide' ? 'reason' : 'none',
    color: act === 'delete' ? 'error' : act === 'hide' ? 'warning' : 'primary',
    label: LABELS[act],
  })
  dlg.open = true
}
const askOne = (act: Act, p: any) => openDlg(act, false, p)
const askBulk = (act: Act) => openDlg(act, true, null)

async function runAction(value: string) {
  dlg.loading = true
  dlg.error = ''
  try {
    if (dlg.bulk) {
      const res = await api<any>('/api/v1/admin/products/bulk', {
        method: 'POST',
        body: { ids: selected.value, action: dlg.act, reason: dlg.act === 'hide' ? value : undefined },
      })
      const r = res.data
      notice.value = `نجح ${r.succeeded} وفشل ${r.failed}.`
    } else {
      const base = `/api/v1/admin/products/${dlg.target.id}`
      if (dlg.act === 'delete') await api<any>(base, { method: 'DELETE' })
      else if (dlg.act === 'archive') await api<any>('/api/v1/admin/products/bulk', { method: 'POST', body: { ids: [dlg.target.id], action: 'archive' } })
      else await api<any>(`${base}/${dlg.act}`, { method: 'POST', body: dlg.act === 'hide' ? { reason: value } : undefined })
      notice.value = 'تم تنفيذ الإجراء.'
    }
    dlg.open = false
    await load()
  } catch (e) {
    dlg.error = mapFetchError(e).message
  } finally {
    dlg.loading = false
  }
}

onMounted(() => load(1))
</script>
