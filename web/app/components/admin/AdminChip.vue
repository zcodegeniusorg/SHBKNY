<template>
  <span class="admin-chip" :class="`admin-chip-${color}`">
    <span class="admin-chip-label">{{ label }}</span>
    <strong class="admin-chip-value">{{ value }}</strong>
  </span>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    label: string
    value: number
    color?: 'default' | 'success' | 'error' | 'warning'
  }>(),
  {
    color: 'default',
  },
)
</script>

<style scoped>
.admin-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0.625rem;
  border-radius: 9999px;
  background: var(--shk-color-surface-soft);
  border: 1px solid var(--shk-color-gray-200);
  font-size: 0.8125rem;
}

.admin-chip-label {
  color: var(--shk-color-slate-800);
}

.admin-chip-value {
  font-weight: 700;
  color: var(--shk-color-ink);
}

.admin-chip-success {
  border-color: var(--shk-color-success);
}

.admin-chip-success .admin-chip-value {
  color: var(--shk-color-success);
}

.admin-chip-error {
  border-color: var(--shk-color-error);
}

.admin-chip-error .admin-chip-value {
  color: var(--shk-color-error);
}

.admin-chip-warning {
  border-color: var(--shk-color-warning);
}

.admin-chip-warning .admin-chip-value {
  color: var(--shk-color-warning);
}
</style>