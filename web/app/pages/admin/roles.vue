<template>
  <div>
    <AdminPageHeader title="الأدوار" subtitle="إدارة أدوار النظام وصلاحياتها. دور «admin» نظامي غير قابل للتعديل/الحذف." icon="mdi-shield-account-outline" color="info" />

    <div class="d-flex justify-end mb-4">
      <BaseButton v-if="canManage" label="دور جديد" color="primary" prepend-icon="mdi-plus" @click="openCreate" />
    </div>

    <BaseSkeleton v-if="loading && !roles.length" type="card" :lines="5" />
    <BaseErrorState v-else-if="error && !roles.length" title="تعذّر التحميل" :description="error" @retry="load()" />
    <BaseEmptyState v-else-if="!roles.length" icon="mdi-shield-off-outline" title="لا توجد أدوار" />

    <div v-else>
      <BaseCard v-for="r in roles" :key="r.id" class="pa-4 mb-3">
        <div class="d-flex align-center justify-space-between flex-wrap gap-2 mb-3">
          <div class="d-flex align-center gap-2">
            <VIcon icon="mdi-shield-crown-outline" color="primary" />
            <span class="font-weight-bold text-ink text-h6">{{ r.name }}</span>
            <VChip v-if="r.name === 'admin'" size="x-small" color="error">نظامي</VChip>
          </div>
          <div v-if="canManage && r.name !== 'admin'" class="d-flex gap-2">
            <BaseButton label="تعديل" size="small" variant="outline" prepend-icon="mdi-pencil-outline" @click="openEdit(r)" />
            <BaseButton label="حذف" size="small" variant="outline" color="error" prepend-icon="mdi-delete-outline" @click="remove(r)" />
          </div>
        </div>

        <div class="text-caption text-slate-500 mb-2">الصلاحيات ({{ (r.permissions || []).length }}):</div>
        <div class="d-flex flex-wrap gap-1">
          <VChip
            v-for="p in (r.permissions || [])"
            :key="p"
            size="x-small"
            color="primary"
            variant="tonal"
          >{{ permLabel(p) }}</VChip>
          <span v-if="!(r.permissions || []).length" class="text-caption text-slate-400">لا توجد صلاحيات</span>
        </div>
      </BaseCard>
    </div>

    <VExpansionPanels class="mb-4 mt-6" variant="accordion">
      <VExpansionPanel>
        <VExpansionPanelTitle>
          <VIcon icon="mdi-key-outline" class="me-2" />
          قائمة جميع صلاحيات النظام ({{ allPerms.length }}) — للقراءة
        </VExpansionPanelTitle>
        <VExpansionPanelText>
          <div class="d-flex flex-wrap gap-1">
            <VChip v-for="p in allPerms" :key="p" size="x-small" variant="tonal" color="grey">
              {{ permLabel(p) }} <span class="text-caption ms-1" dir="ltr">({{ p }})</span>
            </VChip>
          </div>
        </VExpansionPanelText>
      </VExpansionPanel>
    </VExpansionPanels>

    <!-- Create / Edit dialog -->
    <VDialog v-model="dialog" max-width="640px" scrollable>
      <VCard>
        <VCardTitle class="pt-4 px-6">{{ editing ? 'تعديل دور' : 'دور جديد' }}</VCardTitle>
        <VCardText class="px-6 pt-2">
          <VTextField v-model="form.name" label="اسم الدور" variant="outlined" density="comfortable" class="mb-4" :disabled="editing && form.name === 'admin'" />

          <div class="text-subtitle-2 font-weight-bold mb-2">الصلاحيات:</div>
          <div class="perm-grid">
            <VCheckbox
              v-for="p in allPerms"
              :key="p"
              v-model="form.permissions"
              :label="permLabel(p)"
              :value="p"
              density="compact"
              hide-details
            />
          </div>
        </VCardText>
        <VCardActions class="px-6 pb-4">
          <VSpacer />
          <BaseButton label="إلغاء" variant="ghost" @click="dialog = false" />
          <BaseButton label="حفظ" color="primary" :loading="saving" @click="save" />
        </VCardActions>
      </VCard>
    </VDialog>
  </div>
</template>

<script setup lang="ts">
import { useAdmin } from '~/composables/useAdmin'
import { api } from '~/utils/http'

definePageMeta({ layout: 'admin', middleware: ['admin'] })

const { can } = useAdmin()
const canManage = computed(() => can('roles.manage'))
const canView = computed(() => can('roles.view'))

// Arabic labels for permission names.
const PERM_LABELS: Record<string, string> = {
  'users.view': 'عرض المستخدمين',
  'users.manage': 'إدارة المستخدمين',
  'roles.view': 'عرض الأدوار',
  'roles.manage': 'إدارة الأدوار',
  'permissions.view': 'عرض الصلاحيات',
  'permissions.manage': 'إدارة الصلاحيات',
  'settings.view': 'عرض الإعدادات',
  'settings.manage': 'إدارة الإعدادات',
  'feature_flags.view': 'عرض مفاتيح الميزات',
  'feature_flags.manage': 'إدارة مفاتيح الميزات',
  'legal_pages.view': 'عرض الصفحات القانونية',
  'legal_pages.manage': 'إدارة الصفحات القانونية',
  'home_sections.view': 'عرض أقسام الصفحة الرئيسية',
  'home_sections.manage': 'إدارة أقسام الصفحة الرئيسية',
  'audit.view': 'عرض سجل التدقيق',
  'moderation.manage': 'إدارة الإشراف',
  'reports.manage': 'إدارة البلاغات',
  'stores.view': 'عرض المتاجر',
  'stores.manage': 'إدارة المتاجر',
  'catalog.view': 'عرض الكتالوج',
  'catalog.manage': 'إدارة الكتالوج',
  'influencers.view': 'عرض المشاهير',
  'influencers.manage': 'إدارة المشاهير',
  'dev_plans.view': 'عرض خطة التطوير',
  'dev_plans.manage': 'إدارة خطة التطوير',
  'finance.view': 'عرض المالية',
  'finance.manage': 'إدارة المالية',
  'coupons.view': 'عرض الكوبونات',
  'coupons.manage': 'إدارة الكوبونات',
  'invoices.view': 'عرض الفواتير',
  'invoices.manage': 'إدارة الفواتير',
  'returns.view': 'عرض المرتجعات',
  'returns.manage': 'إدارة المرتجعات',
  'packages.view': 'عرض الباقات',
  'packages.manage': 'إدارة الباقات',
  'subscriptions.view': 'عرض الاشتراكات',
  'subscriptions.manage': 'إدارة الاشتراكات',
}

function permLabel(p: string): string {
  return PERM_LABELS[p] || p
}

const roles = ref<any[]>([])
const allPerms = ref<string[]>([])
const loading = ref(false)
const error = ref('')
const dialog = ref(false)
const saving = ref(false)
const editing = ref<any>(null)

const form = ref<{ name: string; permissions: string[] }>({ name: '', permissions: [] })

async function load() {
  if (!canView.value) return
  loading.value = true
  error.value = ''
  try {
    const [rolesRes, permsRes] = await Promise.all([
      api<any>('/api/v1/admin/roles'),
      api<any>('/api/v1/admin/permissions'),
    ])
    roles.value = rolesRes.data || []
    allPerms.value = (permsRes.data || []).map((p: any) => p.name).sort()
  } catch (e: any) {
    error.value = e?.message || 'تعذّر التحميل'
  } finally {
    loading.value = false
  }
}

function openCreate() {
  editing.value = null
  form.value = { name: '', permissions: [] }
  dialog.value = true
}

function openEdit(r: any) {
  editing.value = r
  form.value = { name: r.name, permissions: [...(r.permissions || [])] }
  dialog.value = true
}

async function save() {
  saving.value = true
  try {
    if (editing.value) {
      await api(`/api/v1/admin/roles/${editing.value.id}`, {
        method: 'PUT',
        body: { name: form.value.name, permissions: form.value.permissions },
      })
    } else {
      await api('/api/v1/admin/roles', {
        method: 'POST',
        body: { name: form.value.name, permissions: form.value.permissions },
      })
    }
    dialog.value = false
    await load()
  } catch (e: any) {
    alert(e?.message || 'تعذّر الحفظ')
  } finally {
    saving.value = false
  }
}

async function remove(r: any) {
  if (!confirm(`حذف الدور «${r.name}»؟`)) return
  try {
    await api(`/api/v1/admin/roles/${r.id}`, { method: 'DELETE' })
    await load()
  } catch (e: any) {
    alert(e?.message || 'تعذّر الحذف')
  }
}

onMounted(() => load())
</script>

<style scoped>
.perm-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 4px 12px;
  max-height: 360px;
  overflow-y: auto;
  padding: 8px;
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 8px;
}
</style>