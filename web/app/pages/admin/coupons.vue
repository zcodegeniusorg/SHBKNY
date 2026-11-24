<template>
  <div>
    <AdminPageHeader
      title="الكوبونات"
      subtitle="كوبونات الخصم للمنصة: نسبة، مبلغ ثابت، أو شحن مجاني — مع نطاقات وحدود استخدام."
      icon="mdi-ticket-percent-outline"
      color="success"
    />

    <BaseAlert
      v-if="!canView"
      type="warning"
      title="وصول محدود"
      :text="'صلاحياتك لا تسمح بعرض الكوبونات. تواصل مع مدير النظام.'"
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

      <div class="results-toolbar d-flex flex-wrap gap-4 align-center pa-3 mb-6">
        <BaseTextField
          v-model="filters.search"
          placeholder="بحث بالكود..."
          class="flex-grow-1"
          dir="ltr"
          clearable
          prepend-inner-icon="mdi-magnify"
          hide-details
          style="max-width: 280px;"
          @update:model-value="load(1)"
        />
        <VSelect
          v-model="filters.type"
          :items="typeFilters"
          item-title="label"
          item-value="value"
          label="النوع"
          density="compact"
          variant="outlined"
          hide-details
          class="coupon-filter"
          @update:model-value="load(1)"
        />
        <VSelect
          v-model="filters.active"
          :items="activeFilters"
          item-title="label"
          item-value="value"
          label="الحالة"
          density="compact"
          variant="outlined"
          hide-details
          class="coupon-filter"
          @update:model-value="load(1)"
        />
        <VBtn
          v-if="canManage"
          color="primary"
          prepend-icon="mdi-plus"
          text-color="on-primary"
          size="small"
          class="ms-auto"
          @click="openCreate"
        >
          كوبون جديد
        </VBtn>
      </div>

      <BaseCard class="pa-2">
        <div v-if="loading" class="pa-8 text-center text-slate-500">
          <VIcon size="26" class="mb-2">mdi-loading</VIcon>
          <div class="text-body-2">جارٍ التحميل...</div>
        </div>

        <div v-else-if="coupons.length === 0" class="pa-8 text-center text-slate-500">
          <VIcon size="32" class="mb-2">mdi-ticket-outline</VIcon>
          <div class="text-body-2">لا توجد كوبونات مطابقة.</div>
        </div>

        <VTable v-else density="compact" class="coupon-table">
          <thead>
            <tr>
              <th class="text-start">الكود</th>
              <th class="text-start">النوع</th>
              <th class="text-start">القيمة</th>
              <th class="text-start">الحد الأدنى</th>
              <th class="text-start">الاستخدامات</th>
              <th class="text-start">النطاق</th>
              <th class="text-start">الحالة</th>
              <th class="text-end">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="coupon in coupons" :key="coupon.id">
              <td class="text-start font-weight-bold" dir="ltr">{{ coupon.code }}</td>
              <td class="text-start">{{ typeLabel[coupon.type] }}</td>
              <td class="text-start" dir="ltr">{{ coupon.value_label }}</td>
              <td class="text-start">
                <span v-if="coupon.min_subtotal_minor > 0">{{ formatMoney(coupon.min_subtotal_minor) }}</span>
                <span v-else class="text-slate-400">—</span>
              </td>
              <td class="text-start text-body-2">
                {{ coupon.used_count }}
                <template v-if="coupon.max_uses"> / {{ coupon.max_uses }}</template>
              </td>
              <td class="text-start text-body-2">
                <span v-if="coupon.personal" class="text-warning">شخصي — {{ coupon.owner_name ?? 'مستخدم' }}</span>
                <span v-else-if="coupon.store_name">{{ coupon.store_name }}</span>
                <span v-else-if="coupon.product_id">منتج #{{ coupon.product_id }}</span>
                <span v-else-if="coupon.category_id">فئة #{{ coupon.category_id }}</span>
                <span v-else>الكل</span>
              </td>
              <td class="text-start">
                <VChip
                  :color="coupon.is_active ? (coupon.currently_valid ? 'success' : 'warning') : 'grey'"
                  size="x-small"
                  variant="tonal"
                >
                  {{ statusLabel(coupon) }}
                </VChip>
              </td>
              <td class="text-end">
                <div class="d-flex align-center justify-end gx-1 text-nowrap">
                  <VBtn
                    v-if="canManage"
                    variant="tonal"
                    size="small"
                    :prepend-icon="coupon.is_active ? 'mdi-pause-circle-outline' : 'mdi-play-circle-outline'"
                    :disabled="acting(coupon.id)"
                    @click="toggle(coupon)"
                  >
                    {{ coupon.is_active ? 'إيقاف' : 'تفعيل' }}
                  </VBtn>
                  <VBtn
                    v-if="canManage"
                    variant="tonal"
                    size="small"
                    prepend-icon="mdi-pencil-outline"
                    @click="openEdit(coupon)"
                  >
                    تعديل
                  </VBtn>
                  <VBtn
                    v-if="canManage"
                    color="error"
                    variant="tonal"
                    size="small"
                    :loading="acting(coupon.id)"
                    @click="remove(coupon)"
                  >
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
    </template>

    <!-- Create/Edit Dialog -->
    <BaseDialog
      v-model="dialog"
      :max-width="680"
      :title="editing ? 'تعديل كوبون' : 'كوبون جديد'"
    >
      <template #default>
        <div class="pa-2">
          <VRow>
            <VCol cols="12" md="5">
              <BaseTextField
                v-model="form.code"
                label="الكود *"
                required
                dir="ltr"
                placeholder="WELCOME10"
                class="mb-4"
                :error-messages="fieldErrors('code')"
                :disabled="editing"
              />
            </VCol>
            <VCol cols="12" md="7">
              <VSelect
                v-model="form.type"
                :items="typeOptions"
                item-title="label"
                item-value="value"
                label="نوع الخصم *"
                density="comfortable"
                variant="outlined"
                hide-details
                class="mb-4"
                :error-messages="fieldErrors('type')"
                @update:model-value="onTypeChange"
              />
            </VCol>
          </VRow>

          <VRow>
            <VCol cols="12" md="6">
              <BaseTextField
                v-if="form.type === 'percentage'"
                v-model.number="form.value"
                label="النسبة (٪) 0.1 – 50 *"
                type="number"
                min="0.1"
                max="50"
                step="0.1"
                dir="ltr"
                class="mb-4"
                :error-messages="fieldErrors('value')"
              />
              <BaseTextField
                v-else-if="form.type === 'fixed'"
                v-model.number="form.value"
                :label="`قيمة الخصم (${moneyCode})`"
                type="number"
                min="0.001"
                step="0.001"
                dir="ltr"
                class="mb-4"
                :error-messages="fieldErrors('value')"
              />
              <div v-else class="mb-4">
                <VChip color="success" variant="tonal" size="large">
                  <VIcon size="16">mdi-truck-outline</VIcon>
                  شحن مجاني (لا قيمة)
                </VChip>
              </div>
            </VCol>
            <VCol cols="12" md="6">
              <BaseTextField
                v-model.number="form.min_subtotal"
                :label="`الحد الأدنى للمجموع (اختياري، ${moneyCode})`"
                type="number"
                min="0"
                step="0.001"
                dir="ltr"
                class="mb-4"
                :error-messages="fieldErrors('min_subtotal')"
              />
            </VCol>
          </VRow>

          <div class="text-subtitle-2 font-weight-bold mb-3">النطاق (اختياري — الأقرب له الأولوية)</div>
          <VRow>
            <VCol cols="12" sm="6">
              <BaseTextField
                v-model.number="form.store_id"
                label="تقييد بمتجر (معرف رقمي)"
                type="number"
                min="1"
                dir="ltr"
                class="mb-3"
                :error-messages="fieldErrors('store_id')"
              />
            </VCol>
            <VCol cols="6">
              <BaseTextField
                v-model.number="form.category_id"
                label="أو فئة (معرف)"
                type="number"
                min="1"
                dir="ltr"
                class="mb-3"
                :error-messages="fieldErrors('category_id')"
              />
            </VCol>
            <VCol cols="6">
              <BaseTextField
                v-model.number="form.product_id"
                label="أو منتج (معرف)"
                type="number"
                min="1"
                dir="ltr"
                class="mb-3"
                :error-messages="fieldErrors('product_id')"
              />
            </VCol>
            <VCol cols="12" sm="6">
              <BaseTextField
                v-model.number="form.user_id"
                label="كوبون شخصي لمستخدم (معرف)"
                type="number"
                min="1"
                dir="ltr"
                class="mb-3"
                :error-messages="fieldErrors('user_id')"
              />
            </VCol>
          </VRow>

          <div class="text-subtitle-2 font-weight-bold mb-3">حدود الاستخدام (اختياري)</div>
          <VRow>
            <VCol cols="6">
              <BaseTextField
                v-model.number="form.max_uses"
                label="إجمالي الاستخدامات"
                type="number"
                min="1"
                dir="ltr"
                class="mb-3"
                :error-messages="fieldErrors('max_uses')"
              />
            </VCol>
            <VCol cols="6">
              <BaseTextField
                v-model.number="form.uses_per_user"
                label="للمستخدم الواحد"
                type="number"
                min="1"
                dir="ltr"
                class="mb-3"
                :error-messages="fieldErrors('uses_per_user')"
              />
            </VCol>
          </VRow>

          <div class="text-subtitle-2 font-weight-bold mb-3">النافذة الزمنية (اختياري)</div>
          <VRow>
            <VCol cols="6">
              <BaseTextField
                v-model="form.starts_at"
                label="تبدأ من"
                type="date"
                dir="ltr"
                class="mb-3"
                :error-messages="fieldErrors('starts_at')"
              />
            </VCol>
            <VCol cols="6">
              <BaseTextField
                v-model="form.ends_at"
                label="تنتهي في"
                type="date"
                dir="ltr"
                class="mb-3"
                :error-messages="fieldErrors('ends_at')"
              />
            </VCol>
          </VRow>

          <BaseTextField
            v-model="form.description"
            label="وصف (اختياري)"
            class="mb-4"
            :error-messages="fieldErrors('description')"
          />

          <VSwitch
            v-if="!editing"
            v-model="form.is_active"
            color="success"
            label="الكوبون نشط فورًا"
            hide-details
          />
          <p v-if="submitError" class="text-error text-body-2 mt-3 mb-0">{{ submitError }}</p>
        </div>
      </template>
      <template #actions="{ close }">
        <BaseButton
          :label="editing ? 'حفظ التغييرات' : 'إنشاء الكوبون'"
          color="primary"
          :loading="saving"
          @click="submit"
        />
        <BaseButton label="إلغاء" variant="outline" color="info" @click="close" />
      </template>
    </BaseDialog>
  </div>
</template>

<script setup lang="ts">
import { api, mapFetchError } from '~/utils/http'
import { useAdmin } from '~/composables/useAdmin'
import { formatPrice } from '~/utils/money'
import type { PaginatedEnvelope } from '~/types/admin'
import type { PaginationMeta } from '~/types/account'

definePageMeta({ layout: 'admin', middleware: ['admin'] })

useHead({ title: 'الكوبونات — الإدارة' })

const { can } = useAdmin()

const moneyCode = 'KWD'
const canView = computed(() => can('coupons.view'))
const canManage = computed(() => can('coupons.manage'))

interface CouponRow {
  id: number
  code: string
  type: 'percentage' | 'fixed' | 'free_shipping'
  value: number | null
  value_label: string
  min_subtotal_minor: number
  max_uses: number | null
  uses_per_user: number | null
  used_count: number
  store_id: number | null
  store_name: string | null
  category_id: number | null
  product_id: number | null
  personal: boolean
  owner_name: string | null
  starts_at: string | null
  ends_at: string | null
  description: string | null
  is_active: boolean
  currently_valid: boolean
  created_at: string | null
}

const typeLabel: Record<CouponRow['type'], string> = {
  percentage: 'نسبة',
  fixed: 'مبلغ ثابت',
  free_shipping: 'شحن مجاني',
}

const typeOptions = [
  { label: 'نسبة مئوية (٪)', value: 'percentage' },
  { label: 'مبلغ ثابت', value: 'fixed' },
  { label: 'شحن مجاني', value: 'free_shipping' },
]

const typeFilters = [
  { label: 'كل الأنواع', value: '' },
  ...typeOptions,
]

const activeFilters = [
  { label: 'الكل', value: '' },
  { label: 'نشِط', value: 'true' },
  { label: 'موقوف', value: 'false' },
]

const coupons = ref<CouponRow[]>([])
const meta = ref<PaginationMeta | null>(null)
const loading = ref(false)
const alert = ref('')
const alertType = ref<'success' | 'error'>('success')
const actingKey = ref('')

const filters = reactive({ search: '', type: '', active: '' })

const dialog = ref(false)
const editing = ref(false)
const editingId = ref<number | null>(null)
const saving = ref(false)
const submitError = ref('')
const fieldErrorsRaw = ref<Record<string, string[]>>({})

const form = reactive({
  code: '',
  type: 'percentage' as CouponRow['type'],
  value: 10 as number | null,
  min_subtotal: undefined as number | undefined,
  store_id: undefined as number | undefined,
  category_id: undefined as number | undefined,
  product_id: undefined as number | undefined,
  user_id: undefined as number | undefined,
  max_uses: undefined as number | undefined,
  uses_per_user: undefined as number | undefined,
  starts_at: '',
  ends_at: '',
  description: '',
  is_active: true,
})

function acting(id: number): boolean {
  return actingKey.value === String(id)
}

function formatMoney(minor: number): string {
  return formatPrice(minor / 1000, moneyCode)
}

function statusLabel(coupon: CouponRow): string {
  if (!coupon.is_active) return 'موقوف'
  if (!coupon.currently_valid) return 'خارج النافذة الزمنية'
  return 'فعال'
}

function fieldErrors(key: string): string[] | undefined {
  return fieldErrorsRaw.value[key]
}

/** قيمة النموذج إلى جسم الطلب: نسبة ٪ ← bps؛ مبلغ ← minor. */
function onTypeChange(): void {
  if (form.type === 'percentage' && (form.value == null || form.value <= 0)) form.value = 10
  if (form.type === 'fixed' && (form.value == null || form.value <= 0)) form.value = 5
  if (form.type === 'free_shipping') form.value = null
}

async function load(page = 1): Promise<void> {
  loading.value = true
  try {
    const params = new URLSearchParams({ page: String(page), per_page: '12' })
    if (filters.search.trim()) params.set('search', filters.search.trim())
    if (filters.type) params.set('type', filters.type)
    if (filters.active) params.set('active', filters.active)

    const res = await api<PaginatedEnvelope<CouponRow>>(
      `/api/v1/admin/coupons?${params.toString()}`,
    )
    coupons.value = res.data
    meta.value = res.meta?.pagination ?? null
  } catch (err) {
    alert.value = mapFetchError(err).message
    alertType.value = 'error'
  } finally {
    loading.value = false
  }
}

function openCreate(): void {
  editing.value = false
  editingId.value = null
  submitError.value = ''
  fieldErrorsRaw.value = {}
  Object.assign(form, {
    code: '',
    type: 'percentage',
    value: 10,
    min_subtotal: undefined,
    store_id: undefined,
    category_id: undefined,
    product_id: undefined,
    user_id: undefined,
    max_uses: undefined,
    uses_per_user: undefined,
    starts_at: '',
    ends_at: '',
    description: '',
    is_active: true,
  })
  dialog.value = true
}

function openEdit(coupon: CouponRow): void {
  editing.value = true
  editingId.value = coupon.id
  submitError.value = ''
  fieldErrorsRaw.value = {}
  Object.assign(form, {
    code: coupon.code,
    type: coupon.type,
    // الواجهة بالوحدة الرئيسية: bps ÷ 100 = نسبة ٪، minor ÷ 1000 = مبلغ.
    value: coupon.type === 'percentage'
      ? (coupon.value ?? 0) / 100
      : coupon.type === 'fixed'
        ? (coupon.value ?? 0) / 1000
        : null,
    min_subtotal: coupon.min_subtotal_minor > 0 ? coupon.min_subtotal_minor / 1000 : undefined,
    store_id: coupon.store_id ?? undefined,
    category_id: coupon.category_id ?? undefined,
    product_id: coupon.product_id ?? undefined,
    max_uses: coupon.max_uses ?? undefined,
    uses_per_user: coupon.uses_per_user ?? undefined,
    starts_at: coupon.starts_at ?? '',
    ends_at: coupon.ends_at ?? '',
    description: coupon.description ?? '',
    is_active: coupon.is_active,
  })
  dialog.value = true
}

async function submit(): Promise<void> {
  saving.value = true
  submitError.value = ''
  fieldErrorsRaw.value = {}

  const body: Record<string, unknown> = {
    code: form.code,
    type: form.type,
    value: form.type === 'percentage'
      ? Math.round((Number(form.value) || 0) * 100) // ٪ ← bps
      : form.type === 'fixed'
        ? Math.round((Number(form.value) || 0) * 1000) // مبلغ ← minor
        : 0,
  }

  if (form.min_subtotal != null && Number.isFinite(Number(form.min_subtotal))) {
    body.min_subtotal = Math.round((Number(form.min_subtotal) || 0) * 1000) / 1000
  }
  if (form.store_id != null) body.store_id = form.store_id
  if (form.category_id != null) body.category_id = form.category_id
  if (form.product_id != null) body.product_id = form.product_id
  if (form.user_id != null) body.user_id = form.user_id
  if (form.max_uses != null) body.max_uses = form.max_uses
  if (form.uses_per_user != null) body.uses_per_user = form.uses_per_user
  if (form.starts_at) body.starts_at = form.starts_at
  if (form.ends_at) body.ends_at = form.ends_at
  if (form.description.trim()) body.description = form.description.trim()

  try {
    if (editing.value && editingId.value != null) {
      await api(`/api/v1/admin/coupons/${editingId.value}`, { method: 'PUT', body })
      alert.value = 'حُدِّث الكوبون.'
    } else {
      await api('/api/v1/admin/coupons', { method: 'POST', body })
      alert.value = 'أُنشئ الكوبون.'
    }
    alertType.value = 'success'
    dialog.value = false
    await load(1)
  } catch (err) {
    const mapped = mapFetchError(err)
    if (mapped.code === 'validation_error' && Object.keys(mapped.details).length > 0) {
      fieldErrorsRaw.value = mapped.details
      submitError.value = 'تحقق من الحقول المعلَّمة.'
    } else {
      submitError.value = mapped.message
    }
  } finally {
    saving.value = false
  }
}

async function toggle(coupon: CouponRow): Promise<void> {
  actingKey.value = String(coupon.id)
  try {
    await api(`/api/v1/admin/coupons/${coupon.id}/toggle`, {
      method: 'POST',
      body: { is_active: !coupon.is_active },
    })
    alert.value = coupon.is_active ? 'أُوقف الكوبون.' : 'فُعِّل الكوبون.'
    alertType.value = 'success'
    await load(meta.value?.current_page ?? 1)
  } catch (err) {
    alert.value = mapFetchError(err).message
    alertType.value = 'error'
  } finally {
    actingKey.value = ''
  }
}

async function remove(coupon: CouponRow): Promise<void> {
  if (!confirm(`حذف الكوبون ${coupon.code} نهائيًا؟ ستبقى طلباته السابقة مرصودة بكوده.`)) return
  actingKey.value = String(coupon.id)
  try {
    await api(`/api/v1/admin/coupons/${coupon.id}`, { method: 'DELETE' })
    alert.value = 'حُذف الكوبون.'
    alertType.value = 'success'
    await load(meta.value?.current_page ?? 1)
  } catch (err) {
    alert.value = mapFetchError(err).message
    alertType.value = 'error'
  } finally {
    actingKey.value = ''
  }
}

onMounted(() => {
  load(1)
})
</script>

<style scoped>
.coupon-filter {
  width: 160px;
}
</style>
