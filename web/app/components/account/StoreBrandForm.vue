<template>
  <BaseCard class="pa-6">
    <BaseAlert
      v-if="submitError"
      :model-value="!!submitError"
      type="error"
      title="تعذّر حفظ العلامة التجارية"
      :text="submitError"
      class="mb-4"
      dismissible
      @update:model-value="submitError = ''"
    />

    <BaseTextField
      v-model="form.name"
      label="اسم العلامة التجارية *"
      placeholder="مثال: أكور، سامسونغ، أو اسم علامتك الخاصة"
      required
      class="mb-4"
      :error-messages="fieldErrors('name')"
    />

    <BaseSelect
      v-model="form.category_id"
      label="التصنيف *"
      :items="categoryOptions"
      item-title="label"
      item-value="id"
      required
      class="mb-4"
      :error-messages="fieldErrors('category_id')"
    />

    <div class="text-subtitle-2 font-weight-bold mb-2">شعار العلامة (اختياري)</div>
    <div v-if="brand?.logo_url" class="mb-2">
      <VImg :src="brand.logo_url" height="100" contain class="rounded" />
    </div>
    <VFileInput
      v-model="logoFile"
      accept="image/*"
      prepend-icon="mdi-image-outline"
      label="اختر شعارًا (jpeg/png/webp حتى 5MB)"
      density="comfortable"
      variant="outlined"
      hide-details
      class="mb-6"
      :error-messages="fieldErrors('logo')"
    />

    <VSwitch
      v-model="form.is_active"
      color="success"
      label="إظهار العلامة في المنصة وصفحة المتجر"
      hide-details
      class="mb-6"
    />

    <div class="d-flex gap-3">
      <BaseButton
        label="حفظ العلامة التجارية"
        color="primary"
        prepend-icon="mdi-content-save-outline"
        :loading="submitting"
        min-height="44"
        @click="submit"
      />
      <BaseButton
        label="إلغاء"
        variant="outline"
        color="info"
        min-height="44"
        @click="emit('cancel')"
      />
    </div>
  </BaseCard>
</template>

<script setup lang="ts">
import { api, mapFetchError } from '~/utils/http'
import type { CategoryNode } from '~/types/catalog'
import type { ApiEnvelope } from '~/types/auth'
import type { StoreBrand } from '~/types/store-content'

const props = defineProps<{
  brand?: StoreBrand | null
}>()

const emit = defineEmits<{
  saved: [brand: StoreBrand]
  cancel: []
}>()

const form = reactive({
  name: '',
  category_id: null as number | null,
  is_active: true,
})

const categories = ref<CategoryNode[]>([])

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

const logoFile = ref<File | null>(null)

const submitting = ref(false)
const submitError = ref('')
const fieldErrorsRaw = ref<Record<string, string[]>>({})

function fieldErrors(key: string): string[] | undefined {
  return fieldErrorsRaw.value[key]
}

function seed(brand: StoreBrand): void {
  form.name = brand.name
  form.category_id = brand.category_id
  form.is_active = brand.is_active
}

function buildPayload(): FormData | Record<string, unknown> {
  const hasLogo = logoFile.value instanceof File

  const payload: Record<string, unknown> = {
    name: form.name.trim(),
    category_id: form.category_id,
    is_active: form.is_active,
  }

  if (!hasLogo) return payload

  const fd = new FormData()
  fd.append('name', payload.name as string)
  fd.append('category_id', String(payload.category_id))
  fd.append('is_active', payload.is_active ? '1' : '0')
  if (logoFile.value) fd.append('logo', logoFile.value)
  return fd
}

async function submit(): Promise<void> {
  submitError.value = ''
  fieldErrorsRaw.value = {}

  if (!form.name.trim()) {
    submitError.value = 'اسم العلامة التجارية مطلوب.'
    return
  }
  if (!form.category_id) {
    submitError.value = 'التصنيف مطلوب.'
    return
  }

  const body = buildPayload()

  submitting.value = true
  try {
    const path = props.brand
      ? `/api/v1/account/store/brands/${props.brand.id}`
      : '/api/v1/account/store/brands'
    let method = props.brand ? 'PUT' : 'POST'

    if (body instanceof FormData && props.brand) {
      body.append('_method', 'PUT')
      method = 'POST'
    }

    const res = await api<{ data: StoreBrand }>(path, { method, body })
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

if (props.brand) seed(props.brand)

onMounted(async () => {
  try {
    const res = await api<ApiEnvelope<CategoryNode[]>>('/api/v1/categories')
    categories.value = res.data
  } catch {
    categories.value = []
  }
})
</script>