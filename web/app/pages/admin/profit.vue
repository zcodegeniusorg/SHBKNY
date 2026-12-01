<template>
  <div>
    <AdminPageHeader title="تقرير الربح" subtitle="الإيراد والتكلفة والربح الإجمالي حسب المنتج." icon="mdi-chart-line" color="primary" />
    <BaseAlert v-if="!can('finance.view')" type="warning" title="وصول محدود" text="صلاحياتك لا تسمح بعرض التقارير المالية." />
    <AdminProfitTable v-else endpoint="/api/v1/admin/profit-report" show-store />
  </div>
</template>

<script setup lang="ts">
import { useAdmin } from '~/composables/useAdmin'

definePageMeta({ layout: 'admin', middleware: ['admin'] })
useHead({ title: 'تقرير الربح — لوحة الإدارة' })
const { can } = useAdmin()
</script>
