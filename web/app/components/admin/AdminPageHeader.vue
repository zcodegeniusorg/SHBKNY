<template>
  <div class="admin-page-header mb-5 d-flex flex-wrap align-end ga-3">
    <div class="header-copy flex-grow-1">
      <div class="d-flex align-center ga-2 mb-1">
        <VAvatar v-if="icon" :color="tone.bg" size="40" rounded="lg">
          <VIcon :icon="icon" :color="tone.fg" />
        </VAvatar>
        <div>
          <div class="text-h4 font-weight-bold">{{ title }}</div>
        </div>
      </div>
      <p class="text-body-2 text-slate-600 mb-0">{{ subtitle }}</p>
    </div>
    <div v-if="$slots.actions" class="header-actions d-flex flex-wrap align-center ga-2">
      <slot name="actions" />
    </div>
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    title: string
    subtitle?: string
    icon?: string
    color?: string
  }>(),
  {
    subtitle: '',
    icon: '',
    color: 'primary',
  },
)

const tones: Record<string, { bg: string; fg: string }> = {
  primary: { bg: 'var(--shk-color-primary-soft)', fg: 'var(--shk-color-primary)' },
  secondary: { bg: 'var(--shk-color-accent-soft)', fg: 'var(--shk-color-accent)' },
  warning: { bg: '#FBF3E3', fg: 'var(--shk-color-warning)' },
  error: { bg: '#FBEAE8', fg: 'var(--shk-color-error)' },
  info: { bg: 'var(--shk-color-accent-soft)', fg: 'var(--shk-color-info)' },
  success: { bg: 'var(--shk-color-surface-mint)', fg: 'var(--shk-color-success)' },
}

const tone = computed((): { bg: string; fg: string } => tones[props.color] ?? tones.primary!)
</script>

<style scoped>
.admin-page-header {
  border-bottom: 1px solid var(--shk-color-gray-200);
  padding-bottom: 1rem;
}
</style>