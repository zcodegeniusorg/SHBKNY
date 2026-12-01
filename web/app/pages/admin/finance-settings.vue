<template>
  <div>
    <AdminPageHeader title="الضرائب والدفع" subtitle="الضريبة (مطفأة افتراضيًا) وتأكيد استلام الكاش للدفع عند الاستلام." icon="mdi-percent-outline" color="primary" />

    <BaseAlert v-if="!can('settings.view')" type="warning" title="وصول محدود" text="صلاحياتك لا تسمح بعرض الإعدادات." />

    <template v-else>
      <BaseAlert v-if="notice" :type="noticeType" :text="notice" class="mb-4" />

      <VCard class="pa-5 mb-4" variant="outlined">
        <div class="text-subtitle-1 font-weight-bold mb-3">الضريبة</div>
        <VSwitch v-model="form.taxEnabled" label="تفعيل الضريبة على الفواتير" color="primary" hide-details class="mb-3" :disabled="!canManage" />
        <div class="d-flex flex-wrap ga-3 mb-2">
          <VTextField v-model="form.taxRate" type="number" step="0.01" min="0" label="النسبة %" dir="ltr" variant="outlined" density="compact" hide-details style="max-width: 160px" :disabled="!canManage" />
          <VTextField v-model="form.taxLabel" label="اسم الضريبة" variant="outlined" density="compact" hide-details style="max-width: 200px" :disabled="!canManage" />
        </div>
        <p class="text-caption text-medium-emphasis mb-0">
          الأسعار المعروضة تعتبر شاملة الضريبة، وتُستخرج الضريبة من إجمالي الفاتورة دون تغيير ما يدفعه العميل.
          خيار "الضريبة تضاف فوق السعر" غير مفعل بعد.
        </p>
      </VCard>

      <VCard class="pa-5 mb-4" variant="outlined">
        <div class="text-subtitle-1 font-weight-bold mb-3">الدفع عند الاستلام</div>
        <VSwitch v-model="form.codConfirm" label="لا يُسجَّل الدفع إلا بعد ضغط «تم استلام الكاش»" color="primary" hide-details :disabled="!canManage" />
        <p class="text-caption text-medium-emphasis mt-2 mb-0">
          مطفأ: يُسجَّل الدفع تلقائيًا عند التسليم. مفعل: يبقى الطلب غير مدفوع حتى يؤكد التاجر أو الأدمن استلام الكاش.
          فاتورة COD تصدر عند الطلب في الحالتين.
        </p>
      </VCard>

      <VBtn v-if="canManage" color="primary" :loading="saving" @click="save">حفظ</VBtn>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useAdmin } from '~/composables/useAdmin'
import { api, mapFetchError } from '~/utils/http'

definePageMeta({ layout: 'admin', middleware: ['admin'] })
useHead({ title: 'الضرائب والدفع — لوحة الإدارة' })

const { can } = useAdmin()
const canManage = computed(() => can('settings.manage'))

const form = reactive({ taxEnabled: false, taxRate: '0' as string | number, taxLabel: 'VAT', codConfirm: false })
const notice = ref('')
const noticeType = ref<'success' | 'error'>('success')
const saving = ref(false)

async function load() {
  try {
    const res = await api<any>('/api/v1/admin/settings?per_page=100')
    const map: Record<string, any> = {}
    for (const s of res.data || []) map[s.key] = s.value
    form.taxEnabled = !!map['tax.enabled']
    form.taxRate = map['tax.rate_percent'] ?? 0
    form.taxLabel = map['tax.label'] ?? 'VAT'
    form.codConfirm = !!map['cod.require_cash_confirmation']
  } catch (e) {
    noticeType.value = 'error'
    notice.value = mapFetchError(e).message
  }
}

async function save() {
  saving.value = true
  notice.value = ''
  try {
    await api<any>('/api/v1/admin/settings', {
      method: 'PUT',
      body: {
        settings: [
          { key: 'tax.enabled', value: form.taxEnabled, group: 'billing' },
          { key: 'tax.rate_percent', value: Number(form.taxRate) || 0, group: 'billing' },
          { key: 'tax.label', value: form.taxLabel || 'VAT', group: 'billing' },
          { key: 'cod.require_cash_confirmation', value: form.codConfirm, group: 'orders' },
        ],
      },
    })
    noticeType.value = 'success'
    notice.value = 'تم الحفظ.'
  } catch (e) {
    noticeType.value = 'error'
    notice.value = mapFetchError(e).message
  } finally {
    saving.value = false
  }
}

onMounted(load)
</script>
