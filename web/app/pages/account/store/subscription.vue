<template>
  <div>
    <div class="d-flex align-center justify-space-between flex-wrap gap-3 mb-5" data-aos="fade-down">
      <div>
        <h1 class="text-h5 font-weight-bold text-ink mb-1">باقات واشتراكات متجرك</h1>
        <p class="text-body-2 text-slate-600 mb-0">قارن الباقات، اشترك أو ترقّ، وتابع فواتير الاشتراك.</p>
      </div>
    </div>

    <BaseAlert
      v-if="alert"
      :model-value="!!alert"
      :type="alertType"
      :title="alertType === 'success' ? 'تمت العملية' : 'حدث خطأ'"
      :text="alert"
      dismissible
      class="mb-4"
      @update:model-value="alert = ''"
    />

    <BaseSkeleton v-if="loading" type="card" :lines="6" />
    <BaseErrorState v-else-if="error" title="تعذّر التحميل" :description="error" @retry="load" />

    <BaseCard v-else-if="!enabled" class="pa-8 text-center">
      <VIcon size="48" color="primary" class="mb-3">mdi-palette-swatch</VIcon>
      <div class="text-h6 font-weight-bold mb-1">الباقات غير متاحة حاليًا</div>
      <p class="text-body-2 text-slate-600 mb-0">تعمل المنصة حاليًا بنظام العمولة فقط ولا حاجة لاشتراك.</p>
    </BaseCard>

    <div v-else>
      <!-- الاشتراك الحالي -->
      <section class="mb-8">
        <h2 class="text-subtitle-1 font-weight-bold text-ink mb-3">اشتراكك الحالي</h2>
        <BaseCard v-if="activeSubscription" class="pa-5" data-aos="fade-up">
          <div class="d-flex align-center justify-space-between flex-wrap gap-3 mb-4">
            <div class="d-flex align-center gap-3">
              <VIcon icon="mdi-package-variant" size="28" class="text-primary" />
              <div>
                <div class="text-h6 font-weight-bold text-ink">{{ activeSubscription.package?.name }}</div>
                <div class="text-caption text-slate-500">
                  المتجر: {{ activeSubscription.store?.name ?? '—' }}
                </div>
              </div>
            </div>
            <div class="d-flex align-center gap-3">
              <BaseBadge :label="statusLabel(activeSubscription.status)" :color="statusColor(activeSubscription.status)" size="small" />
              <BaseButton
                v-if="activeSubscription.status === 'active'"
                label="إلغاء الاشتراك"
                variant="outline"
                color="error"
                :loading="busy"
                @click="confirmCancel"
              />
            </div>
          </div>
          <div class="d-flex flex-wrap gap-6 text-body-2">
            <div>
              <div class="text-caption text-slate-500">بداية الاشتراك</div>
              <div class="font-weight-bold" dir="ltr">{{ formatDate(activeSubscription.starts_at) }}</div>
            </div>
            <div>
              <div class="text-caption text-slate-500">ينتهي في</div>
              <div class="font-weight-bold" dir="ltr">{{ formatDate(activeSubscription.ends_at) }}</div>
            </div>
            <div v-if="daysLeft !== null">
              <div class="text-caption text-slate-500">المتبقي</div>
              <div class="font-weight-bold">{{ daysLeft }} يومًا</div>
            </div>
          </div>
        </BaseCard>
        <BaseCard v-else class="pa-5">
          <div class="d-flex align-center gap-3">
            <VIcon icon="mdi-account-details" size="28" class="text-slate-400" />
            <div>
              <div class="font-weight-bold text-ink">لا يوجد اشتراك فعّال</div>
              <div class="text-body-2 text-slate-600">متجرك يعمل بالمزايا الأساسية. اختر باقة بالأسفل لفتح ميزات أكثر.</div>
            </div>
          </div>
        </BaseCard>
      </section>

      <!-- مقارنة الباقات -->
      <section>
        <h2 class="text-subtitle-1 font-weight-bold text-ink mb-3">الباقات المتاحة</h2>
        <div class="row gap-4">
          <BaseCard v-for="pkg in packages" :key="pkg.id" class="col-12 col-md" style="height: 100%; display: flex; flex-direction: column;" data-aos="fade-up">
            <div class="pa-5 flex-grow-1 d-flex flex-column" style="height: 100%;">
              <div class="d-flex align-center justify-space-between mb-2">
                <div class="text-h6 font-weight-bold text-ink">{{ pkg.name }}</div>
                <BaseBadge v-if="isCurrentPackage(pkg.id)" label="باقتك" color="primary" size="small" />
              </div>
              <div class="text-caption text-slate-500 mb-3" style="min-height: 2.5em;">{{ pkg.description }}</div>
              <div class="d-flex align-baseline gap-1 mb-1">
                <span class="text-h4 font-weight-bold text-primary">{{ pkg.price }}</span>
                <span class="text-body-2 text-slate-500">/ {{ pkg.duration_days }} يومًا</span>
              </div>
              <div class="text-caption text-slate-500 mb-3">{{ pkg.price === 0 ? 'مجانية' : `المسبوق بالدفع — عملة ${pkg.currency}` }}</div>

              <VDivider class="my-2" />

              <ul class="ga-2 my-3">
                <li v-for="feature in pkg.features" :key="feature.key" class="d-flex align-center ga-2 text-body-2">
                  <VIcon :icon="feature.enabled ? 'mdi-check-circle' : 'mdi-minus-circle-outline'" size="18" :class="feature.enabled ? 'text-success' : 'text-slate-400'" />
                  <span :class="feature.enabled ? 'text-ink' : 'text-slate-400'">
                    {{ feature.label }}
                    <span v-if="feature.limit !== null && feature.enabled" class="text-caption">(حتى {{ feature.limit }})</span>
                  </span>
                </li>
              </ul>

              <div class="mt-auto">
                <BaseButton
                  v-if="!isCurrentPackage(pkg.id)"
                  :label="activeSubscription ? 'الانتقال إلى هذه الباقة' : 'اشترك الآن'"
                  :color="activeSubscription ? 'primary' : (pkg.price === 0 ? 'success' : 'primary')"
                  :loading="busy"
                  :disabled="!canChooseStore"
                  @click="choosePackage(pkg.id)"
                />
                <p v-else class="text-caption text-slate-500 mb-0 text-center">أنت مشترك في هذه الباقة.</p>
              </div>
            </div>
          </BaseCard>
        </div>
        <p v-if="!packages.length" class="text-slate-600 mt-4">لا توجد باقات معروضة حاليًا.</p>
      </section>

      <!-- فواتير الاشتراك -->
      <section class="mt-8">
        <h2 class="text-subtitle-1 font-weight-bold text-ink mb-3">فواتير الاشتراك</h2>
        <BaseCard v-if="!invoices.length" class="pa-5">
          <div class="text-slate-600">لا توجد فواتير اشتراك بعد.</div>
        </BaseCard>
        <BaseCard v-for="inv in invoices" :key="inv.id" class="pa-4 mb-2">
          <div class="d-flex align-center justify-space-between flex-wrap gap-2">
            <div>
              <div class="font-weight-bold text-ink" dir="ltr">{{ inv.number }}</div>
              <div class="text-caption text-slate-500">{{ inv.description ?? 'اشتراك باقة' }} • {{ formatDate(inv.issued_at) }}</div>
            </div>
            <div class="d-flex align-center gap-3">
              <div class="font-weight-bold text-primary">{{ inv.amount }}</div>
              <BaseBadge :label="inv.status === 'paid' ? 'مدفوع' : inv.status" :color="inv.status === 'paid' ? 'success' : 'warning'" size="small" />
            </div>
          </div>
        </BaseCard>
      </section>
    </div>

    <!-- اختيار المتجر عند تعدد المتاجر -->
    <BaseDialog v-model="storeDialog" max-width="440" title="اختر المتجر">
      <template #default>
        <div class="pa-2 text-body-2 text-slate-600 mb-3">لديك أكثر من متجر — اختر المتجر المطلوب الاشتراك له.</div>
        <VList>
          <VListItem v-for="st in storeOptions" :key="st.id" :title="st.name" @click="confirmForStore(st.id)" />
        </VList>
      </template>
    </BaseDialog>
  </div>
</template>

<script setup lang="ts">
import { api, mapFetchError } from '~/utils/http'

definePageMeta({ layout: 'merchant', middleware: 'merchant' })
useHead({ title: 'باقات واشتراكات متجرك — شبكني' })

interface PkgFeature {
  key: string
  label: string
  enabled: boolean
  limit: number | null
}

interface Pkg {
  id: number
  name: string
  slug: string
  description: string | null
  price_minor: number
  price: number | string
  currency: string
  duration_days: number
  is_active: boolean
  features: PkgFeature[]
}

interface Subscription {
  id: number
  status: string
  is_active: boolean
  starts_at: string | null
  ends_at: string | null
  cancelled_at: string | null
  package: Pkg | null
  store: { id: number; name: string; slug: string } | null
  currency: string
}

interface SubInvoice {
  id: number
  number: string
  description: string | null
  amount_minor: number
  amount: number | string
  currency: string
  status: string
  issued_at: string | null
}

const loading = ref(true)
const error = ref('')
const alert = ref('')
const alertType = ref<'success' | 'error'>('success')
const busy = ref(false)

const subscriptions = ref<Subscription[]>([])
const packages = ref<Pkg[]>([])
const enabled = ref(true)
const storeIds = ref<number[]>([])
const invoices = ref<SubInvoice[]>([])

const activeSubscription = computed(
  () => subscriptions.value.find((s) => s.is_active && s.status === 'active') ?? null,
)

const storeOptions = computed(() =>
  subscriptions.value
    .map((s) => s.store)
    .filter((st): st is NonNullable<typeof st> => st !== null),
)

const canChooseStore = computed(() => storeOptions.value.length > 0)

const daysLeft = computed(() => {
  const end = activeSubscription.value?.ends_at
  if (!end) return null
  const diff = new Date(end).getTime() - Date.now()
  return Math.max(0, Math.ceil(diff / 86_400_000))
})

let pendingPackageId: number | null = null

function choosePackage(packageId: number) {
  const single = storeOptions.value.length === 1 ? storeOptions.value[0] : undefined
  if (single) {
    void act(single.id, packageId)
  } else {
    pendingPackageId = packageId
    storeDialog.value = true
  }
}

function confirmForStore(storeId: number) {
  storeDialog.value = false
  if (pendingPackageId !== null) act(storeId, pendingPackageId)
  pendingPackageId = null
}

function statusLabel(status: string): string {
  return { active: 'فعّال', cancelled: 'ملغى', expired: 'منتهي' }[status] ?? status
}

function statusColor(status: string): string {
  return ({ active: 'success', cancelled: 'warning', expired: 'error' } as Record<string, string>)[status] ?? 'info'
}

function isCurrentPackage(packageId: number): boolean {
  return activeSubscription.value?.package?.id === packageId
}

function formatDate(value: string | null): string {
  return value ? new Date(value).toLocaleDateString('ar-EG', { year: 'numeric', month: 'short', day: 'numeric' }) : '—'
}

function idempotencyKey(): string {
  const uuid = crypto.randomUUID()
  return uuid.replace(/-/g, '').slice(0, 32)
}

function setAlert(message: string, type: 'success' | 'error'): void {
  alert.value = message
  alertType.value = type
}

async function load(): Promise<void> {
  loading.value = true
  error.value = ''
  try {
    const [subRes, invRes] = await Promise.all([
      api<{ data: { subscriptions: Subscription[]; packages: Pkg[]; store_ids: number[]; enabled?: boolean } }>('/api/v1/account/subscriptions'),
      api<{ data: SubInvoice[]; meta: { total: number } }>('/api/v1/account/subscription-invoices'),
    ])
    subscriptions.value = subRes.data.subscriptions ?? []
    enabled.value = subRes.data.enabled !== false
    packages.value = subRes.data.packages ?? []
    storeIds.value = subRes.data.store_ids ?? []
    invoices.value = (invRes.data ?? []).slice(0, 12)
  } catch (err) {
    error.value = mapFetchError(err).message
  } finally {
    loading.value = false
  }
}

async function act(storeId: number, packageId: number): Promise<void> {
  if (!confirm('سيتم تحصيل اشتراك الباقة (دفع تجريبي حاليًا). هل تريد المتابعة؟')) return
  busy.value = true
  try {
    if (activeSubscription.value) {
      await api(`/api/v1/account/subscriptions/${activeSubscription.value.id}/change`, {
        method: 'POST',
        headers: { 'Idempotency-Key': idempotencyKey() },
        body: { package_id: packageId },
      })
      setAlert('تمّ تغيير الباقة مع احتساب أيام اشتراكك السابق.', 'success')
    } else {
      await api('/api/v1/account/subscriptions', {
        method: 'POST',
        headers: { 'Idempotency-Key': idempotencyKey() },
        body: { store_id: storeId, package_id: packageId },
      })
      setAlert('تم الاشتراك في الباقة بنجاح.', 'success')
    }
    await load()
  } catch (err) {
    setAlert(mapFetchError(err).message, 'error')
  } finally {
    busy.value = false
  }
}

function confirmCancel(): void {
  if (!activeSubscription.value) return
  if (!confirm('سيبقى اشتراكك ساريًا حتى نهاية المدة ثم يعود متجرك للمزايا الأساسية. متابعة؟')) return
  busy.value = true
  api(`/api/v1/account/subscriptions/${activeSubscription.value.id}/cancel`, {
    method: 'POST',
    headers: { 'Idempotency-Key': idempotencyKey() },
  }).then(() => {
    setAlert('تم إلغاء التجديد. تبقى المزايا حتى نهاية المدة.', 'success')
    return load()
  }).catch((err: unknown) => {
    setAlert(mapFetchError(err as Error).message, 'error')
  }).finally(() => {
    busy.value = false
  })
}

const storeDialog = ref(false)

onMounted(() => {
  void load()
})
</script>
