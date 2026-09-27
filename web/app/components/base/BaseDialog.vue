<template>
  <VDialog
    :model-value="modelValue"
    :persistent="persistent"
    :max-width="maxWidth"
    scrollable
    @update:model-value="update"
  >
    <v-card>
      <template v-if="title || !hideClose">
        <VCardTitle class="d-flex align-center">
          <span v-if="title" class="text-primary">{{ title }}</span>
          <BaseButton
            v-if="!hideClose"
            aria-label="close"
            variant="ghost"
            icon="mdi-close"
            color="info"
            min-height="36"
            class="position-absolute end-1"
            @click="update(false)"
          />
        </VCardTitle>
      </template>

      <VCardText>
        <slot>
          <p v-if="text" class="mb-0 text-body-1">{{ text }}</p>
        </slot>
      </VCardText>

      <VCardActions v-if="$slots.actions" class="pa-4 pt-0">
        <slot name="actions" :close="() => update(false)" />
      </VCardActions>
    </v-card>
  </VDialog>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    modelValue?: boolean
    title?: string
    text?: string
    persistent?: boolean
    hideClose?: boolean
    maxWidth?: string | number
  }>(),
  {
    modelValue: false,
    title: '',
    text: '',
    persistent: false,
    hideClose: false,
    maxWidth: 520,
  },
)

const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>()

function update(value: boolean) {
  emit('update:modelValue', value)
}
</script>

<style scoped>
.v-card-actions .base-button + .base-button {
  margin-inline-start: 0.5rem;
}
</style>