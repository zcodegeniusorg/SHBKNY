<template>
  <BaseCard class="pa-6">
    <BaseAlert
      v-if="submitError"
      :model-value="!!submitError"
      type="error"
      title="تعذّر حفظ الشريط"
      :text="submitError"
      class="mb-4"
      dismissible
      @update:model-value="submitError = ''"
    />

    <BaseTextField
      v-model="form.text_ar"
      label="نص الرسالة بالعربية *"
      placeholder="مثال: توصيل مجاني للطلبات فوق 500 د.ك"
      required
      class="mb-4"
      :error-messages="fieldErrors('text_ar')"
    />

    <BaseTextField
      v-model="form.text_en"
      label="نص الرسالة بالإنجليزية (اختياري)"
      placeholder="Free shipping over 500"
      dir="ltr"
      class="mb-4"
      :error-messages="fieldErrors('text_en')"
    />

    <VRow>
      <VCol cols="12" md="6">
        <BaseTextField
          v-model="form.icon"
          label="الأيقونة (اختياري)"
          placeholder="mdi-sale-outline"
          dir="ltr"
          class="mb-4"
          :error-messages="fieldErrors('icon')"
        />
      </VCol>
      <VCol cols="12" md="6">
        <BaseTextField
          v-model="form.link"
          label="الرابط عند الضغط (اختياري)"
          placeholder="/products"
          dir="ltr"
          class="mb-4"
          :error-messages="fieldErrors('link')"
        />
      </VCol>
    </VRow>

    <BaseTextField
      v-model="form.sort_order"
      label="ترتيب العرض (رقم، أصغر أولًا)"
      type="number"
      min="0"
      class="mb-4"
      :error-messages="fieldErrors('sort_order')"
    />

    <div class="text-subtitle-2 font-weight-bold mb-2">النافذة الزمنية (اختياري)</div>
    <p class="text-caption text-slate-600 mb-3">
      اترك الحقلين فارغين لعرض الشريط دائمًا، أو حدّد وقت بداية ونهاية لتظهر الرسالة خلال تلك الفترة فقط.
    </p>

    <VRow>
      <VCol cols="12" md="6">
        <BaseTextField
          v-model="form.starts_at"
          label="يبدأ العرض"
          type="datetime-local"
          dir="ltr"
          class="mb-4"
          :error-messages="fieldErrors('starts_at')"
        />
      </VCol>
      <VCol cols="12" md="6">
        <BaseTextField
          v-model="form.ends_at"
          label="ينتهي العرض"
          type="datetime-local"
          dir="ltr"
          class="mb-4"
          :error-messages="fieldErrors('ends_at')"
        />
      </VCol>
    </VRow>

    <VSwitch
      v-model="form.is_active"
      color="success"
      label="إظهار الشريط في صفحة المتجر"
      hide-details
      class="mb-6"
    />

    <div class="d-flex gap-3">
      <BaseButton
        label="حفظ الشريط"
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
import type { PromoStrip, PromoStripPayload } from '~/types/store-content'
import { fromDateTimeLocal, toDateTimeLocal } from '~/utils/promo-strips'

const props = defineProps<{
  strip?: PromoStrip | null
}>()

const emit = defineEmits<{
  saved: [strip: PromoStrip]
  cancel: []
}>()

const form = reactive({
  text_ar: '',
  text_en: '',
  icon: '',
  link: '',
  sort_order: 0,
  is_active: true,
  starts_at: '',
  ends_at: '',
})

const submitting = ref(false)
const submitError = ref('')
const fieldErrorsRaw = ref<Record<string, string[]>>({})

function fieldErrors(key: string): string[] | undefined {
  return fieldErrorsRaw.value[key]
}

function seed(strip: PromoStrip): void {
  form.text_ar = strip.text_ar
  form.text_en = strip.text_en ?? ''
  form.icon = strip.icon ?? ''
  form.link = strip.link ?? ''
  form.sort_order = strip.sort_order
  form.is_active = strip.is_active
  form.starts_at = toDateTimeLocal(strip.starts_at)
  form.ends_at = toDateTimeLocal(strip.ends_at)
}

function buildPayload(): PromoStripPayload {
  return {
    text_ar: form.text_ar.trim(),
    text_en: form.text_en.trim() || null,
    icon: form.icon.trim() || null,
    link: form.link.trim() || null,
    is_active: form.is_active,
    sort_order: Number(form.sort_order),
    starts_at: fromDateTimeLocal(form.starts_at),
    ends_at: fromDateTimeLocal(form.ends_at),
  }
}

async function submit(): Promise<void> {
  submitError.value = ''
  fieldErrorsRaw.value = {}

  if (!form.text_ar.trim()) {
    submitError.value = 'نص الرسالة بالعربية مطلوب.'
    return
  }

  submitting.value = true
  try {
    const path = props.strip
      ? `/api/v1/account/store/promo-strips/${props.strip.id}`
      : '/api/v1/account/store/promo-strips'
    const method = props.strip ? 'PUT' : 'POST'

    const res = await api<{ data: PromoStrip }>(path, { method, body: buildPayload() })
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

if (props.strip) seed(props.strip)
</script>
