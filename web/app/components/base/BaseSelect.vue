<template>
  <VSelect
    v-model="model"
    v-bind="$attrs"
    :items="items"
    :label="label ?? ''"
    :item-title="itemTitle"
    :item-value="itemValue"
    :variant="variant"
    :density="density"
    :multiple="multiple"
    :clearable="clearable"
    :disabled="disabled"
    :return-object="returnObject"
  />
</template>

<script setup lang="ts">
const model = defineModel<string | number | Array<string | number> | null | undefined>()

withDefaults(
  defineProps<{
    items?: unknown[]
    label?: string
    itemTitle?: string
    itemValue?: string
    variant?: 'outlined' | 'filled' | 'plain' | 'solo'
    density?: 'default' | 'comfortable' | 'compact'
    multiple?: boolean
    clearable?: boolean
    disabled?: boolean
    returnObject?: boolean
  }>(),
  {
    items: () => [],
    label: undefined,
    itemTitle: 'title',
    itemValue: 'value',
    variant: 'outlined',
    density: 'comfortable',
    multiple: false,
    clearable: false,
    disabled: false,
    returnObject: false,
  },
)
</script>