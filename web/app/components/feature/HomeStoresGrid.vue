<template>
  <section class="home-stores-section">
    <VContainer :max-width="'var(--shk-container-max-width)'">
      <div class="section-head">
        <div class="section-head-title">
          <VIcon icon="mdi-check-circle" size="20" class="verified-icon me-1" />
          {{ title }}
        </div>
        <NuxtLink :to="to ?? '/stores'" class="section-view-all">عرض الكل ‹</NuxtLink>
      </div>
      <div class="stores-row">
        <!-- المتاجر (تستخدم المتاجر الممررة إن وُجدت، أو المتاجر الفعلية المتوفرة في قاعدة البيانات كـ fallback) -->
        <NuxtLink
          v-for="(store, index) in displayStores"
          :key="store.slug || store.id"
          :to="`/stores/${store.slug}`"
          class="store-card"
          :data-aos-delay="index * 60"
        >
          <div class="store-icon">
            <VImg
              v-if="store.logo_url || store.logo_path"
              :src="store.logo_url || assetUrl(store.logo_path)"
              :alt="store.name"
              cover
              width="40"
              height="40"
              class="store-logo"
            />
            <VIcon v-else :icon="store.fallbackIcon || 'mdi-store-outline'" size="38" class="store-logo-fallback" />
          </div>
          <div class="store-name-row">
            <span class="store-name">{{ store.name }}</span>
            <VIcon icon="mdi-check-circle" size="13" class="store-verified" />
          </div>
          <div class="store-count">+{{ formatCount(store.products_count) }} منتج</div>
        </NuxtLink>
      </div>
    </VContainer>
  </section>
</template>

<script setup lang="ts">
import type { StoreCardData } from '~/types/merchant'

const props = withDefaults(
  defineProps<{
    stores?: StoreCardData[]
    title?: string
    subtitle?: string
    to?: string
    label?: string
  }>(),
  {
    stores: () => [],
    title: 'المتاجر الموثوقة',
    subtitle: '',
    to: '/stores',
    label: 'عرض المزيد',
  },
)

const assetUrl = useAssetUrl()

const fallbackStores = [
  { slug: 'diwaniya-style', name: 'ديوانية الأناقة', products_count: 10, fallbackIcon: 'mdi-tshirt-crew-outline' },
  { slug: 'sitr-aldana', name: 'ستر الدانة', products_count: 10, fallbackIcon: 'mdi-hanger' },
  { slug: 'nafahat-mubarakiya', name: 'نفحات المباركية', products_count: 10, fallbackIcon: 'mdi-spray' },
  { slug: 'wasla-kuwait', name: 'وصلة الكويت', products_count: 10, fallbackIcon: 'mdi-laptop' },
  { slug: 'bait-alhana', name: 'بيت الهنا', products_count: 10, fallbackIcon: 'mdi-warehouse' },
  { slug: 'khatwa-salmiya', name: 'خطوة السالمية', products_count: 10, fallbackIcon: 'mdi-shoe-formal' },
]

const displayStores = computed(() => {
  if (props.stores && props.stores.length > 0) {
    return props.stores
  }
  return fallbackStores as any[]
})

function formatCount(val: number | undefined | null): string {
  const n = val ?? 0
  if (n >= 1000) return (n / 1000).toFixed(0) + 'K'
  return String(n)
}

defineOptions({ name: 'HomeStoresGrid' })
</script>

<style scoped>
.home-stores-section {
  padding: 1rem 0 0.75rem;
}

.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.9rem;
}

.section-head-title {
  font-family: var(--shk-font-family-display);
  font-size: 1.2rem;
  font-weight: 800;
  color: var(--shk-color-navy-800);
  display: flex;
  align-items: center;
}

.verified-icon { color: var(--shk-color-verified); }

.section-view-all {
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--shk-color-navy-800);
  text-decoration: none;
  transition: color 0.2s ease;
}

.section-view-all:hover { color: var(--shk-color-accent-hover); }

.stores-row {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 0.65rem;
}

@media (max-width: 1024px) {
  .stores-row { grid-template-columns: repeat(3, 1fr); }
}

@media (max-width: 600px) {
  .stores-row { grid-template-columns: repeat(2, 1fr); }
}

/* ═══ بطاقة المتجر ═══ */
.store-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3rem;
  padding: 0.9rem 0.5rem 0.75rem;
  background: var(--shk-color-surface);
  border: 1px solid var(--shk-color-border);
  border-radius: var(--shk-radius-xl);
  box-shadow: var(--shk-shadow-xs);
  text-decoration: none;
  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
}

.store-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shk-shadow-md);
  border-color: var(--shk-color-gold-400);
}

.store-icon {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  color: var(--shk-color-accent);
}

.store-logo {
  border-radius: var(--shk-radius-md);
  object-fit: cover;
}

.store-logo-fallback {
  filter: drop-shadow(0 2px 4px rgba(223, 170, 89, 0.3));
}

.store-name-row {
  display: inline-flex;
  align-items: center;
  gap: 0.22rem;
  max-width: 100%;
}

.store-name {
  font-family: var(--shk-font-family-display);
  font-size: 0.82rem;
  font-weight: 800;
  color: var(--shk-color-navy-800);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.store-verified { color: var(--shk-color-verified); flex-shrink: 0; }

.store-count {
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--shk-color-ink-soft);
}
</style>
