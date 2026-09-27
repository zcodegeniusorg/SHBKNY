<template>
  <div>
    <AdminPageHeader
      title="الإعدادات"
      subtitle="إدارة القيم العامة التي تعتمد عليها المنصة."
      icon="mdi-cog-outline"
      color="primary"
    />

    <BaseAlert
      v-if="!canView"
      type="warning"
      title="وصول محدود"
      :text="'صلاحياتك لا تسمح بعرض الإعدادات. تواصل مع مدير النظام.'"
      class="mb-4"
    />

    <template v-else>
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

      <BaseSkeleton v-if="loading && !store.settings.length" type="card" :lines="6" />
      <BaseErrorState
        v-else-if="store.settingsError && !store.settings.length"
        title="تعذّر تحميل الإعدادات"
        :description="store.settingsError"
        @retry="load"
      />

      <SettingsForm
        v-else-if="store.settings.length || !loading"
        :settings="store.settings"
        :loading="loading"
        :saving="store.settingsSaving"
        :can-manage="canManage"
        @save="save"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
import { useAdmin } from '~/composables/useAdmin'

definePageMeta({ layout: 'admin', middleware: ['admin'] })

useHead({ title: 'الإعدادات — لوحة الإدارة' })

const { store, can, toError } = useAdmin()

const canView = can('settings.view')
const canManage = can('settings.manage')

const loading = ref(false)
const alert = ref('')
const alertType = ref<'success' | 'error'>('error')

async function load() {
  loading.value = true
  try {
    await store.fetchSettings()
  } catch {
    /* error state reads store.settingsError */
  } finally {
    loading.value = false
  }
}

async function save(items: Array<{ key: string; value?: unknown; group?: string; is_public?: boolean }>) {
  alert.value = ''
  try {
    const meta = await store.saveSettings(items)
    alertType.value = 'success'
    alert.value = `تم حفظ ${meta.updated} إعداد بنجاح.`
  } catch (error) {
    alertType.value = 'error'
    alert.value = toError(error).message
  }
}

onMounted(load)
</script>