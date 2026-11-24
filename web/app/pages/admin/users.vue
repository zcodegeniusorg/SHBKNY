<template>
  <div>
    <AdminPageHeader title="المستخدمون" subtitle="إدارة حسابات المستخدمين وأدوارهم." icon="mdi-account-group-outline" color="primary" />
    <BaseSkeleton v-if="loading && !users.length" type="card" :lines="6" />
    <BaseErrorState v-else-if="error && !users.length" title="تعذّر التحميل" :description="error" @retry="load()" />
    <BaseEmptyState v-else-if="!users.length" icon="mdi-account-off-outline" title="لا يوجد مستخدمون" />
    <div v-else>
      <BaseCard class="pa-0 overflow-hidden">
        <VTable density="compact">
          <thead>
            <tr>
              <th>#</th>
              <th>الاسم</th>
              <th>البريد</th>
              <th>الدور</th>
              <th>الحالة</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="u in users" :key="u.id">
              <td>{{ u.id }}</td>
              <td>{{ u.name }}</td>
              <td dir="ltr">{{ u.email }}</td>
              <td>{{ (u.roles || []).map((r: any) => r.name).join(', ') || u.role }}</td>
              <td>
                <VChip size="x-small" :color="u.is_active ? 'success' : 'error'">{{ u.is_active ? 'نشط' : 'موقوف' }}</VChip>
              </td>
            </tr>
          </tbody>
        </VTable>
      </BaseCard>
      <div class="d-flex justify-center mt-4">
        <VPagination v-model="page" :length="lastPage" @update:model-value="load()" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: ['admin'] })
import { useAdmin } from '~/composables/useAdmin'
import { api } from '~/utils/http'

const { can } = useAdmin()
const canView = computed(() => can('users.view'))

const users = ref<any[]>([])
const loading = ref(false)
const error = ref('')
const page = ref(1)
const lastPage = ref(1)

async function load() {
  if (!canView.value) return
  loading.value = true
  error.value = ''
  try {
    const res = await api<any>(`/api/v1/admin/users?page=${page.value}`)
    users.value = res.data || []
    lastPage.value = res.meta?.pagination?.last_page || 1
  } catch (e: any) {
    error.value = e?.message || 'تعذّر التحميل'
  } finally {
    loading.value = false
  }
}

onMounted(() => load())
</script>