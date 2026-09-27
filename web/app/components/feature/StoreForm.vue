<template>
  <div>
    <!-- Step indicator -->
    <div class="shk-steps mb-8">
      <div
        v-for="(step, i) in steps"
        :key="i"
        class="shk-step"
        :class="{ 'shk-step--active': currentStep === i, 'shk-step--done': currentStep > i }"
      >
        <div class="shk-step-circle">
          <VIcon v-if="currentStep > i" size="16">mdi-check</VIcon>
          <span v-else>{{ i + 1 }}</span>
        </div>
        <span class="shk-step-label">{{ step }}</span>
      </div>
    </div>

    <!-- Alert -->
    <BaseAlert
      v-if="alert"
      :model-value="!!alert"
      :type="alertType"
      :title="alertType === 'success' ? 'تمت العملية' : 'حدث خطأ'"
      :text="alert"
      class="mb-6"
      dismissible
      @update:model-value="alert = ''"
    />

    <!-- Step 1: Basic Info -->
    <VForm v-if="currentStep === 0" @submit.prevent="nextStep">
      <BaseCard class="pa-6 pa-md-8 mb-4">
        <div class="text-h6 font-weight-bold mb-1">شعار المتجر</div>
        <p class="text-body-2 text-slate-600 mb-6">أضف شعارًا لمتجرك ليظهر للعملاء في قائمة المتاجر وصفحة متجرك.</p>

        <AvatarUploader
          :src="logoSrc"
          name="شعار المتجر"
          icon="mdi-storefront-outline"
          :error-text="logoError"
          @upload="onLogoUpload"
          @remove="onLogoRemove"
        />
      </BaseCard>

      <BaseCard class="pa-6 pa-md-8 mb-4">
        <div class="text-h6 font-weight-bold mb-1">المعلومات الأساسية</div>
        <p class="text-body-2 text-slate-600 mb-6">الاسم والرابط وصف مختصر عن متجرك.</p>

        <BaseTextField
          v-model="form.name"
          label="اسم المتجر *"
          placeholder="مثال: متجر الإلكترونيات"
          :error-messages="fields.name"
          maxlength="120"
          class="mb-4"
          @input="autoSlug"
        />

        <div class="mb-4">
          <BaseTextField
            v-model="form.slug"
            label="رابط المتجر (slug) *"
            placeholder="my-store"
            :error-messages="fields.slug"
            dir="ltr"
            maxlength="80"
            hint="أحرف لاتينية صغيرة وأرقام وشرطات فقط"
            persistent-hint
          />
          <div v-if="form.slug" class="text-caption text-slate-500 mt-1 me-1" dir="ltr">
            shbkny.com/stores/{{ form.slug }}
          </div>
        </div>

        <VTextarea
          v-model="form.description"
          label="وصف مختصر (اختياري)"
          placeholder="أكتب وصفًا موجزًا عن متجرك..."
          :error-messages="fields.description"
          maxlength="500"
          rows="3"
          variant="outlined"
          class="mb-2"
        />
      </BaseCard>

      <div class="d-flex justify-end gap-3">
        <BaseButton
          label="التالي"
          type="submit"
          min-height="44"
          append-icon="mdi-arrow-left"
        />
      </div>
    </VForm>

    <!-- Step 2: Contact & Location -->
    <VForm v-else-if="currentStep === 1" @submit.prevent="nextStep">
      <BaseCard class="pa-6 pa-md-8 mb-4">
        <div class="text-h6 font-weight-bold mb-1">معلومات التواصل والموقع</div>
        <p class="text-body-2 text-slate-600 mb-6">بيانات التواصل والموقع الجغرافي لمتجرك.</p>

        <VRow>
          <VCol cols="12" md="6">
            <BaseTextField
              v-model="form.contact_email"
              label="البريد الإلكتروني (اختياري)"
              type="email"
              :error-messages="fields.contact_email"
              dir="ltr"
              class="mb-4"
            />
          </VCol>
          <VCol cols="12" md="6">
            <BaseTextField
              v-model="form.contact_phone"
              label="رقم الهاتف (اختياري)"
              type="tel"
              :error-messages="fields.contact_phone"
              dir="ltr"
              class="mb-4"
            />
          </VCol>
          <VCol cols="12" md="6">
            <BaseTextField
              v-model="form.whatsapp"
              label="واتساب (اختياري)"
              type="tel"
              :error-messages="fields.whatsapp"
              dir="ltr"
              class="mb-4"
              prepend-inner-icon="mdi-whatsapp"
            />
          </VCol>
          <VCol cols="12" md="6">
            <BaseSelect
              v-model="form.country"
              label="الدولة (اختياري)"
              :items="countries"
              item-title="title"
              item-value="value"
              clearable
              :error-messages="fields.country"
              class="mb-4"
            />
          </VCol>
          <VCol cols="12" md="6">
            <BaseTextField
              v-model="form.region"
              label="المدينة / المنطقة (اختياري)"
              :error-messages="fields.region"
              maxlength="120"
              class="mb-4"
            />
          </VCol>
        </VRow>
      </BaseCard>

      <div class="d-flex justify-space-between gap-3">
        <BaseButton
          label="السابق"
          variant="outline"
          min-height="44"
          prepend-icon="mdi-arrow-right"
          @click="currentStep--"
        />
        <BaseButton
          label="التالي"
          type="submit"
          min-height="44"
          append-icon="mdi-arrow-left"
        />
      </div>
    </VForm>

    <!-- Step 3: Policies & Submit -->
    <VForm v-else-if="currentStep === 2" @submit.prevent="submit">
      <BaseCard class="pa-6 pa-md-8 mb-4">
        <div class="text-h6 font-weight-bold mb-1">السياسات والمستندات</div>
        <p class="text-body-2 text-slate-600 mb-6">
          أضف سياسة الشحن والاسترجاع ورقم السجل التجاري لتعزيز ثقة المتسوقين.
        </p>

        <VTextarea
          v-model="form.shipping_policy"
          label="سياسة الشحن (اختياري)"
          placeholder="مثال: شحن مجاني لكل الطلبات فوق 100 ريال..."
          rows="3"
          variant="outlined"
          class="mb-4"
        />

        <VTextarea
          v-model="form.return_policy"
          label="سياسة الاسترجاع (اختياري)"
          placeholder="مثال: يمكن إرجاع المنتج خلال 7 أيام..."
          rows="3"
          variant="outlined"
          class="mb-4"
        />

        <BaseTextField
          v-model="form.commercial_registration"
          label="رقم السجل التجاري (اختياري)"
          :error-messages="fields.commercial_registration"
          maxlength="100"
          dir="ltr"
          hint="يُشفَّر بالكامل ولا يظهر للعملاء"
          persistent-hint
          class="mb-4"
          prepend-inner-icon="mdi-shield-lock-outline"
        />
      </BaseCard>

      <div class="d-flex justify-space-between gap-3">
        <BaseButton
          label="السابق"
          variant="outline"
          min-height="44"
          prepend-icon="mdi-arrow-right"
          @click="currentStep--"
        />
        <BaseButton
          :label="isEdit ? 'حفظ التغييرات' : 'تقديم طلب المتجر'"
          type="submit"
          min-height="44"
          :loading="saving"
          :disabled="saving"
          :prepend-icon="isEdit ? 'mdi-content-save-outline' : 'mdi-store-plus-outline'"
        />
      </div>
    </VForm>
  </div>
</template>

<script setup lang="ts">
import { countries } from '~/utils/countries'
import type { MerchantStore, StoreApplicationPayload, UpdateStorePayload } from '~/types/merchant'

const props = withDefaults(
  defineProps<{
    initial?: MerchantStore | null
    saving?: boolean
    serverErrors?: Record<string, string[]>
  }>(),
  {
    initial: null,
    saving: false,
    serverErrors: () => ({}),
  },
)

const emit = defineEmits<{
  (e: 'submit', payload: StoreApplicationPayload & UpdateStorePayload): void
}>()

const isEdit = computed(() => !!props.initial)

const steps = ['المعلومات الأساسية', 'التواصل والموقع', 'السياسات والمستندات']
const currentStep = ref(0)

const assetUrl = useAssetUrl()
const logoFile = ref<File | null>(null)
const logoPreview = ref<string | null>(null)
const logoRemoved = ref(false)
const logoError = ref('')

const logoSrc = computed(() => {
  if (logoPreview.value) return logoPreview.value
  if (logoRemoved.value) return null
  return props.initial?.logo_path ? assetUrl(props.initial.logo_path) : null
})

function onLogoUpload(file: File) {
  if (logoPreview.value) URL.revokeObjectURL(logoPreview.value)
  logoFile.value = file
  logoPreview.value = URL.createObjectURL(file)
  logoRemoved.value = false
  logoError.value = ''
}

function onLogoRemove() {
  if (logoPreview.value) URL.revokeObjectURL(logoPreview.value)
  logoFile.value = null
  logoPreview.value = null
  logoRemoved.value = true
  logoError.value = ''
}

const alert = ref('')
const alertType = ref<'success' | 'error'>('error')

const form = reactive({
  name: '',
  slug: '',
  description: '',
  contact_email: '',
  contact_phone: '',
  whatsapp: '',
  country: '',
  region: '',
  shipping_policy: '',
  return_policy: '',
  commercial_registration: '',
})

const fields = reactive<Record<string, string[]>>({
  name: [],
  slug: [],
  description: [],
  contact_email: [],
  contact_phone: [],
  whatsapp: [],
  country: [],
  region: [],
  commercial_registration: [],
})

// Sync initial data when editing
watch(
  () => props.initial,
  (s) => {
    if (!s) return
    form.name = s.name ?? ''
    form.slug = s.slug ?? ''
    form.description = s.description ?? ''
    form.contact_email = s.contact_email ?? ''
    form.contact_phone = s.contact_phone ?? ''
    form.whatsapp = s.whatsapp ?? ''
    form.country = s.country ?? ''
    form.region = s.region ?? ''
    form.shipping_policy = s.shipping_policy ?? ''
    form.return_policy = s.return_policy ?? ''
  },
  { immediate: true },
)

// Sync server errors into fields
watch(
  () => props.serverErrors,
  (errs) => {
    Object.keys(fields).forEach((k) => (fields[k] = errs[k] ?? []))
    if (errs.store) {
      alert.value = errs.store[0] ?? 'حدث خطأ في المعالجة.'
      alertType.value = 'error'
    }
  },
)

function autoSlug() {
  if (isEdit.value) return
  form.slug = form.name
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]/g, '')
    .replace(/-+/g, '-')
    .slice(0, 80)
}

function validateStep0(): boolean {
  fields.name = []
  fields.slug = []
  let valid = true
  if (!form.name.trim()) {
    fields.name = ['أدخل اسم المتجر']
    valid = false
  }
  if (!form.slug.trim()) {
    fields.slug = ['أدخل رابط المتجر']
    valid = false
  } else if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(form.slug)) {
    fields.slug = ['الرابط يجب أن يحتوي فقط على أحرف لاتينية صغيرة وأرقام وشرطات']
    valid = false
  }
  return valid
}

function nextStep() {
  if (currentStep.value === 0 && !validateStep0()) return
  currentStep.value++
}

function submit() {
  const payload: StoreApplicationPayload & UpdateStorePayload = {
    name: form.name.trim(),
    slug: form.slug.trim(),
    description: form.description.trim() || null,
    country: form.country || null,
    region: form.region.trim() || null,
    contact_email: form.contact_email.trim() || null,
    contact_phone: form.contact_phone.trim() || null,
    whatsapp: form.whatsapp.trim() || null,
    shipping_policy: form.shipping_policy.trim() || null,
    return_policy: form.return_policy.trim() || null,
    commercial_registration: form.commercial_registration.trim() || null,
  }

  if (logoFile.value) {
    payload.logo = logoFile.value
  } else if (isEdit.value && logoRemoved.value && props.initial?.logo_path) {
    payload.logo_remove = true
  }

  emit('submit', payload)
}

defineExpose({ currentStep, alert, alertType })
</script>

<style scoped>
.shk-steps {
  display: flex;
  gap: 0;
  align-items: center;
}

.shk-step {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex: 1;
  position: relative;
}

.shk-step:not(:last-child)::after {
  content: '';
  flex: 1;
  height: 2px;
  background: var(--shk-color-gray-200);
  margin: 0 0.5rem;
}

.shk-step--done:not(:last-child)::after {
  background: var(--shk-color-primary);
}

.shk-step-circle {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 2px solid var(--shk-color-gray-300);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--shk-color-slate-500);
  background: white;
  flex-shrink: 0;
  transition: all 0.2s;
}

.shk-step--active .shk-step-circle {
  border-color: var(--shk-color-primary);
  background: var(--shk-color-primary);
  color: white;
}

.shk-step--done .shk-step-circle {
  border-color: var(--shk-color-primary);
  background: var(--shk-color-primary);
  color: white;
}

.shk-step-label {
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--shk-color-slate-500);
  white-space: nowrap;
}

.shk-step--active .shk-step-label {
  color: var(--shk-color-ink);
  font-weight: 700;
}

.shk-step--done .shk-step-label {
  color: var(--shk-color-primary);
}

@media (max-width: 600px) {
  .shk-step-label {
    display: none;
  }
}
</style>
