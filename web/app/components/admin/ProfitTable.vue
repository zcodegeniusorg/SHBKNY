<template>
  <div>
    <div class="d-flex flex-wrap ga-3 align-center mb-4">
      <VTextField v-model="from" type="date" label="من" variant="outlined" density="compact" hide-details style="max-width: 160px" />
      <VTextField v-model="to" type="date" label="إلى" variant="outlined" density="compact" hide-details style="max-width: 160px" />
      <VTextField v-if="showStore" v-model="storeId" type="number" label="رقم المتجر (اختياري)" dir="ltr" variant="outlined" density="compact" hide-details style="max-width: 190px" />
      <VBtn color="primary" :loading="loading" @click="load">عرض</VBtn>
    </div>

    <VAlert v-if="error" type="error" variant="tonal" density="compact" class="mb-4">{{ error }}</VAlert>

    <template v-if="report">
      <div class="d-flex flex-wrap ga-3 mb-4">
        <VCard class="pa-4" variant="outlined"><div class="text-caption">الإيراد</div><div class="text-h6">{{ report.totals.revenue }} {{ report.currency }}</div></VCard>
        <VCard class="pa-4" variant="outlined"><div class="text-caption">التكلفة</div><div class="text-h6">{{ report.totals.cost }} {{ report.currency }}</div></VCard>
        <VCard class="pa-4" variant="outlined"><div class="text-caption">الربح الإجمالي</div><div class="text-h6 text-success">{{ report.totals.profit }} {{ report.currency }}</div></VCard>
        <VCard class="pa-4" variant="outlined"><div class="text-caption">الوحدات المباعة</div><div class="text-h6">{{ report.totals.units }}</div></VCard>
      </div>
      <VAlert v-if="report.totals.items_without_cost > 0" type="warning" variant="tonal" density="compact" class="mb-4">
        {{ report.totals.items_without_cost }} بند بدون سعر تكلفة، لم يدخل في حساب الربح. أضف سعر التكلفة للمنتجات.
      </VAlert>
      <VTable class="border rounded-lg" density="compact">
        <thead>
          <tr>
            <th class="text-right">المنتج</th><th class="text-right">الوحدات</th><th class="text-right">الإيراد</th>
            <th class="text-right">التكلفة</th><th class="text-right">الربح</th><th class="text-right">الهامش</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(p, i) in report.products" :key="i">
            <td>{{ p.name }}</td><td>{{ p.units }}</td><td>{{ p.revenue }}</td><td>{{ p.cost }}</td><td>{{ p.profit }}</td>
            <td>{{ p.margin_percent === null ? '—' : p.margin_percent + '%' }}</td>
          </tr>
          <tr v-if="!report.products.length"><td colspan="6" class="text-center text-medium-emphasis">لا مبيعات مدفوعة في الفترة.</td></tr>
        </tbody>
      </VTable>
      <p class="text-caption text-medium-emphasis mt-3">الربح الإجمالي = الإيراد ناقص التكلفة المسجلة وقت الطلب. لا يخصم الشحن ولا عمولة المنصة.</p>
    </template>
  </div>
</template>

<script setup lang="ts">
import { api, mapFetchError } from '~/utils/http'

const props = defineProps<{ endpoint: string; showStore?: boolean }>()

const from = ref('')
const to = ref('')
const storeId = ref('')
const loading = ref(false)
const error = ref('')
const report = ref<any>(null)

async function load() {
  loading.value = true
  error.value = ''
  try {
    const params = new URLSearchParams()
    if (from.value) params.set('from', from.value)
    if (to.value) params.set('to', to.value)
    if (props.showStore && storeId.value) params.set('store_id', String(storeId.value))
    const res = await api<any>(`${props.endpoint}?${params.toString()}`)
    report.value = res.data
  } catch (e) {
    error.value = mapFetchError(e).message
  } finally {
    loading.value = false
  }
}

onMounted(load)
</script>
