<template>
  <BaseCard
    class="store-card d-flex flex-column"
    :class="[viewMode === 'list' ? 'flex-sm-row' : '']"
    :to="`/stores/${store.slug}`"
    hover
  >
    <!-- Cover & Logo -->
    <div
      class="store-cover-container"
      :class="[viewMode === 'list' ? 'list-cover' : '']"
    >
      <VImg
        :src="coverSrc"
        cover
        class="store-cover"
        height="120"
      />
      <VAvatar
        class="store-logo elevation-2 bg-surface"
        size="64"
        :class="[viewMode === 'list' ? 'logo-list' : 'logo-grid']"
      >
        <VImg v-if="logoSrc" :src="logoSrc" />
        <VIcon v-else size="32" class="text-slate-600">mdi-store-outline</VIcon>
      </VAvatar>
    </div>

    <!-- Info -->
    <VCardText
      class="d-flex flex-column flex-grow-1"
      :class="[viewMode === 'grid' ? 'pt-8' : 'pa-4']"
    >
      <div class="d-flex justify-space-between align-start mb-1">
        <div class="flex-grow-1 min-w-0 pr-12">
          <div class="text-h6 font-weight-bold text-ink mb-1 line-clamp-1">
            {{ store.name }}
          </div>
          <div class="text-caption text-slate-500 d-flex align-center">
            <VIcon size="14" class="me-1">mdi-map-marker-outline</VIcon>
            {{ locationLabel }}
          </div>
        </div>
      </div>

      <p
        class="text-body-2 text-slate-600 my-3 flex-grow-1 line-clamp-2"
      >
        {{ store.description || 'لا يوجد وصف متاح لهذا المتجر.' }}
      </p>

      <div class="d-flex align-center gap-4 mt-auto pt-4 border-t">
        <div class="d-flex align-center text-caption font-weight-medium text-slate-700">
          <VIcon size="16" color="primary" class="me-1">mdi-package-variant-closed</VIcon>
          {{ store.products_count ?? 0 }} منتج
        </div>
        
        <div class="d-flex align-center text-caption font-weight-medium text-slate-700">
          <VIcon size="16" color="accent" class="me-1">mdi-account-group-outline</VIcon>
          {{ store.followers_count ?? 0 }} متابع
        </div>
        
        <div class="d-flex align-center text-caption font-weight-medium text-slate-700 ms-auto">
          <VIcon size="16" color="warning" class="me-1">mdi-star</VIcon>
          <span>{{ store.rating ?? 'جديد' }}</span>
        </div>
      </div>
    </VCardText>
  </BaseCard>
</template>

<script setup lang="ts">
import type { StoreCardData } from '~/types/merchant'
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  store: StoreCardData
  viewMode?: 'grid' | 'list'
}>(), {
  viewMode: 'grid'
})

const locationLabel = computed(() => {
  if (props.store.region && props.store.country) {
    return `${props.store.region}، ${props.store.country}`
  }
  return props.store.country || props.store.region || 'غير محدد'
})

const assetUrl = useAssetUrl()
// `*_url` المطلقة من الـAPI هي المصدر الأول؛ المسار الخام احتياط فقط.
const coverSrc = computed(
  () =>
    props.store.cover_url
    || props.store.logo_url
    || assetUrl(props.store.cover_path)
    || assetUrl(props.store.logo_path)
    || '/images/placeholders/store-cover.svg',
)
const logoSrc = computed(() => props.store.logo_url || assetUrl(props.store.logo_path))
</script>

<style scoped>
.store-card {
  text-decoration: none;
  overflow: hidden;
  transition: transform var(--shk-duration-base) ease, box-shadow var(--shk-duration-base) ease;
}

.store-card:hover {
  transform: translateY(-4px);
}

.store-card:focus-within {
  outline: 2px solid var(--shk-color-accent);
  outline-offset: 3px;
}

.store-card:hover .store-cover,
.store-card:focus-within .store-cover {
  transform: scale(1.035);
}

.store-cover-container {
  position: relative;
  background-color: var(--shk-color-gray-100);
  overflow: hidden;
}

.store-cover {
  transition: transform var(--shk-duration-base) var(--shk-ease-default);
}

.list-cover {
  width: 200px;
  flex-shrink: 0;
  border-left: 1px solid var(--shk-color-gray-200);
}

.list-cover .store-cover {
  height: 100% !important;
}

.store-logo {
  position: absolute;
  border: 3px solid #fff;
}

.logo-grid {
  bottom: -32px;
  right: 16px;
}

.logo-list {
  bottom: 16px;
  right: 16px;
}

.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.border-t {
  border-top: 1px solid var(--shk-color-gray-200);
}
</style>