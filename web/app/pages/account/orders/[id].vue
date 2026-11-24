<template>
  <div>
    <div class="d-flex align-center gap-3 mb-5" data-aos="fade-down" data-aos-duration="800">
      <VBtn
        icon
        variant="tonal"
        size="small"
        :aria-label="'رجوع'"
        @click="router.push('/account/orders')"
      >
        <VIcon icon="mdi-arrow-right" />
      </VBtn>
      <div>
        <h1 class="text-h5 font-weight-bold text-ink mb-0">
          الطلب <span dir="ltr">{{ order?.order_number ?? '' }}</span>
        </h1>
        <p class="text-body-2 text-slate-600 mb-0">تفاصيل الطلب وحالته لدى كل متجر.</p>
      </div>
    </div>

    <BaseSkeleton v-if="ordersStore.detailLoading && !order" type="card" :lines="6" />

    <BaseErrorState
      v-else-if="ordersStore.detailError && !order"
      title="تعذّر فتح الطلب"
      :description="ordersStore.detailError"
      @retry="load()"
    />

    <template v-else-if="order">
      <div class="mb-4 d-flex flex-wrap gap-2 align-center">
        <BaseBadge :label="orderStatusLabel(order.status)" :color="orderStatusColor(order.status)" />
        <BaseBadge :label="`${paymentMethodLabel(order.payment_method)} • ${paymentStatusLabel(order.payment_status)}`" :color="paymentStatusColor(order.payment_status)" />
        <BaseBadge
          v-if="order.paid_at"
          :label="`تم الدفع: ${formatOrderDate(order.paid_at)}`"
          color="success"
          size="small"
        />
      </div>

      <div v-if="(canCancel || canConfirmReceipt || canDispute) && !actionLoading" class="d-flex flex-wrap gap-2 mb-4">
        <BaseButton
          v-if="canCancel"
          label="إلغاء الطلب"
          variant="outline"
          color="error"
          @click="perform('cancel')"
        />
        <BaseButton
          v-if="canConfirmReceipt"
          label="تأكيد الاستلام"
          variant="soft"
          color="success"
          @click="perform('complete')"
        />
        <BaseButton
          v-if="canDispute"
          label="الإبلاغ عن مشكلة"
          variant="outline"
          color="warning"
          @click="disputeDialog = true"
        />
        <BaseButton
          v-if="canReturn"
          label="طلب إرجاع/استبدال"
          variant="outline"
          color="primary"
          @click="openReturn"
        />
        <BaseButton
          label="إعادة الطلب"
          variant="outline"
          color="accent"
          :loading="reorderLoading"
          @click="doReorder"
        />
      </div>

      <VDialog v-model="disputeDialog" max-width="480">
        <VCard>
          <VCardTitle class="text-subtitle-1 font-weight-bold">الإبلاغ عن مشكلة في الطلب</VCardTitle>
          <VCardText>
            <p class="text-body-2 text-slate-600 mb-3">
              اشرح المشكلة ليتمكن المتجر من معالجتها. بعد الإبلاغ ينتقل الطلب إلى «نزاع».
            </p>
            <VTextarea v-model="disputeNote" rows="3" variant="outlined" density="comfortable" hide-details />
          </VCardText>
          <VCardActions>
            <VSpacer />
            <VBtn variant="text" @click="disputeDialog = false">إلغاء</VBtn>
            <BaseButton label="إرسال البلاغ" color="warning" :loading="actionLoading" @click="perform('dispute')" />
          </VCardActions>
        </VCard>
      </VDialog>

      <div v-if="order.shipping_address" class="mb-4">
        <BaseCard class="pa-4" data-aos="fade-up">
          <h2 class="text-subtitle-1 font-weight-bold text-ink mb-2">عنوان التوصيل</h2>
          <p class="text-body-2 text-slate-600 mb-0">{{ shippingAddressText }}</p>
        </BaseCard>
      </div>

      <BaseCard
        v-for="(sub, index) in order.sub_orders ?? []"
        :key="sub.id"
        class="pa-5 mb-4"
        data-aos="fade-up"
        :data-aos-delay="(index % 8) * 100"
      >
        <div class="d-flex align-center justify-space-between flex-wrap gap-2 mb-3">
          <div class="d-flex align-center ga-2">
            <VIcon size="18" color="accent">mdi-storefront-outline</VIcon>
            <NuxtLink
              v-if="sub.store"
              :to="`/stores/${sub.store.slug}`"
              class="text-subtitle-1 font-weight-bold text-ink text-decoration-none"
            >
              {{ sub.store.name }}
            </NuxtLink>
            <span v-else class="text-subtitle-1 font-weight-bold text-ink">متجر</span>
          </div>
          <div class="d-flex align-center ga-2">
            <BaseBadge :label="orderStatusLabel(sub.status)" :color="orderStatusColor(sub.status)" size="small" />
            <BaseBadge
              :label="paymentStatusLabel(sub.payment_status)"
              :color="paymentStatusColor(sub.payment_status)"
              size="small"
            />
            <BaseButton
              v-if="sub.invoice"
              label="فاتورة"
              variant="ghost"
              size="small"
              @click="downloadInvoice(sub.invoice.id, sub.invoice.number)"
            />
          </div>
        </div>

        <VDivider class="mb-3" />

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
            <span class="font-weight-bold">إجمالي المتجر</span>
            <span class="font-weight-bold text-primary">{{ displayPrice(sub.total, sub.currency) }}</span>
          </div>
        </div>

        <div v-if="sub.notes" class="notes-box mt-3">
          <span class="text-caption font-weight-bold">ملاحظات: </span>
          <span class="text-caption text-slate-600">{{ sub.notes }}</span>
        </div>
      </BaseCard>

      <BaseCard class="pa-5 summary-card">
        <h2 class="text-subtitle-1 font-weight-bold text-ink mb-3">ملخص الطلب الكلي</h2>
        <div class="sub-row">
          <span>مجموع فرعي</span>
          <span>{{ displayPrice(order.subtotal, order.currency) }}</span>
        </div>
        <div class="sub-row" v-if="order.shipping_fee_minor > 0">
          <span>الشحن</span>
          <span>{{ displayPrice(order.shipping_fee, order.currency) }}</span>
        </div>
        <div class="sub-row" v-if="order.discount_minor > 0">
          <span>الخصم</span>
          <span>{{ displayPrice(order.discount, order.currency) }}</span>
        </div>
        <VDivider class="my-3" />
        <div class="sub-row sub-total-row">
          <span class="font-weight-bold">الإجمالي النهائي</span>
          <span class="text-h6 font-weight-bold text-primary">{{ displayPrice(order.total, order.currency) }}</span>
        </div>
      </BaseCard>

      <BaseCard v-if="order.status_history?.length" class="pa-5 mt-4">
        <h2 class="text-subtitle-1 font-weight-bold text-ink mb-3">سجل حالة الطلب</h2>
        <OrderStatusTimeline :entries="order.status_history" :store-names="storeNames" />
      </BaseCard>
    </template>

    <VDialog v-model="returnDialog" max-width="560">
      <VCard>
        <VCardTitle class="text-subtitle-1 font-weight-bold">طلب إرجاع/استبدال</VCardTitle>
        <VCardText>
          <VRadioGroup v-model="returnType" inline class="mb-3">
            <VRadio value="return" label="إرجاع (استرداد)" />
            <VRadio value="exchange" label="استبدال (رصيد متجر)" />
          </VRadioGroup>
          <div v-for="sub in order?.sub_orders ?? []" :key="sub.id" class="mb-3">
            <div class="font-weight-bold mb-1">{{ sub.store?.name ?? 'متجر' }}</div>
            <div v-for="it in sub.items ?? []" :key="it.id" class="d-flex align-center gap-2 mb-1">
              <span class="flex-grow-1 text-body-2">{{ it.product_name }}</span>
              <VTextField
                v-model.number="returnQtys[it.id]"
                type="number"
                density="compact"
                variant="outlined"
                style="max-width: 90px"
                :min="0"
                :max="it.quantity"
                hide-details
              />
              <span class="text-caption text-slate-500">/ {{ it.quantity }}</span>
            </div>
          </div>
          <VTextarea v-model="returnReason" rows="2" variant="outlined" density="comfortable" placeholder="سبب الإرجاع (اختياري)" hide-details class="mt-2" />
        </VCardText>
        <VCardActions>
          <VSpacer />
          <VBtn variant="text" @click="returnDialog = false">إلغاء</VBtn>
          <BaseButton label="إرسال" color="primary" :loading="returnLoading" @click="submitReturn" />
        </VCardActions>
      </VCard>
    </VDialog>
  </div>
</template>

<script setup lang="ts">
import { variantAttributeLabel } from '~/utils/variants'
import { useOrdersStore } from '~/stores/orders'
import { useBillingStore } from '~/stores/billing'
import { displayPrice } from '~/utils/money'
import {
  formatOrderDate,
  orderStatusColor,
  orderStatusLabel,
  paymentMethodLabel,
  paymentStatusColor,
  paymentStatusLabel,
} from '~/utils/orders'

definePageMeta({ layout: 'account', middleware: 'auth' })

useHead({ title: 'تفاصيل الطلب — شبكني' })

const route = useRoute()
const router = useRouter()
const ordersStore = useOrdersStore()
const billing = useBillingStore()

async function downloadInvoice(id: number, number: string) {
  await billing.downloadPdf(`/api/v1/account/invoices/${id}/pdf`, `${number}.pdf`)
}

const order = computed(() => ordersStore.customerDetail)

const storeNames = computed<Record<number, string>>(() => {
  const names: Record<number, string> = {}
  for (const sub of order.value?.sub_orders ?? []) {
    if (sub.store) {
      names[sub.id] = sub.store.name
    }
  }
  return names
})

const actionLoading = ref(false)
const disputeDialog = ref(false)
const disputeNote = ref('')

const canCancel = computed(() => {
  if (order.value?.status !== 'pending_payment') {
    return false
  }
  const subs = order.value.sub_orders ?? []
  return subs.length > 0 && subs.every((s) => s.status === 'pending_payment' || s.status === 'cancelled')
})

const canConfirmReceipt = computed(() => order.value?.status === 'delivered')

const canDispute = computed(() => order.value?.status === 'delivered')

const reorderLoading = ref(false)
async function doReorder() {
  if (!order.value) return
  reorderLoading.value = true
  try {
    await ordersStore.reorderOrder(order.value.id)
    await router.push('/cart')
  } finally {
    reorderLoading.value = false
  }
}

const canReturn = computed(() => order.value?.status === 'delivered' || order.value?.status === 'completed')

const returnDialog = ref(false)
const returnType = ref<'return' | 'exchange'>('return')
const returnReason = ref('')
const returnQtys = ref<Record<number, number>>({})
const returnLoading = ref(false)

function openReturn() {
  returnQtys.value = {}
  for (const sub of order.value?.sub_orders ?? []) {
    for (const it of sub.items ?? []) {
      returnQtys.value[it.id] = 0
    }
  }
  returnDialog.value = true
}

async function submitReturn() {
  if (!order.value) return
  returnLoading.value = true
  try {
    for (const sub of order.value.sub_orders ?? []) {
      const items = (sub.items ?? [])
        .map((it) => ({ order_item_id: it.id, quantity: returnQtys.value[it.id] || 0 }))
        .filter((x) => x.quantity > 0)
      if (!items.length) continue
      await billing.createReturn({
        order_id: order.value.id,
        sub_order_id: sub.id,
        type: returnType.value,
        reason: returnReason.value.trim() || null,
        items,
      })
    }
    returnDialog.value = false
    await router.push('/account/returns')
  } finally {
    returnLoading.value = false
  }
}

async function perform(action: 'cancel' | 'complete' | 'dispute'): Promise<void> {
  if (!order.value || actionLoading.value) {
    return
  }
  actionLoading.value = true
  try {
    if (action === 'cancel') {
      await ordersStore.cancelOrder(order.value.id)
    } else if (action === 'complete') {
      await ordersStore.completeOrder(order.value.id)
    } else {
      await ordersStore.disputeOrder(order.value.id, disputeNote.value.trim() || null)
    }
    disputeDialog.value = false
    disputeNote.value = ''
    await load()
  } catch (e) {
    // يُعرض الخطأ عبر BaseErrorState عند فشل تحميل التفاصيل
  } finally {
    actionLoading.value = false
  }
}

function variantLabel(attributes: Record<string, string> | null): string {
  if (attributes && Object.keys(attributes).length > 0) {
    return Object.entries(attributes).map(([key, value]) => `${variantAttributeLabel(key)}: ${value}`).join(' — ')
  }
  return ''
}

const shippingAddressText = computed(() => {
  const address = order.value?.shipping_address
  if (!address) {
    return ''
  }
  return [address.address_line1, address.city, address.region, address.country]
    .filter((part) => typeof part === 'string' && part.length > 0)
    .join('، ')
})

async function load(): Promise<void> {
  try {
    await ordersStore.fetchCustomerOrder(String(route.params.id))
  } catch {
    /* تُعرض رسالة الخطأ عبر الستور */
  }
}

watch(
  () => route.params.id,
  () => {
    if (route.name?.toString().startsWith('account-orders-')) {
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
  max-width: 320px;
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

.summary-card {
  max-width: 420px;
}

.notes-box {
  border-radius: var(--shk-radius-md);
  background: var(--shk-color-surface-soft);
  padding: 0.625rem 0.875rem;
}
</style>
