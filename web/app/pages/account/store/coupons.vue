<template>
  <div>
    <div class="mb-5">
      <h1 class="text-h5 font-weight-bold text-ink mb-1">الكوبونات</h1>
      <p class="text-body-2 text-slate-600 mb-0">كوبونات خصم تخص متجرك فقط.</p>
    </div>
    <BaseSkeleton v-if="!store" type="card" :lines="4" />
    <template v-else>
      <VCard variant="outlined" class="pa-4 mb-4">
        <div class="d-flex flex-wrap ga-3">
          <VTextField v-model="form.code" label="الكود" dir="ltr" variant="outlined" density="compact" hide-details style="max-width: 170px" />
          <VSelect v-model="form.type" :items="types" label="النوع" variant="outlined" density="compact" hide-details style="max-width: 170px" />
          <VTextField v-if="form.type === 'percentage'" v-model="form.percent" type="number" label="النسبة %" dir="ltr" variant="outlined" density="compact" hide-details style="max-width: 130px" />
          <VTextField v-if="form.type === 'fixed'" v-model="form.amount" type="number" label="المبلغ (د.ك)" dir="ltr" variant="outlined" density="compact" hide-details style="max-width: 150px" />
          <VTextField v-model="form.min" type="number" label="حد أدنى للطلب" dir="ltr" variant="outlined" density="compact" hide-details style="max-width: 150px" />
          <VTextField v-model="form.max_uses" type="number" label="أقصى استخدامات" dir="ltr" variant="outlined" density="compact" hide-details style="max-width: 150px" />
          <VTextField v-model="form.ends_at" type="date" label="ينتهي في" variant="outlined" density="compact" hide-details style="max-width: 160px" />
          <VBtn color="primary" :loading="busy" @click="create">إضافة</VBtn>
        </div>
        <VAlert v-if="error" type="error" variant="tonal" density="compact" class="mt-3">{{ error }}</VAlert>
      </VCard>

      <VTable class="border rounded-lg" density="compact">
        <thead><tr><th class="text-right">الكود</th><th class="text-right">النوع</th><th class="text-right">القيمة</th><th class="text-right">الاستخدام</th><th class="text-right">الحالة</th><th /></tr></thead>
        <tbody>
          <tr v-for="c in coupons" :key="c.id">
            <td dir="ltr">{{ c.code }}</td>
            <td>{{ types.find((t) => t.value === c.type)?.title }}</td>
            <td>{{ c.type === 'percentage' ? (c.value_bps / 100) + '%' : c.type === 'fixed' ? c.value_minor / 1000 : '—' }}</td>
            <td>{{ c.used_count ?? 0 }}{{ c.max_uses ? ' / ' + c.max_uses : '' }}</td>
            <td><VSwitch :model-value="c.is_active" density="compact" hide-details color="primary" @update:model-value="toggle(c, $event)" /></td>
            <td><VBtn size="small" variant="text" color="error" @click="remove(c)">حذف</VBtn></td>
          </tr>
          <tr v-if="!coupons.length"><td colspan="6" class="text-center text-medium-emphasis">لا كوبونات بعد.</td></tr>
        </tbody>
      </VTable>
    </template>
  </div>
</template>

<script setup lang="ts">
import { api, mapFetchError } from '~/utils/http'

definePageMeta({ layout: 'merchant', middleware: 'merchant' })
useHead({ title: 'الكوبونات — شبكني' })

const merchant = useMerchantStoreState()
const store = computed(() => merchant.store)
const base = computed(() => `/api/v1/account/store/${store.value?.id}/coupons`)
const types = [
  { title: 'نسبة', value: 'percentage' },
  { title: 'مبلغ ثابت', value: 'fixed' },
  { title: 'شحن مجاني', value: 'free_shipping' },
]
const coupons = ref<any[]>([])
const busy = ref(false)
const error = ref('')
const form = reactive({ code: '', type: 'percentage', percent: '', amount: '', min: '', max_uses: '', ends_at: '' })

async function load() {
  if (!store.value) return
  coupons.value = (await api<any>(base.value)).data
}

async function create() {
  busy.value = true
  error.value = ''
  try {
    const value = form.type === 'percentage' ? Math.round(Number(form.percent) * 100) : form.type === 'fixed' ? Math.round(Number(form.amount) * 1000) : 1
    await api(base.value, {
      method: 'POST',
      body: { code: form.code, type: form.type, value, min_subtotal: form.min || null, max_uses: form.max_uses || null, ends_at: form.ends_at || null },
    })
    Object.assign(form, { code: '', percent: '', amount: '', min: '', max_uses: '', ends_at: '' })
    await load()
  } catch (e) {
    error.value = mapFetchError(e).message
  } finally {
    busy.value = false
  }
}

async function toggle(c: any, v: boolean | null) {
  await api(`${base.value}/${c.id}/toggle`, { method: 'POST', body: { is_active: !!v } })
  await load()
}

async function remove(c: any) {
  await api(`${base.value}/${c.id}`, { method: 'DELETE' })
  await load()
}

onMounted(async () => {
  if (!merchant.loaded) await merchant.fetchStore().catch(() => {})
  await load()
})
</script>
