<template>
  <div>
    <div class="d-flex align-center justify-space-between flex-wrap gap-3 mb-5" data-aos="fade-down">
      <div>
        <h1 class="text-h5 font-weight-bold text-ink mb-1">طلبات السحب (إشراف)</h1>
        <p class="text-body-2 text-slate-600 mb-0">اعتماد أو رفض طلبات السحب.</p>
      </div>
    </div>

    <BaseSkeleton v-if="finance.loading && !finance.adminWithdrawals.length" type="card" :lines="5" />
    <BaseErrorState v-else-if="finance.error && !finance.adminWithdrawals.length" title="تعذّر التحميل" :description="finance.error" @retry="load()" />
    <BaseEmptyState v-else-if="!finance.adminWithdrawals.length" icon="mdi-cash-remove" title="لا توجد طلبات" />

    <div v-else>
      <BaseCard v-for="w in finance.adminWithdrawals" :key="w.id" class="pa-4 mb-3">
        <div class="d-flex align-center justify-space-between flex-wrap gap-3">
          <div>
            <div class="font-weight-bold text-ink" dir="ltr">{{ w.public_id.slice(0, 8) }}</div>
            <div class="text-caption text-slate-500 mt-1">
              {{ formatOrderDate(w.created_at) }} • {{ w.requested_by ?? '—' }} • {{ w.account }}
            </div>
            <div class="text-caption mt-1">
              <BaseBadge :label="w.status" :color="withdrawalColor(w.status)" size="small" />
            </div>
          </div>
          <div class="d-flex align-center gap-3">
            <div class="font-weight-bold text-primary">{{ displayPrice(w.amount, w.currency) }}</div>
            <template v-if="w.status === 'requested'">
              <BaseButton label="اعتماد" color="success" size="small" @click="approve(w)" />
              <BaseButton label="رفض" color="error" variant="ghost" size="small" @click="reject(w)" />
            </template>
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

definePageMeta({ layout: 'admin', middleware: ['admin'] })
useHead({ title: 'طلبات السحب — إدارة' })

const finance = useFinanceStore()

function withdrawalColor(s: string) {
  return { requested: 'warning', approved: 'info', rejected: 'error', paid: 'success' }[s] ?? 'info'
}

async function load() {
  await finance.fetchAdminWithdrawals()
}
async function approve(w: any) {
  await finance.approveWithdrawal(w.id)
}
async function reject(w: any) {
  const reason = prompt('سبب الرفض:') || 'مرفوض'
  await finance.rejectWithdrawal(w.id, reason)
}

onMounted(() => load())
</script>
