<template>
  <div>
    <AdminPageHeader
      title="إدارة المتاجر"
      subtitle="مراجعة واعتماد المتاجر الجديدة، وإدارة المتاجر الحالية."
      icon="mdi-store-cog-outline"
      color="primary"
    />

    <BaseAlert
      v-if="!canView"
      type="warning"
      title="وصول محدود"
      :text="'صلاحياتك لا تسمح بعرض المتاجر. تواصل مع مدير النظام.'"
      class="mb-4"
    />

    <template v-else>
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

      <div class="d-flex flex-wrap gap-4 align-center mb-6">
        <BaseTextField
          v-model="filters.search"
          placeholder="بحث بالاسم أو الرابط..."
          prepend-inner-icon="mdi-magnify"
          hide-details
          class="flex-grow-1"
          style="max-width: 400px;"
          @keyup.enter="load(1)"
        />

        <VSelect
          v-model="filters.status"
          :items="statusOptions"
          label="تصفية بالحالة"
          hide-details
          variant="outlined"
          style="max-width: 200px;"
          @update:model-value="load(1)"
        />

        <BaseButton
          label="بحث"
          prepend-icon="mdi-magnify"
          @click="load(1)"
        />
      </div>

      <BaseSkeleton v-if="loading && !stores.length" type="card" :lines="6" />

      <BaseErrorState
        v-else-if="error && !stores.length"
        title="تعذّر تحميل المتاجر"
        :description="error"
        @retry="load(1)"
      />

      <BaseEmptyState
        v-else-if="!stores.length"
        icon="mdi-store-off-outline"
        title="لا توجد متاجر"
        text="لم يتم العثور على أي متجر يطابق معايير البحث."
      />

      <div v-else>
        <VTable class="border rounded-lg mb-6">
          <thead>
            <tr>
              <th class="text-right">المتجر</th>
              <th class="text-right">المالك</th>
              <th class="text-right">الحالة</th>
              <th class="text-right">تاريخ الإنشاء</th>
              <th class="text-left">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="store in stores" :key="store.id">
              <td>
                <div class="font-weight-bold">{{ store.name }}</div>
                <div class="text-caption text-slate-500 text-ltr text-right">@{{ store.slug }}</div>
              </td>
              <td>{{ store.owner?.name ?? '—' }}</td>
              <td>
                <VChip
                  :color="getStatusColor(store.status)"
                  size="small"
                  class="font-weight-medium"
                >
                  {{ getStatusLabel(store.status) }}
                </VChip>
              </td>
              <td class="text-caption text-slate-600">{{ formatDate(store.created_at) }}</td>
              <td class="text-left">
                <div class="d-flex gap-2 justify-end">
                  <VBtn
                    v-if="store.status === 'pending' && canManage"
                    color="success"
                    variant="tonal"
                    size="small"
                    :loading="actingId === store.id && actionType === 'active'"
                    @click="updateStatus(store.id, 'active')"
                  >
                    اعتماد
                  </VBtn>
                  
                  <VBtn
                    v-if="store.status === 'active' && canManage"
                    color="error"
                    variant="tonal"
                    size="small"
                    :loading="actingId === store.id && actionType === 'suspended'"
                    @click="updateStatus(store.id, 'suspended')"
                  >
                    تعليق
                  </VBtn>

                  <VBtn
                    v-if="store.status === 'suspended' && canManage"
                    color="primary"
                    variant="tonal"
                    size="small"
                    :loading="actingId === store.id && actionType === 'active'"
                    @click="updateStatus(store.id, 'active')"
                  >
                    تفعيل
                  </VBtn>

                  <VBtn v-if="store.status === 'pending' && canManage" color="error" variant="tonal" size="small" @click="askStore(store, 'reject')">رفض</VBtn>
                  <VBtn v-if="canManage" variant="tonal" size="small" prepend-icon="mdi-pencil-outline" @click="openEdit(store)">تعديل</VBtn>
                  <VBtn v-if="canManage" variant="tonal" size="small" prepend-icon="mdi-account-switch-outline" @click="askStore(store, 'owner')">نقل الملكية</VBtn>
                  <VBtn v-if="canManage" variant="tonal" size="small" color="error" prepend-icon="mdi-delete-outline" @click="askStore(store, 'delete')">حذف</VBtn>

                  <VBtn
                    v-if="canManage"
                    variant="tonal"
                    size="small"
                    prepend-icon="mdi-content-copy"
                    :loading="actingId === store.id && actionType === 'copy'"
                    @click="copyStore(store.id)"
                  >
                    نسخ
                  </VBtn>

                  <VBtn
                    v-if="canManage"
                    variant="tonal"
                    size="small"
                    prepend-icon="mdi-image-multiple-outline"
                    color="secondary"
                    @click="openBanners(store)"
                  >
                    بانرات الصفحة
                  </VBtn>
                </div>
              </td>
            </tr>
          </tbody>
        </VTable>

        <VPagination
          v-if="meta && meta.last_page > 1"
          v-model="page"
          :length="meta.last_page"
          :total-visible="7"
          active-color="primary"
          @update:model-value="load"
        />
      </div>

      <AdminConfirmDialog
        v-model="sdlg.open"
        :title="sdlg.title"
        :text="sdlg.text"
        :field="sdlg.field"
        :color="sdlg.color"
        :confirm-label="sdlg.label"
        :loading="sdlg.loading"
        :error="sdlg.error"
        @confirm="runStoreAction"
      />

      <!-- ─── مودال تعديل بيانات المتجر ─── -->
      <VDialog v-model="editDialog" max-width="720">
        <VCard class="pa-6">
          <div class="text-h6 font-weight-bold mb-4">تعديل بيانات «{{ editTarget?.name }}»</div>
          <VRow dense>
            <VCol cols="12" md="6"><VTextField v-model="edit.name" label="اسم المتجر" variant="outlined" hide-details="auto" /></VCol>
            <VCol cols="12" md="6"><VTextField v-model="edit.slug" label="الرابط (slug)" dir="ltr" variant="outlined" hide-details="auto" /></VCol>
            <VCol cols="12"><VTextarea v-model="edit.description" label="الوصف" rows="2" variant="outlined" hide-details="auto" /></VCol>
            <VCol cols="12" md="6"><VTextField v-model="edit.contact_email" label="بريد التواصل" dir="ltr" variant="outlined" hide-details="auto" /></VCol>
            <VCol cols="12" md="6"><VTextField v-model="edit.contact_phone" label="هاتف التواصل" dir="ltr" variant="outlined" hide-details="auto" /></VCol>
            <VCol cols="12" md="6"><VTextField v-model="edit.whatsapp" label="واتساب" dir="ltr" variant="outlined" hide-details="auto" /></VCol>
            <VCol cols="6" md="3"><VTextField v-model="edit.country" label="الدولة" variant="outlined" hide-details="auto" /></VCol>
            <VCol cols="6" md="3"><VTextField v-model="edit.region" label="المنطقة" variant="outlined" hide-details="auto" /></VCol>
            <VCol cols="12" md="6"><VTextarea v-model="edit.shipping_policy" label="سياسة الشحن" rows="2" variant="outlined" hide-details="auto" /></VCol>
            <VCol cols="12" md="6"><VTextarea v-model="edit.return_policy" label="سياسة الإرجاع" rows="2" variant="outlined" hide-details="auto" /></VCol>
            <VCol cols="12" md="6"><VTextarea v-model="edit.replacement_policy" label="سياسة الاستبدال" rows="2" variant="outlined" hide-details="auto" /></VCol>
            <VCol cols="12" md="6"><VTextarea v-model="edit.warranty_policy" label="سياسة الضمان" rows="2" variant="outlined" hide-details="auto" /></VCol>
          </VRow>
          <VAlert v-if="editError" type="error" variant="tonal" density="compact" class="mt-3">{{ editError }}</VAlert>
          <div class="d-flex justify-end ga-3 mt-5">
            <VBtn variant="text" :disabled="editSaving" @click="editDialog = false">إلغاء</VBtn>
            <VBtn color="primary" :loading="editSaving" @click="saveEdit">حفظ</VBtn>
          </div>
        </VCard>
      </VDialog>

      <!-- ─── مودال تعديل بانرات صفحة المتجر ─── -->
      <VDialog v-model="bannersDialog" max-width="860">
        <VCard class="pa-6 pa-md-8">
          <template v-if="bannersTarget">
            <div class="text-h6 font-weight-bold mb-1">
              بانرات صفحة متجر «{{ bannersTarget.name }}»
            </div>
            <p class="text-body-2 text-slate-600 mb-6">
              التحكم الكامل في عناوين وصور بانري «عروض خاصة» و«هدية فاخرة» في صفحة المتجر.
            </p>

            <StorePromoBannerEditor
              ref="adminOffersRef"
              label="بانر «عروض خاصة»"
              icon="mdi-sale-outline"
              :title="adminBanners.offers.title"
              :subtitle="adminBanners.offers.subtitle"
              :image-url="bannersTarget.offers_banner?.image_url ?? null"
              :disabled="bannersSaving"
              @text="(t) => { adminBanners.offers.title = t.title; adminBanners.offers.subtitle = t.subtitle }"
              @image_change="(v) => { adminBanners.offers.file = v.file; adminBanners.offers.removed = v.removed }"
            />

            <VDivider class="my-5" />

            <StorePromoBannerEditor
              ref="adminGiftRef"
              label="بانر «هدية فاخرة»"
              icon="mdi-gift-outline"
              :title="adminBanners.gift.title"
              :subtitle="adminBanners.gift.subtitle"
              :image-url="bannersTarget.gift_banner?.image_url ?? null"
              :disabled="bannersSaving"
              @text="(t) => { adminBanners.gift.title = t.title; adminBanners.gift.subtitle = t.subtitle }"
              @image_change="(v) => { adminBanners.gift.file = v.file; adminBanners.gift.removed = v.removed }"
            />

            <div class="d-flex justify-end ga-3 mt-6">
              <VBtn variant="text" :disabled="bannersSaving" @click="bannersDialog = false">إلغاء</VBtn>
              <VBtn
                color="primary"
                :loading="bannersSaving"
                @click="saveAdminBanners"
              >
                حفظ
              </VBtn>
            </div>
          </template>
        </VCard>
      </VDialog>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useAdmin } from '~/composables/useAdmin'
import { api, mapFetchError } from '~/utils/http'
import type { PaginatedEnvelope } from '~/types/admin'
import type { PaginationMeta } from '~/types/account'
import type { MerchantStore } from '~/types/merchant'
import { useAdminStore } from '~/stores/admin'
import { useAuthStore } from '~/stores/auth'

definePageMeta({ layout: 'admin', middleware: ['admin'] })
useHead({ title: 'إدارة المتاجر — لوحة الإدارة' })

const { can, toError } = useAdmin()
const authStore = useAuthStore()

const canView = can('stores.view')
const canManage = can('stores.manage')

const loading = ref(false)
const error = ref('')
const stores = ref<MerchantStore[]>([])
const meta = ref<PaginationMeta | null>(null)
const page = ref(1)

const filters = ref({
  search: '',
  status: '',
})

const statusOptions = [
  { title: 'الكل', value: '' },
  { title: 'بانتظار المراجعة (Pending)', value: 'pending' },
  { title: 'نشط (Active)', value: 'active' },
  { title: 'معلّق (Suspended)', value: 'suspended' },
  { title: 'مرفوض (Rejected)', value: 'rejected' },
]

const alert = ref('')
const alertType = ref<'success' | 'error'>('error')
const actingId = ref<number | null>(null)
const actionType = ref<string>('')

function getStatusColor(status: string) {
  switch (status) {
    case 'active': return 'success'
    case 'pending': return 'warning'
    case 'suspended': return 'error'
    case 'rejected': return 'error'
    default: return 'info'
  }
}

function getStatusLabel(status: string) {
  switch (status) {
    case 'active': return 'نشط'
    case 'pending': return 'بانتظار المراجعة'
    case 'suspended': return 'معلّق'
    case 'rejected': return 'مرفوض'
    default: return status
  }
}

function formatDate(dateStr?: string) {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('ar-SA')
}

async function load(p = page.value) {
  page.value = p
  loading.value = true
  error.value = ''
  try {
    const params = new URLSearchParams({ page: String(p), per_page: '15' })
    if (filters.value.search) params.set('search', filters.value.search)
    if (filters.value.status) params.set('status', filters.value.status)

    const res = await api<PaginatedEnvelope<MerchantStore>>(`/api/v1/admin/stores?${params.toString()}`, {
      headers: { Authorization: `Bearer ${authStore.token}` }
    })
    
    stores.value = res.data
    meta.value = res.meta.pagination
  } catch (err) {
    error.value = toError(err).message
  } finally {
    loading.value = false
  }
}

async function updateStatus(id: number, status: 'active' | 'suspended') {
  actingId.value = id
  actionType.value = status
  alert.value = ''
  
  try {
    const res = await api<{ data: MerchantStore }>(`/api/v1/admin/stores/${id}`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${authStore.token}` },
      body: { status }
    })
    
    // Update local store
    const idx = stores.value.findIndex((s: MerchantStore) => s.id === id)
    if (idx !== -1) {
      stores.value[idx] = res.data
    }
    
    alertType.value = 'success'
    alert.value = 'تم تحديث حالة المتجر بنجاح.'
  } catch (err) {
    alertType.value = 'error'
    alert.value = mapFetchError(err).message
  } finally {
    actingId.value = null
    actionType.value = ''
  }
}

// ── مودال تعديل بانرات صفحة المتجر ──────────────────────
const bannersDialog = ref(false)
const bannersTarget = ref<MerchantStore | null>(null)
const bannersSaving = ref(false)
const adminOffersRef = ref<{ resetFileState: () => void } | null>(null)
const adminGiftRef = ref<{ resetFileState: () => void } | null>(null)

interface BannerState {
  title: string | null
  subtitle: string | null
  file: File | null
  removed: boolean
}

const adminBanners = ref<{ offers: BannerState; gift: BannerState }>({
  offers: { title: null, subtitle: null, file: null, removed: false },
  gift: { title: null, subtitle: null, file: null, removed: false },
})

const adminStore = useAdminStore()

function openBanners(store: MerchantStore) {
  bannersTarget.value = store
  adminBanners.value = {
    offers: {
      title: store.offers_banner?.title ?? null,
      subtitle: store.offers_banner?.subtitle ?? null,
      file: null,
      removed: false,
    },
    gift: {
      title: store.gift_banner?.title ?? null,
      subtitle: store.gift_banner?.subtitle ?? null,
      file: null,
      removed: false,
    },
  }
  bannersDialog.value = true
}

async function saveAdminBanners() {
  if (!bannersTarget.value) return
  bannersSaving.value = true
  alert.value = ''

  const payload: Record<string, unknown> = {
    offers_banner_title: adminBanners.value.offers.title,
    offers_banner_subtitle: adminBanners.value.offers.subtitle,
    gift_banner_title: adminBanners.value.gift.title,
    gift_banner_subtitle: adminBanners.value.gift.subtitle,
  }
  if (adminBanners.value.offers.file) payload.offers_banner_image = adminBanners.value.offers.file
  if (adminBanners.value.offers.removed) payload.offers_banner_image_remove = true
  if (adminBanners.value.gift.file) payload.gift_banner_image = adminBanners.value.gift.file
  if (adminBanners.value.gift.removed) payload.gift_banner_image_remove = true

  try {
    const res = await adminStore.updateStoreBanners(bannersTarget.value.id, payload)
    const idx = stores.value.findIndex((s) => s.id === bannersTarget.value?.id)
    if (idx !== -1) {
      stores.value[idx] = res.data as unknown as MerchantStore
    }

    adminOffersRef.value?.resetFileState()
    adminGiftRef.value?.resetFileState()

    alertType.value = 'success'
    alert.value = 'تم حفظ بانرات المتجر بنجاح.'
    bannersDialog.value = false
  } catch (err) {
    alertType.value = 'error'
    alert.value = mapFetchError(err).message
  } finally {
    bannersSaving.value = false
  }
}

async function copyStore(id: number) {
  actingId.value = id
  actionType.value = 'copy'
  alert.value = ''

  try {
    await api(`/api/v1/admin/stores/${id}/duplicate`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${authStore.token}` },
    })
    alertType.value = 'success'
    alert.value = 'تم نسخ المتجر كمسودة (بانتظار المراجعة).'
    void load(page.value)
  } catch (err) {
    alertType.value = 'error'
    alert.value = mapFetchError(err).message
  } finally {
    actingId.value = null
    actionType.value = ''
  }
}

// ── إجراءات الأدمن الكاملة: رفض / نقل ملكية / حذف / تعديل ─────────────
type StoreAct = 'reject' | 'owner' | 'delete'
const sdlg = reactive({
  open: false, loading: false, error: '', act: 'reject' as StoreAct, store: null as MerchantStore | null,
  title: '', text: '', field: 'none' as 'none' | 'reason' | 'user_id', color: 'primary', label: 'تأكيد',
})

function askStore(store: MerchantStore, act: StoreAct) {
  sdlg.store = store
  sdlg.act = act
  sdlg.error = ''
  if (act === 'reject') Object.assign(sdlg, { title: `رفض «${store.name}»`, text: 'السبب يصل لمالك المتجر.', field: 'reason', color: 'error', label: 'رفض' })
  if (act === 'owner') Object.assign(sdlg, { title: `نقل ملكية «${store.name}»`, text: 'أدخل رقم المستخدم الجديد. يجب ألا يملك متجرًا آخر.', field: 'user_id', color: 'primary', label: 'نقل' })
  if (act === 'delete') Object.assign(sdlg, { title: `حذف «${store.name}»`, text: 'يُؤرشف المتجر. يُرفض الحذف إن كان فيه طلبات غير منتهية أو رصيد غير صفري.', field: 'none', color: 'error', label: 'حذف' })
  sdlg.open = true
}

async function runStoreAction(value: string) {
  if (!sdlg.store) return
  sdlg.loading = true
  sdlg.error = ''
  const base = `/api/v1/admin/stores/${sdlg.store.id}`
  try {
    if (sdlg.act === 'reject') await api(`${base}/reject`, { method: 'POST', body: { reason: value } })
    if (sdlg.act === 'owner') await api(`${base}/owner`, { method: 'POST', body: { user_id: Number(value) } })
    if (sdlg.act === 'delete') await api(base, { method: 'DELETE' })
    sdlg.open = false
    alertType.value = 'success'
    alert.value = 'تم تنفيذ الإجراء.'
    await load(page.value)
  } catch (err) {
    sdlg.error = mapFetchError(err).message
  } finally {
    sdlg.loading = false
  }
}

const editDialog = ref(false)
const editTarget = ref<MerchantStore | null>(null)
const editSaving = ref(false)
const editError = ref('')
const edit = reactive<Record<string, any>>({})
const EDIT_FIELDS = ['name', 'slug', 'description', 'contact_email', 'contact_phone', 'whatsapp', 'country', 'region', 'shipping_policy', 'return_policy', 'replacement_policy', 'warranty_policy']

function openEdit(store: MerchantStore) {
  editTarget.value = store
  editError.value = ''
  for (const k of EDIT_FIELDS) edit[k] = (store as any)[k] ?? ''
  editDialog.value = true
}

async function saveEdit() {
  if (!editTarget.value) return
  editSaving.value = true
  editError.value = ''
  const body: Record<string, any> = {}
  for (const k of EDIT_FIELDS) {
    const v = edit[k]
    // الحقول النصية الاختيارية الفارغة تُرسل null، والاسم والرابط لا يُرسلان فارغين.
    if (k === 'name' || k === 'slug') { if (v) body[k] = v } else body[k] = v === '' ? null : v
  }
  try {
    await api(`/api/v1/admin/stores/${editTarget.value.id}`, { method: 'PUT', body })
    editDialog.value = false
    alertType.value = 'success'
    alert.value = 'تم حفظ بيانات المتجر.'
    await load(page.value)
  } catch (err) {
    editError.value = mapFetchError(err).message
  } finally {
    editSaving.value = false
  }
}

onMounted(() => {
  if (canView) load(1)
})
</script>
