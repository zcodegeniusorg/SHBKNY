<template>
  <div>
    <div class="mb-5">
      <h1 class="text-h5 font-weight-bold text-ink mb-1">تقرير الربح</h1>
      <p class="text-body-2 text-slate-600 mb-0">الإيراد والتكلفة والربح الإجمالي لمنتجات متجرك.</p>
    </div>
    <BaseSkeleton v-if="!store" type="card" :lines="4" />
    <AdminProfitTable v-else :endpoint="`/api/v1/account/store/${store.id}/profit-report`" />
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'merchant', middleware: 'merchant' })
useHead({ title: 'تقرير الربح — شبكني' })

const merchant = useMerchantStoreState()
const store = computed(() => merchant.store)
onMounted(() => {
  if (!merchant.loaded) merchant.fetchStore().catch(() => {})
})
</script>
