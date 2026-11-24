<template>
  <div>
    <div class="d-flex align-center justify-space-between flex-wrap gap-3 mb-5" data-aos="fade-down">
      <div>
        <h1 class="text-h5 font-weight-bold text-ink mb-1">مالية المشهور</h1>
        <p class="text-body-2 text-slate-600 mb-0">رصيدك وطلبات السحب.</p>
      </div>
    </div>

    <BaseSkeleton v-if="finance.loading && !finance.influencerWithdrawals.length" type="card" :lines="5" />
    <BaseErrorState v-else-if="finance.error" title="تعذّر التحميل" :description="finance.error" @retry="load()" />

    <div v-else>
      <BaseCard class="pa-5 mb-4">
        <div class="d-flex align-center justify-space-between">
          <div class="font-weight-bold text-ink">الرصيد</div>
          <div class="text-h5 font-weight-bold text-primary">{{ displayPrice(finance.influencerBalance / 1000, finance.influencerCurrency) }}</div>
        </div>
      </BaseCard>

      <BaseCard class="pa-5 mb-4">
        <h2 class="text-subtitle-1 font-weight-bold text-ink mb-3">طلب سحب</h2>
        <VTextField v-model.number="wdAmount" type="number" label="المبلغ" variant="outlined" density="comfortable" class="mb-3" />
        <VSelect v-model="wdMethod" :items="['bank', 'wallet', 'other']" label="الطريقة" variant="outlined" density="comfortable" class="mb-3" />
        <VTextarea v-model="wdNotes" rows="2" variant="outlined" density="comfortable" placeholder="ملاحظات" hide-details class="mb-3" />
        <BaseButton label="إرسال طلب السحب" color="primary" :loading="finance.loading" @click="submit" />
      </BaseCard>

      <h2 class="text-subtitle-1 font-weight-bold text-ink mb-3">طلبات السحب</h2>
      <BaseCard v-for="w in finance.influencerWithdrawals" :key="w.id" class="pa-4 mb-2">
        <div class="d-flex align-center justify-space-between flex-wrap gap-2">
          <div>
            <div class="font-weight-bold" dir="ltr">{{ w.public_id.slice(0, 8) }}</div>
            <div class="text-caption text-slate-500">{{ formatOrderDate(w.created_at) }} • {{ w.method ?? '—' }}</div>
          </div>
          <div class="d-flex align-center gap-3">
            <div class="font-weight-bold text-primary">{{ displayPrice(w.amount, w.currency) }}</div>
            <BaseBadge :label="w.status" :color="withdrawalColor(w.status)" size="small" />
          </div>
        </div>
        <div v-if="w.rejection_reason" class="text-caption text-error mt-1">سبب الرفض: {{ w.rejection_reason }}</div>
      </BaseCard>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useFinanceStore } from '~/stores/finance'
import { displayPrice } from '~/utils/money'
import { formatOrderDate } from '~/utils/orders'

definePageMeta({ layout: 'account', middleware: 'auth' })
useHead({ title: 'مالية المشهور — شبكني' })

const finance = useFinanceStore()
const wdAmount = ref<number>(0)
const wdMethod = ref('bank')
const wdNotes = ref('')

async function load() {
  await finance.fetchInfluencerFinance()
}
async function submit() {
  await finance.requestInfluencerWithdrawal(wdAmount.value, wdMethod.value, wdNotes.value)
  wdAmount.value = 0
  wdNotes.value = ''
}

function withdrawalColor(s: string) {
  return { requested: 'warning', approved: 'info', rejected: 'error', paid: 'success' }[s] ?? 'info'
}

onMounted(() => load())
</script>
