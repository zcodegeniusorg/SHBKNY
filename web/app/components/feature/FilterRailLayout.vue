<template>
  <div class="filter-rail-layout">
    <aside class="filter-rail">
      <slot name="rail" />
    </aside>

    <div class="filter-rail-main">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * شريط تصفية لاصق بأقصى حافة الشاشة (يمين في العربية، يسار في الإنجليزية)
 * حتى يأخذ المحتوى بقية عرض الشاشة. تحت 960px ينهار الشريط فوق المحتوى
 * كعادي لأن مساحة العرض لا تكفي لجانبين.
 */
</script>

<style scoped>
.filter-rail-layout {
  --filter-rail-width: 288px;
  --filter-header-offset: 128px;
  --filter-rail-gutter: var(--shk-space-2xl);

  display: grid;
  grid-template-columns: var(--filter-rail-width) minmax(0, 1fr);
  align-items: start;
}

.filter-rail {
  position: sticky;
  top: var(--filter-header-offset);
  align-self: start;
  height: calc(100vh - var(--filter-header-offset));
  overflow-y: auto;
  overscroll-behavior: contain;
  padding-block: var(--shk-space-2xl) var(--shk-space-3xl);
  padding-inline: var(--shk-space-2xl) 0;
  border-inline-end: 1px solid var(--shk-color-gray-200);
}

.filter-rail-main {
  min-width: 0;
  padding-block: var(--shk-space-2xl) var(--shk-space-3xl);
  padding-inline: var(--filter-rail-gutter) var(--shk-space-3xl);
}

@media (max-width: 959.98px) {
  .filter-rail-layout {
    grid-template-columns: minmax(0, 1fr);
  }

  .filter-rail {
    position: static;
    height: auto;
    overflow-y: visible;
    padding-inline: var(--shk-space-xl);
    background: transparent;
    border-inline-end: 0;
  }

  .filter-rail-main {
    padding-inline: var(--shk-space-xl);
  }
}
</style>
