<template>
  <VCard :rounded="rounded" border>
    <VSkeletonLoader
      :type="skeletonType"
      :loading="true"
      class="ma-4"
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