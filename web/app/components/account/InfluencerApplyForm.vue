<template>
  <BaseCard class="pa-6">
    <div class="d-flex align-center ga-3 mb-2">
      <VIcon icon="mdi-account-star-outline" size="28" color="accent" />
      <h2 class="text-h6 font-weight-bold">انضم كمشهور</h2>
    </div>

    <p class="text-body-2 text-slate-600 mb-6">
      قدّم طلب انضمام. بعد المراجعة من الإدارة سيظهر لك ملفك، الحملات المتاحة،
      وروابط التتبع لتشاركها.
    </p>

    <VAlert
      v-if="errorMessage"
      type="error"
      variant="tonal"
      density="comfortable"
      class="mb-6"
      closable
      @click:close="errorMessage = ''"
    >
      {{ errorMessage }}
    </VAlert>

    <VForm ref="formRef" @submit.prevent="submit">
      <VRow>
        <VCol cols="12" md="6">
          <BaseTextField
            v-model="form.display_name"
            label="الاسم الظاهر"
            required
            :error-messages="fieldErrors.display_name"
          />
        </VCol>

        <VCol cols="12" md="6">
          <BaseTextField
            v-model.lazy="form.username"
            label="اسم المستخدم"
            required
            dir="ltr"
            hint="أحرف إنجليزية وأرقام ونقطة وشرطة سفلية فقط"
            persistent-hint
            :error-messages="fieldErrors.username"
            :append-inner-icon="checkingUsername ? undefined : 'mdi-account-outline'"
          />
          <div class="mt-2">
            <BaseButton
              label="اقترح اسمًا من الاسم الظاهر"
              variant="link"
              size="small"
              color="accent"
              :loading="checkingUsername"
              :disabled="form.display_name.trim().length < 2"
              @click="suggestUsername"
            />
          </div>
        </VCol>

        <VCol cols="12" md="6">
          <BaseSelect
            v-model="form.niche"
            label="التخصص"
            required
            :items="INFLUENCER_NICHES"
            item-title="title"
            item-value="value"
            :error-messages="fieldErrors.niche"
          />
        </VCol>

        <VCol cols="12" md="6">
          <BaseTextField
            v-model="form.country_code"
            label="رمز الدولة"
            dir="ltr"
            hint="حرفان، مثل: KW"
            maxlength="2"
            :error-messages="fieldErrors.country_code"
          />
        </VCol>

        <VCol cols="12">
          <BaseTextField
            v-model="form.bio"
            label="نبذة"
            type="text"
            multiline
            rows="4"
            hint="اكتب عن محتواك وجمهورك"
            :error-messages="fieldErrors.bio"
          />
        </VCol>

        <VCol cols="12" md="6">
          <BaseTextField
            v-model.number="form.followers_count"
            label="عدد المتابعين"
            type="number"
            :error-messages="fieldErrors.followers_count"
          />
        </VCol>

        <VCol cols="12" md="6">
          <BaseTextField
            v-model.number="form.engagement_rate"
            label="نسبة التفاعل %"
            type="number"
            hint="من 0 إلى 100"
            persistent-hint
            :error-messages="fieldErrors.engagement_rate"
          />
        </VCol>

        <VCol cols="12">
          <BaseTextField
            v-model="form.primary_platform"
            label="المنصة الرئيسية"
            dir="ltr"
            hint="مثال: instagram"
            :error-messages="fieldErrors.primary_platform"
          />
        </VCol>
      </VRow>

      <div class="d-flex justify-end ga-3 mt-4">
        <BaseButton
          label="قدّم الطلب"
          color="accent"
          :loading="submitting"
          :disabled="!isValid"
          @click="submit"
        />
      </div>
    </VForm>
  </BaseCard>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch } from 'vue'
import type { VForm } from 'vuetify/components'
import { api, mapFetchError } from '~/utils/http'
import { INFLUENCER_NICHES, USERNAME_PATTERN } from '~/utils/influencers'

const emit = defineEmits<{ (e: 'applied'): void }>()

const formRef = ref<InstanceType<typeof VForm> | null>(null)
const submitting = ref(false)
const checkingUsername = ref(false)
const errorMessage = ref('')
const fieldErrors = reactive<Record<string, string>>({})

const form = reactive({
  username: '',
  display_name: '',
  niche: '',
  country_code: '',
  bio: '',
  followers_count: 0,
  engagement_rate: 0,
  primary_platform: '',
})

/*
 * تحقق محلي只为 تعطيل زر الإرسال — ليس بديلاً عن تحقق الخادم.
 * `required` في `VForm` يتكفّل بالباقي، والفحص الصريح هنا لتوحيد
 * القاعدة بين الزر والرسالة.
 */
const isValid = computed(
  () =>
    form.display_name.trim().length >= 2 &&
    USERNAME_PATTERN.test(form.username) &&
    form.niche !== '',
)

watch(form, () => {
  Object.keys(fieldErrors).forEach((key) => delete fieldErrors[key])
})

/**
 * الاسم العربي يُسقِط إلى `{}` في الـslug فيحتاج تبديلاً؛
 * `UsernameService::suggest` يستخدم قاموس الأسماء fallback.
 */
async function suggestUsername() {
  checkingUsername.value = true
  try {
    const res = await api<{ data: { suggestion: string | null } }>(
      '/api/v1/account/influencer/suggest-username',
      { query: { display_name: form.display_name.trim() } },
    )
    /* الباك يردّ `data.suggestion` (`InfluencerAccountController.php:101`)،
     * لا `data.username` — فالحقل كان يطلع undefined والرسالة «لم نتمكن». */
    const suggestion = res.data?.suggestion

    if (!suggestion) {
      errorMessage.value = 'لم نتمكن من اقتراح اسم — اكتبه يدويًا.'
      return
    }

    form.username = suggestion
  } catch (e) {
    errorMessage.value = mapFetchError(e).message
  } finally {
    checkingUsername.value = false
  }
}

async function submit() {
  if (!isValid.value || submitting.value) return

  submitting.value = true
  errorMessage.value = ''
  Object.keys(fieldErrors).forEach((key) => delete fieldErrors[key])

  try {
    const payload: Record<string, unknown> = {
      username: form.username.trim(),
      display_name: form.display_name.trim(),
      niche: form.niche,
    }

    /* الاختيارية تُرسَل فقط لو فيها قيمة — الباك يقبل `nullable`. */
    if (form.country_code.trim()) payload.country_code = form.country_code.trim()
    if (form.bio.trim()) payload.bio = form.bio.trim()
    if (form.followers_count) payload.followers_count = form.followers_count
    if (form.engagement_rate) payload.engagement_rate = form.engagement_rate
    if (form.primary_platform.trim()) payload.primary_platform = form.primary_platform.trim()

    await api('/api/v1/account/influencer', { method: 'POST', body: payload })
    emit('applied')
  } catch (e: any) {
    /*
     * أخطاء التحقق من `ApplyInfluencerRequest` تصل كـ`errors` بمفتاح الحقل؛
     * نعرضها على الحقل نفسه بدل رسالة عامة. الباقي = خطأ عام.
     */
    const fieldErrorsFromServer = e?.errors ?? e?.data?.errors

    if (fieldErrorsFromServer && typeof fieldErrorsFromServer === 'object') {
      Object.entries(fieldErrorsFromServer).forEach(([key, messages]) => {
        fieldErrors[key] = Array.isArray(messages) ? messages[0] : String(messages)
      })
    }

    errorMessage.value = mapFetchError(e).message
  } finally {
    submitting.value = false
  }
}
</script>
