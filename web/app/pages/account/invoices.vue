<template>
  <div>
    <div class="d-flex align-center justify-space-between flex-wrap gap-3 mb-5" data-aos="fade-down" data-aos-duration="800">
      <div>
        <h1 class="text-h5 font-weight-bold text-ink mb-1">فواتيري</h1>
        <p class="text-body-2 text-slate-600 mb-0">فواتير مشترياتك وإشعارات الدائن (الاسترداد).</p>
      </div>
    </div>

    <BaseSkeleton v-if="billing.loading && !billing.invoices.length" type="card" :lines="5" />

    <BaseErrorState
      v-else-if="billing.error && !billing.invoices.length"
      title="تعذّر تحميل الفواتير"
      :description="billing.error"
      @retry="load()"
    />

    <BaseEmptyState
      v-else-if="!billing.invoices.length"
      icon="mdi-file-document-outline"
      title="لا توجد فواتير بعد"
      text="ستظهر فواتيرك هنا بعد إتمام أول طلب مدفوع."
    />

    <div v-else class="invoices-list">
      <BaseCard
        v-for="(inv, index) in billing.invoices"
        :key="inv.id"
        class="invoice-row pa-4 mb-3"
        data-aos="fade-up"
        :data-aos-delay="(index % 10) * 100"
      >
        <div class="d-flex align-center justify-space-between flex-wrap gap-3">
          <div>
            <div class="font-weight-bold text-ink" dir="ltr">{{ inv.number }}</div>
            <div class="text-caption text-slate-500 mt-1">
              {{ formatOrderDate(inv.issued_at) }} • {{ inv.store?.name ?? 'متجر' }}
            </div>
          </div>
          <div class="d-flex align-center gap-3">
            <div class="text-subtitle-1 font-weight-bold text-primary">
              {{ displayPrice(inv.total, inv.currency) }}
            </div>
            <BaseButton
              label="تحميل PDF"
              variant="outline"
              size="small"
              @click="billing.downloadPdf(`/api/v1/account/invoices/${inv.id}/pdf`, `${inv.number}.pdf`)"
            />
          </div>
        </div>
        <div v-if="inv.credit_notes?.length" class="mt-3">
          <div
            v-for="cn in inv.credit_notes"
            :key="cn.id"
            class="d-flex align-center justify-space-between text-caption text-slate-600 mb-1"
          >
            <span>إشعار دائن <span dir="ltr">{{ cn.number }}</span> — {{ formatOrderDate(cn.issued_at) }}</span>
            <BaseButton
              label="تحميل"
              variant="ghost"
              size="small"
              @click="billing.downloadPdf(`/api/v1/account/credit-notes/${cn.id}/pdf`, `${cn.number}.pdf`)"
            />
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

definePageMeta({ layout: 'account', middleware: 'auth' })
useHead({ title: 'فواتيري — شبكني' })

const billing = useBillingStore()
const router = useRouter()

async function load() {
  await billing.fetchInvoices()
}

onMounted(() => {
  load()
})
</script>
