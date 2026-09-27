<template>
  <VRating
    v-model="model"
    v-bind="$attrs"
    :size="size ?? 'small'"
    :color="color"
    :hover="hover"
    :readonly="readonly"
    :half-increments="halfIncrements"
    :clearable="clearable"
  />
</template>

<script setup lang="ts">
const model = defineModel<number>({ default: 0 })

withDefaults(
  defineProps<{
    size?: 'x-small' | 'small' | 'default' | 'large' | 'x-large'
    color?: string
    hover?: boolean
    readonly?: boolean
    halfIncrements?: boolean
    clearable?: boolean
  }>(),
  {
    size: 'small',
    color: 'secondary-emphasis',
    hover: false,
    readonly: false,
    halfIncrements: false,
    clearable: false,
  },
)
</script>