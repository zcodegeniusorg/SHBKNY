<template>
  <div>
    <AdminPageHeader
      title="إدارة المتاجر"
      subtitle="مراجعة واعتماد المتاجر الجديدة، وإدارة المتاجر الحالية."
      icon="mdi-store-cog-outline"
      color="primary"
    />

    <BaseAlert
      v-if="!canView"
      type="warning"
      title="وصول محدود"
      :text="'صلاحياتك لا تسمح بعرض المتاجر. تواصل مع مدير النظام.'"
      class="mb-4"
    />

    <template v-else>
      <BaseAlert
        v-if="alert"
        :model-value="!!alert"
        :type="alertType"
        :title="alertType === 'success' ? 'تمت العملية' : 'حدث خطأ'"
        :text="alert"
        class="mb-4"
        dismissible
        @update:model-value="alert = ''"
      />

      <div class="d-flex flex-wrap gap-4 align-center mb-6">
        <BaseTextField
          v-model="filters.search"
          placeholder="بحث بالاسم أو الرابط..."
          prepend-inner-icon="mdi-magnify"
          hide-details
          class="flex-grow-1"
          style="max-width: 400px;"
          @keyup.enter="load(1)"
        />

        <VSelect
          v-model="filters.status"
          :items="statusOptions"
          label="تصفية بالحالة"
          hide-details
          variant="outlined"
          style="max-width: 200px;"
          @update:model-value="load(1)"
        />

        <BaseButton
          label="بحث"
          prepend-icon="mdi-magnify"
          @click="load(1)"
        />
      </div>

      <BaseSkeleton v-if="loading && !stores.length" type="card" :lines="6" />

      <BaseErrorState
        v-else-if="error && !stores.length"
        title="تعذّر تحميل المتاجر"
        :description="error"
        @retry="load(1)"
      />

      <BaseEmptyState
        v-else-if="!stores.length"
        icon="mdi-store-off-outline"
        title="لا توجد متاجر"
        text="لم يتم العثور على أي متجر يطابق معايير البحث."
      />

      <div v-else>
        <VTable class="border rounded-lg mb-6">
          <thead>
            <tr>
              <th class="text-right">المتجر</th>
              <th class="text-right">المالك</th>
              <th class="text-right">الحالة</th>
              <th class="text-right">تاريخ الإنشاء</th>
              <th class="text-left">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="store in stores" :key="store.id">
              <td>
                <div class="font-weight-bold">{{ store.name }}</div>
                <div class="text-caption text-slate-500 text-ltr text-right">@{{ store.slug }}</div>
              </td>
              <td>{{ store.owner?.name ?? '—' }}</td>
              <td>
                <VChip
                  :color="getStatusColor(store.status)"
                  size="small"
                  class="font-weight-medium"
                >
                  {{ getStatusLabel(store.status) }}
                </VChip>
              </td>
              <td class="text-caption text-slate-600">{{ formatDate(store.created_at) }}</td>
              <td class="text-left">
                <div class="d-flex gap-2 justify-end">
                  <VBtn
                    v-if="store.status === 'pending' && canManage"
                    color="success"
                    variant="tonal"
                    size="small"
                    :loading="actingId === store.id && actionType === 'active'"
                    @click="updateStatus(store.id, 'active')"
                  >
                    اعتماد
                  </VBtn>
                  
                  <VBtn
                    v-if="store.status === 'active' && canManage"
                    color="error"
                    variant="tonal"
                    size="small"
                    :loading="actingId === store.id && actionType === 'suspended'"
                    @click="updateStatus(store.id, 'suspended')"
                  >
                    تعليق
                  </VBtn>

                  <VBtn
                    v-if="store.status === 'suspended' && canManage"
                    color="primary"
                    variant="tonal"
                    size="small"
                    :loading="actingId === store.id && actionType === 'active'"
                    @click="updateStatus(store.id, 'active')"
                  >
                    تفعيل
                  </VBtn>

                  <VBtn
                    v-if="canManage"
                    variant="tonal"
                    size="small"
                    prepend-icon="mdi-content-copy"
                    :loading="actingId === store.id && actionType === 'copy'"
                    @click="copyStore(store.id)"
                  >
                    نسخ
                  </VBtn>
                </div>
              </td>
            </tr>
          </tbody>
        </VTable>

        <VPagination
          v-if="meta && meta.last_page > 1"
          v-model="page"
          :length="meta.last_page"
          :total-visible="7"
          active-color="primary"
          @update:model-value="load"
        />
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useAdmin } from '~/composables/useAdmin'
import { api, mapFetchError } from '~/utils/http'
import type { PaginatedEnvelope } from '~/types/admin'
import type { PaginationMeta } from '~/types/account'
import type { MerchantStore } from '~/types/merchant'
import { useAuthStore } from '~/stores/auth'

definePageMeta({ layout: 'admin', middleware: ['admin'] })
useHead({ title: 'إدارة المتاجر — لوحة الإدارة' })

const { can, toError } = useAdmin()
const authStore = useAuthStore()

const canView = can('stores.view')
const canManage = can('stores.manage')

const loading = ref(false)
const error = ref('')
const stores = ref<MerchantStore[]>([])
const meta = ref<PaginationMeta | null>(null)
const page = ref(1)

const filters = ref({
  search: '',
  status: '',
})

const statusOptions = [
  { title: 'الكل', value: '' },
  { title: 'بانتظار المراجعة (Pending)', value: 'pending' },
  { title: 'نشط (Active)', value: 'active' },
  { title: 'معلّق (Suspended)', value: 'suspended' },
]

const alert = ref('')
const alertType = ref<'success' | 'error'>('error')
const actingId = ref<number | null>(null)
const actionType = ref<string>('')

function getStatusColor(status: string) {
  switch (status) {
    case 'active': return 'success'
    case 'pending': return 'warning'
    case 'suspended': return 'error'
    default: return 'info'
  }
}

function getStatusLabel(status: string) {
  switch (status) {
    case 'active': return 'نشط'
    case 'pending': return 'بانتظار المراجعة'
    case 'suspended': return 'معلّق'
    default: return status
  }
}

function formatDate(dateStr?: string) {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('ar-SA')
}

async function load(p = page.value) {
  page.value = p
  loading.value = true
  error.value = ''
  try {
    const params = new URLSearchParams({ page: String(p), per_page: '15' })
    if (filters.value.search) params.set('search', filters.value.search)
    if (filters.value.status) params.set('status', filters.value.status)

    const res = await api<PaginatedEnvelope<MerchantStore>>(`/api/v1/admin/stores?${params.toString()}`, {
      headers: { Authorization: `Bearer ${authStore.token}` }
    })
    
    stores.value = res.data
    meta.value = res.meta.pagination
  } catch (err) {
    error.value = toError(err).message
  } finally {
    loading.value = false
  }
}

async function updateStatus(id: number, status: 'active' | 'suspended') {
  actingId.value = id
  actionType.value = status
  alert.value = ''
  
  try {
    const res = await api<{ data: MerchantStore }>(`/api/v1/admin/stores/${id}`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${authStore.token}` },
      body: { status }
    })
    
    // Update local store
    const idx = stores.value.findIndex((s: MerchantStore) => s.id === id)
    if (idx !== -1) {
      stores.value[idx] = res.data
    }
    
    alertType.value = 'success'
    alert.value = 'تم تحديث حالة المتجر بنجاح.'
  } catch (err) {
    alertType.value = 'error'
    alert.value = mapFetchError(err).message
  } finally {
    actingId.value = null
    actionType.value = ''
  }
}

async function copyStore(id: number) {
  actingId.value = id
  actionType.value = 'copy'
  alert.value = ''

  try {
    await api(`/api/v1/admin/stores/${id}/duplicate`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${authStore.token}` },
    })
    alertType.value = 'success'
    alert.value = 'تم نسخ المتجر كمسودة (بانتظار المراجعة).'
    void load(page.value)
  } catch (err) {
    alertType.value = 'error'
    alert.value = mapFetchError(err).message
  } finally {
    actingId.value = null
    actionType.value = ''
  }
}

onMounted(() => {
  if (canView) load(1)
})
</script>
