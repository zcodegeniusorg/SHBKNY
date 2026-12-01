<template>
  <form novalidate @submit.prevent="submit">
    <BaseErrorState
      v-if="submitError"
      class="mb-6"
      title="تعذّر حفظ المنتج"
      :description="submitError"
    />

    <div class="d-flex flex-column ga-6">
      <!-- معلومات أساسية -->
      <BaseCard class="pa-6">
        <h3 class="text-h6 font-weight-bold mb-4 d-flex align-center gap-2">
          <VIcon size="20" color="primary">mdi-information-outline</VIcon>
          المعلومات الأساسية
        </h3>
        <VRow>
          <VCol cols="12" md="6">
            <BaseTextField v-model="form.name" label="اسم المنتج *" required :error-messages="fieldErrors('name')" />
          </VCol>
          <VCol cols="12" md="6">
            <BaseTextField v-model="form.slug" label="الرابط (slug) *" hint="أحرف لاتينية وشرطات فقط" :error-messages="fieldErrors('slug')" />
          </VCol>
          <VCol cols="12" md="6">
            <BaseTextField v-model="form.sku" label="SKU" :error-messages="fieldErrors('sku')" />
          </VCol>
          <VCol cols="12" md="6">
            <BaseTextField v-model="form.barcode" label="Barcode" :error-messages="fieldErrors('barcode')" />
          </VCol>
          <VCol cols="12" md="6">
            <BaseSelect
              v-model="form.brand_id"
              label="العلامة التجارية *"
              :items="brandOptions"
              item-title="name"
              item-value="id"
              :error-messages="fieldErrors('brand_id')"
            />
          </VCol>
          <VCol cols="12" md="6">
            <BaseSelect
              v-model="form.status"
              label="الحالة"
              :items="statusOptions"
              item-title="text"
              item-value="value"
            />
          </VCol>
          <VCol cols="12" md="6">
            <BaseSelect
              v-model="form.category_id"
              label="التصنيف الأساسي *"
              :items="categoryOptions"
              item-title="label"
              item-value="id"
              :error-messages="fieldErrors('category_id')"
            />
          </VCol>
          <VCol cols="12" md="6">
            <BaseSelect
              v-model="form.category_ids"
              label="تصنيفات إضافية"
              :items="categoryOptions"
              item-title="label"
              item-value="id"
              multiple
              clearable
              :error-messages="fieldErrors('category_ids')"
            />
          </VCol>
        </VRow>
      </BaseCard>

      <!-- التسعير والمخزون -->
      <BaseCard class="pa-6">
        <h3 class="text-h6 font-weight-bold mb-4 d-flex align-center gap-2">
          <VIcon size="20" color="primary">mdi-currency-usd</VIcon>
          التسعير والمخزون
        </h3>
        <VRow>
          <VCol cols="12" md="4">
            <BaseTextField v-model="form.price" label="السعر *" type="number" step="0.001" min="0" :error-messages="fieldErrors('price')" />
          </VCol>
          <VCol cols="12" md="4">
            <BaseTextField v-model="form.price_prev" label="السعر قبل الخصم" type="number" step="0.001" min="0" :error-messages="fieldErrors('price_prev')" />
            <BaseTextField v-model="form.cost_price" label="سعر التكلفة (سري، لحساب الربح)" type="number" step="0.001" min="0" :error-messages="fieldErrors('cost_price')" />
          </VCol>
          <VCol cols="12" md="4">
            <div class="text-body-2 text-slate-600 d-flex align-center h-100">
              <BaseBadge :label="`العملة: ${currencyCode}`" color="primary-soft" text-color="primary" />
            </div>
          </VCol>
          <VCol cols="12" md="4">
            <BaseTextField v-model.number="form.stock" label="المخزون" type="number" min="0" :error-messages="fieldErrors('stock')" />
          </VCol>
          <VCol cols="12" md="4">
            <BaseTextField v-model.number="form.stock_alert" label="حد التنبيه بالمخزون" type="number" min="0" :error-messages="fieldErrors('stock_alert')" />
          </VCol>
        </VRow>
      </BaseCard>

      <!-- الوصف -->
      <BaseCard class="pa-6">
        <h3 class="text-h6 font-weight-bold mb-4 d-flex align-center gap-2">
          <VIcon size="20" color="primary">mdi-text-box-outline</VIcon>
          الوصف
        </h3>
        <BaseTextField v-model="form.short_description" label="وصف مختصر" maxlength="500" :error-messages="fieldErrors('short_description')" />
        <BaseTextField
          v-model="form.full_description"
          label="الوصف الكامل"
          :multiline="true"
          maxlength="20000"
          class="mt-4"
          :error-messages="fieldErrors('full_description')"
        />
      </BaseCard>

      <!-- الشحن والمواصفات -->
      <BaseCard class="pa-6">
        <h3 class="text-h6 font-weight-bold mb-4 d-flex align-center gap-2">
          <VIcon size="20" color="primary">mdi-truck-outline</VIcon>
          الشحن والمواصفات
        </h3>
        <VRow>
          <VCol cols="6" md="2">
            <BaseTextField v-model.number="form.weight_grams" label="الوزن (غم)" type="number" min="0" />
          </VCol>
          <VCol cols="6" md="3">
            <BaseTextField v-model.number="form.length_cm" label="الطول (سم)" type="number" min="0" />
          </VCol>
          <VCol cols="6" md="3">
            <BaseTextField v-model.number="form.width_cm" label="العرض (سم)" type="number" min="0" />
          </VCol>
          <VCol cols="6" md="3">
            <BaseTextField v-model.number="form.height_cm" label="الارتفاع (سم)" type="number" min="0" />
          </VCol>
          <VCol cols="6" md="3">
            <BaseTextField v-model.number="form.lead_time_days" label="مدة التجهيز (أيام)" type="number" min="0" max="365" />
          </VCol>
          <VCol cols="12" md="9">
            <BaseTextField v-model="form.warranty" label="الضمان" :multiline="true" />
          </VCol>
          <VCol cols="12">
            <BaseTextField
              v-model="form.shipping_info"
              label="معلومات الشحن (JSON اختياري)"
              :multiline="true"
              hint='مثال: {"free_over":"50.000","note":"شحن سريع"}'
            />
          </VCol>
        </VRow>
      </BaseCard>

      <!-- SEO -->
      <BaseCard class="pa-6">
        <h3 class="text-h6 font-weight-bold mb-4 d-flex align-center gap-2">
          <VIcon size="20" color="primary">mdi-magnify-scan</VIcon>
          تحسين محركات البحث (SEO)
        </h3>
        <BaseTextField v-model="seoJson" class="mb-2" label="بيانات SEO (JSON اختياري)" :multiline="true" hint='مثال: {"meta_title":"...","meta_description":"..."}' />
        <p class="text-caption text-slate-500 mb-0">
          يمكنك ترك الحقل فارغًا وسيُشتق العنوان والوصف تلقائيًا من بيانات المنتج.
        </p>
      </BaseCard>

      <!-- الوسائط -->
      <BaseCard class="pa-6">
        <h3 class="text-h6 font-weight-bold mb-4 d-flex align-center gap-2">
          <VIcon size="20" color="primary">mdi-image-multiple-outline</VIcon>
          الصور والفيديو
        </h3>
        <VRow>
          <VCol cols="12" md="6">
            <div class="text-subtitle-2 font-weight-bold mb-2">الصورة الرئيسية</div>
            <VFileInput
              v-model="mainImageFiles"
              accept="image/*"
              prepend-icon="mdi-image-outline"
              label="اختر صورة رئيسية"
              density="comfortable"
              variant="outlined"
              hide-details
              :error-messages="fieldErrors('main_image')"
            />
          </VCol>
          <VCol cols="12" md="6">
            <div class="text-subtitle-2 font-weight-bold mb-2">صور إضافية</div>
            <VFileInput
              v-model="imageFiles"
              accept="image/*"
              multiple
              prepend-icon="mdi-image-multiple-outline"
              label="اختر صورًا (بترتيب اختياري)"
              density="comfortable"
              variant="outlined"
              hide-details
              :error-messages="prefixFieldErrors('images')"
            />
          </VCol>
          <VCol cols="12">
            <div class="text-subtitle-2 font-weight-bold mb-2">روابط فيديو</div>
            <div v-for="(video, i) in form.videos" :key="i" class="d-flex align-center gap-2 mb-2">
              <BaseTextField v-model="video.url" label="رابط الفيديو (YouTube/MP4)" class="flex-grow-1" hide-details />
              <VBtn icon variant="text" color="error" @click="form.videos.splice(i, 1)">
                <VIcon>mdi-delete-outline</VIcon>
              </VBtn>
            </div>
            <BaseButton size="small" variant="outline" color="primary" :prepend-icon="'mdi-plus'" @click="form.videos.push({ url: '' })">
              إضافة فيديو
            </BaseButton>
          </VCol>
        </VRow>
      </BaseCard>

      <!-- باني التراكيب -->
      <BaseCard class="pa-6">
        <h3 class="text-h6 font-weight-bold mb-1 d-flex align-center gap-2">
          <VIcon size="20" color="primary">mdi-tune-variant</VIcon>
          التراكيب (Variants)
        </h3>
        <p class="text-body-2 text-slate-600 mb-4">أضف تركيبات خاصة مثل (الحجم/اللون) مع أسعار ومخزون مستقل لكل منها.</p>

        <VAlert
          v-if="submitError"
          :text="`${submitError}. يمكنك إزالة التراكيب أثناء التحرير ثم إعادة حفظها.`"
          type="warning"
          variant="tonal"
          class="mb-4"
          border
        />

        <div v-for="(variant, vi) in form.variants" :key="vi" class="border rounded-lg pa-4 mb-4">
          <div class="d-flex align-center justify-space-between mb-3">
            <div class="font-weight-bold">تركيبة #{{ vi + 1 }}</div>
            <VBtn icon variant="text" color="error" size="small" @click="form.variants.splice(vi, 1)">
              <VIcon>mdi-delete-outline</VIcon>
            </VBtn>
          </div>

          <div v-for="(attr, ai) in variant.attributeKeys" :key="ai" class="d-flex align-center gap-2 mb-2">
            <BaseTextField v-model="attr.key" label="الخاصية (مثل: الحجم)" class="flex-grow-1" style="max-width: 48%;" hide-details />
            <BaseTextField v-model="attr.value" label="القيمة (مثل: M)" class="flex-grow-1" hide-details @blur="updateAttrValue(vi, ai)" />
            <VBtn icon variant="text" color="error" size="small" @click="removeAttr(vi, ai)">
              <VIcon size="18">mdi-close</VIcon>
            </VBtn>
          </div>
          <BaseButton size="small" variant="outline" color="primary" :prepend-icon="'mdi-plus'" class="mb-3" @click="addAttr(vi)">
            إضافة خاصية
          </BaseButton>

          <VRow>
            <VCol cols="6" md="3">
              <BaseTextField v-model="variant.price" label="السعر" type="number" step="0.001" min="0" hide-details />
            </VCol>
            <VCol cols="6" md="3">
              <BaseTextField v-model="variant.price_prev" label="السعر قبل الخصم" type="number" step="0.001" min="0" hide-details />
            </VCol>
            <VCol cols="6" md="3">
              <BaseTextField v-model.number="variant.stock" label="المخزون" type="number" min="0" hide-details />
            </VCol>
            <VCol cols="6" md="3">
              <BaseTextField v-model.number="variant.stock_alert" label="حد التنبيه" type="number" min="0" hide-details />
            </VCol>
          </VRow>
        </div>

        <BaseButton variant="outline" color="primary" :prepend-icon="'mdi-plus'" @click="addVariant">
          إضافة تركيبة
        </BaseButton>
      </BaseCard>

      <!-- إجراءات -->
      <div class="d-flex gap-3 justify-end">
        <BaseButton label="إلغاء" variant="outline" color="slate" @click="$emit('cancel')" />
        <BaseButton
          :label="submitLabel"
          color="primary"
          :loading="submitting"
          :disabled="submitting"
          type="submit"
          prepend-icon="mdi-content-save-outline"
          min-height="44"
        />
      </div>
    </div>
  </form>
</template>

<script setup lang="ts">
import { api, mapFetchError } from '~/utils/http'
import type { Product, ProductVariant } from '~/types/products'
import type { CategoryNode } from '~/types/catalog'
import type { StoreBrand } from '~/types/store-content'
import type { PaginatedEnvelope } from '~/types/admin'
import type { ApiEnvelope } from '~/types/auth'

type VariantDraft = {
  id: number | null
  attributes: Record<string, string>
  attributeKeys: Array<{ key: string; value: string }>
  price: string
  price_prev: string
  stock: number
  stock_alert: number
  is_active: boolean
}

const props = withDefaults(defineProps<{ product?: Product | null }>(), { product: null })

const emit = defineEmits<{ saved: [product: Product]; cancel: [] }>()

const submitLabel = computed(() => (props.product ? 'حفظ التعديلات' : 'إنشاء المنتج'))
  const currencyCode = 'KWD'
const submitting = ref(false)
const submitError = ref('')
const fieldErrorsRaw = ref<Record<string, string[]>>({})
const seoJson = ref('')
const mainImageFiles = ref<File | null>(null)
const imageFiles = ref<File[]>([])
const categories = ref<CategoryNode[]>([])
const brands = ref<StoreBrand[]>([])

const brandOptions = computed(() => brands.value.map((b) => ({ id: b.id, name: b.name })))

const statusOptions = [
  { text: 'مسودة', value: 'draft' },
  { text: 'نشط', value: 'active' },
  { text: 'مؤقت', value: 'paused' },
]

const form = reactive({
  name: '',
  slug: '',
  sku: '',
  barcode: '',
  status: 'draft' as string,
  brand_id: null as number | null,
  category_id: null as number | null,
  price: '',
  price_prev: '',
  cost_price: '',
  stock: 0,
  stock_alert: 0,
  category_ids: [] as number[],
  short_description: '',
  full_description: '',
  weight_grams: null as number | null,
  length_cm: null as number | null,
  width_cm: null as number | null,
  height_cm: null as number | null,
  warranty: '',
  lead_time_days: 1,
  shipping_info: '',
  videos: [] as Array<{ url: string }>,
  variants: [] as VariantDraft[],
})

const categoryOptions = computed(() => {
  const flat: Array<{ id: number; label: string }> = []
  const walk = (nodes: CategoryNode[], prefix: string): void => {
    for (const node of nodes) {
      flat.push({ id: node.id, label: `${prefix}${node.name}` })
      if (node.children?.length) walk(node.children, `${prefix}${node.name} / `)
    }
  }
  walk(categories.value, '')
  return flat
})

function addVariant(): void {
  form.variants.push({
    id: null,
    attributes: {},
    attributeKeys: [{ key: '', value: '' }],
    price: form.price,
    price_prev: form.price_prev,
    stock: form.stock,
    stock_alert: form.stock_alert,
    is_active: true,
  })
}

function addAttr(vi: number): void {
  const variant = form.variants[vi]
  if (!variant) return
  variant.attributeKeys.push({ key: '', value: '' })
}

function removeAttr(vi: number, ai: number): void {
  const variant = form.variants[vi]
  if (!variant) return
  variant.attributeKeys.splice(ai, 1)
  updateAttrValue(vi, ai)
}

function updateAttrValue(vi: number, _ai: number): void {
  const variant = form.variants[vi]
  if (!variant) return
  const attributes: Record<string, string> = {}
  for (const attr of variant.attributeKeys) {
    if (attr.key.trim() && attr.value.trim()) {
      attributes[attr.key.trim()] = attr.value.trim()
    }
  }
  variant.attributes = attributes
}

function fieldErrors(field: string): string[] {
  return fieldErrorsRaw.value[field] ?? []
}

function prefixFieldErrors(prefix: string): string[] {
  return Object.entries(fieldErrorsRaw.value)
    .filter(([key]) => key === prefix || key.startsWith(`${prefix}.`))
    .flatMap(([, messages]) => messages)
}

function parseJsonOrNull(text: string, field: string): unknown {
  if (!text.trim()) return null
  try {
    return JSON.parse(text)
  } catch {
    submitError.value = `حقل ${field}: نص JSON غير صالح.`
    return '__INVALID__'
  }
}

function buildPayload(): { body: FormData | Record<string, unknown> } {
  const payload: Record<string, unknown> = {
    name: form.name,
    slug: form.slug,
    sku: form.sku || null,
    barcode: form.barcode || null,
    status: form.status,
    brand_id: form.brand_id,
    category_id: form.category_id,
    price: form.price,
    price_prev: form.price_prev || null,
    cost_price: form.cost_price || null,
    stock: form.stock,
    stock_alert: form.stock_alert,
    category_ids: form.category_ids,
    short_description: form.short_description || null,
    full_description: form.full_description || null,
    weight_grams: form.weight_grams,
    length_cm: form.length_cm,
    width_cm: form.width_cm,
    height_cm: form.height_cm,
    warranty: form.warranty || null,
    lead_time_days: form.lead_time_days,
    shipping_info: parseJsonOrNull(form.shipping_info, 'معلومات الشحن'),
    videos: form.videos.filter((v) => v.url.trim()).map((v) => ({ url: v.url.trim() })),
  }

  const variants = form.variants.map((v) => ({
    attributes: v.attributes,
    sku: null,
    barcode: null,
    price: v.price,
    price_prev: v.price_prev || null,
    stock: v.stock,
    stock_alert: v.stock_alert,
    is_active: v.is_active,
  }))
  if (variants.length) payload.variants = variants

  const seo = parseJsonOrNull(seoJson.value, 'SEO')
  if (seo !== null && seo !== '__INVALID__') payload.seo = seo

  if (seo === '__INVALID__' || payload.shipping_info === '__INVALID__') {
    return { body: {} }
  }

  const hasFiles = mainImageFiles.value instanceof File || imageFiles.value.length > 0

  if (hasFiles) {
    const fd = new FormData()
    const append = (key: string, value: unknown): void => {
      if (value === null || value === undefined) return
      if (value instanceof File) {
        fd.append(key, value)
      } else if (Array.isArray(value)) {
        value.forEach((item, index) => append(`${key}[${index}]`, item))
      } else if (typeof value === 'object') {
        Object.entries(value as Record<string, unknown>).forEach(([k, v]) => append(`${key}[${k}]`, v))
      } else {
        fd.append(key, typeof value === 'boolean' ? (value ? '1' : '0') : String(value))
      }
    }
    for (const [key, value] of Object.entries(payload)) append(key, value)
    append('main_image', mainImageFiles.value)
    for (const file of imageFiles.value) fd.append('images[]', file)
    return { body: fd }
  }

  return { body: payload }
}

function seedFromProduct(product: Product): void {
  form.name = product.name
  form.slug = product.slug
  form.sku = product.sku ?? ''
  form.barcode = product.barcode ?? ''
  form.status = product.status
  form.brand_id = product.brand_id
  form.category_id = product.category_id
  form.price = product.price
  form.price_prev = product.price_prev ?? ''
  form.cost_price = (product as any).cost_price ?? ''
  form.stock = product.stock
  form.stock_alert = product.stock_alert
  form.category_ids = (product.categories ?? []).map((c) => c.id)
  form.short_description = product.short_description ?? ''
  form.full_description = product.full_description ?? ''
  form.weight_grams = product.weight_grams ?? null
  form.length_cm = product.dimensions?.length_cm ?? null
  form.width_cm = product.dimensions?.width_cm ?? null
  form.height_cm = product.dimensions?.height_cm ?? null
  form.warranty = product.warranty ?? ''
  form.lead_time_days = product.lead_time_days
  form.shipping_info = product.shipping_info ? JSON.stringify(product.shipping_info, null, 2) : ''
  form.videos = (product.videos ?? []).map((v) => ({ url: v.url }))
  if (product.seo) {
    seoJson.value = JSON.stringify(product.seo, null, 2)
  }
  form.variants = (product.variants ?? []).map((v) => ({
    id: v.id,
    attributes: { ...(v.attributes ?? {}) },
    attributeKeys: Object.entries(v.attributes ?? {}).map(([key, value]) => ({ key, value })),
    price: v.price,
    price_prev: v.price_prev ?? '',
    stock: v.stock,
    stock_alert: v.stock_alert,
    is_active: v.is_active,
  }))
}

async function submit(): Promise<void> {
  submitError.value = ''
  fieldErrorsRaw.value = {}

  if (!form.name.trim()) {
    submitError.value = 'اسم المنتج مطلوب.'
    return
  }
  if (!form.brand_id) {
    submitError.value = 'العلامة التجارية مطلوبة.'
    return
  }
  if (!form.category_id) {
    submitError.value = 'التصنيف الأساسي مطلوب.'
    return
  }
  if (!form.price) {
    submitError.value = 'السعر مطلوب.'
    return
  }

  const { body } = buildPayload()

  const isEmptyBody = !(body instanceof FormData) && Object.keys(body).length === 0
  if (isEmptyBody) return

  submitting.value = true
  try {
    const path = props.product
      ? `/api/v1/account/store/products/${props.product.id}`
      : '/api/v1/account/store/products'
    let method = props.product ? 'PUT' : 'POST'

    // Laravel/PHP لا يفك multipart/form-data إلا مع ميثود POST؛ عند وجود ملفات
    // نرسل POST مع _method=PUT كي يُصدَّر التحديث وتمر الملفات.
    if (body instanceof FormData && props.product) {
      body.append('_method', 'PUT')
      method = 'POST'
    }

    const res = await api<{ data: Product }>(path, { method, body })
    emit('saved', res.data)
  } catch (err) {
    const mapped = mapFetchError(err)
    fieldErrorsRaw.value = mapped.details
    const keys = Object.keys(mapped.details)
    submitError.value = keys.length
      ? `تحقق من الحقول المميزة بالأحمر (${keys.join('، ')}).`
      : mapped.message
  } finally {
    submitting.value = false
  }
}

async function loadCategories(): Promise<void> {
  try {
    const res = await api<ApiEnvelope<CategoryNode[]>>('/api/v1/categories')
    categories.value = res.data
  } catch {
    categories.value = []
  }
}

async function loadBrands(): Promise<void> {
  try {
    const res = await api<PaginatedEnvelope<StoreBrand>>('/api/v1/account/store/brands?per_page=100')
    brands.value = res.data
  } catch {
    brands.value = []
  }
}

onMounted(() => {
  if (props.product) seedFromProduct(props.product)
  void loadCategories()
  void loadBrands()
})
</script>