<template>
  <div>
    <AdminPageHeader title="عمولة المنصة" subtitle="النسبة الافتراضية وتجاوز لكل متجر. تسري على الطلبات التي تُسوّى بعد التغيير." icon="mdi-percent-outline" color="primary" />
    <BaseAlert v-if="!can('settings.view')" type="warning" title="وصول محدود" text="صلاحياتك لا تسمح بعرض الإعدادات." />
    <template v-else-if="data">
      <VCard variant="outlined" class="pa-4 mb-4">
        <h3 class="text-subtitle-1 mb-3">النسبة الافتراضية</h3>
        <div class="d-flex ga-3 align-center">
          <VTextField v-model="defaultPercent" type="number" suffix="%" dir="ltr" variant="outlined" density="compact" hide-details style="max-width: 160px" :disabled="!can('settings.manage')" />
          <VBtn color="primary" :disabled="!can('settings.manage')" :loading="busy" @click="saveDefault">حفظ</VBtn>
        </div>
      </VCard>

      <VCard variant="outlined" class="pa-4">
        <h3 class="text-subtitle-1 mb-3">تجاوز لمتجر</h3>
        <div v-if="can('settings.manage')" class="d-flex flex-wrap ga-3 mb-3">
          <VTextField v-model="storeId" type="number" label="رقم المتجر" dir="ltr" variant="outlined" density="compact" hide-details style="max-width: 160px" />
          <VTextField v-model="storePercent" type="number" suffix="%" label="النسبة" dir="ltr" variant="outlined" density="compact" hide-details style="max-width: 160px" />
          <VBtn color="primary" :loading="busy" @click="saveStore">حفظ</VBtn>
        </div>
        <VTable density="compact">
          <thead><tr><th class="text-right">المتجر</th><th class="text-right">النسبة</th><th /></tr></thead>
          <tbody>
            <tr v-for="o in data.overrides" :key="o.store_id">
              <td>{{ o.store }} (#{{ o.store_id }})</td><td>{{ o.percent_bps / 100 }}%</td>
              <td><VBtn v-if="can('settings.manage')" size="small" variant="text" color="error" @click="removeStore(o.store_id)">إزالة</VBtn></td>
            </tr>
            <tr v-if="!data.overrides.length"><td colspan="3" class="text-center text-medium-emphasis">لا تجاوزات.</td></tr>
          </tbody>
        </VTable>
      </VCard>
      <VAlert v-if="msg" :type="msgType" variant="tonal" density="compact" class="mt-4">{{ msg }}</VAlert>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useAdmin } from '~/composables/useAdmin'
import { api, mapFetchError } from '~/utils/http'

definePageMeta({ layout: 'admin', middleware: ['admin'] })
useHead({ title: 'عمولة المنصة — لوحة الإدارة' })
const { can } = useAdmin()

const data = ref<any>(null)
const defaultPercent = ref('')
const storeId = ref('')
const storePercent = ref('')
const busy = ref(false)
const msg = ref('')
const msgType = ref<'success' | 'error'>('success')

async function load() {
  if (!can('settings.view')) return
  data.value = (await api<any>('/api/v1/admin/commission')).data
  defaultPercent.value = String(data.value.default_bps / 100)
}

async function run(fn: () => Promise<unknown>) {
  busy.value = true
  msg.value = ''
  try {
    await fn()
    msgType.value = 'success'
    msg.value = 'تم الحفظ.'
    await load()
  } catch (e) {
    msgType.value = 'error'
    msg.value = mapFetchError(e).message
  } finally {
    busy.value = false
  }
}

const saveDefault = () => run(() => api('/api/v1/admin/commission/default', { method: 'PUT', body: { percent: Number(defaultPercent.value) } }))
const saveStore = () => run(() => api(`/api/v1/admin/commission/stores/${storeId.value}`, { method: 'PUT', body: { percent: Number(storePercent.value) } }))
const removeStore = (id: number) => run(() => api(`/api/v1/admin/commission/stores/${id}`, { method: 'PUT', body: { percent: null } }))

onMounted(load)
</script>
