<template>
  <VAlert
    :type="type"
    :variant="variant"
    :color="color"
    :closable="closable"
    :dismissible="dismissible"
    :icon="icon"
    :model-value="modelValue"
    @update:model-value="update"
  >
    <template v-if="title || text">
      <VAlertTitle v-if="title" class="font-weight-semibold">{{ title }}</VAlertTitle>
      <div v-if="text">{{ text }}</div>
    </template>
    <slot />
  </VAlert>
</template>

<script setup lang="ts">
export type BaseAlertType = 'info' | 'success' | 'warning' | 'error'

const props = withDefaults(
  defineProps<{
    modelValue?: boolean
    title?: string
    text?: string
    type?: BaseAlertType
    variant?: 'text' | 'tonal' | 'outlined' | 'flat' | 'elevated'
    color?: string
    icon?: string
    closable?: boolean
    dismissible?: boolean
  }>(),
  {
    modelValue: true,
    title: '',
    text: '',
    type: 'info',
    variant: 'tonal',
    color: undefined,
    icon: undefined,
    closable: false,
    dismissible: false,
  },
)

const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>()

const typeColor: Record<NonNullable<BaseAlertType>, string> = {
  info: 'secondary-soft',
  success: 'success',
  warning: 'warning',
  error: 'error',
}

const resolvedColor = computed(() => props.color ?? (props.type === 'info' ? 'secondary-soft' : typeColor[props.type!]))

const defaultIcon: Record<NonNullable<BaseAlertType>, string> = {
  info: 'mdi-information-outline',
  success: 'mdi-check-circle-outline',
  warning: 'mdi-alert-outline',
  error: 'mdi-alert-circle-outline',
}

const icon = computed(() => props.icon ?? defaultIcon[props.type ?? 'info'])

function update(value: boolean) {
  emit('update:modelValue', value)
}
</script>