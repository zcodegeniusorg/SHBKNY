<template>
  <div>
    <AdminPageHeader title="المحاسبة" subtitle="دفاتر المنصة ودفاتر أي متجر، قيود يدوية وتسوية المندوب." icon="mdi-book-open-variant" color="primary" />
    <BaseAlert v-if="!can('accounting.view')" type="warning" title="وصول محدود" text="صلاحياتك لا تسمح بعرض المحاسبة." />
    <template v-else>
      <div class="d-flex flex-wrap ga-3 align-center mb-4">
        <VSelect v-model="scope" :items="[{ title: 'المنصة', value: 'platform' }, { title: 'متجر', value: 'store' }]" label="الدفاتر" variant="outlined" density="compact" hide-details style="max-width: 160px" />
        <VTextField v-if="scope === 'store'" v-model="storeId" type="number" label="رقم المتجر" dir="ltr" variant="outlined" density="compact" hide-details style="max-width: 160px" />
      </div>
      <AccountingBooks v-if="scope === 'platform' || storeId" ref="books" base="/api/v1/admin/accounting" :extra="extra" />

      <template v-if="can('accounting.manage')">
        <VCard variant="outlined" class="pa-4 mt-6">
          <h3 class="text-subtitle-1 mb-3">تسوية المندوب (استلام كاش)</h3>
          <div class="d-flex flex-wrap ga-3">
            <VTextField v-model="remit.courier" label="شركة الشحن" variant="outlined" density="compact" hide-details style="max-width: 220px" />
            <VTextField v-model="remit.amount" type="number" label="المبلغ" dir="ltr" variant="outlined" density="compact" hide-details style="max-width: 160px" />
            <VBtn color="primary" :loading="busy" @click="sendRemit">تسجيل</VBtn>
          </div>
        </VCard>

        <VCard variant="outlined" class="pa-4 mt-4">
          <h3 class="text-subtitle-1 mb-3">قيد يدوي</h3>
          <VTextField v-model="manual.memo" label="البيان" variant="outlined" density="compact" hide-details class="mb-3" />
          <div v-for="(l, i) in manual.lines" :key="i" class="d-flex ga-2 mb-2">
            <VTextField v-model="l.code" label="كود الحساب" dir="ltr" variant="outlined" density="compact" hide-details />
            <VTextField v-model="l.debit" type="number" label="مدين" dir="ltr" variant="outlined" density="compact" hide-details />
            <VTextField v-model="l.credit" type="number" label="دائن" dir="ltr" variant="outlined" density="compact" hide-details />
          </div>
          <div class="d-flex ga-2">
            <VBtn variant="text" @click="manual.lines.push({ code: '', debit: '', credit: '' })">إضافة سطر</VBtn>
            <VBtn color="primary" :loading="busy" @click="sendManual">حفظ القيد</VBtn>
          </div>
        </VCard>
        <VAlert v-if="msg" :type="msgType" variant="tonal" density="compact" class="mt-4">{{ msg }}</VAlert>
      </template>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useAdmin } from '~/composables/useAdmin'
import { api, mapFetchError } from '~/utils/http'

definePageMeta({ layout: 'admin', middleware: ['admin'] })
useHead({ title: 'المحاسبة — لوحة الإدارة' })
const { can } = useAdmin()

const scope = ref('platform')
const storeId = ref('')
const books = ref<any>(null)
const extra = computed<Record<string, string>>(() => {
  const e: Record<string, string> = { scope: scope.value }
  if (scope.value === 'store') e.store_id = String(storeId.value)
  return e
})

const busy = ref(false)
const msg = ref('')
const msgType = ref<'success' | 'error'>('success')
const remit = reactive({ courier: '', amount: '' })
const manual = reactive({ memo: '', lines: [{ code: '', debit: '', credit: '' }, { code: '', debit: '', credit: '' }] })

async function post(path: string, body: Record<string, unknown>) {
  busy.value = true
  msg.value = ''
  try {
    await api(`/api/v1/admin/accounting/${path}`, { method: 'POST', body })
    msgType.value = 'success'
    msg.value = 'تم الحفظ.'
    books.value?.reload()
  } catch (e) {
    msgType.value = 'error'
    msg.value = mapFetchError(e).message
  } finally {
    busy.value = false
  }
}

const sendRemit = () => post('courier-remittance', { courier: remit.courier, amount: Number(remit.amount) })
const sendManual = () =>
  post('manual-entry', {
    ...extra.value,
    memo: manual.memo,
    lines: manual.lines.filter((l) => l.code).map((l) => ({ code: l.code, debit: Number(l.debit || 0), credit: Number(l.credit || 0) })),
  })
</script>
