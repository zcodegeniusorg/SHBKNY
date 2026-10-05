<template>
  <div>
    <BaseSkeleton v-if="loading && !store.profile" type="card" :lines="6" class="mb-4" />
    <BaseSkeleton v-else-if="loading" type="list" :lines="3" />

    <BaseErrorState
      v-else-if="store.profileError && !store.profile"
      title="تعذّر تحميل الملف الشخصي"
      :description="store.profileError"
      @retry="load"
    />

    <template v-else-if="store.profile">
      <ProfileCard
        :profile="store.profile"
        :uploading="avatarUploading"
        :avatar-error="avatarError"
        class="mb-5"
        data-aos="fade-up"
        data-aos-duration="800"
        @upload="onAvatarUpload"
        @remove-avatar="onAvatarRemove"
      />

      <BaseCard class="pa-5 pa-md-7" data-aos="fade-up" data-aos-delay="100">
        <div class="d-flex align-center ga-3 mb-1">
          <div class="shk-section-icon">
            <VIcon size="20">mdi-account-details-outline</VIcon>
          </div>
          <div class="text-h6 font-weight-bold mb-0">البيانات الأساسية</div>
        </div>
        <p class="text-body-2 text-slate-600 mb-6">الاسم والدولة والمنطقة تظهر في ملفك وطلباتك.</p>

        <BaseAlert
          v-if="alert"
          :model-value="!!alert"
          :type="alertType"
          :title="alertType === 'success' ? 'تم الحفظ' : 'تعذّر الحفظ'"
          :text="alert"
          class="mb-4"
          dismissible
          @update:model-value="alert = ''"
        />

        <VForm @submit.prevent="submit">
          <BaseTextField
            v-model="form.name"
            label="الاسم الكامل"
            :error-messages="fields.name"
            maxlength="100"
            autocomplete="name"
            class="mb-4"
          />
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
          <BaseTextField
            v-model="form.region"
            label="المدينة أو المنطقة (اختياري)"
            :error-messages="fields.region"
            maxlength="100"
            class="mb-6"
          />
          <BaseButton
            label="حفظ التغييرات"
            type="submit"
            block
            :loading="saving"
            :disabled="saving"
            min-height="48"
          />
        </VForm>
      </BaseCard>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useAccount } from '~/composables/useAccount'
import { countries } from '~/utils/countries'

definePageMeta({ layout: 'account', middleware: ['auth'] })

useHead({ title: 'الملف الشخصي — شبكني' })

const { store, toError } = useAccount()

const loading = ref(false)
const saving = ref(false)
const avatarUploading = ref(false)
const avatarError = ref('')
const alert = ref('')
const alertType = ref<'success' | 'error'>('error')
const fields = reactive<Record<string, string[]>>({ name: [], country: [], region: [] })
const form = reactive({ name: '', country: '', region: '' })

async function load() {
  loading.value = true
  try {
    await store.fetchProfile()
    syncForm()
  } catch {
    /* error state reads store.profileError */
  } finally {
    loading.value = false
  }
}

function syncForm() {
  const profile = store.profile
  if (!profile) {
    return
  }
  form.name = profile.name ?? ''
  form.country = profile.country ?? ''
  form.region = profile.region ?? ''
}

function showError(error: unknown) {
  const mapped = toError(error)
  Object.assign(fields, mapped.details)
  avatarError.value = mapped.details.avatar?.[0] ?? ''
  alertType.value = 'error'
  alert.value = mapped.message
}

function showSuccess(message: string) {
  alertType.value = 'success'
  alert.value = message
}

async function onAvatarUpload(file: File) {
  avatarUploading.value = true
  avatarError.value = ''
  try {
    await store.uploadAvatar(file)
    showSuccess('تم تحديث الصورة الشخصية.')
  } catch (error) {
    showError(error)
  } finally {
    avatarUploading.value = false
  }
}

async function onAvatarRemove() {
  avatarUploading.value = true
  avatarError.value = ''
  try {
    await store.deleteAvatar()
    showSuccess('تم حذف الصورة الشخصية.')
  } catch (error) {
    showError(error)
  } finally {
    avatarUploading.value = false
  }
}

function validate(): boolean {
  Object.keys(fields).forEach((key) => (fields[key] = []))
  let valid = true
  if (!form.name.trim()) {
    fields.name = ['أدخل الاسم الكامل']
    valid = false
  }
  return valid
}

async function submit() {
  alert.value = ''
  if (!validate()) {
    return
  }
  saving.value = true
  try {
    await store.updateProfile({
      name: form.name.trim(),
      country: form.country || null,
      region: form.region.trim() || null,
    })
    showSuccess('تم حفظ التغييرات.')
  } catch (error) {
    showError(error)
  } finally {
    saving.value = false
  }
}

onMounted(load)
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
  background: var(--shk-color-primary-soft);
  color: var(--shk-color-primary);
}
</style>