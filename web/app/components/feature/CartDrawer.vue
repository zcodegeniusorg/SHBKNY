<template>
  <VNavigationDrawer
    :model-value="cartStore.open"
    temporary
    location="end"
    width="420"
    class="cart-drawer"
    @update:model-value="(v: boolean) => (v ? cartStore.openDrawer() : cartStore.closeDrawer())"
  >
    <div class="cart-drawer-header d-flex align-center justify-space-between">
      <div class="d-flex align-center ga-2">
        <VIcon icon="mdi-cart-outline" color="primary" />
        <span class="text-subtitle-1 font-weight-bold text-ink">سلة التسوق</span>
        <span v-if="cartStore.productsCount > 0" class="cart-count-chip">{{ cartStore.productsCount }}</span>
      </div>
      <VBtn icon variant="text" size="small" aria-label="إغلاق السلة" @click="cartStore.closeDrawer()">
        <VIcon>mdi-close</VIcon>
      </VBtn>
    </div>

    <VDivider />

    <ClientOnly>
      <!-- غير مسجّل: الحساب الإجباري للإضافة -->
      <div v-if="!authStore.isAuthenticated" class="cart-pane-gate">
        <BaseEmptyState
          icon="mdi-lock-outline"
          title="سجّل دخولك أولًا"
          text="السلة مرتبطة بحسابك — يُرجى تسجيل الدخول لمتابعة التسوق."
          action-text="تسجيل الدخول"
          @action="goLogin"
        />
      </div>

      <div v-else-if="cartStore.loading && cartStore.cart === null" class="cart-pane-body">
        <BaseSkeleton type="list" :lines="4" class="mx-3 mt-4" />
        <BaseSkeleton type="card" :lines="2" class="mx-3 mt-3" />
      </div>

      <div v-else-if="cartStore.isEmpty" class="cart-pane-body">
        <BaseEmptyState
          icon="mdi-cart-off"
          title="سلتك فارغة"
          text="لا توجد عناصر بعد — تصفّح المتاجر والمنتجات لتبدأ."
          action-text="تصفّح المتاجر"
          @action="goStores"
        />
      </div>

      <div v-else class="cart-pane-body">
        <div v-if="cartStore.error" class="px-3 pt-3">
          <BaseAlert
            :model-value="true"
            type="error"
            :text="cartStore.error"
            dismissible
            @update:model-value="false"
          />
        </div>

        <div class="cart-groups">
          <div v-for="group in cartStore.stores" :key="group.id" class="cart-group">
            <NuxtLink :to="`/stores/${group.slug}`" class="cart-group-store text-decoration-none" @click="cartStore.closeDrawer()">
              <VIcon size="16" class="cart-group-store-icon">mdi-storefront-outline</VIcon>
              <span class="text-body-2 font-weight-bold text-ink">{{ group.name }}</span>
            </NuxtLink>

            <div v-for="line in group.items" :key="line.id" class="cart-line">
              <NuxtLink
                :to="`/products/${line.product.public_id}`"
                class="cart-line-media"
                :aria-label="line.product.name"
                @click="cartStore.closeDrawer()"
              >
                <VImg
                  v-if="line.product.main_image || line.variant?.image"
                  :src="assetUrl(line.variant?.image ?? line.product.main_image)"
                  :alt="line.product.name"
                  cover
                  width="56"
                  height="56"
                />
                <div v-else class="cart-line-media--placeholder">
                  <VIcon size="22">mdi-image-outline</VIcon>
                </div>
              </NuxtLink>

              <div class="cart-line-body">
                <NuxtLink
                  :to="`/products/${line.product.public_id}`"
                  class="cart-line-name text-decoration-none"
                  @click="cartStore.closeDrawer()"
                >
                  {{ line.product.name }}
                </NuxtLink>
                <div v-if="line.variant" class="cart-line-variant">{{ variantLabel(line.variant.attributes) }}</div>

                <div class="cart-line-row">
                  <div class="qty-stepper">
                    <button
                      type="button"
                      class="qty-btn"
                      :disabled="line.quantity <= 1 || cartStore.isMutating(line.id)"
                      @click="changeQty(line.id, line.quantity - 1)"
                    >
                      <VIcon size="16">mdi-minus</VIcon>
                    </button>
                    <span class="qty-value text-body-2 font-weight-bold">{{ line.quantity }}</span>
                    <button
                      type="button"
                      class="qty-btn"
                      :disabled="cartStore.isMutating(line.id)"
                      @click="changeQty(line.id, line.quantity + 1)"
                    >
                      <VIcon size="16">mdi-plus</VIcon>
                    </button>
                  </div>

                  <div class="cart-line-pricing text-end">
                    <div class="cart-line-total text-body-2 font-weight-bold text-ink">
                      {{ displayPrice(line.line_total, cartStore.currency) }}
                    </div>
                    <div class="text-caption text-slate-500">
                      {{ displayPrice(line.unit_price, cartStore.currency) }} × {{ line.quantity }}
                    </div>
                  </div>

                  <VBtn
                    icon
                    variant="text"
                    size="x-small"
                    color="error"
                    :loading="cartStore.isMutating(line.id)"
                    :aria-label="'إزالة ' + line.product.name"
                    @click="removeLine(line)"
                  >
                    <VIcon size="18">mdi-trash-can-outline</VIcon>
                  </VBtn>
                </div>
              </div>
            </div>

            <div class="cart-group-total text-body-2 font-weight-bold">
              <span>المجموع الفرعي</span>
              <span>{{ displayPrice(group.total, cartStore.currency) }}</span>
            </div>
          </div>
        </div>
      </div>

      <template #fallback>
        <div class="cart-pane-body">
          <BaseSkeleton type="list" :lines="3" class="mx-3 mt-4" />
        </div>
      </template>
    </ClientOnly>

    <template #append>
      <div v-if="authStore.isAuthenticated && !cartStore.isEmpty" class="cart-drawer-footer">
        <div class="cart-drawer-total d-flex justify-space-between align-center">
          <span class="text-subtitle-2 font-weight-semibold text-slate-600">الإجمالي</span>
          <span class="text-h6 font-weight-bold text-primary">
            {{ displayPrice(cartStore.total, cartStore.currency) }}
          </span>
        </div>
        <BaseButton
          label="إتمام الشراء"
          color="accent"
          block
          :disabled="true"
          title="يُتاح في النطاق 3.2 (Checkout)"
          class="mt-2"
        />
        <NuxtLink to="/cart" class="text-decoration-none" @click="cartStore.closeDrawer()">
          <BaseButton label="عرض السلة الكاملة" variant="outline" color="primary" block class="mt-2" />
        </NuxtLink>
      </div>
    </template>
  </VNavigationDrawer>
</template>

<script setup lang="ts">
import { variantAttributeLabel } from '~/utils/variants'
import { useAuthStore } from '~/stores/auth'
import { useCartStore } from '~/stores/cart'
import { displayPrice } from '~/utils/money'
import { mapFetchError } from '~/utils/http'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const cartStore = useCartStore()
const assetUrl = useAssetUrl()

onMounted(() => {
  if (authStore.isAuthenticated) {
    cartStore.refresh().catch(() => {})
  }
})

function goLogin(): void {
  cartStore.closeDrawer()
  router.push({ path: '/login', query: { redirect: route.fullPath } })
}

function goStores(): void {
  cartStore.closeDrawer()
  router.push('/stores')
}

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

async function removeLine(line: { id: number; product: { name: string } }): Promise<void> {
  try {
    await cartStore.remove(line.id)
  } catch {
    /* تبقى الحالة الحالية */
  }
}
</script>

<style scoped>
.cart-drawer {
  background: var(--shk-color-surface);
}

.cart-drawer-header {
  padding: 0.875rem 1rem;
}

.cart-count-chip {
  min-width: 22px;
  height: 22px;
  padding-inline: 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--shk-radius-full);
  background: var(--shk-color-secondary);
  color: #fff;
  font-size: 0.75rem;
  font-weight: 700;
}

.cart-pane-body {
  padding: 0.5rem 0 1rem;
}

.cart-pane-gate {
  padding: 1rem;
}

.cart-groups {
  display: flex;
  flex-direction: column;
}

.cart-group {
  padding: 0.875rem 1rem;
  border-bottom: 1px solid var(--shk-color-gray-200);
}

.cart-group:last-child {
  border-bottom: none;
}

.cart-group-store {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  margin-bottom: 0.5rem;
}

.cart-group-store-icon {
  color: var(--shk-color-accent);
}

.cart-line {
  display: flex;
  gap: 0.75rem;
  padding: 0.5rem 0;
}

.cart-line-media {
  flex-shrink: 0;
  width: 56px;
  height: 56px;
  border-radius: var(--shk-radius-lg);
  overflow: hidden;
  background: var(--shk-color-surface-soft);
}

.cart-line-media--placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--shk-color-gray-400);
}

.cart-line-body {
  flex: 1;
  min-width: 0;
}

.cart-line-name {
  display: block;
  color: var(--shk-color-ink);
  font-weight: 600;
  font-size: 0.875rem;
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.cart-line-variant {
  color: var(--shk-color-slate-600);
  font-size: 0.75rem;
  margin-top: 0.125rem;
}

.cart-line-row {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  margin-top: 0.5rem;
}

.qty-stepper {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--shk-color-gray-300);
  border-radius: var(--shk-radius-full);
  overflow: hidden;
  height: 30px;
}

.qty-btn {
  width: 30px;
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
  min-width: 30px;
  text-align: center;
}

.cart-line-pricing {
  flex: 1;
}

.cart-group-total {
  display: flex;
  justify-content: space-between;
  margin-top: 0.5rem;
  padding-top: 0.5rem;
  border-top: 1px dashed var(--shk-color-gray-200);
}

.cart-drawer-footer {
  padding: 1rem;
  border-top: 1px solid var(--shk-color-gray-200);
  background: var(--shk-color-surface);
}

.cart-drawer-total {
  padding-block: 0.375rem;
}
</style>