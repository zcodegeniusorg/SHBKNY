<template>
  <div>
    <BaseCard class="pa-6 pa-md-8" data-aos="fade-up" data-aos-duration="800">
      <div class="d-flex align-center ga-3 mb-1">
        <div class="shk-section-icon">
          <VIcon size="20">mdi-form-textbox-password</VIcon>
        </div>
        <div class="text-h6 font-weight-bold mb-0">تغيير كلمة المرور</div>
      </div>
      <p class="text-body-2 text-slate-600 mb-6">سيُسجَّل خروجك من باقي الأجهزة ويبقى هذا الجهاز فقط.</p>

      <BaseAlert
        v-if="alert"
        :model-value="!!alert"
        :type="alertType"
        :title="alertType === 'success' ? 'تم التغيير' : 'تعذّر التغيير'"
        :text="alert"
        class="mb-4"
        dismissible
        @update:model-value="alert = ''"
      />

      <VForm @submit.prevent="submit">
        <BaseTextField
          v-model="form.current_password"
          label="كلمة المرور الحالية"
          type="password"
          :error-messages="fields.current_password"
          autocomplete="current-password"
          class="mb-4"
        />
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
          label="تأكيد كلمة المرور الجديدة"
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
    </BaseCard>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'
import { useAuth } from '~/composables/useAuth'

definePageMeta({ layout: 'account', middleware: ['auth'] })

useHead({ title: 'تغيير كلمة المرور — شبكني' })

const auth = useAuth()
const store = useAuthStore()

const submitting = ref(false)
const alert = ref('')
const alertType = ref<'success' | 'error'>('error')
const fields = reactive<Record<string, string[]>>({ current_password: [], password: [], password_confirmation: [] })
const form = reactive({ current_password: '', password: '', password_confirmation: '' })

async function submit() {
  alert.value = ''
  Object.keys(fields).forEach((key) => (fields[key] = []))

  if (!form.current_password) {
    fields.current_password = ['أدخل كلمة المرور الحالية']
    return
  }
  if (form.password.length < 8) {
    fields.password = ['كلمة المرور 8 أحرف على الأقل']
    return
  }
  if (form.password !== form.password_confirmation) {
    fields.password_confirmation = ['كلمتا المرور غير متطابقتين']
    return
  }

  submitting.value = true
  try {
    await store.changePassword(form.current_password, form.password, form.password_confirmation)
    form.current_password = ''
    form.password = ''
    form.password_confirmation = ''
    alertType.value = 'success'
    alert.value = 'تغيّرت كلمة المرور بنجاح.'
  } catch (error) {
    const mapped = auth.toError(error)
    Object.assign(fields, mapped.details)
    alertType.value = 'error'
    alert.value = mapped.message
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.shk-section-icon {
  width: 42px;
  height: 42px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--shk-radius-lg);
  background: var(--shk-color-error);
  color: #fff;
  box-shadow: 0 4px 16px rgba(199, 54, 46, 0.25);
}
</style>