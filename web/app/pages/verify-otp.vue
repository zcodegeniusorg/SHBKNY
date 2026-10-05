<template>
  <VContainer :max-width="'var(--shk-container-max-width)'" class="py-10">
    <VRow justify="center">
      <VCol cols="12" sm="8" md="6" lg="5">
        <BaseCard class="pa-6 pa-md-8 shadow-2" style="background: var(--shk-color-surface-soft); border: 1px solid var(--shk-color-gray-200);" data-aos="fade-up" data-aos-duration="800">
          <template v-if="configured">
            <div class="text-h5 font-weight-bold mb-1">تحقّق من رمز التحقق</div>
            <p class="text-body-2 text-slate-600 mb-6">
              أرسلنا رمزًا من {{ otpLength }} أرقام إلى
              <span class="font-weight-semibold">{{ contact }}</span>
              — أدخله بالأسفل.
            </p>

            <BaseAlert
              v-if="alert"
              :model-value="!!alert"
              :type="alertType"
              :title="alertType === 'error' ? 'تعذّر التحقق' : 'تم'"
              :text="alert"
              class="mb-4"
              dismissible
            />
            <BaseAlert
              v-if="resendCountdown > 0"
              :model-value="true"
              type="info"
              text="يمكنك طلب رمز جديد بعد انتهاء المهلة."
              class="mb-4"
            />

            <VForm @submit.prevent="submit">
              <BaseTextField
                v-model="code"
                label="رمز التحقق"
                inputmode="numeric"
                dir="ltr"
                :error-messages="fields.code"
                :maxlength="otpLength"
                autocomplete="one-time-code"
                class="mb-6"
              />
              <BaseButton
                label="تحقّق وتابع"
                type="submit"
                block
                :loading="submitting"
                :disabled="submitting"
                min-height="48"
              />
            </VForm>

            <div class="d-flex flex-wrap align-center justify-space-between ga-2 mt-6 text-body-2">
              <span class="text-slate-600">لم يصلك الرمز؟</span>
              <BaseButton
                label="إعادة الإرسال"
                variant="link"
                :disabled="resendCountdown > 0 || sending"
                min-height="32"
                @click="resend"
              />
            </div>
          </template>

          <template v-else>
            <div class="text-h5 font-weight-bold mb-1">رمز التحقق</div>
            <p class="text-body-2 text-slate-600 mb-6">حدِّد جهة التحقق لاستلام الرمز.</p>

            <BaseAlert
              v-if="alert"
              :model-value="!!alert"
              type="error"
              title="تعذّر التحقق"
              :text="alert"
              class="mb-4"
              dismissible
            />

            <VForm @submit.prevent="prepare">
              <BaseSelect
                v-model="pickPurpose"
                label="الغرض"
                :items="purposeOptions"
                item-title="label"
                item-value="value"
                :error-messages="fields.purpose"
                class="mb-4"
              />
              <BaseTextField
                v-model="pickContact"
                label="البريد الإلكتروني أو رقم الهاتف"
                type="text"
                dir="ltr"
                :error-messages="fields.contact"
                class="mb-6"
              />
              <BaseButton
                label="إرسال الرمز"
                type="submit"
                block
                :loading="sending"
                :disabled="sending"
                min-height="48"
              />
            </VForm>
          </template>
        </BaseCard>
      </VCol>
    </VRow>
  </VContainer>
</template>

<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'
import { useAuth } from '~/composables/useAuth'
import type { OtpPurpose } from '~/types/auth'

definePageMeta({ middleware: ['guest'] })

useHead({ title: 'تحقق من الرمز — شبكني' })

const router = useRouter()
const route = useRoute()
const auth = useAuth()
const store = useAuthStore()

const otpLength = 6
const sending = ref(false)
const submitting = ref(false)
const alert = ref('')
const alertType = ref<'error' | 'success' | 'info' | 'warning'>('error')
const resendCountdown = ref(0)
const code = ref('')
const fields = reactive<Record<string, string[]>>({ code: [], purpose: [], contact: [] })

const configured = computed(() => Boolean(store.pendingContact && store.pendingPurpose))
const contact = computed(() => store.pendingContact ?? '')
const purpose = computed<OtpPurpose | null>(() =>
  (store.pendingPurpose as OtpPurpose) ?? (typeof route.query.purpose === 'string' ? (route.query.purpose as OtpPurpose) : null),
)

const pickPurpose = ref<OtpPurpose>('register')
const pickContact = ref('')
const purposeOptions = [
  { label: 'تسجيل حساب', value: 'register' },
  { label: 'تسجيل دخول', value: 'login' },
  { label: 'استعادة كلمة المرور', value: 'forgot_password' },
]

async function submit() {
  if (!purpose.value || !contact.value) {
    return
  }
  alert.value = ''
  fields.code = []

  if (code.value.length !== otpLength) {
    fields.code = [`أدخل رمز التحقق (${otpLength} أرقام)`]
    return
  }

  submitting.value = true
  try {
    const result = await store.verifyOtp({ purpose: purpose.value, contact: contact.value, code: code.value })
    if (result.mode === 'forgot_password') {
      await router.push('/reset-password')
    } else {
      alertType.value = 'success'
      alert.value = 'تم التحقق بنجاح.'
      const defaultPath = store.user?.role === 'store' ? '/account/store' : '/'
      await router.push(defaultPath)
    }
  } catch (error) {
    const mapped = auth.toError(error)
    Object.assign(fields, mapped.details)
    alertType.value = 'error'
    alert.value = mapped.message
  } finally {
    submitting.value = false
  }
}

async function prepare() {
  alert.value = ''
  fields.purpose = []
  fields.contact = []
  if (!pickPurpose.value || !pickContact.value.trim()) {
    if (!pickPurpose.value) fields.purpose = ['حدِّد الغرض']
    if (!pickContact.value.trim()) fields.contact = ['حدِّد جهة التحقق']
    return
  }
  await resend(pickPurpose.value, pickContact.value.trim())
}

async function resend(overridePurpose?: OtpPurpose, overrideContact?: string) {
  const targetPurpose = (overridePurpose ?? purpose.value) as OtpPurpose
  const targetContact = overrideContact ?? contact.value
  if (!targetPurpose || !targetContact) {
    return
  }
  sending.value = true
  alert.value = ''
  try {
    const otp = await store.resendOtp({ purpose: targetPurpose, contact: targetContact })
    resendCountdown.value = otp.expires_in
    alertType.value = 'info'
    alert.value = `أُرسل رمز جديد صالح لـ ${Math.ceil(otp.expires_in / 60)} دقائق.`
    startCountdown()
  } catch (error) {
    const mapped = auth.toError(error)
    Object.assign(fields, mapped.details)
    if (mapped.code === 'rate_limited' && mapped.details.retry_after) {
      resendCountdown.value = Number(mapped.details.retry_after[0])
      startCountdown()
    }
    alertType.value = 'error'
    alert.value = mapped.message
  } finally {
    sending.value = false
  }
}

let timer: ReturnType<typeof setInterval> | null = null

function startCountdown() {
  if (timer) {
    clearInterval(timer)
  }
  timer = setInterval(() => {
    resendCountdown.value = Math.max(0, resendCountdown.value - 1)
    if (resendCountdown.value <= 0 && timer) {
      clearInterval(timer)
      timer = null
    }
  }, 1000)
}

onBeforeUnmount(() => {
  if (timer) {
    clearInterval(timer)
  }
})
</script>