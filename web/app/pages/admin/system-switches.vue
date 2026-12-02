<template>
  <div>
    <AdminPageHeader title="مفاتيح النظام" subtitle="تشغيل وإيقاف الباقات والعمولات للمنصة كلها." icon="mdi-toggle-switch-outline" color="primary" />
    <BaseAlert v-if="!can('settings.view')" type="warning" title="وصول محدود" text="صلاحياتك لا تسمح بعرض الإعدادات." />
    <template v-else>
      <VAlert v-if="msg" :type="msgType" variant="tonal" density="compact" class="mb-4">{{ msg }}</VAlert>

      <VCard variant="outlined" class="pa-4 mb-4">
        <div class="d-flex align-center justify-space-between flex-wrap ga-3">
          <div>
            <h3 class="text-subtitle-1">الباقات والاشتراكات</h3>
            <p class="text-body-2 text-medium-emphasis mb-0">عند الإيقاف: لا يرى التجار الباقات ولا يُطبَّق أي حد أو عمولة باقة، وتعمل المنصة بالعمولة فقط. عند التشغيل: تُطبَّق الحدود وعمولة الباقة على المتاجر المشتركة فقط.</p>
          </div>
          <VSwitch :model-value="subs" color="primary" hide-details :disabled="!can('packages.manage') || busy" @update:model-value="setSubs" />
        </div>
      </VCard>

      <VCard variant="outlined" class="pa-4 mb-4">
        <div class="d-flex align-center justify-space-between flex-wrap ga-3">
          <div>
            <h3 class="text-subtitle-1">عمولة المنصة</h3>
            <p class="text-body-2 text-medium-emphasis mb-0">عند الإيقاف: الطلبات التي تُسوّى بعد ذلك بلا عمولة للمنصة ويحصل التاجر على المبلغ كاملًا. ما سُوّي سابقًا لا يتغير ولا يُحتسب بأثر رجعي عند إعادة التشغيل.</p>
          </div>
          <VSwitch :model-value="platform" color="primary" hide-details :disabled="!can('settings.manage') || busy" @update:model-value="(v) => setCommission('platform_enabled', !!v)" />
        </div>
      </VCard>

      <VCard variant="outlined" class="pa-4">
        <div class="d-flex align-center justify-space-between flex-wrap ga-3">
          <div>
            <h3 class="text-subtitle-1">عمولة المسوّقين</h3>
            <p class="text-body-2 text-medium-emphasis mb-0">عند الإيقاف: تُحجز عمولات المسوّقين للطلبات المدفوعة ولا تُودَع، وتُودَع تلقائيًا عند إعادة التشغيل (إلا لطلب أُلغي أو استُرد). ما أُودع سابقًا يبقى كما هو.</p>
          </div>
          <VSwitch :model-value="affiliate" color="primary" hide-details :disabled="!can('settings.manage') || busy" @update:model-value="(v) => setCommission('affiliate_enabled', !!v)" />
        </div>
        <div v-if="held > 0" class="mt-3 d-flex align-center flex-wrap ga-3">
          <VChip color="warning" variant="tonal">{{ held }} عمولة محجوزة</VChip>
          <VBtn v-if="can('settings.manage')" size="small" color="error" variant="outlined" :loading="busy" @click="rejectHeld">رفض العمولات المحجوزة نهائيًا</VBtn>
        </div>
      </VCard>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useAdmin } from '~/composables/useAdmin'
import { api, mapFetchError } from '~/utils/http'

definePageMeta({ layout: 'admin', middleware: ['admin'] })
useHead({ title: 'مفاتيح النظام — لوحة الإدارة' })
const { can } = useAdmin()

const subs = ref(false)
const platform = ref(true)
const affiliate = ref(true)
const held = ref(0)
const busy = ref(false)
const msg = ref('')
const msgType = ref<'success' | 'error'>('success')

async function load() {
  if (!can('settings.view')) return
  try {
    const [c, s] = await Promise.all([
      api<any>('/api/v1/admin/commission/switches'),
      can('packages.view') ? api<any>('/api/v1/admin/subscriptions/switch') : Promise.resolve({ data: { enabled: false } }),
    ])
    platform.value = c.data.platform_enabled
    affiliate.value = c.data.affiliate_enabled
    held.value = c.data.held_commissions ?? 0
    subs.value = s.data.enabled
  } catch (e) {
    msgType.value = 'error'
    msg.value = mapFetchError(e).message
  }
}

async function run(fn: () => Promise<string | void>) {
  busy.value = true
  msg.value = ''
  try {
    const text = await fn()
    msgType.value = 'success'
    msg.value = text || 'تم الحفظ.'
  } catch (e) {
    msgType.value = 'error'
    msg.value = mapFetchError(e).message
  } finally {
    busy.value = false
    await load()
  }
}

const setSubs = (v: unknown) => run(async () => {
  await api('/api/v1/admin/subscriptions/switch', { method: 'PUT', body: { enabled: !!v } })
})

const setCommission = (key: string, v: boolean) => run(async () => {
  const res = await api<any>('/api/v1/admin/commission/switches', { method: 'PUT', body: { [key]: v } })
  const released = res.meta?.held_released
  if (released != null) return `تمت إعادة التشغيل وإيداع ${released} عمولة محجوزة.`
})

const rejectHeld = () => run(async () => {
  if (!window.confirm('سيتم رفض كل العمولات المحجوزة نهائيًا ولا يمكن التراجع. متابعة؟')) return
  const res = await api<any>('/api/v1/admin/commission/held/reject', { method: 'POST' })
  return `تم رفض ${res.data.rejected} عمولة.`
})

onMounted(load)
</script>
