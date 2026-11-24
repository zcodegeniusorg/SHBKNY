<template>
  <div>
    <AdminPageHeader title="أقسام الصفحة الرئيسية" subtitle="إدارة أقسام الصفحة الرئيسية (قراءة)." icon="mdi-view-dashboard-outline" color="primary" />
    <BaseSkeleton v-if="loading && !sections.length" type="card" :lines="6" />
    <BaseErrorState v-else-if="error && !sections.length" title="تعذّر التحميل" :description="error" @retry="load()" />
    <BaseEmptyState v-else-if="!sections.length" icon="mdi-view-dashboard-off-outline" title="لا توجد أقسام" />
    <div v-else>
      <BaseCard v-for="s in sections" :key="s.id" class="pa-4 mb-3">
        <div class="d-flex align-center justify-space-between flex-wrap gap-2">
          <div>
            <div class="font-weight-bold text-ink">{{ s.title || s.slug }}</div>
            <div class="text-caption text-slate-500">{{ s.type }} • {{ s.slug }}</div>
          </div>
          <VChip size="x-small" :color="s.is_visible ? 'success' : 'grey'">{{ s.is_visible ? 'ظاهر' : 'مخفي' }}</VChip>
        </div>
      </BaseCard>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: ['admin'] })
import { useAdmin } from '~/composables/useAdmin'
import { api } from '~/utils/http'

const { can } = useAdmin()
const canView = computed(() => can('home_sections.view'))

const sections = ref<any[]>([])
const loading = ref(false)
const error = ref('')

async function load() {
  if (!canView.value) return
  loading.value = true
  error.value = ''
  try {
    const res = await api<any>('/api/v1/admin/home-sections')
    sections.value = res.data || []
  } catch (e: any) {
    error.value = e?.message || 'تعذّر التحميل'
  } finally {
    loading.value = false
  }
}

onMounted(() => load())
</script>