<template>
  <VContainer :max-width="'var(--shk-container-max-width)'" class="py-10">
    <VRow justify="center">
      <VCol cols="12" md="6" lg="5">
        <BaseCard class="pa-6 pa-md-8" data-aos="fade-up" data-aos-duration="800">
          <div class="text-h5 font-weight-bold mb-1">استعادة كلمة المرور</div>
          <p class="text-body-2 text-slate-600 mb-6">
            أدخل بريدك الإلكتروني وسنرسل لك رمز تحقق للاستعادة.
          </p>

          <BaseAlert
            v-if="alert"
            :model-value="!!alert"
            type="error"
            title="تعذّر إرسال الرمز"
            :text="alert"
            class="mb-4"
            dismissible
          />

          <VForm @submit.prevent="submit">
            <BaseTextField
              v-model="email"
              label="البريد الإلكتروني"
              type="email"
              :error-messages="fields.email"
              autocomplete="email"
              class="mb-6"
            />
            <BaseButton
              label="إرسال رمز التحقق"
              type="submit"
              block
              :loading="submitting"
              :disabled="submitting"
              min-height="48"
            />
          </VForm>

          <VDivider class="my-6" />

          <div class="d-flex align-center justify-space-between text-body-2">
            <span class="text-slate-600">تذكّرت كلمة المرور؟</span>
            <NuxtLink to="/login" class="link-primary font-weight-semibold">سجّل دخولك</NuxtLink>
          </div>
        </BaseCard>
      </VCol>
    </VRow>
  </VContainer>
</template>

<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'
import { useAuth } from '~/composables/useAuth'

definePageMeta({ middleware: ['guest'] })

useHead({ title: 'استعادة كلمة المرور — شبكني' })

const router = useRouter()
const auth = useAuth()
const store = useAuthStore()

const submitting = ref(false)
const alert = ref('')
const email = ref('')
const fields = reactive<Record<string, string[]>>({ email: [] })

async function submit() {
  alert.value = ''
  fields.email = []

  if (!email.value.trim()) {
    fields.email = ['أدخل بريدك الإلكتروني']
    return
  }

  submitting.value = true
  try {
    await store.forgotPassword(email.value.trim())
    await router.push('/verify-otp')
  } catch (error) {
    const mapped = auth.toError(error)
    Object.assign(fields, mapped.details)
    alert.value = mapped.message
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.link-primary {
  color: var(--shk-color-accent);
  text-decoration: none;
}

.link-primary:hover {
  text-decoration: underline;
}
</style>