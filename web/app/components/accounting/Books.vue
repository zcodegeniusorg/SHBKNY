<template>
  <div>
    <div class="d-flex flex-wrap ga-3 align-center mb-4">
      <VTextField v-model="from" type="date" label="من" variant="outlined" density="compact" hide-details style="max-width: 160px" />
      <VTextField v-model="to" type="date" label="إلى" variant="outlined" density="compact" hide-details style="max-width: 160px" />
      <VBtn color="primary" :loading="loading" @click="load">عرض</VBtn>
      <VBtn variant="outlined" :disabled="!csvRows.length" @click="downloadCsv">تصدير CSV</VBtn>
    </div>

    <VTabs v-model="tab" class="mb-4" @update:model-value="load">
      <VTab value="journals">اليومية</VTab>
      <VTab value="trial">ميزان المراجعة</VTab>
      <VTab value="income">قائمة الدخل</VTab>
      <VTab value="ledger">الأستاذ</VTab>
    </VTabs>

    <VAlert v-if="error" type="error" variant="tonal" density="compact" class="mb-4">{{ error }}</VAlert>

    <div v-if="tab === 'journals'">
      <VCard v-for="j in journals" :key="j.id" variant="outlined" class="mb-3 pa-3">
        <div class="d-flex flex-wrap justify-space-between text-body-2 mb-2">
          <strong>قيد #{{ j.id }} · {{ j.date }}</strong>
          <span class="text-medium-emphasis">{{ j.memo }}</span>
        </div>
        <VTable density="compact">
          <thead><tr><th class="text-right">الحساب</th><th class="text-right">مدين</th><th class="text-right">دائن</th></tr></thead>
          <tbody>
            <tr v-for="(l, i) in j.lines" :key="i"><td>{{ l.code }} {{ l.account }}</td><td>{{ l.debit }}</td><td>{{ l.credit }}</td></tr>
          </tbody>
        </VTable>
      </VCard>
      <p v-if="!journals.length && !loading" class="text-medium-emphasis">لا قيود في الفترة.</p>
    </div>

    <div v-else-if="tab === 'trial' && trial">
      <VTable class="border rounded-lg" density="compact">
        <thead><tr><th class="text-right">الكود</th><th class="text-right">الحساب</th><th class="text-right">مدين</th><th class="text-right">دائن</th><th class="text-right">الرصيد</th></tr></thead>
        <tbody>
          <tr v-for="r in trial.rows" :key="r.account_id"><td>{{ r.code }}</td><td><a href="#" @click.prevent="openLedger(r.account_id)">{{ r.name }}</a></td><td>{{ r.debit }}</td><td>{{ r.credit }}</td><td>{{ r.balance }}</td></tr>
          <tr class="font-weight-bold"><td colspan="2">الإجمالي ({{ trial.currency }})</td><td>{{ trial.total_debit }}</td><td>{{ trial.total_credit }}</td><td>{{ trial.balanced ? 'متوازن' : 'غير متوازن' }}</td></tr>
        </tbody>
      </VTable>
    </div>

    <div v-else-if="tab === 'income' && income">
      <VTable class="border rounded-lg" density="compact">
        <tbody>
          <tr class="font-weight-bold"><td colspan="2">الإيرادات</td></tr>
          <tr v-for="r in income.income" :key="r.code"><td>{{ r.code }} {{ r.name }}</td><td>{{ r.amount }}</td></tr>
          <tr class="font-weight-bold"><td>إجمالي الإيرادات</td><td>{{ income.total_income }}</td></tr>
          <tr class="font-weight-bold"><td colspan="2">المصروفات</td></tr>
          <tr v-for="r in income.expenses" :key="r.code"><td>{{ r.code }} {{ r.name }}</td><td>{{ r.amount }}</td></tr>
          <tr class="font-weight-bold"><td>إجمالي المصروفات</td><td>{{ income.total_expenses }}</td></tr>
          <tr class="font-weight-bold"><td>صافي الربح ({{ income.currency }})</td><td>{{ income.net_profit }}</td></tr>
        </tbody>
      </VTable>
    </div>

    <div v-else-if="tab === 'ledger'">
      <p v-if="!ledger" class="text-medium-emphasis">اختر حسابًا من ميزان المراجعة لعرض دفتر الأستاذ.</p>
      <template v-else>
        <h3 class="text-subtitle-1 mb-2">{{ ledger.account.code }} {{ ledger.account.name }}</h3>
        <VTable class="border rounded-lg" density="compact">
          <thead><tr><th class="text-right">التاريخ</th><th class="text-right">البيان</th><th class="text-right">مدين</th><th class="text-right">دائن</th><th class="text-right">الرصيد</th></tr></thead>
          <tbody>
            <tr v-for="(l, i) in ledger.lines" :key="i"><td>{{ l.date }}</td><td>{{ l.memo }}</td><td>{{ l.debit }}</td><td>{{ l.credit }}</td><td>{{ l.balance }}</td></tr>
            <tr class="font-weight-bold"><td colspan="4">الرصيد الختامي</td><td>{{ ledger.closing_balance }}</td></tr>
          </tbody>
        </VTable>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { api, mapFetchError } from '~/utils/http'

/** base مثل /api/v1/admin/accounting أو /api/v1/account/store/5/accounting، و extra معاملات ثابتة (scope/store_id). */
const props = defineProps<{ base: string; extra?: Record<string, string> }>()

const tab = ref('journals')
const from = ref('')
const to = ref('')
const loading = ref(false)
const error = ref('')
const journals = ref<any[]>([])
const trial = ref<any>(null)
const income = ref<any>(null)
const ledger = ref<any>(null)
const ledgerId = ref<number | null>(null)

function qs() {
  const p = new URLSearchParams(props.extra ?? {})
  if (from.value) p.set('from', from.value)
  if (to.value) p.set('to', to.value)
  return p.toString()
}

async function load() {
  loading.value = true
  error.value = ''
  try {
    if (tab.value === 'journals') journals.value = (await api<any>(`${props.base}/journals?${qs()}`)).data
    else if (tab.value === 'trial') trial.value = (await api<any>(`${props.base}/trial-balance?${qs()}`)).data
    else if (tab.value === 'income') income.value = (await api<any>(`${props.base}/income-statement?${qs()}`)).data
    else if (tab.value === 'ledger' && ledgerId.value) ledger.value = (await api<any>(`${props.base}/accounts/${ledgerId.value}/ledger?${qs()}`)).data
  } catch (e) {
    error.value = mapFetchError(e).message
  } finally {
    loading.value = false
  }
}

function openLedger(id: number) {
  ledgerId.value = id
  tab.value = 'ledger'
  load()
}

const csvRows = computed<string[][]>(() => {
  if (tab.value === 'journals') {
    return [['قيد', 'التاريخ', 'البيان', 'الحساب', 'مدين', 'دائن'], ...journals.value.flatMap((j) => j.lines.map((l: any) => [j.id, j.date, j.memo, `${l.code} ${l.account}`, l.debit, l.credit]))]
  }
  if (tab.value === 'trial' && trial.value) {
    return [['الكود', 'الحساب', 'مدين', 'دائن', 'الرصيد'], ...trial.value.rows.map((r: any) => [r.code, r.name, r.debit, r.credit, r.balance])]
  }
  if (tab.value === 'income' && income.value) {
    return [['البند', 'المبلغ'], ...income.value.income.map((r: any) => [r.name, r.amount]), ...income.value.expenses.map((r: any) => [r.name, '-' + r.amount]), ['صافي الربح', income.value.net_profit]]
  }
  if (tab.value === 'ledger' && ledger.value) {
    return [['التاريخ', 'البيان', 'مدين', 'دائن', 'الرصيد'], ...ledger.value.lines.map((l: any) => [l.date, l.memo, l.debit, l.credit, l.balance])]
  }
  return []
})

function downloadCsv() {
  const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""').replace(/^([=+\-@])/, "'$1")}"`
  const body = '\ufeff' + csvRows.value.map((r) => r.map(esc).join(',')).join('\n')
  const url = URL.createObjectURL(new Blob([body], { type: 'text/csv;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = `accounting-${tab.value}.csv`
  a.click()
  URL.revokeObjectURL(url)
}

watch(() => props.extra, () => { ledger.value = null; load() }, { deep: true })
onMounted(load)
defineExpose({ reload: load })
</script>
