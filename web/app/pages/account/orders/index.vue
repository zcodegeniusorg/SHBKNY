<template>
  <div>
    <div class="d-flex align-center justify-space-between flex-wrap gap-3 mb-5" data-aos="fade-down" data-aos-duration="800">
      <div>
        <h1 class="text-h5 font-weight-bold text-ink mb-1">طلباتي</h1>
        <p class="text-body-2 text-slate-600 mb-0">متابعة طلباتك وحالاتها لدى كل متجر.</p>
      </div>
    </div>

    <BaseSkeleton v-if="ordersStore.customerLoading && !ordersStore.customerOrders.length" type="card" :lines="5" />

    <BaseErrorState
      v-else-if="ordersStore.customerError && !ordersStore.customerOrders.length"
      title="تعذّر تحميل الطلبات"
      :description="ordersStore.customerError"
      @retry="load()"
    />

    <BaseEmptyState
      v-else-if="!ordersStore.customerOrders.length"
      icon="mdi-package-variant-closed-remove"
      title="لا توجد طلبات بعد"
      text="عندما تُكمل أول طلب ستظهر طلباتك هنا."
      action-text="تصفّح المتاجر"
      @action="router.push('/stores')"
    />

    <div v-else class="orders-list">
      <BaseCard
        v-for="(order, index) in ordersStore.customerOrders"
        :key="order.id"
        class="order-row"
        data-aos="fade-up"
        :data-aos-delay="(index % 10) * 100"
      >
        <NuxtLink :to="`/account/orders/${order.id}`" class="order-link text-decoration-none">
          <div class="order-main">
            <div>
              <div class="order-number font-weight-bold" dir="ltr">{{ order.order_number }}</div>
              <div class="text-caption text-slate-500 mt-1">{{ formatOrderDate(order.created_at) }}</div>
            </div>
            <div class="order-totals">
              <div class="text-subtitle-1 font-weight-bold text-primary">
                {{ displayPrice(order.total, order.currency) }}
              </div>
              <div class="text-caption text-slate-500">
                {{ paymentMethodLabel(order.payment_method) }} • {{ order.sub_orders?.length ?? 1 }} متجر
              </div>
            </div>
          </div>
          <div class="order-footer">
            <BaseBadge :label="orderStatusLabel(order.status)" :color="orderStatusColor(order.status)" size="small" />
            <span class="text-caption text-slate-600 ms-auto d-flex align-center">
              <VIcon icon="mdi-chevron-left" size="16" />
              عرض التفاصيل
            </span>
          </div>
        </NuxtLink>
      </BaseCard>

      <div v-if="meta && meta.last_page > 1" class="d-flex justify-center mt-6">
        <VPagination
          :model-value="meta.current_page"
          :length="meta.last_page"
          rounded
          @update:model-value="load(Number($event))"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { PaginationMeta } from '~/types/account'
import { useOrdersStore } from '~/stores/orders'
import { displayPrice } from '~/utils/money'
import {
  formatOrderDate,
  orderStatusColor,
  orderStatusLabel,
  paymentMethodLabel,
} from '~/utils/orders'

definePageMeta({ layout: 'account', middleware: 'auth' })

useHead({ title: 'طلباتي — شبكني' })

const router = useRouter()
const ordersStore = useOrdersStore()

const meta = computed(() => ordersStore.customerMeta)

async function load(page = 1): Promise<void> {
  try {
    await ordersStore.fetchCustomerOrders(page)
  } catch {
    /* تُعرض رسالة الخطأ عبر الستور */
  }
}

onMounted(() => {
  void load()
})
</script>

<style scoped>
.order-row {
  margin-bottom: 0.875rem;
  transition: border-color var(--shk-duration-fast) ease, box-shadow var(--shk-duration-fast) ease;
}

.order-row:hover {
  border-color: var(--shk-color-accent);
  box-shadow: var(--shk-shadow-accent);
}

.order-link {
  display: block;
  padding: 1rem 1.25rem;
  color: var(--shk-color-ink);
}

.order-main {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
}

.order-number {
  color: var(--shk-color-primary);
}

.order-totals {
  text-align: end;
}

.order-footer {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.875rem;
  padding-top: 0.75rem;
  border-top: 1px solid var(--shk-color-gray-100);
}
</style>