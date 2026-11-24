<template>
  <VContainer fluid class="store-layout">
    <slot />

    <!-- Footer: hide brand column on store pages -->
    <TheFooter
      class="relative z-10"
    />

    <CartDrawer />

    <VSnackbar
      :model-value="cartStore.noticeText !== ''"
      :color="cartStore.noticeType === 'error' ? 'error' : 'success'"
      location="bottom"
      :timeout="2600"
      @update:model-value="cartStore.noticeText = ''"
    >
      {{ cartStore.noticeText }}
    </VSnackbar>
  </VContainer>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import TheFooter from '~/components/feature/TheFooter.vue'
import CartDrawer from '~/components/feature/CartDrawer.vue'
import { useCartStore } from '~/stores/cart'
const cartStore = useCartStore()
</script>

<style scoped>
/* غلاف المتجر يمسك الحافة العلوية دون فجوة (المصمم 3.jpeg) — إلغاء padding الحاوية الافتراضي */
.store-layout {
  padding-top: 0 !important;
}

/* Hide brand column only on store layout – :deep targets TheFooter internal structure */
:deep(.footer-col--brand) {
  display: none !important;
}
</style>