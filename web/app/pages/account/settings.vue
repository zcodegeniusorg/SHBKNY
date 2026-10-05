<template>
  <div>
    <BaseSkeleton v-if="loading && !store.profile" type="card" :lines="6" class="mb-4" />
    <BaseSkeleton v-else-if="loading" type="list" :lines="3" />

    <BaseErrorState
      v-else-if="store.profileError && !store.profile"
      title="تعذّر تحميل الإعدادات"
      :description="store.profileError"
      @retry="load"
    />

    <template v-else-if="store.profile">
      <BaseCard class="pa-5 pa-md-7 mb-5" data-aos="fade-up" data-aos-duration="800">
        <div class="d-flex align-center ga-3 mb-1">
          <div class="shk-section-icon">
            <VIcon size="20">mdi-tune-variant</VIcon>
          </div>
          <div class="text-h6 font-weight-bold mb-0">تفضيلات عامة</div>
        </div>
        <p class="text-body-2 text-slate-600 mb-6">اللغة والعملة اللتان تستخدمهما المنصة.</p>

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

        <VForm @submit.prevent="submitGeneral">
          <BaseSelect
            v-model="form.locale"
            label="لغة الواجهة"
            :items="localeItems"
            item-title="title"
            item-value="value"
            :error-messages="fields.locale"
            class="mb-4"
          />
          <BaseSelect
            v-model="form.currency"
            label="العملة"
            :items="currencyItems"
            item-title="title"
            item-value="value"
            :error-messages="fields.currency"
            class="mb-6"
          />
          <BaseButton
            label="حفظ التفضيلات"
            type="submit"
            block
            :loading="savingGeneral"
            :disabled="savingGeneral"
            min-height="48"
          />
        </VForm>
      </BaseCard>

      <BaseCard class="pa-5 pa-md-7" data-aos="fade-up" data-aos-delay="100">
        <div class="d-flex align-center ga-3 mb-1">
          <div class="shk-section-icon">
            <VIcon size="20">mdi-bell-outline</VIcon>
          </div>
          <div class="text-h6 font-weight-bold mb-0">إشعاراتي</div>
        </div>
        <p class="text-body-2 text-slate-600 mb-4">اختر ما تريد تلقّيه. الإشعارات الأمنية لا يمكن إيقافها.</p>

        <VSwitch
          v-for="item in notificationItems"
          :key="item.key"
          v-model="notifications[item.key]"
          :label="item.label"
          :hint="item.hint"
          persistent-hint
          color="accent"
          hide-details="auto"
          class="mb-2"
        />

        <BaseButton
          label="حفظ تفضيلات الإشعارات"
          block
          :loading="savingNotifications"
          :disabled="savingNotifications"
          min-height="48"
          class="mt-4"
          @click="submitNotifications"
        />
      </BaseCard>
    </template>
  </div>
</template>

<script setup lang="ts">
import type { NotificationKey, NotificationPreferences } from '~/types/account'
import { useAccount } from '~/composables/useAccount'
import { useDirection } from '~/composables/useDirection'

definePageMeta({ layout: 'account', middleware: ['auth'] })

useHead({ title: 'الإعدادات والإشعارات — شبكني' })

const { store, toError } = useAccount()
const { setLanguage } = useDirection()

const localeItems = [
  { title: 'العربية', value: 'ar' },
  { title: 'English', value: 'en' },
]

const currencyItems = [
  { title: 'جنيه مصري (EGP)', value: 'EGP' },
  { title: 'دولار أمريكي (USD)', value: 'USD' },
  { title: 'ريال سعودي (SAR)', value: 'SAR' },
]

const notificationItems: Array<{ key: NotificationKey; label: string; hint: string }> = [
  { key: 'order_updates', label: 'تحديثات الطلبات', hint: 'حالات الطلب وأحداث الشحن والتسليم.' },
  { key: 'promotions', label: 'العروض والخصومات', hint: 'تخفيضات وعروض حصرية على المنتجات والمتاجر.' },
  { key: 'marketing', label: 'أخبار التسويق', hint: 'محتوى ترويجي وحملات وإعلانات الماركتنج.' },
  { key: 'security', label: 'تنبيهات أمان الحساب', hint: 'تسجيل دخول جديد وتغييرات بيانات الحساب.' },
]

const loading = ref(false)
const savingGeneral = ref(false)
const savingNotifications = ref(false)
const alert = ref('')
const alertType = ref<'success' | 'error'>('error')
const fields = reactive<Record<string, string[]>>({ locale: [], currency: [] })
const form = reactive({ locale: 'ar', currency: 'EGP' })
const notifications = reactive<Record<NotificationKey, boolean>>({
  order_updates: false,
  promotions: false,
  marketing: false,
  security: false,
})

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
  form.locale = profile.locale === 'en' ? 'en' : 'ar'
  form.currency = (profile.currency ?? 'EGP').toUpperCase()
  Object.keys(notifications).forEach((key) => {
    notifications[key as NotificationKey] = Boolean(profile.notification_preferences?.[key as NotificationKey])
  })
}

function showError(error: unknown) {
  const mapped = toError(error)
  Object.assign(fields, mapped.details)
  alertType.value = 'error'
  alert.value = mapped.message
}

function showSuccess(message: string) {
  alertType.value = 'success'
  alert.value = message
}

async function submitGeneral() {
  alert.value = ''
  savingGeneral.value = true
  try {
    await store.updateProfile({ locale: form.locale, currency: form.currency })
    setLanguage(form.locale as 'ar' | 'en')
    showSuccess('تم حفظ التفضيلات.')
  } catch (error) {
    showError(error)
  } finally {
    savingGeneral.value = false
  }
}

async function submitNotifications() {
  alert.value = ''
  savingNotifications.value = true
  try {
    const preferences: NotificationPreferences = { ...notifications }
    await store.updateProfile({ notification_preferences: preferences })
    showSuccess('تم حفظ تفضيلات الإشعارات.')
  } catch (error) {
    showError(error)
  } finally {
    savingNotifications.value = false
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
  background: var(--shk-color-accent-soft);
  color: var(--shk-color-accent);
}
</style>