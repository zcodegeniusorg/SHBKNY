<template>
  <aside class="dash-sidebar" :aria-label="title">
    <div class="sidebar-title-item">
      <VIcon :icon="icon" size="18" class="me-2" />
      <span>{{ title }}</span>
    </div>

    <nav class="dash-nav-list">
      <NuxtLink
        v-for="item in items"
        :key="item.to + item.label"
        :to="item.to"
        :prefetch="false"
        class="dash-nav-link"
        :class="{ 'dash-nav-link--active': isActive(item.to) }"
        @click="emit('navigate')"
      >
        <VBadge
          v-if="badges && badges[item.to]"
          :content="badges[item.to]"
          color="error"
          class="me-2 order-badge"
        >
          <VIcon :icon="item.icon" size="20" class="nav-i" />
        </VBadge>
        <VIcon v-else :icon="item.icon" size="20" class="nav-i" />
        <span>{{ item.label }}</span>
      </NuxtLink>
    </nav>

    <div v-if="$slots.footer" class="sidebar-footer-slot">
      <slot name="footer" />
    </div>
  </aside>
</template>

<script setup lang="ts">
export interface PanelNavItem {
  to: string
  icon: string
  label: string
}

const props = defineProps<{
  title: string
  icon?: string
  items: PanelNavItem[]
  badges?: Record<string, number>
  /** Paths whose children should NOT mark the parent active (section roots such as /admin). */
  exact?: string[]
}>()
const emit = defineEmits<{ (e: 'navigate'): void }>()
const icon = computed(() => props.icon ?? 'mdi-home-outline')
const route = useRoute()

function isActive(to: string): boolean {
  if (route.path === to) return true
  if (props.exact?.includes(to)) return false
  // the most specific matching item wins, so /account/store/products/bulk does not also light /account/store/products
  if (!route.path.startsWith(`${to}/`)) return false
  return !props.items.some((o) => o.to !== to && o.to.startsWith(`${to}/`) && (route.path === o.to || route.path.startsWith(`${o.to}/`)))
}
</script>

<style scoped>
.dash-sidebar {
  background: #0D1B4B;
  border-radius: 14px;
  padding: 1.25rem 0.75rem;
  color: #fff;
  height: fit-content;
  border: 1px solid rgba(201,162,39,0.2);
}
.sidebar-title-item {
  display: flex;
  align-items: center;
  font-size: 0.9rem;
  font-weight: 800;
  padding: 0.5rem 0.75rem 1rem;
  border-bottom: 1px solid rgba(255,255,255,0.1);
  margin-bottom: 0.5rem;
  color: #FFD700;
}
.dash-nav-list {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}
.dash-nav-link {
  display: flex;
  align-items: center;
  padding: 0.65rem 0.85rem;
  border-radius: 8px;
  color: rgba(255,255,255,0.75);
  font-size: 0.85rem;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.2s ease;
}
.dash-nav-link:hover {
  background: rgba(255,255,255,0.06);
  color: #FFD700;
}
.dash-nav-link--active {
  background: linear-gradient(135deg, #C9A227 0%, #FFD700 100%) !important;
  color: #0D1B4B !important;
  font-weight: 900;
}
.dash-nav-link--active .nav-i {
  color: #0D1B4B !important;
}
.nav-i {
  margin-inline-end: 0.6rem;
  color: #C9A227;
}
.sidebar-footer-slot {
  margin-top: 0.75rem;
  padding-top: 0.75rem;
  border-top: 1px solid rgba(255,255,255,0.1);
}
</style>
