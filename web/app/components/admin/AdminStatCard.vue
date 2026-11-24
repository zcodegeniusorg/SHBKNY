<template>
  <BaseCard class="h-100 stat-card">
    <VCardText>
      <div class="d-flex align-center justify-space-between mb-2">
        <div>
          <div class="text-body-2 stat-title">{{ title }}</div>
          <div class="text-h3 font-weight-bold stat-value mt-1">{{ value }}</div>
        </div>
        <VAvatar v-if="icon" :style="{ backgroundColor: tone.bg }" size="52" rounded="lg">
          <VIcon :icon="icon" :color="tone.fg" size="26" />
        </VAvatar>
      </div>
      <div
        v-if="$slots.footer"
        class="mt-3 pt-2"
        style="border-top: 1px solid var(--shk-color-gray-200);"
      >
        <slot name="footer" />
      </div>
    </VCardText>
  </BaseCard>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    title: string
    value: number | string
    icon?: string
    color?: string
  }>(),
  {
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
.stat-card {
  transition: box-shadow var(--shk-duration-base) ease, transform var(--shk-duration-base) ease;
}

.stat-card:hover {
  box-shadow: var(--shk-shadow-md);
  transform: translateY(-2px);
}

.stat-title {
  color: var(--shk-color-slate-800);
  font-weight: 600;
}

.stat-value {
  color: var(--shk-color-ink);
}
</style>