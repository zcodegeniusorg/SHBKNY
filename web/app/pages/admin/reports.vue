<template>
  <div>
    <AdminPageHeader title="البلاغات" subtitle="بلاغات المستخدمين عن محتوى." icon="mdi-flag-outline" color="error" />
    <BaseSkeleton v-if="loading && !reports.length" type="card" :lines="6" />
    <BaseErrorState v-else-if="error && !reports.length" title="تعذّر التحميل" :description="error" @retry="load()" />
    <BaseEmptyState v-else-if="!reports.length" icon="mdi-flag-off-outline" title="لا توجد بلاغات" />
    <div v-else>
      <BaseCard v-for="r in reports" :key="r.id" class="pa-4 mb-3">
        <div class="d-flex align-center justify-space-between flex-wrap gap-2">
          <div>
            <div class="font-weight-bold text-ink">{{ r.reason || r.type || 'بلاغ' }}</div>
            <div class="text-caption text-slate-500">{{ r.created_at }}</div>
          </div>
          <VChip size="x-small" :color="r.status === 'resolved' ? 'success' : 'warning'">{{ r.status || 'pending' }}</VChip>
        </div>
        <div v-if="r.description" class="text-body-2 mt-2">{{ r.description }}</div>
      </BaseCard>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: ['admin'] })
import { useAdmin } from '~/composables/useAdmin'
import { api } from '~/utils/http'

const { can } = useAdmin()
const canView = computed(() => can('reports.manage'))

const reports = ref<any[]>([])
const loading = ref(false)
const error = ref('')

async function load() {
  if (!canView.value) return
  loading.value = true
  error.value = ''
  try {
    const res = await api<any>('/api/v1/admin/reports')
    reports.value = res.data || []
  } catch (e: any) {
    error.value = e?.message || 'تعذّر التحميل'
  } finally {
    loading.value = false
  }
}

onMounted(() => load())
</script>