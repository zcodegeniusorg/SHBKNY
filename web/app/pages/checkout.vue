<template>
  <VContainer :max-width="'var(--shk-container-max-width)'" class="py-6">
    <VBreadcrumbs class="px-0 pt-4 pb-3" data-aos="fade-down">
      <VBreadcrumbsItem to="/">الرئيسية</VBreadcrumbsItem>
      <VBreadcrumbsItem to="/cart">السلة</VBreadcrumbsItem>
      <VBreadcrumbsItem class="font-weight-semibold">إتمام الطلب</VBreadcrumbsItem>
    </VBreadcrumbs>

    <!-- شاشة النجاح -->
    <BaseCard v-if="checkout.placedOrder" class="pa-6 success-card my-6" max-width="640" data-aos="zoom-in" data-aos-duration="600">
      <div class="success-icon mb-4">
        <VIcon icon="mdi-check-circle-outline" size="40" />
      </div>
      <h1 class="text-h5 font-weight-bold text-ink mb-2">تم استلام طلبك بنجاح ✓</h1>
      <p class="text-body-2 text-slate-600 mb-1">
        رقم الطلب:
        <NuxtLink
          :to="`/account/orders/${checkout.placedOrder.id}`"
          class="order-number font-weight-bold text-decoration-none"
          dir="ltr"
        >
          {{ checkout.placedOrder.order_number }}
        </NuxtLink>
      </p>
      <p class="text-body-2 text-slate-600 mb-4">
        سيتم تجهيز طلبك على يد كل متجر على حدة — تابع الحالة من «طلباتي».
      </p>

      <div v-for="sub in checkout.placedOrder.sub_orders ?? []" :key="sub.id" class="sub-order-row">
        <span class="font-weight-semibold text-ink">{{ sub.store?.name ?? 'متجر' }}</span>
        <span class="text-body-2" :class="sub.status === 'cancelled' ? 'text-error' : 'text-slate-600'">
          {{ displayPrice(sub.total, sub.currency) }}
          <template v-if="sub.status === 'cancelled'">— أُلغي (فشل الدفع)</template>
        </span>
      </div>

      <p class="text-body-2 mt-3 mb-0" :class="checkout.placedOrder.payment_status === 'paid' ? 'text-success' : 'text-slate-600'">
        <template v-if="checkout.placedOrder.payment_status === 'paid'">
          <VIcon icon="mdi-shield-check" size="16" class="me-1" />تم تأكيد الدفع بنجاح.
        </template>
        <template v-else>
          الدفع عند الاستلام — ستدفع عند وصول الطلب.
        </template>
      </p>

      <VDivider class="my-4" />

      <div class="d-flex flex-wrap gap-3">
        <BaseButton label="متابعة طلباتي" color="primary" to="/account/orders" />
        <BaseButton label="تصفّح المتاجر" variant="outline" to="/stores" />
      </div>
    </BaseCard>

    <VRow v-else>
      <VCol cols="12" lg="8" data-aos="fade-up">
        <div v-if="cartLoading && !cartStore.cart">
          <BaseSkeleton type="card" :lines="4" class="mb-4" />
        </div>

        <BaseEmptyState
          v-else-if="cartStore.isEmpty"
          icon="mdi-cart-off"
          title="سلتك فارغة"
          text="لا يوجد ما تُكمل طلبه — أضف منتجات من المتاجر أولًا."
          action-text="تصفّح المتاجر"
          class="my-8"
          @action="router.push('/stores')"
        />

        <template v-else>
          <div v-if="checkout.error" class="mb-4">
            <BaseAlert
              :model-value="true"
              type="error"
              title="تعذّر إتمام الطلب"
              :text="checkout.error"
              dismissible
              @update:model-value="checkout.error = ''"
            />
          </div>

          <!-- مراجعة البضائع -->
          <BaseCard class="pa-5 mb-4">
            <h2 class="text-h6 font-weight-bold text-ink mb-3">مراجعة طلبك</h2>
            <div v-for="group in cartStore.stores" :key="group.id" class="review-group mb-4">
              <div class="d-flex align-center justify-space-between mb-2">
                <NuxtLink :to="`/stores/${group.slug}`" class="store-heading text-decoration-none">
                  <VIcon size="18" color="accent">mdi-storefront-outline</VIcon>
                  <span class="text-subtitle-1 font-weight-bold text-ink">{{ group.name }}</span>
                </NuxtLink>
                <span class="text-body-2 font-weight-semibold text-slate-600">
                  {{ displayPrice(group.total, cartStore.currency) }}
                </span>
              </div>
              <div v-for="line in group.items" :key="line.id" class="review-line">
                <NuxtLink :to="`/products/${line.product.public_id}`" class="review-line-name text-decoration-none">
                  {{ line.product.name }}
                </NuxtLink>
                <span v-if="line.variant" class="review-line-variant">
                  {{ variantLabel(line.variant.attributes) }}
                </span>
                <span class="ms-auto review-line-price">
                  {{ displayPrice(line.line_total, cartStore.currency) }}
                  <span class="text-caption text-slate-500">× {{ line.quantity }}</span>
                </span>
              </div>
            </div>
          </BaseCard>

          <!-- العنوان -->
          <BaseCard class="pa-5 mb-4">
            <div class="d-flex align-center justify-space-between mb-2">
              <h2 class="text-h6 font-weight-bold text-ink mb-0">عنوان التوصيل</h2>
              <BaseButton label="إدارة العناوين" variant="ghost" size="small" to="/account/addresses" />
            </div>
            <p v-if="account.addressesLoading && !account.addresses.length" class="text-body-2 text-slate-500 mb-0">
              جارٍ تحميل العناوين...
            </p>
            <BaseEmptyState
              v-else-if="!account.addresses.length"
              icon="mdi-map-marker-plus-outline"
              title="لا توجد عناوين"
              text="أضف عنوانًا للتوصيل قبل إتمام الطلب."
              action-text="أضف عنوان"
              class="my-2"
              @action="showAddressDialog = true"
            />
            <template v-else>
              <VRadioGroup v-model="addressId" color="accent" class="mt-1">
                <VRadio
                  v-for="addr in account.addresses"
                  :key="addr.id"
                  :value="addr.id"
                  :label="addressLabel(addr)"
                  class="address-radio"
                />
              </VRadioGroup>
              <div class="mt-2">
                <BaseButton
                  label="+ أضف عنوان جديد"
                  variant="ghost"
                  size="small"
                  color="primary"
                  @click="showAddressDialog = true"
                />
              </div>
            </template>
          </BaseCard>

          <!-- Dialog إضافة عنوان -->
          <VDialog v-model="showAddressDialog" max-width="560" scrollable>
            <VCard>
              <VCardTitle class="d-flex align-center justify-space-between pa-4">
                <span class="text-h6 font-weight-bold">إضافة عنوان جديد</span>
                <VBtn icon variant="text" size="small" @click="showAddressDialog = false">
                  <VIcon>mdi-close</VIcon>
                </VBtn>
              </VCardTitle>
              <VDivider />
              <VCardText class="pa-4">
                <VForm ref="addressForm" @submit.prevent="saveAddress">
                  <VRow dense>
                    <VCol cols="12" sm="6">
                      <VTextField
                        v-model="newAddr.name"
                        label="الاسم الكامل"
                        variant="outlined"
                        density="comfortable"
                        :rules="[v => !!v || 'مطلوب']"
                        required
                      />
                    </VCol>
                    <VCol cols="12" sm="6">
                      <VTextField
                        v-model="newAddr.phone"
                        label="رقم الهاتف"
                        variant="outlined"
                        density="comfortable"
                        :rules="[v => !!v || 'مطلوب']"
                        required
                      />
                    </VCol>
                    <VCol cols="12">
                      <VTextField
                        v-model="newAddr.address_line1"
                        label="العنوان التفصيلي"
                        variant="outlined"
                        density="comfortable"
                        :rules="[v => !!v || 'مطلوب']"
                        required
                      />
                    </VCol>
                    <VCol cols="12" sm="6">
                      <VTextField
                        v-model="newAddr.city"
                        label="المدينة / المنطقة"
                        variant="outlined"
                        density="comfortable"
                        :rules="[v => !!v || 'مطلوب']"
                        required
                      />
                    </VCol>
                    <VCol cols="12" sm="6">
                      <VSelect
                        v-model="newAddr.label"
                        :items="[{ title: 'منزل', value: 'home' }, { title: 'مكتب', value: 'office' }, { title: 'أخرى', value: 'other' }]"
                        label="نوع العنوان"
                        variant="outlined"
                        density="comfortable"
                      />
                    </VCol>
                    <VCol cols="12">
                      <VCheckbox
                        v-model="newAddr.is_default"
                        label="تعيين كعنوان افتراضي"
                        color="accent"
                        density="comfortable"
                        hide-details
                      />
                    </VCol>
                  </VRow>
                  <div v-if="addrSaveError" class="mt-2">
                    <VAlert type="error" density="compact" :text="addrSaveError" />
                  </div>
                </VForm>
              </VCardText>
              <VDivider />
              <VCardActions class="pa-4 d-flex gap-2">
                <VBtn variant="outlined" @click="showAddressDialog = false">إلغاء</VBtn>
                <VBtn
                  color="accent"
                  :loading="addrSaving"
                  @click="saveAddress"
                >
                  حفظ العنوان
                </VBtn>
              </VCardActions>
            </VCard>
          </VDialog>

          <!-- طريقة الدفع -->
          <BaseCard class="pa-5 mb-4">
            <h2 class="text-h6 font-weight-bold text-ink mb-2">طريقة الدفع</h2>
            <p class="text-caption text-slate-500 mb-3 mb-0">
              البطاقة ومحفظة شبكني تتاحان الآن — ستُدفع فور تأكيد الطلب.
            </p>
            <VRadioGroup v-model="paymentMethod" color="accent" class="mt-2">
              <VRadio value="cod" label="الدفع عند الاستلام (نقدي)" />
              <VRadio value="card" label="بطاقة بنكية" />
              <VRadio value="wallet" label="محفظة شبكني" />
            </VRadioGroup>
          </BaseCard>

          <!-- كود الخصم (S2) -->
          <BaseCard class="pa-5 mb-4">
            <h2 class="text-h6 font-weight-bold text-ink mb-2">كود الخصم</h2>
            <CouponField />
          </BaseCard>

          <!-- نقاط الولاء (S9) -->
          <BaseCard class="pa-5 mb-4">
            <h2 class="text-h6 font-weight-bold text-ink mb-2">نقاط الولاء</h2>
            <p class="text-caption text-slate-500 mb-2">
              رصيدك: {{ loyaltyBalance }} نقطة. 100 نقطة = 1.000 {{ cartStore.currency }}
            </p>
            <VTextField
              v-model.number="pointsToRedeem"
              type="number"
              variant="outlined"
              density="comfortable"
              label="نقاط للاسترداد (اختياري)"
              hide-details
            />
          </BaseCard>

          <!-- ملاحظات -->
          <BaseCard class="pa-5 mb-4">
            <h2 class="text-h6 font-weight-bold text-ink mb-3">ملاحظات الطلب</h2>
            <VTextarea
              v-model="notes"
              rows="3"
              variant="outlined"
              density="comfortable"
              placeholder="أي تعليمات إضافية للمتاجر (اختياري)..."
              hide-details
            />
          </BaseCard>
        </template>
      </VCol>

      <VCol cols="12" lg="4">
        <BaseCard v-if="!cartStore.isEmpty" class="pa-5 sticky-summary" data-aos="fade-up" data-aos-delay="100">
          <h2 class="text-h6 font-weight-bold text-ink mb-4">ملخص الطلب</h2>

          <div class="summary-row" v-for="group in cartStore.stores" :key="group.id">
            <span class="text-slate-600">{{ group.name }}</span>
            <span>{{ displayPrice(group.total, cartStore.currency) }}</span>
          </div>
          <div class="summary-row">
            <span class="text-slate-600">الشحن</span>
            <span>تُحتسب عند كل متجر</span>
          </div>

          <div v-if="cartStore.cart?.coupon && !cartStore.cart.coupon.invalid" class="summary-row">
            <span class="text-slate-600">الخصم ({{ cartStore.cart.coupon.code }})</span>
            <span class="font-weight-semibold text-success">
              −{{ displayPrice(cartStore.cart.coupon.discount ?? '0', cartStore.currency) }}
            </span>
          </div>

          <VDivider class="my-3" />

          <div class="summary-row summary-total">
            <span class="font-weight-bold">الإجمالي</span>
            <span class="text-h6 font-weight-bold text-primary">{{ displayPrice(cartStore.total, cartStore.currency) }}</span>
          </div>

          <BaseButton
            label="تأكيد الطلب"
            color="accent"
            block
            class="mt-4"
            size="large"
            :loading="checkout.placing"
            :disabled="!canSubmit"
            @click="submit"
          />
          <p v-if="!canSubmit" class="text-caption text-slate-500 text-center mt-2 mb-0">
            أضف عنوان توصيل لتفعيل الزر.
          </p>
        </BaseCard>
      </VCol>
    </VRow>
  </VContainer>
</template>

<script setup lang="ts">
import { variantAttributeLabel } from '~/utils/variants'
import { storeToRefs } from 'pinia'
import { useAccountStore } from '~/stores/account'
import { useCartStore } from '~/stores/cart'
import { useCheckoutStore } from '~/stores/checkout'
import { api } from '~/utils/http'
import type { Address } from '~/types/account'
import type { PaymentMethod } from '~/types/orders'
import { displayPrice } from '~/utils/money'

definePageMeta({ middleware: 'auth' })

useHead({ title: 'إتمام الطلب — شبكني' })

const router = useRouter()
const account = useAccountStore()
const cartStore = useCartStore()
const checkout = useCheckoutStore()

const { addresses } = storeToRefs(account)

const cartLoading = ref(true)
const addressId = ref<number | null>(null)
const paymentMethod = ref<PaymentMethod>('cod')
const notes = ref('')
const pointsToRedeem = ref<number>(0)
const loyaltyBalance = ref(0)

// Address Dialog
const showAddressDialog = ref(false)
const addrSaving = ref(false)
const addrSaveError = ref('')
const addressForm = ref<{ validate: () => Promise<{ valid: boolean }> } | null>(null)
const newAddr = ref<{
  name: string
  phone: string
  address_line1: string
  city: string
  label: 'home' | 'office' | 'other'
  is_default: boolean
}>({
  name: '',
  phone: '',
  address_line1: '',
  city: '',
  label: 'home',
  is_default: false,
})

const canSubmit = computed(() => !!addressId.value && !checkout.placing)

function variantLabel(attributes: Record<string, string> | null): string {
  if (attributes && Object.keys(attributes).length > 0) {
    return Object.entries(attributes).map(([key, value]) => `${variantAttributeLabel(key)}: ${value}`).join(' — ')
  }
  return ''
}

function addressLabel(addr: Address): string {
  const parts = [addr.address_line1, addr.city]
  return parts.filter(Boolean).join('، ')
}

async function saveAddress(): Promise<void> {
  if (addressForm.value) {
    const { valid } = await addressForm.value.validate()
    if (!valid) return
  }
  addrSaving.value = true
  addrSaveError.value = ''
  try {
    const created = await account.createAddress({
      label: newAddr.value.label,
      name: newAddr.value.name,
      phone: newAddr.value.phone,
      address_line1: newAddr.value.address_line1,
      city: newAddr.value.city,
      is_default: newAddr.value.is_default,
    })
    addressId.value = created.id
    showAddressDialog.value = false
    // reset form
    newAddr.value = { name: '', phone: '', address_line1: '', city: '', label: 'home', is_default: false }
  } catch (e) {
    addrSaveError.value = (e as Error).message || 'حدث خطأ أثناء الحفظ'
  } finally {
    addrSaving.value = false
  }
}

async function submit(): Promise<void> {
  if (!addressId.value || checkout.placing) {
    return
  }
  try {
    await checkout.place({
      address_id: addressId.value,
      payment_method: paymentMethod.value,
      notes: notes.value.trim() || null,
      points_to_redeem: pointsToRedeem.value || undefined,
    })
    await cartStore.refresh()
  } catch {
    /* تعرض صفحة الدفع رسالة الخطأ من المتجر */
  }
}

onBeforeMount(() => {
  checkout.beginCheckout()
})

onMounted(() => {
  useAnalytics().track('checkout_started')
  cartStore
    .refresh()
    .catch(() => {})
    .finally(() => {
      cartLoading.value = false
    })

  account
    .fetchAddresses()
    .then((list) => {
      const fallback = list.find((a) => a.is_default) ?? list[0]
      addressId.value = fallback?.id ?? null
    })
    .catch(() => {})

  // Loyalty balance (S9)
  api<{ data: { balance: number } }>('/api/v1/account/loyalty')
    .then((res) => {
      loyaltyBalance.value = res.data.balance ?? 0
    })
    .catch(() => {})
})
</script>

<style scoped>
.store-heading {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
}

.review-group:last-child {
  margin-bottom: 0;
}

.review-line {
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
  padding: 0.375rem 0;
  border-bottom: 1px solid var(--shk-color-gray-100);
}

.review-line:last-child {
  border-bottom: none;
}

.review-line-name {
  color: var(--shk-color-ink);
  font-weight: 500;
}

.review-line-variant {
  color: var(--shk-color-slate-600);
  font-size: 0.8125rem;
}

.review-line-price {
  color: var(--shk-color-ink);
  font-weight: 600;
  white-space: nowrap;
}

.address-radio {
  margin-top: 4px;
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

.success-icon {
  width: 68px;
  height: 68px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: var(--shk-color-success-soft);
  color: var(--shk-color-success);
}

.success-card {
  margin-inline: auto;
  text-align: center;
}

.success-card .order-number {
  color: var(--shk-color-primary);
}

.sub-order-row {
  display: flex;
  justify-content: space-between;
  padding-block: 0.375rem;
  text-align: start;
}

.sticky-summary {
  position: sticky;
  top: 96px;
}
</style>