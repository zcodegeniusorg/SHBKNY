<template>
  <VEmptyState
    :icon="icon"
    :title="title ?? ''"
    :text="text"
    image-height="96"
    text-color="info"
  >
    <template #actions>
      <slot name="actions" />
      <BaseButton
        v-if="actionText"
        :label="actionText"
        @click="emit('action')"
      />
    </template>
    <slot />
  </VEmptyState>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    icon?: string
    title?: string
    text?: string
    actionText?: string
  }>(),
  {
    icon: 'mdi-package-variant',
    title: '',
    text: '',
    actionText: '',
  },
)

const emit = defineEmits<{ action: [] }>()
</script>