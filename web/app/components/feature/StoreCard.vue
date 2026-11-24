<template>
  <BaseCard
    class="store-card d-flex flex-column"
    :class="[viewMode === 'list' ? 'flex-sm-row' : '']"
    :to="`/stores/${store.slug}`"
  >
    <!-- Cover & Logo -->
    <div
      class="store-cover-container"
      :class="[viewMode === 'list' ? 'list-cover' : '']"
    >
      <VImg
        :src="coverSrc"
        cover
        loading="lazy"
        class="store-cover"
        height="120"
      />
      <VAvatar
        class="store-logo bg-surface"
        size="48"
        :class="[viewMode === 'list' ? 'logo-list' : 'logo-grid']"
      >
        <VImg v-if="logoSrc" :src="logoSrc" loading="lazy" />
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

      <!-- المشاهير المروجين -->
      <div v-if="store.promoters && store.promoters.length > 0" class="d-flex align-center mt-3 pt-3 border-t" style="min-height: 45px;">
        <span class="text-caption text-slate-500 me-2" style="font-size: 10px !important;">ينصح به:</span>
        <div class="d-flex align-center flex-wrap ga-1">
          <div
            v-for="(promoter, idx) in store.promoters.slice(0, 3)"
            :key="idx"
            class="promoter-avatar-wrap"
            :title="promoter.display_name"
            @click.prevent.stop="$router.push(`/${promoter.username}`)"
          >
            <img
              v-if="promoterAvatar(promoter)"
              :src="promoterAvatar(promoter)"
              class="promoter-avatar-img" loading="lazy"
              :alt="promoter.display_name"
              @error="onAvatarError"
            />
            <span v-else class="promoter-avatar-fallback">
              <VIcon size="12">mdi-account</VIcon>
            </span>
          </div>
          <div v-if="store.promoters.length > 3" class="text-caption text-primary ms-1" style="font-size: 10px !important;">
            +{{ store.promoters.length - 3 }}
          </div>
        </div>
      </div>

      <div class="store-stats-pills mt-auto pt-4 border-t d-flex flex-wrap gap-2">
        <div v-if="store.products_count" class="stat-pill">
          <VIcon size="14" color="primary" class="me-1">mdi-package-variant-closed</VIcon>
          <span class="stat-val">{{ formatCount(store.products_count, 'product') }}</span>
        </div>
        
        <div v-if="store.followers_count" class="stat-pill">
          <VIcon size="14" color="accent" class="me-1">mdi-account-group-outline</VIcon>
          <span class="stat-val">{{ formatCount(store.followers_count, 'follower') }}</span>
        </div>
        
        <div class="stat-pill ms-auto bg-warning-light">
          <VIcon size="14" color="warning" class="me-1">mdi-star</VIcon>
          <span class="stat-val font-weight-bold">{{ store.rating ?? 'جديد' }}</span>
        </div>
      </div>
    </VCardText>
  </BaseCard>
</template>

<script setup lang="ts">
import { countryTitle } from '~/utils/countries'
import { formatCount } from '~/utils/plural'
import type { StoreCardData } from '~/types/merchant'
import type { InfluencerCardRef } from '~/types/influencer'
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  store: StoreCardData
  viewMode?: 'grid' | 'list'
}>(), {
  viewMode: 'grid'
})

const locationLabel = computed(() => {
  if (props.store.region && props.store.country) {
    return `${props.store.region}، ${countryTitle(props.store.country)}`
  }
  return countryTitle(props.store.country ?? null) || props.store.region || 'غير محدد'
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

function promoterAvatar(promoter: InfluencerCardRef): string | undefined {
  return assetUrl(promoter.avatar) || undefined
}

function onAvatarError(e: Event) {
  const img = e.target as HTMLImageElement
  img.style.display = 'none'
  const fallback = img.nextElementSibling as HTMLElement | null
  if (fallback) fallback.style.display = 'inline-flex'
}
</script>

<style scoped>
.store-card {
  text-decoration: none;
  overflow: hidden;
  transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.4s ease;
  box-shadow: 0 2px 8px rgba(0, 36, 60, 0.04);
}

.store-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 24px rgba(0, 160, 187, 0.12), 0 4px 8px rgba(0, 36, 60, 0.06);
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
  transition: transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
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

/* ─── Promoter Avatar ─── */
.promoter-avatar-wrap {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  overflow: hidden;
  border: 1.5px solid rgba(0, 36, 60, 0.12);
  background: var(--shk-color-gray-200);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  transition: transform 0.15s ease;
}
.promoter-avatar-wrap:hover { transform: scale(1.15); z-index: 1; }
.promoter-avatar-img { width: 100%; height: 100%; object-fit: cover; display: block; }
.promoter-avatar-fallback { display: inline-flex; align-items: center; justify-content: center; color: var(--shk-color-slate-500); }
/* ─── Stats Pills ─── */
.store-stats-pills {
  display: flex;
  gap: 8px;
}

.stat-pill {
  display: inline-flex;
  align-items: center;
  background: rgba(0, 36, 60, 0.04);
  padding: 4px 8px;
  border-radius: var(--shk-radius-md);
  font-size: 0.75rem;
  color: var(--shk-color-slate-700);
  border: 1px solid rgba(0, 36, 60, 0.05);
}

.stat-val {
  font-weight: 700;
  color: var(--shk-color-ink);
  margin-inline-end: 3px;
}

.bg-warning-light {
  background: rgba(255, 171, 0, 0.1) !important;
  border-color: rgba(255, 171, 0, 0.2);
}

.store-card, .store-card:hover { background: white; border: 1px solid #E7ECEF; border-radius: 14px !important; box-shadow: none; transform: none; }
.store-logo { width: 48px; height: 48px; box-shadow: none; }
.logo-grid { bottom: -24px; }
.store-cover-container { overflow: visible; background: #F7F9FA; }
.store-cover { overflow: hidden; }
</style>
