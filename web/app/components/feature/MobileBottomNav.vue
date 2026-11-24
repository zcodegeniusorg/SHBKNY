<template>
  <nav v-if="visible" class="mobile-bottom-nav" aria-label="التنقل الرئيسي">
    <NuxtLink v-for="tab in tabs" :key="tab.to" :to="tab.to" :aria-label="tab.label"
      :aria-current="isActive(tab.to) ? 'page' : undefined" class="tab" :class="{ active: isActive(tab.to) }">
      <VIcon :icon="tab.icon" size="24" />
      <span>{{ tab.label }}</span>
    </NuxtLink>
    <button type="button" class="tab" aria-label="السلة" @click="emit('openCart')">
      <span class="icon-wrap"><VIcon icon="mdi-cart-outline" size="24" /><span v-if="cartCount > 0" :key="pulseKey" class="badge" :class="{ 'badge--pulse': pulseKey > 0 }">{{ cartCount }}</span></span>
      <span>السلة</span>
    </button>
    <button type="button" class="tab" aria-label="حسابي" @click="emit('openAccount')">
      <VIcon icon="mdi-account-outline" size="24" />
      <span>حسابي</span>
    </button>
  </nav>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ cartCount: number; pulseKey?: number }>(), { pulseKey: 0 })
const emit = defineEmits<{ openCart: []; openAccount: [] }>()
const route = useRoute()
const visible = computed(() => !/^\/products\/[^/]+\/?$/.test(route.path) && !/^\/checkout(?:\/|$)/.test(route.path))
const tabs = [
  { label: 'الرئيسية', to: '/', icon: 'mdi-home-outline' },
  { label: 'التصنيفات', to: '/categories', icon: 'mdi-shape-outline' },
  { label: 'المتاجر', to: '/stores', icon: 'mdi-storefront-outline' },
]
function isActive(path: string) {
  return route.path === path || (path !== '/' && route.path.startsWith(`${path}/`))
}
</script>

<style scoped>
.mobile-bottom-nav { display: none; }
@media (max-width: 839.98px) {
  .mobile-bottom-nav { position: fixed; display: flex; inset: auto 0 0; height: calc(64px + env(safe-area-inset-bottom)); padding-bottom: env(safe-area-inset-bottom); box-sizing: border-box; background: #FFFFFF; border-top: 1px solid #E7ECEF; z-index: 1000; }
  .tab { position: relative; flex: 1 1 0; min-width: 0; min-height: 44px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; border: 0; background: transparent; color: #4C5A66; text-decoration: none; font-family: inherit; font-size: 11px; font-weight: 600; line-height: 1.3; cursor: pointer; }
  .tab.active { color: #007F91; }
  .tab::before { content: ''; position: absolute; top: 0; inset-inline: 0; height: 3px; background: #007F91; opacity: 0; transform: scaleX(0); transition: opacity 200ms ease, transform 200ms ease; }
  .tab.active::before { opacity: 1; transform: scaleX(1); }
  .tab.active :deep(.v-icon) { animation: nav-hop 200ms ease; }
  .icon-wrap { position: relative; display: inline-flex; }
  .badge { position: absolute; top: -5px; inset-inline-end: -10px; min-width: 16px; height: 16px; padding: 0 3px; border-radius: 999px; display: grid; place-items: center; box-sizing: border-box; color: white; background: #C7362E; font-size: 10px; font-weight: 700; }
  .badge--pulse { animation: nav-badge-pulse 300ms ease; }
}
@keyframes nav-hop { 50% { transform: translateY(-2px); } }
@keyframes nav-badge-pulse { 50% { transform: scale(1.25); } }
</style>
