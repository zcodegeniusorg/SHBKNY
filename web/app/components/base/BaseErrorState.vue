<template>
  <BaseCard class="pa-6">
    <BaseEmptyState
      :icon="'mdi-alert-circle-outline'"
      :title="title"
      :text="description"
      :action-text="retryText"
      @action="emit('retry')"
    >
      <BaseBadge
        v-if="code"
        :label="code"
        color="error"
        text-color="on-primary"
        variant="tonal"
        class="mb-2"
      />
    </BaseEmptyState>
  </BaseCard>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    code?: string
    title?: string
    description?: string
    retryText?: string
  }>(),
  {
    code: '',
    title: 'حدث خطأ ما',
    description: 'تعذّر تحميل البيانات. حاول مرة أخرى لاحقًا.',
    retryText: 'إعادة المحاولة',
  },
)

const emit = defineEmits<{ retry: [] }>()
</script>