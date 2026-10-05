<template>
  <div>
    <div class="d-flex align-center justify-space-between flex-wrap gap-4 mb-6" data-aos="fade-down" data-aos-duration="800">
      <div class="d-flex align-center ga-3 min-width-0">
        <div class="shk-section-icon">
          <VIcon size="22">mdi-message-plus-outline</VIcon>
        </div>
        <div class="min-width-0">
          <div class="text-h6 font-weight-bold">شريط ترويج جديد</div>
          <p class="text-body-2 text-slate-600 mb-0">أضف رسالة تظهر أعلى صفحة متجرك.</p>
        </div>
      </div>
      <BaseButton label="عودة للقائمة" variant="outline" color="info" size="small" prepend-icon="mdi-arrow-right" to="/account/store/promo-strips" />
    </div>

    <StorePromoStripForm data-aos="fade-up" @saved="onSaved" @cancel="navigateTo('/account/store/promo-strips')" />
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'merchant', middleware: 'merchant' })

useHead({ title: 'شريط جديد — شبكني' })

function onSaved(): void {
  navigateTo('/account/store/promo-strips')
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

.min-width-0 {
  min-width: 0;
}
</style>
