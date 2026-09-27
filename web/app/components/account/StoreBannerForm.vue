<template>
  <BaseCard class="pa-6">
    <BaseAlert
      v-if="submitError"
      :model-value="!!submitError"
      type="error"
      title="تعذّر حفظ البانر"
      :text="submitError"
      class="mb-4"
      dismissible
      @update:model-value="submitError = ''"
    />

    <VRow>
      <VCol cols="12" md="6">
        <BaseTextField
          v-model="form.name_ar"
          label="اسم البانر بالعربية *"
          placeholder="مثال: عرض الشحن المجاني"
          required
          class="mb-4"
          :error-messages="fieldErrors('name_ar')"
        />
      </VCol>
      <VCol cols="12" md="6">
        <BaseTextField
          v-model="form.name_en"
          label="اسم البانر بالإنجليزية (اختياري)"
          placeholder="Free Shipping Offer"
          class="mb-4"
          :error-messages="fieldErrors('name_en')"
        />
      </VCol>
    </VRow>

    <VRow>
      <VCol cols="12" md="6">
        <div class="text-subtitle-2 font-weight-bold mb-2">صورة الشاشات الكبيرة (ديسكتوب/تابلت)</div>
        <div v-if="banner?.image_desktop" class="mb-2">
          <VImg :src="banner.image_desktop" height="120" cover class="rounded" />
        </div>
        <VFileInput
          v-model="desktopFile"
          accept="image/*"
          prepend-icon="mdi-desktop-mac-dashboard"
          label="اختر صورة (jpeg/png/webp حتى 5MB)"
          density="comfortable"
          variant="outlined"
          hide-details
          :error-messages="fieldErrors('image_desktop')"
        />
      </VCol>
      <VCol cols="12" md="6">
        <div class="text-subtitle-2 font-weight-bold mb-2">صورة الموبايل</div>
        <div v-if="banner?.image_mobile" class="mb-2">
          <VImg :src="banner.image_mobile" height="120" cover class="rounded" />
        </div>
        <VFileInput
          v-model="mobileFile"
          accept="image/*"
          prepend-icon="mdi-cellphone"
          label="اختر صورة (jpeg/png/webp حتى 5MB)"
          density="comfortable"
          variant="outlined"
          hide-details
          :error-messages="fieldErrors('image_mobile')"
        />
      </VCol>
    </VRow>

    <VRow class="mt-2">
      <VCol cols="12" md="6">
        <BaseTextField
          v-model="form.link"
          label="الرابط عند الضغط (اختياري)"
          placeholder="/products أو https://..."
          class="mb-4"
          :error-messages="fieldErrors('link')"
        />
      </VCol>
      <VCol cols="12" md="6">
        <BaseTextField
          v-model="form.sort_order"
          label="ترتيب العرض (رقم، أصغر أولًا)"
          type="number"
          min="0"
          class="mb-4"
          :error-messages="fieldErrors('sort_order')"
        />
      </VCol>
    </VRow>

    <VSwitch
      v-model="form.is_active"
      color="success"
      label="إظهار البانر في صفحة المتجر"
      hide-details
      class="mb-6"
    />

    <div class="d-flex gap-3">
      <BaseButton
        label="حفظ البانر"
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
import type { StoreBanner } from '~/types/store-content'

const props = defineProps<{
  banner?: StoreBanner | null
}>()

const emit = defineEmits<{
  saved: [banner: StoreBanner]
  cancel: []
}>()

const form = reactive({
  name_ar: '',
  name_en: '',
  link: '',
  sort_order: 0,
  is_active: true,
})

const desktopFile = ref<File | null>(null)
const mobileFile = ref<File | null>(null)

const submitting = ref(false)
const submitError = ref('')
const fieldErrorsRaw = ref<Record<string, string[]>>({})

function fieldErrors(key: string): string[] | undefined {
  return fieldErrorsRaw.value[key]
}

function seed(banner: StoreBanner): void {
  form.name_ar = banner.name_ar
  form.name_en = banner.name_en ?? ''
  form.link = banner.link ?? ''
  form.sort_order = banner.sort_order
  form.is_active = banner.is_active
}

function buildPayload(): FormData | Record<string, unknown> {
  const hasFiles = desktopFile.value instanceof File || mobileFile.value instanceof File

  const payload = {
    name_ar: form.name_ar.trim(),
    name_en: form.name_en.trim() || null,
    link: form.link.trim() || null,
    sort_order: form.sort_order,
    is_active: form.is_active,
  }

  if (!hasFiles) return payload

  const fd = new FormData()
  const append = (key: string, value: unknown): void => {
    if (value === null || value === undefined) return
    if (value instanceof File) {
      fd.append(key, value)
    } else {
      fd.append(key, typeof value === 'boolean' ? (value ? '1' : '0') : String(value))
    }
  }
  for (const [key, value] of Object.entries(payload)) append(key, value)
  append('image_desktop', desktopFile.value)
  append('image_mobile', mobileFile.value)
  return fd
}

async function submit(): Promise<void> {
  submitError.value = ''
  fieldErrorsRaw.value = {}

  if (!form.name_ar.trim()) {
    submitError.value = 'اسم البانر بالعربية مطلوب.'
    return
  }

  const body = buildPayload()

  submitting.value = true
  try {
    const path = props.banner
      ? `/api/v1/account/store/banners/${props.banner.id}`
      : '/api/v1/account/store/banners'
    let method = props.banner ? 'PUT' : 'POST'

    if (body instanceof FormData && props.banner) {
      body.append('_method', 'PUT')
      method = 'POST'
    }

    const res = await api<{ data: StoreBanner }>(path, { method, body })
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

if (props.banner) seed(props.banner)
</script>