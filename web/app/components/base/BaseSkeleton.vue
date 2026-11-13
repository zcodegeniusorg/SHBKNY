<template>
  <VCard :rounded="rounded" border>
    <VSkeletonLoader
      :type="skeletonType"
      :loading="true"
      class="ma-4 shk-skeleton"
    />
  </VCard>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    type?: 'card' | 'list' | 'article' | 'avatar' | 'media'
    lines?: number
    rounded?: 'sm' | 'md' | 'lg' | 'xl'
  }>(),
  {
    type: 'card',
    lines: 3,
    rounded: 'xl',
  },
)

const skeletonType = computed(() => {
  const base: Record<string, string> = {
    card: 'image, list-item-three-line',
    list: `list-item@${props.lines}`,
    article: 'heading, list-item-two-line, divider, list-item, text@6',
    avatar: 'avatar, text',
    media: 'image@3',
  }
  return base[props.type]
})
</script>

<style scoped>
.shk-skeleton :deep(.v-skeleton-loader__bone) {
  position: relative;
  overflow: hidden;
  background: #F7F9FA;
}
.shk-skeleton :deep(.v-skeleton-loader__bone::after) {
  content: '';
  position: absolute;
  inset: 0;
  background: #EEF2F5;
  transform: translateX(-100%);
  animation: skeleton-sweep 1.2s linear infinite;
}
@keyframes skeleton-sweep { to { transform: translateX(100%); } }
</style>
