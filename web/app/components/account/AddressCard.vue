<template>
  <BaseCard class="pa-5 h-100">
    <div class="d-flex align-start justify-space-between ga-3">
      <div class="flex-grow-1 min-width-0">
        <div class="d-flex align-center ga-2 flex-wrap mb-1">
          <VIcon :icon="labelIcon" size="20" class="text-accent" />
          <span class="text-subtitle-1 font-weight-bold">{{ labelText }}</span>
          <BaseBadge v-if="address.is_default" label="افتراضي" color="primary" variant="tonal" size="small" />
        </div>

        <div class="text-body-2 font-weight-medium">{{ address.name }}</div>
        <div class="text-body-2 text-slate-600" dir="ltr">{{ address.phone }}</div>

        <div class="text-body-2 text-slate-700 mt-2">
          {{ address.address_line1 }}
          <span v-if="address.address_line2">، {{ address.address_line2 }}</span>
        </div>
        <div class="text-caption text-slate-600">
          {{ cityAndRegion }}</div>
      </div>
    </div>

    <div class="d-flex align-center ga-2 form-actions-border">
      <BaseButton
        v-if="!address.is_default"
        label="تعيين افتراضي"
        variant="link"
        size="small"
        color="primary"
        @click="emit('setDefault')"
      />
      <BaseButton label="تعديل" variant="ghost" size="small" prepend-icon="mdi-square-edit-outline" @click="emit('edit')" />
      <BaseButton label="حذف" variant="ghost" size="small" color="error" prepend-icon="mdi-trash-can-outline" @click="emit('remove')" />
    </div>
  </BaseCard>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Address, AddressLabel } from '~/types/account'

const props = defineProps<{
  address: Address
}>()

const emit = defineEmits<{ edit: []; remove: []; setDefault: [] }>()

const labelText = computed(() => {
  const labels: Record<AddressLabel, string> = {
    home: 'المنزل',
    office: 'العمل',
    other: 'أخرى',
  }
  return labels[props.address.label] ?? props.address.label
})

const labelIcon = computed(() => {
  const icons: Record<AddressLabel, string> = {
    home: 'mdi-home-outline',
    office: 'mdi-briefcase-outline',
    other: 'mdi-map-marker-outline',
  }
  return icons[props.address.label] ?? 'mdi-map-marker-outline'
})

const cityAndRegion = computed(() => {
  const parts = [props.address.city, props.address.region, props.address.country].filter(Boolean)
  return parts.join(' • ') || '—'
})
</script>

<style scoped>
.form-actions-border {
  padding-top: 0.75rem;
  margin-top: 0.75rem;
  border-top: 1px solid var(--shk-color-surface-soft);
}

.form-actions-border :deep(.base-button + .base-button) {
  margin-inline-start: 0.25rem;
}

.min-width-0 {
  min-width: 0;
}
</style>