<template>
  <div>
    <AdminPageHeader
      title="نظرة عامة"
      subtitle="مؤشرات المنصة الرئيسية في لمحة واحدة."
      icon="mdi-view-dashboard-outline"
      color="primary"
    />

    <BaseSkeleton v-if="loading" type="card" :lines="8" />
    <BaseErrorState
      v-else-if="store.summaryError && !store.summary"
      title="تعذّر تحميل المؤشرات"
      :description="store.summaryError"
      retry-text="إعادة المحاولة"
      @retry="load"
    />

    <template v-else-if="store.summary">
      <VRow>
        <VCol cols="12" md="6" xl="4">
          <AdminStatCard
            title="المستخدمون"
            :value="store.summary.users.total"
            icon="mdi-account-group-outline"
            color="primary"
          >
            <template #footer>
              <div class="d-flex flex-wrap ga-2">
                <AdminChip label="جدد اليوم" :value="store.summary.users.new_today" />
                <AdminChip label="جدد 7 أيام" :value="store.summary.users.new_7d" />
                <AdminChip label="نشطون" :value="store.summary.users.active" color="success" />
                <AdminChip label="موقوفون" :value="store.summary.users.inactive" color="error" />
              </div>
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

        <VCol cols="12" md="6" xl="4">
          <AdminStatCard
            title="سجل التدقيق"
            :value="store.summary.audit.total"
            icon="mdi-history"
            color="warning"
          >
            <template #footer>
              <AdminChip label="أحداث اليوم" :value="store.summary.audit.today" />
            </template>
          </AdminStatCard>
        </VCol>

        <VCol cols="12" md="6" xl="4">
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

        <VCol cols="12" md="6" xl="4">
          <AdminStatCard
            title="مفاتيح الميزات"
            :value="store.summary.feature_flags.total"
            icon="mdi-flag-outline"
            color="secondary"
          >
            <template #footer>
              <AdminChip label="مفعّلة" :value="store.summary.feature_flags.enabled" color="success" />
            </template>
          </AdminStatCard>
        </VCol>

        <VCol cols="12" md="6" xl="4">
          <AdminStatCard
            title="جلسات الدخول"
            :value="store.summary.sessions.total"
            icon="mdi-lock-outline"
            color="info"
          >
            <template #footer>
              <AdminChip label="جلسات اليوم" :value="store.summary.sessions.today" />
            </template>
          </AdminStatCard>
        </VCol>
      </VRow>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useAdmin } from '~/composables/useAdmin'

definePageMeta({ layout: 'admin', middleware: ['admin'] })

useHead({ title: 'نظرة عامة — لوحة الإدارة' })

const { store } = useAdmin()

const loading = ref(false)

const roleEntries = computed(() =>
  Object.entries(store.summary?.users.by_role ?? {})
    .sort(([, a], [, b]) => b - a)
    .map(([role, count]) => ({ role, count })),
)

const roleLabels: Record<string, string> = {
  super_admin: 'مدير عام',
  finance: 'المالية',
  moderation: 'الإشراف',
  marketing: 'التسويق',
  support: 'الدعم',
  store_management: 'إدارة المتاجر',
  customer: 'عملاء',
  store: 'تجار',
}

function roleLabel(role: string): string {
  return roleLabels[role] ?? role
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