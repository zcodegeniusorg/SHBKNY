<template>
  <VContainer :max-width="'var(--shk-container-max-width)'" class="py-10">
    <VRow justify="center">
      <VCol cols="12" md="6" lg="5">
        <BaseCard class="pa-6 pa-md-8" data-aos="fade-up" data-aos-duration="800">
          <template v-if="hasTicket">
            <div class="text-h5 font-weight-bold mb-1">كلمة مرور جديدة</div>
            <p class="text-body-2 text-slate-600 mb-6">اختر كلمة مرور قوية جديدة لحسابك.</p>

            <BaseAlert
              v-if="alert"
              :model-value="!!alert"
              type="error"
              title="تعذّر إعادة التعيين"
              :text="alert"
              class="mb-4"
              dismissible
            />

            <VForm @submit.prevent="submit">
              <BaseTextField
                v-model="form.password"
                label="كلمة المرور الجديدة"
                type="password"
                :error-messages="fields.password"
                autocomplete="new-password"
                class="mb-4"
              />
              <BaseTextField
                v-model="form.password_confirmation"
                label="تأكيد كلمة المرور"
                type="password"
                :error-messages="fields.password_confirmation"
                autocomplete="new-password"
                class="mb-6"
              />
              <BaseButton
                label="حفظ كلمة المرور"
                type="submit"
                block
                :loading="submitting"
                :disabled="submitting"
                min-height="48"
              />
            </VForm>
          </template>

          <template v-else>
            <BaseEmptyState
              title="لا توجد جلسة استعادة"
              text="تحقّق أولًا من رمز التحقق على بريدك ثم عُد إلى هنا لإعادة التعيين."
              action-text="استعادة كلمة المرور"
              @action="router.push('/forgot-password')"
            />
          </template>
        </BaseCard>
      </VCol>
    </VRow>
  </VContainer>
</template>

<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'
import { useAuth } from '~/composables/useAuth'

definePageMeta({ middleware: ['guest'] })

useHead({ title: 'كلمة مرور جديدة — شبكني' })

const router = useRouter()
const auth = useAuth()
const store = useAuthStore()

const submitting = ref(false)
const alert = ref('')
const fields = reactive<Record<string, string[]>>({ password: [], password_confirmation: [], ticket: [] })
const form = reactive({ password: '', password_confirmation: '' })

const hasTicket = computed(() => Boolean(store.pendingTicket))

async function submit() {
  alert.value = ''
  fields.password = []
  fields.password_confirmation = []

  if (form.password.length < 8) {
    fields.password = ['كلمة المرور 8 أحرف على الأقل']
    return
  }
  if (form.password !== form.password_confirmation) {
    fields.password_confirmation = ['كلمتا المرور غير متطابقتين']
    return
  }
  if (!hasTicket.value) {
    return
  }

  submitting.value = true
  try {
    await store.resetPassword(store.pendingTicket!, form.password, form.password_confirmation)
    await router.push('/')
  } catch (error) {
    const mapped = auth.toError(error)
    Object.assign(fields, mapped.details)
    alert.value = mapped.message
  } finally {
    submitting.value = false
  }
}
</script>