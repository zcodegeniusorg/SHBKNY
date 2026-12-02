<template>
  <div>
    <BaseSkeleton v-if="loading" type="card" :lines="5" class="mb-4" />
    <BaseErrorState v-else-if="loadError" title="تعذّر تحميل الإعدادات" :description="loadError" @retry="load" />

    <template v-else-if="store">
      <div class="d-flex align-center ga-3 mb-6">
        <div class="shk-section-icon"><VIcon size="22">mdi-truck-delivery-outline</VIcon></div>
        <div>
          <div class="text-h6 font-weight-bold">الشحن والدفع</div>
          <p class="text-body-2 text-slate-600 mb-0">حدّد رسوم الشحن وخيارات الدفع عند الاستلام لمتجرك.</p>
        </div>
      </div>

      <BaseAlert
        v-if="alert"
        :model-value="!!alert"
        :type="alertType"
        :title="alertType === 'success' ? 'تم الحفظ' : 'تعذّر الحفظ'"
        :text="alert"
        class="mb-6"
        dismissible
        @update:model-value="alert = ''"
      />

      <BaseCard class="pa-5 pa-md-6 mb-6">
        <div class="text-subtitle-1 font-weight-bold mb-1">رسوم الشحن</div>
        <p class="text-body-2 text-slate-600 mb-4">اترك الرسم الثابت فارغًا لاستخدام رسم المنصة الافتراضي. الشحن المجاني يُطبّق عندما يبلغ مجموع المنتجات الحد المحدد.</p>
        <VRow>
          <VCol cols="12" md="6">
            <VTextField v-model="flatFee" label="رسم الشحن الثابت" type="number" min="0" step="0.001" :suffix="currency" variant="outlined" hide-details="auto" :disabled="!isOwner" />
          </VCol>
          <VCol cols="12" md="6">
            <VTextField v-model="freeOver" label="شحن مجاني عند مجموع المنتجات من" type="number" min="0" step="0.001" :suffix="currency" variant="outlined" hide-details="auto" :disabled="!isOwner" />
          </VCol>
        </VRow>
      </BaseCard>

      <BaseCard class="pa-5 pa-md-6 mb-6">
        <div class="text-subtitle-1 font-weight-bold mb-1">الدفع عند الاستلام</div>
        <VSwitch v-model="codEnabled" label="قبول الدفع عند الاستلام" color="primary" hide-details class="mb-3" :disabled="!isOwner" />
        <VTextField v-model="codFee" label="رسم الدفع عند الاستلام" type="number" min="0" step="0.001" :suffix="currency" variant="outlined" hide-details="auto" :disabled="!isOwner || !codEnabled" />
        <p class="text-caption text-slate-600 mt-2 mb-0">يُضاف الرسم مرة واحدة على طلب الدفع عند الاستلام، ولا يسقطه الشحن المجاني.</p>
      </BaseCard>

      <div class="d-flex flex-wrap ga-3">
        <BaseButton v-if="isOwner" label="حفظ" :loading="saving" min-height="44" @click="save" />
        <BaseButton label="تصدير الطلبات CSV" variant="outline" color="info" min-height="44" prepend-icon="mdi-download" @click="download('/api/v1/account/store/orders/export', 'orders.csv')" />
        <BaseButton label="تصدير الحركات المالية CSV" variant="outline" color="info" min-height="44" prepend-icon="mdi-download" @click="download('/api/v1/account/finance/store/export', 'finance.csv')" />
      </div>
      <p v-if="!isOwner" class="text-caption text-slate-600 mt-3">تعديل هذه الإعدادات متاح لمالك المتجر فقط.</p>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useMerchantStoreState } from '~/stores/merchant'
import { api, mapFetchError } from '~/utils/http'

definePageMeta({ layout: 'merchant', middleware: ['merchant'] })
useHead({ title: 'الشحن والدفع — شبكني' })

const merchantState = useMerchantStoreState()
const store = computed(() => merchantState.store)

const loading = ref(true)
const loadError = ref('')
const saving = ref(false)
const alert = ref('')
const alertType = ref<'success' | 'error'>('success')

const flatFee = ref<string>('')
const freeOver = ref<string>('')
const codEnabled = ref(true)
const codFee = ref<string>('')
const currency = ref('KWD')

const isOwner = computed(() => {
  const s = store.value as unknown as { is_owner?: boolean; role?: string } | null
  return s?.is_owner !== false && s?.role !== 'staff'
})

interface ShippingData { flat_fee: number | string | null; free_over: number | string | null; currency?: string }
interface PaymentData { cod_enabled: boolean; cod_fee: number | string | null }

async function load(): Promise<void> {
  if (!store.value) {
    loading.value = false
    return
  }
  loading.value = true
  loadError.value = ''
  try {
    const id = store.value.id
    const [ship, pay] = await Promise.all([
      api<{ data: ShippingData }>(`/api/v1/account/store/${id}/shipping-rules`),
      api<{ data: PaymentData }>(`/api/v1/account/store/${id}/payment-settings`),
    ])
    flatFee.value = ship.data.flat_fee == null ? '' : String(ship.data.flat_fee)
    freeOver.value = ship.data.free_over == null ? '' : String(ship.data.free_over)
    currency.value = ship.data.currency ?? 'KWD'
    codEnabled.value = pay.data.cod_enabled
    codFee.value = Number(pay.data.cod_fee ?? 0) > 0 ? String(pay.data.cod_fee) : ''
  } catch (err) {
    loadError.value = mapFetchError(err).message
  } finally {
    loading.value = false
  }
}

const numOrNull = (v: string): number | null => (v === '' || v == null ? null : Number(v))

async function save(): Promise<void> {
  if (!store.value) return
  saving.value = true
  alert.value = ''
  try {
    const id = store.value.id
    await api(`/api/v1/account/store/${id}/shipping-rules`, { method: 'PUT', body: { flat_fee: numOrNull(flatFee.value), free_over: numOrNull(freeOver.value) } })
    await api(`/api/v1/account/store/${id}/payment-settings`, { method: 'PUT', body: { cod_enabled: codEnabled.value, cod_fee: codEnabled.value ? numOrNull(codFee.value) : null } })
    alertType.value = 'success'
    alert.value = 'تم حفظ إعدادات الشحن والدفع.'
  } catch (err) {
    alertType.value = 'error'
    alert.value = mapFetchError(err).message
  } finally {
    saving.value = false
  }
}

async function download(path: string, filename: string): Promise<void> {
  try {
    const blob = await api<Blob>(path, { responseType: 'blob' } as never)
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
  } catch (err) {
    alertType.value = 'error'
    alert.value = mapFetchError(err).message
  }
}

onMounted(load)
</script>
