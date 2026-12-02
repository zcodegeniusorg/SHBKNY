<template>
  <div>
    <AdminPageHeader
      title="الباقات والاشتراكات"
      subtitle="تعريفات باقات المتاجر: الأسعار والمِدد والميزات كلها من قاعدة البيانات — لا قيم ثابتة في الكود."
      icon="mdi-palette-swatch"
      color="primary"
    />

    <BaseAlert
      v-if="!canView"
      type="warning"
      title="وصول محدود"
      text="صلاحياتك لا تسمح بعرض الباقات. تواصل مع مدير النظام."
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
        <span class="text-body-2 text-slate-600">العملة المعروضة: {{ currency }}</span>
        <VSpacer />
        <VSwitch
          v-model="onlyActive"
          label="النشطة فقط"
          hide-details
          color="primary"
          class="me-2"
          @update:model-value="load"
        />
        <BaseButton v-if="canManage" label="إضافة باقة" color="primary" prepend-icon="mdi-plus" @click="openCreate" />
      </div>

      <BaseSkeleton v-if="loading && !rows.length" type="card" :lines="5" />
      <BaseErrorState
        v-else-if="error && !rows.length"
        title="تعذّر تحميل الباقات"
        :description="error"
        @retry="load"
      />
      <BaseEmptyState
        v-else-if="!rows.length"
        icon="mdi-palette-swatch"
        :title="onlyActive ? 'لا توجد باقات نشطة' : 'لا توجد باقات بعد'"
        text="أضف أول باقة ليتمكن المتاجر من الاشتراك."
      />

      <div v-else>
        <BaseCard class="mb-4 overflow-hidden">
          <VTable>
            <thead>
              <tr>
                <th class="text-right">الباقة</th>
                <th class="text-right">السعر</th>
                <th class="text-right">المدة</th>
                <th class="text-right">الميزات</th>
                <th class="text-right">الترتيب</th>
                <th class="text-right">الحالة</th>
                <th class="text-left text-nowrap" style="width: 1%;">إجراءات</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in rows" :key="row.id">
                <td>
                  <div class="font-weight-bold text-ink">{{ row.name }}</div>
                  <div class="text-caption text-slate-500" dir="ltr">{{ row.slug }}</div>
                </td>
                <td class="font-weight-bold text-primary">{{ row.price === 0 ? 'مجانية' : row.price }}</td>
                <td class="text-body-2">{{ row.duration_days }} يومًا</td>
                <td>
                  <div class="d-flex flex-wrap gap-1">
                    <BaseBadge
                      v-for="feature in row.features"
                      :key="feature.key"
                      :label="feature.enabled ? `${feature.label}${feature.limit ?? ''}` : '—'"
                      :color="feature.enabled ? 'primary' : 'info'"
                      text-color="on-primary"
                      size="small"
                    />
                  </div>
                </td>
                <td class="text-body-2">{{ row.sort_order }}</td>
                <td>
                  <BaseBadge
                    :label="row.is_active ? 'نشطة' : 'معطّلة'"
                    :color="row.is_active ? 'success' : 'info'"
                    text-color="on-primary"
                    size="small"
                  />
                </td>
                <td class="text-left">
                  <div class="d-flex align-center justify-end gx-1 text-nowrap">
                    <VBtn v-if="canManage" variant="tonal" size="small" prepend-icon="mdi-pencil-outline" @click="openEdit(row)">
                      تحرير
                    </VBtn>
                    <VBtn
                      v-if="canManage"
                      color="error"
                      variant="tonal"
                      size="small"
                      prepend-icon="mdi-delete-outline"
                      :loading="acting === row.id"
                      @click="remove(row)"
                    >
                      حذف
                    </VBtn>
                  </div>
                </td>
              </tr>
            </tbody>
          </VTable>
        </BaseCard>

        <div v-if="page < totalPage" class="d-flex justify-end">
          <BaseButton label="التالي" variant="outline" color="primary" @click="page += 1; load()" />
        </div>
      </div>

      <!-- Create / Edit Dialog -->
      <BaseDialog v-model="dialog" :max-width="640" :title="editing ? 'تحرير الباقة' : 'إضافة باقة جديدة'">
        <template #default>
          <div class="pa-2">
            <BaseTextField v-model="form.name" label="اسم الباقة *" required class="mb-4" :error-messages="fieldErrors('name')" />
            <div class="d-flex gap-4">
              <BaseTextField
                v-model="form.slug"
                label="الرابط (slug) *"
                placeholder="pro"
                dir="ltr"
                required
                class="flex-grow-1 mb-4"
                :error-messages="fieldErrors('slug')"
              />
              <BaseTextField
                v-model.number="form.sort_order"
                label="الترتيب"
                type="number"
                min="0"
                style="max-width: 130px;"
                class="mb-4"
                :error-messages="fieldErrors('sort_order')"
              />
            </div>
            <BaseTextField
              v-model.number="form.price"
              label="السعر (للشهر-الدورة، بالعملة الرئيسية) *"
              type="number"
              min="0"
              step="0.01"
              required
              class="mb-4"
              :error-messages="fieldErrors('price')"
            />
            <BaseTextField
              v-model.number="form.duration_days"
              label="المدة (بالأيام) *"
              type="number"
              min="1"
              required
              class="mb-4"
              :error-messages="fieldErrors('duration_days')"
            />
            <BaseTextField
              v-model="form.commission_percent"
              label="عمولة المنصة لهذه الباقة % (اتركه فارغًا للعمولة الافتراضية)"
              type="number"
              min="0"
              max="50"
              step="0.01"
              class="mb-4"
              :error-messages="fieldErrors('commission_bps')"
            />
            <VTextarea
              v-model="form.description"
              label="الوصف (اختياري)"
              rows="2"
              counter="2000"
              variant="outlined"
              density="comfortable"
              class="mb-4"
              :error-messages="fieldErrors('description')"
            />
            <VSwitch v-model="form.is_active" color="success" label="نشطة ومتاحة للاشتراك" hide-details class="mb-4" />

            <div class="d-flex align-center justify-space-between mb-2">
              <div class="font-weight-bold text-ink">الميزات والحدود</div>
              <VBtn variant="text" size="small" color="primary" prepend-icon="mdi-plus" @click="addFeature">
                إضافة ميزة
              </VBtn>
            </div>
            <div v-if="!features.length" class="text-caption text-slate-500 mb-2">لا ميزات مضافة. الميزة المفتوحة بلا حد تعني «غير محدودة».</div>
            <div v-for="(feature, i) in features" :key="i" class="d-flex gap-2 align-center mb-2 flex-wrap">
              <BaseTextField v-model="feature.key" label="المفتاح" dir="ltr" placeholder="products" hide-details class="flex-grow-1" style="min-width: 140px;" />
              <BaseTextField v-model="feature.label" label="الوصف" placeholder="عدد المنتجات" hide-details class="flex-grow-1" style="min-width: 160px;" />
              <BaseTextField
                v-model.number="feature.limit"
                label="الحد"
                type="number"
                min="0"
                placeholder="∞"
                hide-details
                style="max-width: 110px;"
              />
              <VCheckbox v-model="feature.enabled" label="" density="compact" hide-details class="mt-0 ma-0" />
              <VBtn icon="mdi-close" size="small" variant="text" color="error" @click="removeFeature(i)" />
            </div>
            <p v-if="submitError" class="text-error text-body-2 mt-3 mb-0">{{ submitError }}</p>
          </div>
        </template>
        <template #actions="{ close }">
          <BaseButton :label="editing ? 'حفظ التعديلات' : 'إضافة الباقة'" color="primary" :loading="saving" @click="submit" />
          <BaseButton label="إلغاء" variant="outline" color="info" @click="close" />
        </template>
      </BaseDialog>
    </template>
  </div>
</template>

<script setup lang="ts">
import { api, mapFetchError } from '~/utils/http'
import { useAdmin } from '~/composables/useAdmin'

definePageMeta({ layout: 'admin', middleware: ['admin'] })

useHead({ title: 'الباقات — الإدارة' })

const { can } = useAdmin()
const canView = computed(() => can('packages.view'))
const canManage = computed(() => can('packages.manage'))

interface PkgFeature {
  key: string
  label: string
  enabled: boolean
  limit: number | null
}

interface Pkg {
  id: number
  name: string
  slug: string
  description: string | null
  price_minor: number
  price: number | string
  currency: string
  duration_days: number
  is_active: boolean
  sort_order: number
  commission_bps?: number | null
  features: PkgFeature[]
}

const loading = ref(true)
const error = ref('')
const alert = ref('')
const alertType = ref<'success' | 'error'>('success')
const acting = ref<number | null>(null)
const onlyActive = ref(false)
const page = ref(1)
const totalPage = ref(1)
const currency = ref('EGP')
const rows = ref<Pkg[]>([])

const dialog = ref(false)
const saving = ref(false)
const editing = ref<Pkg | null>(null)
const submitError = ref('')
const fieldErrorsRaw = ref<Record<string, string[]>>({})

interface FeatureForm {
  key: string
  label: string
  enabled: boolean
  limit: number
}

const form = reactive({
  name: '',
  slug: '',
  description: '',
  price: 0,
  duration_days: 365,
  is_active: true,
  sort_order: 0,
  commission_percent: '' as string | number,
})
const features = ref<FeatureForm[]>([])

function setAlert(message: string, type: 'success' | 'error'): void {
  alert.value = message
  alertType.value = type
}

async function load(): Promise<void> {
  loading.value = true
  error.value = ''
  try {
    const params = new URLSearchParams({ per_page: '20', page: String(page.value) })
    if (onlyActive.value) params.set('active', '1')
    const res = await api<{ data: Pkg[]; meta: { current_page: number; last_page: number } }>(
      `/api/v1/admin/packages?${params.toString()}`,
    )
    rows.value = res.data ?? []
    page.value = res.meta?.current_page ?? page.value
    totalPage.value = res.meta?.last_page ?? 1
    if (rows.value[0]) currency.value = rows.value[0].currency
  } catch (err) {
    error.value = mapFetchError(err).message
  } finally {
    loading.value = false
  }
}

function openCreate(): void {
  editing.value = null
  form.name = ''
  form.slug = ''
  form.description = ''
  form.price = 0
  form.duration_days = 365
  form.is_active = true
  form.sort_order = (rows.value.length + 1) * 10
  form.commission_percent = ''
  features.value = []
  submitError.value = ''
  fieldErrorsRaw.value = {}
  dialog.value = true
}

function openEdit(row: Pkg): void {
  editing.value = row
  form.name = row.name
  form.slug = row.slug
  form.description = row.description ?? ''
  form.price = Number(row.price)
  form.duration_days = row.duration_days
  form.is_active = row.is_active
  form.sort_order = row.sort_order
  form.commission_percent = row.commission_bps == null ? '' : row.commission_bps / 100
  features.value = row.features.map((f) => ({ ...f, limit: f.limit ?? 0 }))
  submitError.value = ''
  fieldErrorsRaw.value = {}
  dialog.value = true
}

function fieldErrors(key: string): string[] | undefined {
  return fieldErrorsRaw.value[key]
}

function addFeature(): void {
  features.value.push({ key: '', label: '', enabled: true, limit: 0 })
}

function removeFeature(index: number): void {
  features.value.splice(index, 1)
}

async function submit(): Promise<void> {
  submitError.value = ''
  fieldErrorsRaw.value = {}

  if (!form.name.trim()) {
    submitError.value = 'اسم الباقة مطلوب.'
    return
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(form.slug.trim())) {
    submitError.value = 'الرابط يجب أن يكون أحرفًا لاتينية صغيرة وأرقام وشواشر فقط (مثل pro).'
    return
  }
  if (!Number.isFinite(form.price) || form.price < 0) {
    submitError.value = 'السعر يجب أن يكون رقمًا موجبًا أو صفرًا (للباقة المجانية).'
    return
  }
  if (!Number.isInteger(form.duration_days) || form.duration_days < 1) {
    submitError.value = 'المدة يجب أن تكون يومًا واحدًا فأكثر.'
    return
  }

  const invalidFeature = features.value.some(
    (f) => !f.key.trim() || !f.label.trim(),
  )
  if (invalidFeature) {
    submitError.value = 'كل ميزة تحتاج مفتاحًا ووصفًا بالعربية.'
    return
  }

  saving.value = true
  try {
    const body = {
      name: form.name.trim(),
      slug: form.slug.trim(),
      description: form.description.trim() || null,
      price_minor: Math.round(Number(form.price) * 100),
      duration_days: form.duration_days,
      is_active: form.is_active,
      sort_order: Number(form.sort_order) || 0,
      commission_bps: form.commission_percent === '' || form.commission_percent == null ? null : Math.round(Number(form.commission_percent) * 100),
      features: features.value.map((f) => ({
        key: f.key.trim(),
        label: f.label.trim(),
        enabled: f.enabled,
        limit_value:
          !f.limit || Number.isNaN(Number(f.limit)) ? null : Number(f.limit),
      })),
    }

    if (editing.value) {
      await api(`/api/v1/admin/packages/${editing.value.id}`, { method: 'PUT', body })
      setAlert(`تم تحديث الباقة «${body.name}».`, 'success')
    } else {
      await api('/api/v1/admin/packages', { method: 'POST', body })
      setAlert(`تمت إضافة الباقة «${body.name}».`, 'success')
    }

    dialog.value = false
    void load()
  } catch (err) {
    const mapped = mapFetchError(err)
    fieldErrorsRaw.value = mapped.details
    const keys = Object.keys(mapped.details)
    submitError.value = keys.length
      ? `تحقق من الحقول المميزة بالأحمر (${keys.join('، ')}).`
      : mapped.message
  } finally {
    saving.value = false
  }
}

async function remove(row: Pkg): Promise<void> {
  if (!confirm(`حذف الباقة «${row.name}»؟ لا يُحذف ما له اشتراكات.`)) return
  acting.value = row.id
  try {
    await api(`/api/v1/admin/packages/${row.id}`, { method: 'DELETE' })
    setAlert(`تم حذف الباقة «${row.name}».`, 'success')
    void load()
  } catch (err) {
    setAlert(mapFetchError(err).message, 'error')
  } finally {
    acting.value = null
  }
}

onMounted(() => {
  void load()
})
</script>
