<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useCartStore } from '~/stores/cart'
import { displayPrice } from '~/utils/money'

/**
 * حقل كوبون مشترك بين السلة وإتمام الطلب (S2).
 *
 * - يعرض الكوبون المخزَّن على السلة مع قيمته أو علامة «غير صالح».
 * - المعاينة (preview) تُظهر قيمة الخصم قبل التأكيد؛ التطبيق يخزّنه
 *   على السلة فيُطبَّق تلقائيًا عند إتمام الطلب (يُعاد التحقق خادميًا).
 */
const cart = useCartStore()
const { cart: cartModel, currency, couponError } = storeToRefs(cart)

const code = ref('')
const busy = ref(false)
const localError = ref('')

const applied = computed(() => cartModel.value?.coupon ?? null)
const canPreview = computed(() => !cart.isEmpty && !busy.value && code.value.trim() !== '')

function freeShippingFor(group: number): boolean {
  return applied.value?.free_shipping_stores?.includes(group) ?? false
}

async function doPreview(): Promise<void> {
  localError.value = ''
  try {
    const preview = await cart.previewCoupon(code.value.trim()).catch(() => null)
    if (preview === null) {
      return
    }
    localError.value = `الخصم المتوقع: ${displayPrice(preview.discount, currency.value)}` +
      (preview.free_shipping ? ' + شحن مجاني' : '')
  } catch {
    /* تُمسك رسالة الخطأ في المتجر */
  }
}

async function doApply(): Promise<void> {
  localError.value = ''
  busy.value = true
  try {
    await cart.applyCoupon(code.value.trim())
    code.value = ''
  } catch {
    /* تُمسك رسالة الخطأ في couponError بالمتجر */
  } finally {
    busy.value = false
  }
}

async function doRemove(): Promise<void> {
  busy.value = true
  try {
    await cart.removeCoupon()
  } catch {
    /* تُمسك رسالة الخطأ في المتجر */
  } finally {
    busy.value = false
  }
}

function applyFreeShippingToGroup(total: string, group: number): string {
  if (!freeShippingFor(group)) {
    return displayPrice(total, currency.value)
  }
  return `${displayPrice(total, currency.value)} (شحن مجاني)`
}
</script>

<template>
  <div class="coupon-field">
    <label class="text-caption text-slate-600">كود الخصم</label>

    <!-- كوبون مطبَّق -->
    <div v-if="applied" class="d-flex align-center justify-space-between mt-2">
      <div v-if="applied.invalid" class="d-flex align-center gap-2">
        <VIcon size="18" color="warning">mdi-alert-circle-outline</VIcon>
        <span class="text-body-2 font-weight-semibold" dir="ltr">{{ applied.code }}</span>
        <span class="text-caption text-warning">لم يعد صالحًا</span>
      </div>
      <div v-else class="applied-chip d-flex align-center gap-2">
        <VIcon size="18" color="success">mdi-ticket-check</VIcon>
        <span class="text-body-2 font-weight-semibold" dir="ltr">{{ applied.code }}</span>
        <span v-if="applied.discount_minor" class="chip-value">
          −{{ displayPrice(applied.discount ?? '0', currency) }}
        </span>
        <span v-else-if="applied.free_shipping" class="chip-value chip-value--ship">شحن مجاني</span>
        <button type="button" class="chip-remove" :disabled="busy" title="إزالة الكوبون" @click="doRemove">
          <VIcon size="16" :color="busy ? 'disabled' : 'error'">mdi-close</VIcon>
        </button>
      </div>
    </div>

    <!-- إدخال كود -->
    <div v-else class="d-flex align-center gap-2">
      <BaseTextField
        v-model="code"
        placeholder="أدخل الكود..."
        dir="ltr"
        class="coupon-input"
        clearable
        hide-details
        :disabled="busy || cart.isEmpty"
        @keydown.enter="canPreview ? doPreview() : undefined"
      />
      <VBtn
        color="accent"
        variant="tonal"
        size="small"
        :loading="busy"
        :disabled="!canPreview"
        @click="doApply"
      >
        تطبيق
      </VBtn>
    </div>

    <div v-if="couponError" class="text-caption text-error mt-1">{{ couponError }}</div>
    <div v-else-if="localError" class="text-caption text-success mt-1">{{ localError }}</div>

    <!-- تلميح الشحن المجاني لكل متجر (S2) -->
    <div v-if="applied?.free_shipping_stores && applied.free_shipping_stores.length" class="coupon-stores mt-2">
      <span
        v-for="group in cart.stores"
        :key="group.id"
        class="coupon-store-tag"
        :class="{ 'coupon-store-tag--free': freeShippingFor(group.id) }"
      >
        <VIcon size="12">{{ freeShippingFor(group.id) ? 'mdi-truck-check-outline' : 'mdi-truck-outline' }}</VIcon>
        {{ group.name }}: {{ freeShippingFor(group.id) ? 'شحن مجاني' : 'شحن اعتيادي' }}
      </span>
    </div>
  </div>
</template>

<style scoped>
.coupon-input {
  max-width: 220px;
}

.applied-chip,
.coupon-store-tag {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
}

.applied-chip {
  padding: 0.25rem 0.5rem;
  border-radius: var(--shk-radius-full);
  background: var(--shk-color-surface-soft);
}

.chip-value {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--shk-color-success);
}

.chip-value--ship {
  color: var(--shk-color-primary);
}

.chip-remove {
  border: none;
  background: transparent;
  padding: 0.125rem;
  cursor: pointer;
  display: flex;
}

.coupon-stores {
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem;
}

.coupon-store-tag {
  font-size: 0.6875rem;
  padding: 0.125rem 0.5rem;
  border-radius: var(--shk-radius-full);
  background: var(--shk-color-gray-100);
  color: var(--shk-color-slate-600);
}

.coupon-store-tag--free {
  background: rgba(var(--shk-color-success-rgb, 0, 128, 60), 0.08);
  color: var(--shk-color-success);
}
</style>
