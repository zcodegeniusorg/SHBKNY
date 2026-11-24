<template>
  <nav class="d-flex flex-column ga-1">
    <template v-if="isAdmin">
      <NuxtLink to="/admin" class="account-nav-link account-nav-admin" :class="{ 'account-nav-link-active': isActive('/admin') }">
        <VIcon icon="mdi-shield-crown-outline" size="20" class="me-2" />
        <span>لوحة الإدارة</span>
      </NuxtLink>
      <VDivider class="my-2" />
    </template>

    <template v-for="item in items" :key="item.to">
      <VDivider v-if="item.dividerBefore" class="my-2" />
      <NuxtLink
        :to="item.to"
        class="account-nav-link"
        :class="{ 'account-nav-link-active': isActive(item.to) }"
      >
        <VIcon :icon="item.icon" size="20" class="me-2" />
        <span>{{ item.label }}</span>
      </NuxtLink>
    </template>
  </nav>
</template>

<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'
import { isAdminRole } from '~/utils/admin-access'

const route = useRoute()
const authStore = useAuthStore()

interface AccountNavItem {
  label: string
  to: string
  icon: string
  dividerBefore?: boolean
}

const isAdmin = computed(() => isAdminRole(authStore.user?.role))
const isMerchant = computed(() => authStore.user?.role === 'store')

const baseItems: AccountNavItem[] = [
  { label: 'الملف الشخصي', to: '/account/profile', icon: 'mdi-account-outline' },
  { label: 'طلباتي', to: '/account/orders', icon: 'mdi-clipboard-text-outline' },
  { label: 'فواتيري', to: '/account/invoices', icon: 'mdi-file-document-outline' },
  { label: 'نقاط الولاء', to: '/account/loyalty', icon: 'mdi-star-outline' },
  { label: 'مرتجعاتي', to: '/account/returns', icon: 'mdi-undo-variant' },
  { label: 'مالية المشهور', to: '/account/influencer/finance', icon: 'mdi-cash-multiple' },
  { label: 'الإعدادات والإشعارات', to: '/account/settings', icon: 'mdi-cog-outline' },
  { label: 'إشعاراتي', to: '/account/notifications', icon: 'mdi-bell-outline' },
  { label: 'دفتر العناوين', to: '/account/addresses', icon: 'mdi-map-marker-outline' },
  { label: 'تغيير كلمة المرور', to: '/account/change-password', icon: 'mdi-lock-outline' },
  { label: 'لوحة المشهور', to: '/account/influencer', icon: 'mdi-account-star-outline', dividerBefore: true },
]

const merchantItems: AccountNavItem[] = [
  { label: 'متجري', to: '/account/store', icon: 'mdi-store-outline', dividerBefore: true },
  { label: 'طلبات متجري', to: '/account/store/orders', icon: 'mdi-clipboard-text-outline' },
  { label: 'باقات واشتراكات', to: '/account/store/subscription', icon: 'mdi-palette-swatch' },
  { label: 'فواتير متجري', to: '/account/store/invoices', icon: 'mdi-file-document-outline' },
  { label: 'مرتجعات متجري', to: '/account/store/returns', icon: 'mdi-undo-variant' },
  { label: 'مالية متجرك', to: '/account/store/finance', icon: 'mdi-cash-multiple' },
  { label: 'منتجات متجري', to: '/account/store/products', icon: 'mdi-package-variant-closed' },
  { label: 'مؤثري المتجر', to: '/account/store/influencers', icon: 'mdi-account-star-outline' },
  { label: 'بانرات متجري', to: '/account/store/banners', icon: 'mdi-image-edit-outline' },
  { label: 'شرائط متجري', to: '/account/store/promo-strips', icon: 'mdi-message-badge-outline' },
  { label: 'علامات متجري التجارية', to: '/account/store/brands', icon: 'mdi-tag-heart-outline' },
  { label: 'حملات المشاهير', to: '/account/store/campaigns', icon: 'mdi-bullhorn-outline' },
]

const items = computed(() => (isMerchant.value ? [...baseItems, ...merchantItems] : baseItems))

function isActive(to: string) {
  return route.path === to
}
</script>

<style scoped>
.account-nav-link {
  display: flex;
  align-items: center;
  padding: 0.625rem 0.875rem;
  border-radius: var(--shk-radius-md);
  color: var(--shk-color-ink);
  font-weight: var(--shk-font-weight-medium);
  text-decoration: none;
  transition:
    background-color var(--shk-duration-base) ease,
    color var(--shk-duration-base) ease;
}

.account-nav-link:hover {
  background-color: var(--shk-color-accent-soft);
  color: var(--shk-color-accent);
}

.account-nav-link-active {
  background-color: var(--shk-color-accent-soft);
  color: var(--shk-color-accent);
  font-weight: var(--shk-font-weight-bold);
}

.account-nav-admin {
  color: var(--shk-color-accent);
  font-weight: var(--shk-font-weight-bold);
  border: 1px solid var(--shk-color-accent-soft);
  background-color: color-mix(in srgb, var(--shk-color-accent) 8%, transparent);
}
</style>