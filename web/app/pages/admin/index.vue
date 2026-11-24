<template>
  <div>
    <AdminPageHeader
      title="إحصائيات المنصة"
      subtitle="مؤشرات شاملة في لمحة واحدة — مستخدمون، متاجر، منتجات، طلبات، إيرادات، مشاهير، كوبونات، مرتجعات، سحوبات، اشتراكات."
      icon="mdi-chart-box-outline"
      color="primary"
    />

    <BaseSkeleton v-if="loading" type="card" :lines="12" />
    <BaseErrorState
      v-else-if="store.summaryError && !store.summary"
      title="تعذّر تحميل المؤشرات"
      :description="store.summaryError"
      retry-text="إعادة المحاولة"
      @retry="load"
    />

    <template v-else-if="store.summary">
      <VRow>
        <!-- Users -->
        <VCol cols="12" sm="6" md="4" xl="3">
          <AdminStatCard title="المستخدمون" :value="store.summary.users.total" icon="mdi-account-group-outline" color="primary">
            <template #footer>
              <AdminChip label="جدد اليوم" :value="store.summary.users.new_today" />
              <AdminChip label="جدد 7 أيام" :value="store.summary.users.new_7d" />
              <AdminChip label="نشطون" :value="store.summary.users.active" color="success" />
              <AdminChip label="موقوفون" :value="store.summary.users.inactive" color="error" />
            </template>
          </AdminStatCard>
        </VCol>

        <!-- Stores -->
        <VCol cols="12" sm="6" md="4" xl="3">
          <AdminStatCard title="المتاجر" :value="store.summary.stores.total" icon="mdi-storefront-outline" color="info">
            <template #footer>
              <AdminChip label="نشطة" :value="store.summary.stores.active" color="success" />
              <AdminChip label="قيد المراجعة" :value="store.summary.stores.pending" color="warning" />
              <AdminChip label="موقوفة" :value="store.summary.stores.suspended" color="error" />
            </template>
          </AdminStatCard>
        </VCol>

        <!-- Products -->
        <VCol cols="12" sm="6" md="4" xl="3">
          <AdminStatCard title="المنتجات" :value="store.summary.products.total" icon="mdi-package-variant-closed" color="secondary">
            <template #footer>
              <AdminChip label="نشطة" :value="store.summary.products.active" color="success" />
            </template>
          </AdminStatCard>
        </VCol>

        <!-- Orders -->
        <VCol cols="12" sm="6" md="4" xl="3">
          <AdminStatCard title="الطلبات" :value="store.summary.orders.total" icon="mdi-receipt-text-outline" color="primary">
            <template #footer>
              <AdminChip label="اليوم" :value="store.summary.orders.today" />
              <AdminChip label="مدفوعة" :value="store.summary.orders.paid" color="success" />
              <AdminChip label="مكتملة" :value="store.summary.orders.completed" color="default" />
              <AdminChip label="ملغاة/مستردة" :value="store.summary.orders.cancelled" color="error" />
            </template>
          </AdminStatCard>
        </VCol>

        <!-- Revenue -->
        <VCol cols="12" sm="6" md="4" xl="3">
          <AdminStatCard
            title="الإيرادات (مدفوعة)"
            :value="formatMoney(store.summary.revenue_minor)"
            icon="mdi-cash-multiple"
            color="success"
          />
        </VCol>

        <!-- Influencers -->
        <VCol cols="12" sm="6" md="4" xl="3">
          <AdminStatCard title="المشاهير" :value="store.summary.influencers.total" icon="mdi-account-star-outline" color="warning">
            <template #footer>
              <AdminChip label="نشطون" :value="store.summary.influencers.active" color="success" />
            </template>
          </AdminStatCard>
        </VCol>

        <!-- Coupons -->
        <VCol cols="12" sm="6" md="4" xl="3">
          <AdminStatCard title="الكوبونات" :value="store.summary.coupons.total" icon="mdi-ticket-percent-outline" color="info">
            <template #footer>
              <AdminChip label="نشطة" :value="store.summary.coupons.active" color="success" />
            </template>
          </AdminStatCard>
        </VCol>

        <!-- Returns -->
        <VCol cols="12" sm="6" md="4" xl="3">
          <AdminStatCard title="المرتجعات" :value="store.summary.returns.requested + store.summary.returns.completed" icon="mdi-undo-variant" color="error">
            <template #footer>
              <AdminChip label="قيد الطلب" :value="store.summary.returns.requested" color="warning" />
              <AdminChip label="مكتملة" :value="store.summary.returns.completed" color="success" />
            </template>
          </AdminStatCard>
        </VCol>

        <!-- Withdrawals -->
        <VCol cols="12" sm="6" md="4" xl="3">
          <AdminStatCard title="طلبات السحب" :value="store.summary.withdrawals.pending + store.summary.withdrawals.paid" icon="mdi-cash-remove" color="warning">
            <template #footer>
              <AdminChip label="قيد الانتظار" :value="store.summary.withdrawals.pending" color="warning" />
              <AdminChip label="مدفوعة" :value="store.summary.withdrawals.paid" color="success" />
            </template>
          </AdminStatCard>
        </VCol>

        <!-- Subscriptions -->
        <VCol cols="12" sm="6" md="4" xl="3">
          <AdminStatCard title="الاشتراكات" :value="store.summary.subscriptions.total" icon="mdi-package-variant" color="secondary">
            <template #footer>
              <AdminChip label="نشطة" :value="store.summary.subscriptions.active" color="success" />
            </template>
          </AdminStatCard>
        </VCol>

        <!-- Audit -->
        <VCol cols="12" sm="6" md="4" xl="3">
          <AdminStatCard title="سجل التدقيق" :value="store.summary.audit.total" icon="mdi-history" color="warning">
            <template #footer>
              <AdminChip label="أحداث اليوم" :value="store.summary.audit.today" />
            </template>
          </AdminStatCard>
        </VCol>

        <!-- Moderation -->
        <VCol cols="12" sm="6" md="4" xl="3">
          <AdminStatCard
            title="البلاغات"
            :value="store.summary.moderation.open_reports + store.summary.moderation.resolved"
            icon="mdi-shield-alert-outline"
            color="error"
          >
            <template #footer>
              <AdminChip label="مفتوحة" :value="store.summary.moderation.open_reports" color="warning" />
              <AdminChip label="محلولة" :value="store.summary.moderation.resolved" color="success" />
            </template>
          </AdminStatCard>
        </VCol>

        <!-- Feature Flags -->
        <VCol cols="12" sm="6" md="4" xl="3">
          <AdminStatCard title="مفاتيح الميزات" :value="store.summary.feature_flags.total" icon="mdi-flag-outline" color="secondary">
            <template #footer>
              <AdminChip label="مفعّلة" :value="store.summary.feature_flags.enabled" color="success" />
            </template>
          </AdminStatCard>
        </VCol>

        <!-- Sessions -->
        <VCol cols="12" sm="6" md="4" xl="3">
          <AdminStatCard title="جلسات الدخول" :value="store.summary.sessions.total" icon="mdi-lock-outline" color="info">
            <template #footer>
              <AdminChip label="جلسات اليوم" :value="store.summary.sessions.today" />
            </template>
          </AdminStatCard>
        </VCol>

        <!-- Users by role -->
        <VCol cols="12">
          <AdminStatCard title="المستخدمون حسب الدور" :value="store.summary.users.total" icon="mdi-account-multiple-outline" color="primary">
            <template #footer>
              <div v-if="roleEntries.length" class="d-flex flex-wrap ga-2 mt-2">
                <BaseBadge
                  v-for="item in roleEntries"
                  :key="item.role"
                  :label="`${roleLabel(item.role)}: ${item.count}`"
                  color="secondary-soft"
                  :text-color="'primary'"
                  variant="tonal"
                />
              </div>
            </template>
          </AdminStatCard>
        </VCol>
      </VRow>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useAdmin } from '~/composables/useAdmin'
import { displayPrice } from '~/utils/money'

definePageMeta({ layout: 'admin', middleware: ['admin'] })

useHead({ title: 'إحصائيات المنصة — لوحة الإدارة' })

const { store } = useAdmin()

const loading = ref(false)

const roleEntries = computed(() =>
  Object.entries(store.summary?.users.by_role ?? {})
    .sort(([, a], [, b]) => b - a)
    .map(([role, count]) => ({ role, count })),
)

const roleLabels: Record<string, string> = {
  admin: 'مدير',
  finance: 'المالية',
  moderation: 'الإشراف',
  marketing: 'التسويق',
  support: 'الدعم',
  store_management: 'إدارة المتاجر',
  customer: 'عملاء',
  store: 'تجار',
  influencer: 'مشاهير',
}

function roleLabel(role: string): string {
  return roleLabels[role] ?? role
}

function formatMoney(minor: number): string {
  return displayPrice(minor / 1000, 'KWD')
}

async function load() {
  loading.value = true
  try {
    await store.fetchSummary()
  } catch {
    /* error state reads store.summaryError */
  } finally {
    loading.value = false
  }
}

onMounted(load)
</script>