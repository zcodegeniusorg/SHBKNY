<template>
  <HomeSectionBox :title="title" :subtitle="subtitle" :to="to" :label="label" tone="sky">
    <div class="stores-grid">
      <div 
        v-for="(store, index) in stores" 
        :key="store.slug || store.id" 
        class="stores-grid-item"
      >
        <StoreCard :store="store" view-mode="grid" />
      </div>
    </div>
  </HomeSectionBox>
</template>

<script setup lang="ts">
import type { StoreCardData } from '~/types/merchant'

const props = withDefaults(
  defineProps<{
    stores: StoreCardData[]
    title?: string
    subtitle?: string
    to?: string
    label?: string
  }>(),
  {
    title: 'متاجر موثوقة',
    subtitle: 'متاجر موثوقة ومقيّمة من مجتمع شبكني',
    to: '/stores',
    label: 'عرض المزيد',
  },
)

defineOptions({ name: 'HomeStoresGrid' })
</script>

<style scoped>
.stores-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: var(--shk-space-md);
}

.stores-grid-item {
  min-width: 0;
}

@media (max-width: 600px) {
  .stores-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--shk-space-sm);
  }
}
</style>
