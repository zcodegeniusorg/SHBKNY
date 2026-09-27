<template>
  <VTextField
    v-model="model"
    v-bind="$attrs"
    :label="label ?? ''"
    :type="type ?? 'text'"
    :variant="variant"
    :density="density"
    :required="required"
    :disabled="disabled"
    :readonly="readonly"
    :clearable="clearable"
    :persistent-hint="persistentHint"
  />
</template>

<script setup lang="ts">
const model = defineModel<string | number | null>()

withDefaults(
  defineProps<{
    label?: string
    type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'date' | 'datetime-local'
    variant?: 'outlined' | 'filled' | 'plain' | 'solo'
    density?: 'default' | 'comfortable' | 'compact'
    required?: boolean
    disabled?: boolean
    readonly?: boolean
    clearable?: boolean
    persistentHint?: boolean
  }>(),
  {
    label: undefined,
    type: 'text',
    variant: 'outlined',
    density: 'comfortable',
    required: false,
    disabled: false,
    readonly: false,
    clearable: false,
    persistentHint: false,
  },
)
</script>