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
              <th v-if="canManage">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="u in users" :key="u.id">
              <td>{{ u.id }}</td>
              <td>{{ u.name }}</td>
              <td dir="ltr">{{ u.email }}</td>
              <td>{{ (u.roles || []).map((r: any) => (typeof r === 'string' ? r : r.name)).join(', ') || u.role }}</td>
              <td>
                <VChip v-if="u.anonymized_at" size="x-small" color="secondary">محذوف</VChip>
                <VChip v-else size="x-small" :color="u.is_active ? 'success' : 'error'">{{ u.is_active ? 'نشط' : 'موقوف' }}</VChip>
                <div v-if="u.suspension_reason && !u.is_active" class="text-caption text-medium-emphasis mt-1">{{ u.suspension_reason }}</div>
              </td>
              <td v-if="canManage">
                <div v-if="!u.anonymized_at" class="d-flex flex-wrap ga-2">
                  <VBtn v-if="u.is_active" size="small" variant="tonal" color="error" :disabled="u.id === me?.id" @click="ask(u, 'suspend')">إيقاف</VBtn>
                  <VBtn v-else size="small" variant="tonal" color="success" @click="ask(u, 'reactivate')">تفعيل</VBtn>
                  <VBtn size="small" variant="tonal" @click="ask(u, 'password')">كلمة مرور</VBtn>
                  <VBtn size="small" variant="tonal" color="error" :disabled="u.id === me?.id" @click="ask(u, 'delete')">حذف</VBtn>
                </div>
              </td>
            </tr>
          </tbody>
        </VTable>
      </BaseCard>
      <div class="d-flex justify-center mt-4">
        <VPagination v-model="page" :length="lastPage" @update:model-value="load()" />
      </div>
    </div>

    <BaseAlert v-if="notice" type="success" :text="notice" class="mt-4" />

    <AdminConfirmDialog
      v-model="dlg.open"
      :title="dlg.title"
      :text="dlg.text"
      :field="dlg.field"
      :color="dlg.color"
      :confirm-label="dlg.label"
      :loading="dlg.loading"
      :error="dlg.error"
      @confirm="run"
    />
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: ['admin'] })
import { useAdmin } from '~/composables/useAdmin'
import { api, mapFetchError } from '~/utils/http'
import { useAuthStore } from '~/stores/auth'

const { can } = useAdmin()
const canView = computed(() => can('users.view'))
const canManage = computed(() => can('users.manage'))
const me = computed(() => useAuthStore().user)
const notice = ref('')

type Act = 'suspend' | 'reactivate' | 'password' | 'delete'
const dlg = reactive({
  open: false, loading: false, error: '', act: 'suspend' as Act, user: null as any,
  title: '', text: '', field: 'none' as 'none' | 'reason' | 'password', color: 'primary', label: 'تأكيد',
})

function ask(u: any, act: Act) {
  dlg.user = u
  dlg.act = act
  dlg.error = ''
  if (act === 'suspend') Object.assign(dlg, { title: `إيقاف ${u.name}`, text: 'سيتم إنهاء كل جلساته فورًا ولن يستطيع الدخول. السبب يظهر له.', field: 'reason', color: 'error', label: 'إيقاف' })
  if (act === 'reactivate') Object.assign(dlg, { title: `تفعيل ${u.name}`, text: 'سيستطيع الدخول من جديد.', field: 'none', color: 'success', label: 'تفعيل' })
  if (act === 'password') Object.assign(dlg, { title: `كلمة مرور جديدة لـ ${u.name}`, text: 'ستُنهى كل جلساته الحالية. أبلغه بكلمة المرور بطريقة آمنة.', field: 'password', color: 'primary', label: 'حفظ' })
  if (act === 'delete') Object.assign(dlg, { title: `حذف ${u.name}`, text: 'سيتم مسح بياناته الشخصية وتعطيل الحساب. الطلبات والفواتير تبقى. لا يمكن التراجع.', field: 'none', color: 'error', label: 'حذف نهائي' })
  dlg.open = true
}

async function run(value: string) {
  dlg.loading = true
  dlg.error = ''
  const id = dlg.user.id
  const base = `/api/v1/admin/users/${id}`
  try {
    if (dlg.act === 'suspend') await api(`${base}/suspend`, { method: 'POST', body: { reason: value } })
    if (dlg.act === 'reactivate') await api(`${base}/reactivate`, { method: 'POST' })
    if (dlg.act === 'password') await api(`${base}/password`, { method: 'POST', body: { password: value } })
    if (dlg.act === 'delete') await api(base, { method: 'DELETE' })
    dlg.open = false
    notice.value = 'تم تنفيذ الإجراء.'
    await load()
  } catch (e: any) {
    dlg.error = mapFetchError(e).message || 'تعذّر التنفيذ'
  } finally {
    dlg.loading = false
  }
}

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