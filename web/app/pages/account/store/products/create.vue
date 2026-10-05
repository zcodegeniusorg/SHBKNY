<template>
  <div>
    <div class="d-flex align-center ga-3 mb-6" data-aos="fade-down" data-aos-duration="800">
      <div class="shk-section-icon">
        <VIcon size="22">mdi-package-plus-outline</VIcon>
      </div>
      <div>
        <div class="text-h6 font-weight-bold">منتج جديد</div>
        <p class="text-body-2 text-slate-600 mb-0">أضف منتجًا جديدًا لمتجرك مع التصنيفات والتراكيب والأسعار.</p>
      </div>
    </div>

    <BaseAlert
      v-if="!hasStore"
      type="warning"
      title="تحتاج إلى متجر"
      text="لا يمكن إضافة منتجات قبل إنشاء متجر والموافقة عليه."
      class="mb-6"
    />

    <MerchantProductForm v-else data-aos="fade-up" @saved="onSaved" @cancel="navigateTo('/account/store/products')" />
  </div>
</template>

<script setup lang="ts">
import type { Product } from '~/types/products'
import { useMerchantStoreState } from '~/stores/merchant'

definePageMeta({ layout: 'merchant', middleware: 'merchant' })

useHead({ title: 'منتج جديد — شبكني' })

const merchantState = useMerchantStoreState()

const hasStore = computed(() => merchantState.store?.status === 'active')

onMounted(() => {
  if (!merchantState.loaded) {
    void merchantState.fetchStore().catch(() => {
      /* تُعرض حالة الخطأ داخل النموذج */
    })
  }
})

function onSaved(product: Product): void {
  navigateTo(`/account/store/products/${product.id}`)
}
</script>

<style scoped>
.shk-section-icon {
  width: 49px;
  height: 49px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--shk-radius-lg);
  background: var(--shk-color-primary-soft);
  color: var(--shk-color-primary);
}
</style>