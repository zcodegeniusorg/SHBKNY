<template>
  <VBtn
    v-bind="$attrs"
    :variant="vuetifyVariant"
    :color="resolvedColor"
    :rounded="rounded"
    :min-height="minHeight"
    :disabled="disabled"
    :loading="loading"
    :block="block"
    class="shk-btn"
    :class="[`shk-btn--${props.variant}`]"
  >
    <slot>{{ label }}</slot>
  </VBtn>
</template>

<script setup lang="ts">
export type BaseButtonVariant = 'solid' | 'outline' | 'ghost' | 'soft' | 'link'

const props = withDefaults(
  defineProps<{
    label?: string
    variant?: BaseButtonVariant
    color?: string
    rounded?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'pill' | 'circle' | 0 | true
    minHeight?: number | string
    loading?: boolean
    disabled?: boolean
    block?: boolean
  }>(),
  {
    label: '',
    variant: 'solid',
    color: undefined,
    rounded: 'lg',
    minHeight: 44,
    loading: false,
    disabled: false,
    block: false,
  },
)

const vuetifyVariant = computed(() => {
  switch (props.variant) {
    case 'outline':
      return 'outlined'
    case 'ghost':
      return 'text'
    case 'soft':
      return 'tonal'
    case 'link':
      return 'text'
    default:
      return 'flat'
  }
})

const resolvedColor = computed(() => {
  if (props.color) return props.color
  if (props.variant === 'ghost' || props.variant === 'link') return 'primary'
  if (props.variant === 'soft') return 'primary-soft'
  return 'primary'
})
</script>

<style scoped>
.shk-btn {
  transition: transform var(--shk-duration-fast) var(--shk-ease-default),
              box-shadow var(--shk-duration-fast) var(--shk-ease-default) !important;
  letter-spacing: 0 !important;
  font-weight: 600 !important;
}

.shk-btn:not(:disabled):hover {
  transform: translateY(-2px);
}

.shk-btn:not(:disabled):active {
  transform: translateY(0);
}

.shk-btn--solid:not(:disabled):hover {
  box-shadow: 0 6px 20px rgba(0, 36, 60, 0.22) !important;
}

.shk-btn--solid[data-color='accent']:not(:disabled):hover,
.shk-btn--solid.text-accent:not(:disabled):hover {
  box-shadow: var(--shk-shadow-accent) !important;
}

.shk-btn--outline {
  border-width: 1.5px !important;
}

.shk-btn--link {
  text-decoration: underline;
}
</style>