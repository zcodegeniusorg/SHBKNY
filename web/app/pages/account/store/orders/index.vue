<template>
  <div>
    <!-- Page header -->
    <div class="d-flex align-center justify-space-between flex-wrap gap-4 mb-6" data-aos="fade-down" data-aos-duration="800">
      <div class="d-flex align-center ga-3">
        <div class="shk-section-icon">
          <VIcon size="22">mdi-clipboard-text-outline</VIcon>
        </div>
        <div>
          <div class="text-h6 font-weight-bold">طلباتي (المتاجر)</div>
          <p class="text-body-2 text-slate-600 mb-0">الطلبات الواردة إلى متاجرك وحالاتها.</p>
        </div>
      </div>
    </div>

    <BaseSkeleton v-if="orders.merchantLoading && !orders.merchantOrders.length" type="card" :lines="5" />

    <BaseErrorState
      v-else-if="orders.merchantError && !orders.merchantOrders.length"
      title="تعذّر تحميل الطلبات"
      :description="orders.merchantError"
      @retry="load()"
    />

    <BaseEmptyState
      v-else-if="!orders.merchantOrders.length"
      icon="mdi-clipboard-text-outline"
      title="لا توجد طلبات بعد"
      text="عندما يطلب العملاء من متجرك ستظهر الطلبات هنا."
    />

    <div v-else>
      <BaseCard class="mb-6 overflow-hidden" data-aos="fade-up">
        <VTable class="shk-orders-table">
          <thead>
          <tr>
            <th class="text-right">المتجر</th>
            <th class="text-right">رقم الطلب</th>
            <th class="text-right">المنتجات</th>
            <th class="text-right">الإجمالي</th>
            <th class="text-right">الحالة</th>
            <th class="text-right text-nowrap">التاريخ</th>
            <th class="text-left text-nowrap" style="width: 1%;">إجراءات</th>
          </tr>
          </thead>
          <tbody>
          <tr v-for="sub in orders.merchantOrders" :key="sub.id">
            <td>
              <NuxtLink :to="sub.store ? `/stores/${sub.store.slug}` : '#'" class="store-name font-weight-bold text-decoration-none">
                {{ sub.store?.name ?? 'متجر' }}
              </NuxtLink>
            </td>
            <td>
              <NuxtLink :to="`/account/store/orders/${sub.id}`" class="order-number text-decoration-none" dir="ltr">
                #{{ sub.public_id }}
              </NuxtLink>
            </td>
            <td class="text-body-2 text-slate-600">
              <span v-if="(sub.items?.length ?? 0) > 0">{{ firstItems(sub.items) }}</span>
              <span v-else>—</span>
            </td>
            <td class="text-body-1 font-weight-bold text-primary text-nowrap">
              {{ displayPrice(sub.total, sub.currency) }}
            </td>
            <td>
              <div class="d-flex align-center ga-2">
                <BaseBadge :label="orderStatusLabel(sub.status)" :color="orderStatusColor(sub.status)" size="small" />
                <span v-if="isAwaitingDispatch(sub.status)" class="text-caption text-warning">بانتظار التجهيز</span>
              </div>
            </td>
            <td class="text-caption text-slate-600 text-nowrap">{{ formatOrderDate(sub.created_at) }}</td>
            <td class="text-left">
              <VBtn :to="`/account/store/orders/${sub.id}`" variant="tonal" size="small" prepend-icon="mdi-eye-outline">
                تفاصيل
              </VBtn>
            </td>
          </tr>
          </tbody>
        </VTable>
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
import type { OrderItemView, OrderStatus } from '~/types/orders'
import { useOrdersStore } from '~/stores/orders'
import { displayPrice } from '~/utils/money'
import { formatOrderDate, orderStatusColor, orderStatusLabel } from '~/utils/orders'

definePageMeta({ layout: 'merchant', middleware: 'merchant' })

useHead({ title: 'طلبات متاجري — شبكني' })

const orders = useOrdersStore()

const meta = computed(() => orders.merchantMeta)

function firstItems(items?: OrderItemView[]): string {
  if (!items || items.length === 0) {
    return '—'
  }
  const names = items.slice(0, 2).map((item) => item.product_name)
  const extra = items.length > 2 ? ` +${items.length - 2}` : ''
  return `${names.join('، ')}${extra}`
}

function isAwaitingDispatch(status: OrderStatus): boolean {
  return status === 'pending_payment' || status === 'paid'
}

async function load(page = 1): Promise<void> {
  try {
    await orders.fetchMerchantOrders(page)
  } catch {
    /* تُعرض رسالة الخطأ عبر الستور */
  }
}

onMounted(() => {
  void load()
})
</script>

<style scoped>
.shk-section-icon {
  width: 49px;
  height: 49px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--shk-radius-lg);
  background: var(--shk-color-primary-soft);
  color: var(--shk-color-primary);
}

.shk-orders-table :deep(th) {
  background: var(--shk-color-surface-soft);
  font-weight: 700;
  font-size: 0.8125rem;
  color: var(--shk-color-ink);
  letter-spacing: 0.02em;
}

.shk-orders-table :deep(tbody tr) {
  transition: background-color var(--shk-duration-fast) ease;
}

.shk-orders-table :deep(tbody tr:hover) {
  background: var(--shk-color-surface-soft);
}

.store-name {
  color: var(--shk-color-ink);
}

.order-number {
  color: var(--shk-color-primary);
  font-weight: 600;
}
</style>