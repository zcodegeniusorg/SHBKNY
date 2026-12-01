<template>
  <div>
    <div class="mb-5">
      <h1 class="text-h5 font-weight-bold text-ink mb-1">المحاسبة</h1>
      <p class="text-body-2 text-slate-600 mb-0">دفاتر متجرك: اليومية وميزان المراجعة وقائمة الدخل والأستاذ. للعرض فقط.</p>
    </div>
    <BaseSkeleton v-if="!store" type="card" :lines="4" />
    <AccountingBooks v-else :base="`/api/v1/account/store/${store.id}/accounting`" />
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'merchant', middleware: 'merchant' })
useHead({ title: 'المحاسبة — شبكني' })

const merchant = useMerchantStoreState()
const store = computed(() => merchant.store)
onMounted(() => {
  if (!merchant.loaded) merchant.fetchStore().catch(() => {})
})
</script>
