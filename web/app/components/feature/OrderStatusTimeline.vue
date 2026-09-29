<template>
  <VTimeline
    v-if="entries.length > 0"
    density="compact"
    side="end"
    align="start"
    truncate-line="both"
    class="order-status-timeline"
    data-testid="order-status-timeline"
  >
    <VTimelineItem
      v-for="entry in entries"
      :key="entry.id"
      :dot-color="orderStatusColor(entry.to_status)"
      size="x-small"
      class="order-status-timeline__item"
    >
      <div class="d-flex flex-wrap align-center ga-2">
        <BaseBadge
          :label="orderStatusLabel(entry.to_status)"
          :color="orderStatusColor(entry.to_status)"
          size="small"
        />
        <span class="text-caption text-slate-500">{{ formatOrderDate(entry.created_at) }}</span>
      </div>

      <div class="text-caption text-slate-600 mt-1">
        <span class="order-status-timeline__actor">{{ actorLabel(entry.actor) }}</span>
        <template v-if="storeName(entry)">
          <span class="mx-1" aria-hidden="true">•</span>
          <span class="order-status-timeline__store">{{ storeName(entry) }}</span>
        </template>
      </div>

      <p v-if="entry.note" class="order-status-timeline__note text-caption text-slate-600 mt-2 mb-0">
        {{ entry.note }}
      </p>
    </VTimelineItem>
  </VTimeline>
</template>

<script setup lang="ts">
import type { OrderStatusActor, OrderStatusHistoryEntry } from '~/types/orders'
import { formatOrderDate, orderStatusColor, orderStatusLabel } from '~/utils/orders'

const props = withDefaults(
  defineProps<{
    entries: OrderStatusHistoryEntry[]
    /** sub_order_id → اسم المتجر، لوسم كل صف فرعي في صفحة العميل. */
    storeNames?: Record<number, string>
  }>(),
  {
    storeNames: undefined,
  },
)

const ACTOR_LABELS: Record<OrderStatusActor, string> = {
  customer: 'العميل',
  merchant: 'التاجر',
  admin: 'الإدارة',
  system: 'النظام',
}

function actorLabel(actor: OrderStatusActor): string {
  return ACTOR_LABELS[actor] ?? actor
}

function storeName(entry: OrderStatusHistoryEntry): string | null {
  if (entry.sub_order_id === null || !props.storeNames) {
    return null
  }
  return props.storeNames[entry.sub_order_id] ?? null
}
</script>

<style scoped>
.order-status-timeline__note {
  border-radius: var(--shk-radius-md);
  background: var(--shk-color-surface-soft);
  padding: 0.5rem 0.75rem;
}
</style>
