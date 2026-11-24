<template>
  <div>
    <div class="d-flex align-center justify-space-between flex-wrap gap-3 mb-5" data-aos="fade-down">
      <div>
        <h1 class="text-h5 font-weight-bold text-ink mb-1">إشعاراتي</h1>
        <p class="text-body-2 text-slate-600 mb-0">آخر التحديثات والتنبيهات.</p>
      </div>
      <BaseButton label="تحديد الكل كمقروء" variant="outline" size="small" @click="markAll()" />
    </div>

    <BaseSkeleton v-if="loading && !items.length" type="card" :lines="5" />
    <BaseErrorState v-else-if="error && !items.length" title="تعذّر التحميل" :description="error" @retry="load()" />
    <BaseEmptyState v-else-if="!items.length" icon="mdi-bell-outline" title="لا توجد إشعارات" />

    <div v-else>
      <BaseCard v-for="n in items" :key="n.id" class="pa-4 mb-2" :class="n.read_at ? '' : 'unread'">
        <div class="d-flex align-start justify-space-between gap-3">
          <div>
            <div class="font-weight-bold text-ink">{{ n.title }}</div>
            <div class="text-body-2 text-slate-600 mt-1">{{ n.body }}</div>
            <div class="text-caption text-slate-400 mt-1">{{ formatOrderDate(n.created_at) }}</div>
          </div>
          <BaseButton v-if="!n.read_at" label="مقروء" variant="ghost" size="small" @click="markRead(n.id)" />
        </div>
      </BaseCard>
    </div>
  </div>
</template>

<script setup lang="ts">
import { api } from '~/utils/http'
import { formatOrderDate } from '~/utils/orders'

definePageMeta({ layout: 'account', middleware: 'auth' })
useHead({ title: 'إشعاراتي — شبكني' })

interface Notif {
  id: number
  type: string
  title: string
  body: string | null
  data: Record<string, unknown> | null
  read_at: string | null
  created_at: string | null
}

const items = ref<Notif[]>([])
const loading = ref(false)
const error = ref('')

async function load() {
  loading.value = true
  error.value = ''
  try {
    const res = await api<{ data: Notif[] }>('/api/v1/account/notifications')
    items.value = res.data
  } catch (e) {
    error.value = (e as Error).message
  } finally {
    loading.value = false
  }
}

async function markRead(id: number) {
  await api(`/api/v1/account/notifications/${id}/read`, { method: 'POST' })
  const it = items.value.find((n) => n.id === id)
  if (it) it.read_at = new Date().toISOString()
}

async function markAll() {
  await api('/api/v1/account/notifications/read-all', { method: 'POST' })
  items.value.forEach((n) => (n.read_at = n.read_at ?? new Date().toISOString()))
}

onMounted(() => load())
</script>

<style scoped>
.unread {
  border-inline-start: 3px solid var(--shk-color-primary);
}
</style>
