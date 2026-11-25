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
    :class="[`shk-btn--${props.variant}`, { 'shk-btn--gold': props.variant === 'solid' && resolvedColor === 'accent' }]"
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
  transition: transform 120ms var(--shk-ease-default),
              box-shadow var(--shk-duration-fast) var(--shk-ease-default) !important;
  letter-spacing: 0 !important;
  font-weight: 600 !important;
}

.shk-btn--gold:not(.v-btn--disabled) {
  background-image: var(--shk-gradient-gold-action);
  color: var(--shk-color-on-accent) !important;
}

.shk-btn--solid:not(.v-btn--disabled):not(:focus-visible):hover {
  box-shadow: var(--shk-shadow-md) !important;
}

.shk-btn--solid:not(.v-btn--disabled):active {
  transform: translateY(1px);
}

@media (prefers-reduced-motion: reduce) {
  .shk-btn {
    transition: none !important;
  }

  .shk-btn--solid:not(.v-btn--disabled):active {
    transform: none;
  }
}

.shk-btn--outline {
  border-width: 1.5px !important;
}

.shk-btn--link {
  text-decoration: underline;
}
</style>
