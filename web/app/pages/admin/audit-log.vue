<template>
  <div>
    <AdminPageHeader
      title="سجل التدقيق"
      subtitle="تتبع التغييرات على المنصة ومن قام بها."
      icon="mdi-history"
      color="warning"
    />

    <BaseAlert
      v-if="!canView"
      type="warning"
      title="وصول محدود"
      :text="'صلاحياتك لا تسمح بعرض سجل التدقيق. تواصل مع مدير النظام.'"
      class="mb-4"
    />

    <template v-else>
      <BaseAlert
        v-if="alert"
        :model-value="!!alert"
        :type="alertType"
        :title="alertType === 'success' ? 'تم' : 'تعذّر التحميل'"
        :text="alert"
        class="mb-4"
        dismissible
        @update:model-value="alert = ''"
      />

      <BaseCard border class="mb-4">
        <VCardText>
          <VForm @submit.prevent="applyFilters">
            <VRow>
              <VCol cols="12" sm="4">
                <VTextField
                  v-model="filters.action"
                  label="الحدث (action)"
                  placeholder="مثل admin.settings.update"
                  density="compact"
                  hide-details
                />
              </VCol>
              <VCol cols="12" sm="4">
                <VTextField
                  v-model="filters.entity_type"
                  label="نوع الكيان"
                  placeholder="مثل App\Models\Setting"
                  density="compact"
                  hide-details
                />
              </VCol>
              <VCol cols="12" sm="4">
                <VTextField
                  v-model="filters.ref"
                  label="المرجع (ref)"
                  density="compact"
                  hide-details
                />
              </VCol>
            </VRow>
            <div class="d-flex ga-2 mt-4">
              <BaseButton label="بحث" type="submit" :loading="store.auditLoading" />
              <BaseButton label="مسح الفلاتر" variant="outline" :disabled="store.auditLoading" @click="clearFilters" />
            </div>
          </VForm>
        </VCardText>
      </BaseCard>

      <BaseSkeleton v-if="loading && !store.auditLogs.length" type="card" :lines="8" />
      <BaseErrorState
        v-else-if="store.auditError && !store.auditLogs.length"
        title="تعذّر تحميل سجل التدقيق"
        :description="store.auditError"
        @retry="load(1)"
      />

      <AuditLogTable
        v-else
        :logs="store.auditLogs"
        :loading="store.auditLoading"
        :meta="store.auditMeta"
        :page="page"
        @update:page="load"
        @refresh="load(page)"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
import { useAdmin } from '~/composables/useAdmin'
import type { AuditFilters } from '~/stores/admin'

definePageMeta({ layout: 'admin', middleware: ['admin'] })

useHead({ title: 'سجل التدقيق — لوحة الإدارة' })

const { store, can, toError } = useAdmin()

const canView = can('audit.view')

const page = ref(1)
const loading = ref(false)
const alert = ref('')
const alertType = ref<'success' | 'error'>('error')
const filters = reactive<{ action: string; entity_type: string; ref: string }>({ action: '', entity_type: '', ref: '' })

async function load(nextPage: number) {
  alert.value = ''
  loading.value = true
  try {
    await store.fetchAuditLogs(Math.max(1, nextPage))
    page.value = Math.max(1, nextPage)
  } catch (error) {
    alertType.value = 'error'
    alert.value = toError(error).message
  } finally {
    loading.value = false
  }
}

function applyFilters() {
  store.setAuditFilters({
    action: filters.action.trim() || undefined,
    entity_type: filters.entity_type.trim() || undefined,
    ref: filters.ref.trim() || undefined,
  })
  load(1)
}

function clearFilters() {
  filters.action = ''
  filters.entity_type = ''
  filters.ref = ''
  store.setAuditFilters({})
  load(1)
}

onMounted(() => load(1))
</script>