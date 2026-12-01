<template>
  <div>
    <div class="d-flex align-center gap-3 mb-5" data-aos="fade-down" data-aos-duration="800">
      <VBtn
        icon
        variant="tonal"
        size="small"
        :aria-label="'رجوع'"
        @click="router.push('/account/store/orders')"
      >
        <VIcon icon="mdi-arrow-right" />
      </VBtn>
      <div>
        <h1 class="text-h6 font-weight-bold ink mb-0">
          طلب {{ sub?.store?.name ?? '' }}
        </h1>
        <p class="text-body-2 text-slate-600 mb-0">
          <span dir="ltr">#{{ sub?.public_id ?? '' }}</span> — تفاصيل وإدارة الحالة.
        </p>
      </div>
    </div>

    <BaseSkeleton v-if="orders.merchantDetailLoading && !sub" type="card" :lines="6" />

    <BaseErrorState
      v-else-if="orders.merchantDetailError && !sub"
      title="تعذّر فتح الطلب"
      :description="orders.merchantDetailError"
      @retry="load()"
    />

    <template v-else-if="sub">
      <div v-if="alert" class="mb-4">
        <BaseAlert
          :model-value="true"
          :type="alertType"
          :title="alertType === 'success' ? 'تمت العملية' : 'تعذّر تحديث الحالة'"
          :text="alert"
          dismissible
          @update:model-value="alert = ''"
        />
      </div>

      <div class="mb-4 d-flex flex-wrap gap-2 align-center">
        <BaseBadge :label="orderStatusLabel(sub.status)" :color="orderStatusColor(sub.status)" />
        <BaseButton v-if="sub.invoice" label="فاتورة" variant="ghost" size="small" @click="downloadInvoice(sub.invoice.id, sub.invoice.number)" />
        <span class="text-caption text-slate-500">{{ formatOrderDate(sub.created_at) }}</span>
      </div>

      <BaseCard v-if="sub.customer || sub.shipping_address" class="pa-5 mb-4" data-aos="fade-up">
        <h2 class="text-subtitle-1 font-weight-bold text-ink mb-3">بيانات التوصيل</h2>
        <div class="delivery-row">
          <span>المستلم</span>
          <span class="text-body-2 text-slate-600">{{ sub.customer?.name || '—' }}</span>
        </div>
        <div class="delivery-row">
          <span>الهاتف</span>
          <span class="text-body-2 text-slate-600" dir="ltr">{{ sub.customer?.phone || '—' }}</span>
        </div>
        <div class="delivery-row">
          <span>العنوان</span>
          <span class="text-body-2 text-slate-600">{{ merchantAddressText || '—' }}</span>
        </div>
      </BaseCard>

      <BaseCard class="pa-5 mb-4" data-aos="fade-up" data-aos-delay="100">
        <h2 class="text-subtitle-1 font-weight-bold text-ink mb-3">بنود الطلب</h2>
        <div v-for="item in sub.items ?? []" :key="item.id" class="item-row">
          <div class="item-name">
            <span class="font-weight-medium text-ink">{{ item.product_name }}</span>
            <span v-if="item.variant_attributes" class="text-caption text-slate-500 d-block">
              {{ variantLabel(item.variant_attributes) }}
            </span>
          </div>
          <div class="item-price text-nowrap">
            {{ displayPrice(item.unit_price, item.currency) }} × {{ item.quantity }}
            <span class="ms-2 font-weight-bold text-primary">{{ displayPrice(item.line_total, item.currency) }}</span>
          </div>
        </div>

        <VDivider class="my-3" />

        <div class="sub-totals">
          <div class="sub-row">
            <span>مجموع فرعي</span>
            <span>{{ displayPrice(sub.subtotal, sub.currency) }}</span>
          </div>
          <div class="sub-row" v-if="sub.shipping_fee_minor > 0">
            <span>الشحن</span>
            <span>{{ displayPrice(sub.shipping_fee, sub.currency) }}</span>
          </div>
          <div class="sub-row sub-total-row">
            <span class="font-weight-bold">إجمالي الطلب</span>
            <span class="font-weight-bold text-primary">{{ displayPrice(sub.total, sub.currency) }}</span>
          </div>
        </div>

        <div v-if="sub.notes" class="notes-box mt-3">
          <span class="text-caption font-weight-bold">ملاحظات العميل: </span>
          <span class="text-caption text-slate-600">{{ sub.notes }}</span>
        </div>
      </BaseCard>

      <BaseCard v-if="canCollectCod" class="pa-5 mb-4">
        <h2 class="text-subtitle-1 font-weight-bold text-ink mb-1">استلام الكاش (دفع عند الاستلام)</h2>
        <p class="text-body-2 text-slate-600 mb-3">
          سجّل هنا بعد ما يصلك المبلغ من المندوب أو العميل. يتحول الدفع إلى مدفوع وتُسجَّل القيود وتتحول الفاتورة إلى مدفوعة.
        </p>
        <BaseButton label="تم استلام الكاش" color="success" :loading="collecting" @click="collectCod" />
      </BaseCard>

      <BaseCard class="pa-5 mb-4">
        <h2 class="text-subtitle-1 font-weight-bold text-ink mb-1">تحديث الحالة</h2>
        <p class="text-body-2 text-slate-600 mb-4">
          الانتقالات المتاحة من الحالة الحالية — كل انتقال يُسجَّل بتاريخ يظهر للعميل.
        </p>

        <div v-if="nextActions.length" class="d-flex flex-wrap gap-2">
          <BaseButton
            v-for="next in nextActions"
            :key="next"
            :label="orderStatusLabel(next)"
            :color="actionColor(next)"
            :loading="orders.transitioningId === sub.id && pendingAction === next"
            @click="transition(next)"
          />
        </div>
        <BaseEmptyState
          v-else
          icon="mdi-check-decagram-outline"
          title="لا انتقالات متاحة"
          text="الطلب في حالة نهائية."
          class="my-2"
        />

        <div class="mt-4">
          <VTextarea
            v-model="note"
            rows="2"
            variant="outlined"
            density="comfortable"
            label="ملاحظة مرفقة بالانتقال (اختياري)"
            hide-details
          />
        </div>
      </BaseCard>

      <OrderExtras :key="sub.id" :sub-id="sub.id" :tracking="(sub as any)" />

      <BaseCard v-if="sub.status_history?.length" class="pa-5 mb-4">
        <h2 class="text-subtitle-1 font-weight-bold text-ink mb-3">سجل حالة الطلب</h2>
        <OrderStatusTimeline :entries="sub.status_history" />
      </BaseCard>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useOrdersStore } from '~/stores/orders'
import { useBillingStore } from '~/stores/billing'
import type { OrderStatus } from '~/types/orders'
import { displayPrice } from '~/utils/money'
import {
  allowedTransitions,
  formatOrderDate,
  orderStatusColor,
  orderStatusLabel,
} from '~/utils/orders'

import { api, mapFetchError } from '~/utils/http'

definePageMeta({ layout: 'merchant', middleware: 'merchant' })

useHead({ title: 'تفاصيل طلب — شبكني' })

const route = useRoute()
const router = useRouter()
const orders = useOrdersStore()
const billing = useBillingStore()

const sub = computed(() => orders.merchantDetail)

const note = ref('')
const alert = ref('')
const alertType = ref<'success' | 'error'>('success')
const pendingAction = ref<OrderStatus | null>(null)

const canCollectCod = computed(() => {
  const s = sub.value as any
  return !!s && s.is_cod === true && !s.cod_collected_at && s.payment_status !== 'paid'
    && ['shipped', 'delivered', 'completed'].includes(s.status)
})
const collecting = ref(false)

async function collectCod(): Promise<void> {
  if (!sub.value || collecting.value) return
  collecting.value = true
  try {
    await api(`/api/v1/account/store/orders/${sub.value.id}/cod-collected`, { method: 'POST', body: {} })
    alertType.value = 'success'
    alert.value = 'تم تسجيل استلام الكاش.'
  } catch (e) {
    alertType.value = 'error'
    alert.value = mapFetchError(e).message
  } finally {
    collecting.value = false
    void load()
  }
}

const nextActions = computed(() => (sub.value ? allowedTransitions(sub.value.status) : []))

const merchantAddressText = computed(() => {
  const address = sub.value?.shipping_address
  if (!address) {
    return ''
  }
  return [address.address_line1, address.city, address.region, address.country]
    .filter((part) => typeof part === 'string' && part.length > 0)
    .join('، ')
})

function variantLabel(attributes: Record<string, string> | null): string {
  if (attributes && Object.keys(attributes).length > 0) {
    return Object.entries(attributes).map(([key, value]) => `${key}: ${value}`).join(' — ')
  }
  return ''
}

function actionColor(next: OrderStatus): string | undefined {
  if (next === 'cancelled' || next === 'refunded') {
    return 'warning'
  }
  if (next === 'completed' || next === 'delivered') {
    return 'success'
  }
  return undefined
}

async function load(): Promise<void> {
  try {
    await orders.fetchMerchantSubOrder(String(route.params.id))
  } catch {
    /* تُعرض رسالة الخطأ عبر الستور */
  }
}

async function downloadInvoice(id: number, number: string) {
  await billing.downloadPdf(`/api/v1/account/store/invoices/${id}/pdf`, `${number}.pdf`)
}

async function transition(next: OrderStatus): Promise<void> {
  if (!sub.value || pendingAction.value) {
    return
  }
  pendingAction.value = next
  try {
    await orders.transitionSubOrder(sub.value.id, {
      status: next,
      note: note.value.trim() || null,
    })
    alertType.value = 'success'
    alert.value = `تم تحديث الحالة إلى «${orderStatusLabel(next)}».`
    note.value = ''
    /* استجابة الانتقال لا تحمل السجل — نُعيد جلب التفاصيل ليظهر الانتقال الجديد في الخط الزمني. */
    void load()
  } catch (e) {
    const err = e as { code?: string; message?: string }
    alertType.value = 'error'
    if (err.code === 'conflict') {
      alert.value = 'تعذّر الانتقال — الحالة تغيّرت من جهة أخرى، أعد تحميل الصفحة.'
    } else {
      alert.value = err.message ?? 'تعذّر تحديث الحالة.'
    }
    void load()
  } finally {
    pendingAction.value = null
  }
}

watch(
  () => route.params.id,
  () => {
    if (route.name?.toString().startsWith('account-store-orders-')) {
      void load()
    }
  },
)

onMounted(load)
</script>

<style scoped>
.item-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding-block: 0.5rem;
  border-bottom: 1px solid var(--shk-color-gray-100);
}

.item-row:last-of-type {
  border-bottom: none;
}

.item-name {
  min-width: 0;
}

.item-price {
  color: var(--shk-color-ink);
  font-size: 0.875rem;
}

.sub-totals {
  max-width: 360px;
  margin-inline-start: auto;
}

.sub-row {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding-block: 0.25rem;
  font-size: var(--shk-font-size-sm);
  color: var(--shk-color-slate-600);
}

.sub-total-row {
  color: var(--shk-color-ink);
  font-size: 0.9375rem;
}

.notes-box {
  border-radius: var(--shk-radius-md);
  background: var(--shk-color-surface-soft);
  padding: 0.625rem 0.875rem;
}

.delivery-row {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding-block: 0.375rem;
  border-bottom: 1px solid var(--shk-color-gray-100);
  font-size: 0.875rem;
  color: var(--shk-color-ink);
}

.delivery-row:last-child {
  border-bottom: none;
}
</style>
