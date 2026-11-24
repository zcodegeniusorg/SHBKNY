<template>
  <div>
    <div class="d-flex align-center justify-space-between flex-wrap gap-3 mb-5" data-aos="fade-down">
      <div>
        <h1 class="text-h5 font-weight-bold text-ink mb-1">مرتجعات متجري</h1>
        <p class="text-body-2 text-slate-600 mb-0">مراجعة واعتماد/رفض طلبات الإرجاع/الاستبدال.</p>
      </div>
    </div>

    <BaseSkeleton v-if="billing.loading && !billing.returns.length" type="card" :lines="5" />
    <BaseErrorState v-else-if="billing.error && !billing.returns.length" title="تعذّر التحميل" :description="billing.error" @retry="load()" />
    <BaseEmptyState v-else-if="!billing.returns.length" icon="mdi-undo-variant" title="لا توجد مرتجعات" />

    <div v-else>
      <BaseCard v-for="rr in billing.returns" :key="rr.id" class="pa-4 mb-3">
        <div class="d-flex align-center justify-space-between flex-wrap gap-3">
          <div>
            <div class="font-weight-bold text-ink">{{ rr.type === 'exchange' ? 'استبدال' : 'إرجاع' }} • <span dir="ltr">{{ rr.public_id.slice(0, 8) }}</span></div>
            <div class="text-caption text-slate-500 mt-1">
              {{ formatOrderDate(rr.created_at) }} • طلب {{ rr.order_id }} • {{ rr.user?.name ?? 'عميل' }}
            </div>
            <div class="text-caption mt-1">
              <BaseBadge :label="returnStatusLabel(rr.status)" :color="returnStatusColor(rr.status)" size="small" />
            </div>
            <div class="text-caption text-slate-600 mt-1" v-if="rr.reason">السبب: {{ rr.reason }}</div>
          </div>
          <div class="d-flex align-center gap-3">
            <div class="text-subtitle-1 font-weight-bold">{{ displayPrice(rr.refund_amount_minor / 1000, rr.currency) }}</div>
            <template v-if="rr.status === 'requested'">
              <BaseButton label="اعتماد" color="success" size="small" @click="approve(rr)" />
              <BaseButton label="رفض" color="error" variant="ghost" size="small" @click="reject(rr)" />
            </template>
          </div>
        </div>
      </BaseCard>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useBillingStore } from '~/stores/billing'
import { displayPrice } from '~/utils/money'
import { formatOrderDate } from '~/utils/orders'

definePageMeta({ layout: 'merchant', middleware: 'merchant' })
useHead({ title: 'مرتجعات متجري — شبكني' })

const billing = useBillingStore()

function returnStatusLabel(s: string) {
  return { requested: 'قيد المراجعة', approved: 'موافق', rejected: 'مرفوض', completed: 'مكتمل', cancelled: 'ملغي' }[s] ?? s
}
function returnStatusColor(s: string) {
  return { requested: 'warning', approved: 'info', rejected: 'error', completed: 'success', cancelled: 'grey' }[s] ?? 'info'
}

async function load() {
  await billing.fetchMerchantReturns()
}
async function approve(rr: any) {
  const amount = rr.refund_amount_minor || (rr.items.reduce((s: number, i: any) => s + (i.line_total_minor || 0), 0))
  await billing.approveReturn(rr.id, amount)
}
async function reject(rr: any) {
  await billing.rejectReturn(rr.id, 'مرفوض من المتجر')
}

onMounted(() => load())
</script>
