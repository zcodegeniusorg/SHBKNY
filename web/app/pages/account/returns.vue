<template>
  <div>
    <div class="d-flex align-center justify-space-between flex-wrap gap-3 mb-5" data-aos="fade-down">
      <div>
        <h1 class="text-h5 font-weight-bold text-ink mb-1">مرتجعاتي</h1>
        <p class="text-body-2 text-slate-600 mb-0">طلبات الإرجاع/الاستبدال وحالتها.</p>
      </div>
    </div>

    <BaseSkeleton v-if="billing.loading && !billing.returns.length" type="card" :lines="5" />
    <BaseErrorState v-else-if="billing.error && !billing.returns.length" title="تعذّر التحميل" :description="billing.error" @retry="load()" />
    <BaseEmptyState v-else-if="!billing.returns.length" icon="mdi-undo-variant" title="لا توجد مرتجعات" text="يمكنك طلب إرجاع/استبدال من صفحة تفاصيل الطلب المُسلَّم." />

    <div v-else>
      <BaseCard v-for="rr in billing.returns" :key="rr.id" class="pa-4 mb-3">
        <div class="d-flex align-center justify-space-between flex-wrap gap-3">
          <div>
            <div class="font-weight-bold text-ink">{{ rr.type === 'exchange' ? 'استبدال' : 'إرجاع' }} • <span dir="ltr">{{ rr.public_id.slice(0, 8) }}</span></div>
            <div class="text-caption text-slate-500 mt-1">
              {{ formatOrderDate(rr.created_at) }} • طلب {{ rr.order_id }} • {{ rr.items.length }} صنف
            </div>
            <div class="text-caption mt-1">
              <BaseBadge :label="returnStatusLabel(rr.status)" :color="returnStatusColor(rr.status)" size="small" />
            </div>
          </div>
          <div class="d-flex align-center gap-3">
            <div class="text-subtitle-1 font-weight-bold" :class="rr.type === 'exchange' ? 'text-info' : 'text-primary'">
              {{ displayPrice(rr.refund_amount_minor / 1000, rr.currency) }}
            </div>
            <BaseButton v-if="rr.status === 'requested'" label="إلغاء" variant="ghost" size="small" @click="cancel(rr.id)" />
          </div>
        </div>
        <div v-if="rr.resolution_note" class="text-caption text-slate-600 mt-2">ملاحظة: {{ rr.resolution_note }}</div>
      </BaseCard>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useBillingStore } from '~/stores/billing'
import { displayPrice } from '~/utils/money'
import { formatOrderDate } from '~/utils/orders'

definePageMeta({ layout: 'account', middleware: 'auth' })
useHead({ title: 'مرتجعاتي — شبكني' })

const billing = useBillingStore()

function returnStatusLabel(s: string) {
  return { requested: 'قيد المراجعة', approved: 'موافق', rejected: 'مرفوض', completed: 'مكتمل', cancelled: 'ملغي' }[s] ?? s
}
function returnStatusColor(s: string) {
  return { requested: 'warning', approved: 'info', rejected: 'error', completed: 'success', cancelled: 'grey' }[s] ?? 'info'
}

async function load() {
  await billing.fetchReturns()
}
async function cancel(id: number) {
  await billing.cancelReturn(id)
}

onMounted(() => load())
</script>
