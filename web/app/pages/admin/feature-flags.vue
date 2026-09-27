<template>
  <div>
    <AdminPageHeader
      title="مفاتيح الميزات"
      subtitle="تشغيل أو إيقاف أقسام المنصة الكبيرة (نقاط، كاش باك، إعلانات…)."
      icon="mdi-flag-outline"
      color="secondary"
    />

    <BaseAlert
      v-if="!canView"
      type="warning"
      title="وصول محدود"
      :text="'صلاحياتك لا تسمح بعرض مفاتيح الميزات. تواصل مع مدير النظام.'"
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

      <BaseSkeleton v-if="loading && !store.flags.length" type="card" :lines="6" />
      <BaseErrorState
        v-else-if="store.flagsError && !store.flags.length"
        title="تعذّر تحميل مفاتيح الميزات"
        :description="store.flagsError"
        @retry="load"
      />

      <FeatureFlagToggle
        v-else-if="store.flags.length || !loading"
        :flags="store.flags"
        :loading="loading"
        :saving="store.flagsSaving"
        :can-manage="canManage"
        @save="save"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
import { useAdmin } from '~/composables/useAdmin'

definePageMeta({ layout: 'admin', middleware: ['admin'] })

useHead({ title: 'مفاتيح الميزات — لوحة الإدارة' })

const { store, can, toError } = useAdmin()

const canView = can('feature_flags.view')
const canManage = can('feature_flags.manage')

const loading = ref(false)
const alert = ref('')
const alertType = ref<'success' | 'error'>('error')

async function load() {
  loading.value = true
  try {
    await store.fetchFlags()
  } catch {
    /* error state reads store.flagsError */
  } finally {
    loading.value = false
  }
}

async function save(items: Array<{ key: string; name: string; description?: string | null; is_enabled: boolean }>) {
  alert.value = ''
  try {
    const meta = await store.saveFlags(items)
    alertType.value = 'success'
    alert.value = `تم تحديث ${meta.updated} مفتاح ميزة.`
  } catch (error) {
    alertType.value = 'error'
    alert.value = toError(error).message
  }
}

onMounted(load)
</script>