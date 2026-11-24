<template>
  <VContainer :max-width="'var(--shk-container-max-width)'" class="py-6">
    <VBreadcrumbs class="px-0 pt-4 pb-3" data-aos="fade-down">
      <VBreadcrumbsItem to="/">الرئيسية</VBreadcrumbsItem>
      <VBreadcrumbsItem class="font-weight-semibold">السلة</VBreadcrumbsItem>
    </VBreadcrumbs>

    <h1 class="text-h4 font-weight-bold text-ink mb-2">سلة التسوق</h1>
    <p v-if="!cartStore.isEmpty" class="text-body-2 text-slate-600 mb-5">
      {{ cartStore.itemsCount }} عنصرًا عبر {{ cartStore.stores.length }} متجر
    </p>

    <VRow>
      <VCol cols="12" lg="8" data-aos="fade-up">
        <div v-if="cartStore.loading && cartStore.cart === null">
          <BaseSkeleton type="card" :lines="4" class="mb-4" />
          <BaseSkeleton type="card" :lines="4" />
        </div>

        <BaseEmptyState
          v-else-if="cartStore.isEmpty && !cartStore.unavailable.length"
          icon="mdi-cart-off"
          title="سلتك فارغة"
          text="لا توجد عناصر بعد — تصفّح المتاجر والمنتجات لتبدأ التسوق."
          action-text="تصفّح المتاجر"
          class="my-8"
          @action="router.push('/stores')"
        />

        <template v-else>
          <BaseCard v-for="line in cartStore.unavailable" :key="`${line.product_id}:${line.variant_id}`" class="pa-5 mb-4">
            <span>المنتج {{ line.product_id }}: {{ unavailableReason(line.reason) }}</span>
            <VBtn variant="text" color="error" @click="cartStore.removeUnavailable(line)">إزالة</VBtn>
          </BaseCard>
          <div v-if="cartStore.error" class="mb-4">
            <BaseAlert
              :model-value="true"
              type="error"
              :text="cartStore.error"
              dismissible
              @update:model-value="cartStore.error = ''"
            />
          </div>

          <div class="cart-store-cards">
            <BaseCard
              v-for="(group, index) in cartStore.stores"
              :key="group.id"
              class="pa-5 mb-4"
              data-aos="fade-up"
              :data-aos-delay="(index % 6) * 100"
            >
              <div class="d-flex align-center justify-space-between mb-3">
                <NuxtLink :to="`/stores/${group.slug}`" class="store-heading text-decoration-none">
                  <VIcon size="18" color="accent">mdi-storefront-outline</VIcon>
                  <span class="text-subtitle-1 font-weight-bold text-ink">{{ group.name }}</span>
                </NuxtLink>
                <span class="text-body-2 font-weight-semibold text-slate-500">
                  {{ displayPrice(group.total, cartStore.currency) }}
                </span>
              </div>

              <VDivider class="mb-2" />

              <div v-for="line in group.items" :key="line.id" class="cart-full-line">
                <NuxtLink :to="`/products/${line.product.public_id}`" class="cart-full-media text-decoration-none">
                  <VImg
                    v-if="line.product.main_image || line.variant?.image"
                    :src="assetUrl(line.variant?.image ?? line.product.main_image)"
                    :alt="line.product.name"
                    cover
                    width="72"
                    height="72"
                  />
                  <div v-else class="cart-full-media--placeholder">
                    <VIcon size="28">mdi-image-outline</VIcon>
                  </div>
                </NuxtLink>

                <div class="cart-full-body">
                  <NuxtLink
                    :to="`/products/${line.product.public_id}`"
                    class="cart-full-name text-decoration-none"
                  >
                    {{ line.product.name }}
                  </NuxtLink>
                  <div v-if="line.variant" class="cart-full-variant">{{ variantLabel(line.variant.attributes) }}</div>

                  <div class="d-flex align-center flex-wrap gap-3 mt-2">
                    <div class="qty-stepper">
                      <button
                        type="button"
                        class="qty-btn"
                        :disabled="line.quantity <= 1 || cartStore.isMutating(line.id)"
                        @click="changeQty(line.id, line.quantity - 1)"
                      >
                        <VIcon size="18">mdi-minus</VIcon>
                      </button>
                      <span class="qty-value text-body-2 font-weight-bold">{{ line.quantity }}</span>
                      <button
                        type="button"
                        class="qty-btn"
                        :disabled="cartStore.isMutating(line.id)"
                        @click="changeQty(line.id, line.quantity + 1)"
                      >
                        <VIcon size="18">mdi-plus</VIcon>
                      </button>
                    </div>

                    <div class="cart-full-remove">
                      <VBtn
                        variant="text"
                        color="error"
                        size="small"
                        :loading="cartStore.isMutating(line.id)"
                        :prepend-icon="'mdi-trash-can-outline'"
                        @click="removeLine(line.id)"
                      >
                        إزالة
                      </VBtn>
                    </div>

                    <div class="ms-auto text-end">
                      <div class="text-body-2 text-slate-500">
                        {{ displayPrice(line.unit_price, cartStore.currency) }} × {{ line.quantity }}
                      </div>
                      <div class="text-subtitle-1 font-weight-bold text-primary">
                        {{ displayPrice(line.line_total, cartStore.currency) }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </BaseCard>
          </div>

          <div class="d-flex justify-center my-4">
            <BaseButton variant="outline" color="error" label="تفريغ السلة" :loading="clearing" @click="clearCart" />
          </div>
        </template>
      </VCol>

      <VCol cols="12" lg="4">
        <BaseCard v-if="!cartStore.isEmpty" class="pa-5 sticky-summary" data-aos="fade-up" data-aos-delay="100">
          <h2 class="text-h6 font-weight-bold text-ink mb-4">ملخص الطلب</h2>

          <div class="summary-row">
            <span>عدد العناصر</span>
            <span>{{ cartStore.itemsCount }}</span>
          </div>
          <div class="summary-row" v-for="group in cartStore.stores" :key="group.id">
            <span class="text-slate-600">{{ group.name }}</span>
            <span>{{ displayPrice(group.total, cartStore.currency) }}</span>
          </div>

          <div class="my-3">
            <CouponField />
          </div>

          <VDivider class="my-3" />

          <div v-if="cartStore.cart?.coupon?.discount_minor" class="summary-row">
            <span class="text-slate-600">الخصم ({{ cartStore.cart.coupon.code }})</span>
            <span class="font-weight-semibold text-success">
              −{{ displayPrice(cartStore.cart.coupon.discount ?? '0', cartStore.currency) }}
            </span>
          </div>

          <div class="summary-row summary-total">
            <span class="font-weight-bold">الإجمالي</span>
            <span class="text-h6 font-weight-bold text-primary">{{ displayPrice(cartStore.total, cartStore.currency) }}</span>
          </div>
          <p class="text-caption text-slate-400 mt-1 mb-0 d-flex align-center gap-1">
            <VIcon size="12">mdi-information-outline</VIcon>
            الإجمالي هنا قبل الخصم والشحن — يُحسب الدقيق عند التأكيد.
          </p>

          <BaseButton
            :label="authStore.isAuthenticated ? 'إتمام الشراء' : 'أكمل الشراء'"
            color="accent"
            block
            class="mt-4"
            :to="authStore.isAuthenticated ? '/checkout' : '/login?redirect=/checkout'"
          />
          <p class="text-caption text-slate-500 text-center mt-2 mb-0">
            سيُوزَّع طلبك على المتاجر المعنية ويُحسب الشحن عند التأكيد.
          </p>
        </BaseCard>
      </VCol>
    </VRow>
  </VContainer>
</template>

<script setup lang="ts">
import { variantAttributeLabel } from '~/utils/variants'
import { useCartStore } from '~/stores/cart'
import { useAuthStore } from '~/stores/auth'
import { unavailableReason } from '~/utils/guest-cart'
import { displayPrice } from '~/utils/money'
import { mapFetchError } from '~/utils/http'

definePageMeta({})

const router = useRouter()
const cartStore = useCartStore()
const authStore = useAuthStore()
const assetUrl = useAssetUrl()
const clearing = ref(false)

onMounted(() => {
  cartStore.refresh().catch(() => {})
})

function variantLabel(attributes: Record<string, string> | null): string {
  if (attributes && Object.keys(attributes).length > 0) {
    return Object.entries(attributes).map(([key, value]) => `${variantAttributeLabel(key)}: ${value}`).join(' — ')
  }
  return ''
}

async function changeQty(itemId: number, quantity: number): Promise<void> {
  try {
    await cartStore.updateQuantity(itemId, quantity)
  } catch (e) {
    if (mapFetchError(e).code === 'insufficient_stock') {
      await cartStore.refresh()
    }
  }
}

async function removeLine(itemId: number): Promise<void> {
  try {
    await cartStore.remove(itemId)
  } catch {
    /* تُحدَّث الحالة عند النجاح فقط */
  }
}

async function clearCart(): Promise<void> {
  clearing.value = true
  try {
    await cartStore.clear()
  } finally {
    clearing.value = false
  }
}
</script>

<style scoped>
.store-heading {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
}

.cart-full-line {
  display: flex;
  gap: 1rem;
  padding: 0.875rem 0;
  border-bottom: 1px solid var(--shk-color-gray-100);
}

.cart-full-line:last-child {
  border-bottom: none;
}

.cart-full-media {
  flex-shrink: 0;
  width: 72px;
  height: 72px;
  border-radius: var(--shk-radius-lg);
  overflow: hidden;
  background: var(--shk-color-surface-soft);
}

.cart-full-media--placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--shk-color-gray-400);
}

.cart-full-body {
  flex: 1;
  min-width: 0;
}

.cart-full-name {
  display: block;
  color: var(--shk-color-ink);
  font-weight: 600;
  line-height: 1.4;
}

.cart-full-variant {
  color: var(--shk-color-slate-600);
  font-size: 0.875rem;
  margin-top: 0.125rem;
}

.qty-stepper {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--shk-color-gray-300);
  border-radius: var(--shk-radius-full);
  overflow: hidden;
  height: 38px;
}

.qty-btn {
  width: 38px;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  color: var(--shk-color-primary);
  cursor: pointer;
}

.qty-btn:disabled {
  color: var(--shk-color-gray-400);
  cursor: not-allowed;
}

.qty-value {
  min-width: 38px;
  text-align: center;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding-block: 0.375rem;
  font-size: var(--shk-font-size-sm);
}

.summary-total {
  align-items: baseline;
}

.sticky-summary {
  position: sticky;
  top: 96px;
}

@media (min-width: 1280px) {
  .sticky-summary {
    position: sticky;
  }
}
</style>
