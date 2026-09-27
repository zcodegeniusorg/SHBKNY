<template>
  <div>
    <!-- Loading initial data -->
    <BaseSkeleton v-if="loading && !merchantState.store" type="card" :lines="6" class="mb-4" />

    <!-- Error loading -->
    <BaseErrorState
      v-else-if="loadError && !merchantState.store"
      title="تعذّر تحميل بيانات المتجر"
      :description="loadError"
      @retry="load"
    />

    <!-- No store -->
    <template v-else-if="!merchantState.store">
      <BaseCard class="pa-8 text-center">
        <VIcon size="64" color="primary" class="mb-4">mdi-store-outline</VIcon>
        <div class="text-h6 font-weight-bold mb-2">ليس لديك متجر بعد</div>
        <p class="text-body-2 text-slate-600 mb-6">يجب أن يكون لديك متجر لتتمكن من الوصول إلى الإعدادات.</p>
        <BaseButton label="إنشاء متجر" to="/store/create" prepend-icon="mdi-store-plus-outline" min-height="44" />
      </BaseCard>
    </template>

    <!-- Settings form -->
    <template v-else>
      <div class="d-flex align-center justify-space-between flex-wrap gap-4 mb-6">
        <div class="d-flex align-center ga-3">
          <div class="shk-section-icon">
            <VIcon size="22">mdi-store-cog-outline</VIcon>
          </div>
          <div>
            <div class="text-h6 font-weight-bold">إعدادات المتجر</div>
            <p class="text-body-2 text-slate-600 mb-0">عدّل بيانات متجرك وسياساته.</p>
          </div>
        </div>
        <BaseButton
          label="عودة لمتجري"
          variant="outline"
          color="info"
          size="small"
          prepend-icon="mdi-arrow-right"
          to="/account/store"
        />
      </div>

      <BaseAlert
        v-if="saveAlert"
        :model-value="!!saveAlert"
        :type="saveAlertType"
        :title="saveAlertType === 'success' ? 'تم الحفظ' : 'تعذّر الحفظ'"
        :text="saveAlert"
        class="mb-6"
        dismissible
        @update:model-value="saveAlert = ''"
      />

      <StoreForm
        :initial="merchantState.store"
        :saving="saving"
        :server-errors="serverErrors"
        @submit="onSubmit"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
import { useMerchantStoreState } from '~/stores/merchant'
import { mapFetchError } from '~/utils/http'
import type { UpdateStorePayload } from '~/types/merchant'

definePageMeta({ layout: 'merchant', middleware: ['merchant'] })

useHead({ title: 'إعدادات المتجر — شبكني' })

const merchantState = useMerchantStoreState()

const loading = ref(false)
const loadError = ref('')
const saving = ref(false)
const saveAlert = ref('')
const saveAlertType = ref<'success' | 'error'>('error')
const serverErrors = ref<Record<string, string[]>>({})

async function load() {
  loading.value = true
  loadError.value = ''
  try {
    await merchantState.fetchStore()
  } catch (err) {
    loadError.value = (err as Error).message
  } finally {
    loading.value = false
  }
}

async function onSubmit(payload: UpdateStorePayload) {
  if (!merchantState.store) return
  saving.value = true
  serverErrors.value = {}
  saveAlert.value = ''
  try {
    await merchantState.updateStore(merchantState.store.id, payload)
    saveAlertType.value = 'success'
    saveAlert.value = 'تم حفظ إعدادات المتجر بنجاح.'
  } catch (err) {
    const mapped = mapFetchError(err)
    serverErrors.value = mapped.details
    saveAlertType.value = 'error'
    saveAlert.value = mapped.message
  } finally {
    saving.value = false
  }
}

onMounted(load)
</script>

<style scoped>
.shk-section-icon {
  width: 49px;
  height: 49px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--shk-radius-lg);
  background: var(--shk-color-primary-soft);
  color: var(--shk-color-primary);
}
</style>
