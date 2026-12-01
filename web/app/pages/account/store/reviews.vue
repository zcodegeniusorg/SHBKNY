<template>
  <div>
    <div class="mb-5">
      <h1 class="text-h5 font-weight-bold text-ink mb-1">تقييمات المنتجات</h1>
      <p class="text-body-2 text-slate-600 mb-0">رد على تقييمات عملائك. الرد يظهر تحت التقييم.</p>
    </div>
    <BaseSkeleton v-if="!store" type="card" :lines="4" />
    <template v-else>
      <VCard v-for="r in reviews" :key="r.id" variant="outlined" class="pa-4 mb-3">
        <div class="d-flex justify-space-between text-body-2 mb-1"><strong>{{ r.product }}</strong><span>{{ '★'.repeat(r.rating) }}</span></div>
        <div class="text-body-2 mb-2">{{ r.user }}: {{ r.comment || 'بدون تعليق' }}</div>
        <div class="d-flex ga-2">
          <VTextField v-model="drafts[r.id]" :placeholder="r.store_reply ? '' : 'اكتب ردك'" variant="outlined" density="compact" hide-details />
          <VBtn color="primary" variant="tonal" @click="save(r)">{{ r.store_reply ? 'تحديث الرد' : 'رد' }}</VBtn>
        </div>
      </VCard>
      <p v-if="!reviews.length" class="text-medium-emphasis">لا تقييمات بعد.</p>
    </template>
  </div>
</template>

<script setup lang="ts">
import { api } from '~/utils/http'

definePageMeta({ layout: 'merchant', middleware: 'merchant' })
useHead({ title: 'التقييمات — شبكني' })

const merchant = useMerchantStoreState()
const store = computed(() => merchant.store)
const reviews = ref<any[]>([])
const drafts = reactive<Record<number, string>>({})

async function load() {
  if (!store.value) return
  reviews.value = (await api<any>(`/api/v1/account/store/${store.value.id}/reviews`)).data
  for (const r of reviews.value) drafts[r.id] = r.store_reply ?? ''
}

async function save(r: any) {
  await api(`/api/v1/account/store/${store.value!.id}/reviews/${r.id}/reply`, { method: 'PUT', body: { reply: drafts[r.id] } })
  await load()
}

onMounted(async () => {
  if (!merchant.loaded) await merchant.fetchStore().catch(() => {})
  await load()
})
</script>
