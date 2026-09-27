<template>
  <VChip
    v-bind="$attrs"
    :color="color ?? 'primary-soft'"
    :text-color="textColor ?? 'primary'"
    :variant="variant"
    :size="size"
    :closable="closable"
    :close-icon="closeIcon"
    rounded="full"
  >
    <slot>{{ label }}</slot>
  </VChip>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    label?: string
    color?: string
    textColor?: string
    variant?: 'flat' | 'outlined' | 'tonal' | 'elevated' | 'text' | 'plain'
    size?: 'x-small' | 'small' | 'default' | 'large' | 'x-large'
    closable?: boolean
    closeIcon?: string
  }>(),
  {
    label: '',
    color: 'primary-soft',
    textColor: 'primary',
    variant: 'flat',
    size: 'small',
    closable: false,
    closeIcon: 'mdi-close',
  },
)
</script>