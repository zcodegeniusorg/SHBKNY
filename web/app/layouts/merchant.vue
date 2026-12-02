<template>
  <VLayout class="shk-merchant-layout">
    <!-- App bar -->
    <VAppBar elevation="0" color="surface" class="border-b" :height="64">
      <VContainer fluid class="d-flex align-center px-4 appbar-container">
        <VAppBarNavIcon v-if="!permanentNav" color="primary" :aria-label="'فهرس التاجر'" @click="drawer = true" />

        <NuxtLink to="/account/store" :prefetch="false" class="app-brand d-flex align-center text-decoration-none">
          <VIcon icon="mdi-store-outline" size="26" class="me-2 text-accent" />
          <span class="font-weight-bold brand-name">SHBKNY</span>
          <span class="brand-sep">•</span>
          <span class="brand-sub font-weight-medium">لوحة التاجر</span>
        </NuxtLink>

        <VSpacer />

        <NuxtLink to="/" :prefetch="false" class="back-link d-none d-sm-flex align-center">
          <VIcon icon="mdi-storefront-outline" size="20" class="me-1" />
          <span>المنصة</span>
        </NuxtLink>

        <ClientOnly>
          <VMenu location="bottom end">
            <template #activator="{ props }">
              <VBtn v-bind="props" variant="tonal" class="account-chip mx-1">
                <VAvatar size="30" color="secondary" class="me-2">
                  <span class="text-body-2 font-weight-bold text-on-secondary">{{ initials }}</span>
                </VAvatar>
                <span class="d-none d-sm-inline">{{ authStore.user?.name }}</span>
                <VIcon icon="mdi-chevron-down" size="18" class="ms-1" />
              </VBtn>
            </template>
            <VList>
              <VListItem class="pe-4">
                <template #prepend>
                  <VAvatar size="36" color="secondary" class="me-1">
                    <span class="text-subtitle-1 font-weight-bold text-on-secondary">{{ initials }}</span>
                  </VAvatar>
                </template>
                <div>
                  <div class="font-weight-bold text-body-2">{{ authStore.user?.name }}</div>
                  <div class="text-caption">{{ roleLabel }}</div>
                </div>
              </VListItem>
              <VDivider class="my-2" />
              <VListItem :to="'/account/profile'">
                <template #prepend>
                  <VIcon icon="mdi-account-outline" />
                </template>
                <VListItemTitle>حسابي</VListItemTitle>
              </VListItem>
              <VListItem @click="logout">
                <template #prepend>
                  <VIcon icon="mdi-logout" />
                </template>
                <VListItemTitle>تسجيل الخروج</VListItemTitle>
              </VListItem>
            </VList>
          </VMenu>
          <template #fallback>
            <div style="width: 120px; height: 32px;" class="d-flex align-center justify-center">
              <VProgressCircular indeterminate color="primary" size="20" width="2" />
            </div>
          </template>
        </ClientOnly>
      </VContainer>
    </VAppBar>

    <!-- Navigation drawer -->
    <VNavigationDrawer
      v-model="drawer"
      :permanent="permanentNav"
      :temporary="!permanentNav"
      :width="232"
      color="primary"
      location="start"
      class="merchant-drawer"
    >
      <div class="drawer-inner">
        <!-- Header -->
        <div class="sidebar-brand d-flex align-center ga-2 px-4 py-5">
          <div class="brand-badge d-flex align-center justify-center">
            <VIcon icon="mdi-store-outline" size="24" class="text-on-primary" />
          </div>
          <NuxtLink to="/account/store" :prefetch="false" class="text-decoration-none">
            <div class="text-white font-weight-bold brand-name">SHBKNY</div>
            <div class="brand-caption">لوحة التاجر</div>
          </NuxtLink>
        </div>

        <!-- Nav (scrollable) -->
        <div class="nav-scroll-area">
          <div class="sidebar-section-label">متجري</div>

          <ClientOnly>
            <VList density="comfortable" class="px-2">
              <VListItem
                v-for="item in navItems"
                :key="item.to"
                :to="item.to"
                :active="isActive(item.to)"
                active-class="merchant-nav-active"
                rounded="lg"
                class="merchant-nav-item"
              >
                <template #prepend>
                  <VIcon :icon="item.icon" size="20" class="nav-icon" />
                </template>
                <VListItemTitle class="font-weight-medium nav-title">{{ item.label }}</VListItemTitle>
              </VListItem>
            </VList>
          </ClientOnly>

          <div class="sidebar-section-label">المنصة</div>

          <ClientOnly>
            <VList density="comfortable" class="px-2">
              <VListItem
                :to="storeSlug ? `/stores/${storeSlug}` : '/'"
                active-class="merchant-nav-active"
                rounded="lg"
                class="merchant-nav-item"
              >
                <template #prepend>
                  <VIcon :icon="`${storeSlug ? 'mdi-open-in-new' : 'mdi-storefront-outline'}`" size="20" class="nav-icon" />
                </template>
                <VListItemTitle class="font-weight-medium nav-title">
                  {{ storeSlug ? 'عرض متجري للعملاء' : 'منصة شبكني' }}
                </VListItemTitle>
              </VListItem>
              <VListItem to="/" active-class="merchant-nav-active" rounded="lg" class="merchant-nav-item">
                <template #prepend>
                  <VIcon icon="mdi-view-grid-outline" size="20" class="nav-icon" />
                </template>
                <VListItemTitle class="font-weight-medium nav-title">تصفّح المتجر</VListItemTitle>
              </VListItem>
            </VList>
          </ClientOnly>
        </div>

        <!-- Footer -->
        <div class="sidebar-footer">
          <NuxtLink to="/" :prefetch="false" class="footer-platform-link d-flex align-center ga-2">
            <VIcon icon="mdi-storefront-outline" size="18" />
            <span>العودة إلى المنصة</span>
          </NuxtLink>
        </div>
      </div>
    </VNavigationDrawer>

    <!-- Main -->
    <VMain class="merchant-main">
      <VContainer fluid class="py-6 merchant-container">
        <ClientOnly>
          <slot />
          <template #fallback>
            <div class="d-flex justify-center align-center h-100 py-12">
              <VProgressCircular indeterminate color="primary" />
            </div>
          </template>
        </ClientOnly>
      </VContainer>
    </VMain>
  </VLayout>
</template>

<script setup lang="ts">
import { useDisplay } from 'vuetify'
import { useAuthStore } from '~/stores/auth'
import { useMerchantStoreState } from '~/stores/merchant'

useSeoMeta({ robots: 'noindex, nofollow' })

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const merchantState = useMerchantStoreState()
const { lgAndUp } = useDisplay()

const drawer = ref(lgAndUp.value)
const permanentNav = computed(() => lgAndUp.value)

watch(lgAndUp, (val) => {
  if (val) {
    drawer.value = true
  }
})

const roleLabel = 'تاجر'

const initials = computed(() => {
  const name = authStore.user?.name ?? '؟'
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join('')
    .toUpperCase()
})

const navItems = [
  { label: 'نظرة عامة', to: '/account/store', icon: 'mdi-store-outline' },
  { label: 'الطلبات', to: '/account/store/orders', icon: 'mdi-clipboard-text-outline' },
  { label: 'المنتجات', to: '/account/store/products', icon: 'mdi-package-variant-closed' },
  { label: 'حملات المشاهير', to: '/account/store/campaigns', icon: 'mdi-bullhorn-outline' },
  { label: 'مؤثري المتجر', to: '/account/store/influencers', icon: 'mdi-account-star-outline' },
  { label: 'بانرات المتجر', to: '/account/store/banners', icon: 'mdi-image-multiple-outline' },
  { label: 'شرائط الترويج', to: '/account/store/promo-strips', icon: 'mdi-message-badge-outline' },
  { label: 'علاماتي التجارية', to: '/account/store/brands', icon: 'mdi-tag-heart-outline' },
  { label: 'مالية المتجر', to: '/account/store/finance', icon: 'mdi-cash-multiple' },
  { label: 'تقرير الربح', to: '/account/store/profit', icon: 'mdi-chart-line' },
  { label: 'المحاسبة', to: '/account/store/accounting', icon: 'mdi-book-open-variant' },
  { label: 'الكوبونات', to: '/account/store/coupons', icon: 'mdi-ticket-percent' },
  { label: 'التقييمات', to: '/account/store/reviews', icon: 'mdi-star-outline' },
  { label: 'فريق المتجر', to: '/account/store/team', icon: 'mdi-account-group-outline' },
  { label: 'تعديل جماعي', to: '/account/store/products/bulk', icon: 'mdi-table-edit' },
  { label: 'فواتير المتجر', to: '/account/store/invoices', icon: 'mdi-file-document-outline' },
  { label: 'مرتجعات المتجر', to: '/account/store/returns', icon: 'mdi-undo-variant' },
  { label: 'باقات واشتراكات', to: '/account/store/subscription', icon: 'mdi-palette-swatch' },
  { label: 'الشحن والدفع', to: '/account/store/shipping-payments', icon: 'mdi-truck-delivery-outline' },
  { label: 'إعدادات المتجر', to: '/account/store/settings', icon: 'mdi-store-cog-outline' },
]

const storeSlug = computed(() => merchantState.store?.slug ?? null)

const isActive = (to: string): boolean =>
  route.path === to || (to !== '/account/store' && route.path.startsWith(`${to}/`))

onMounted(() => {
  authStore.fetchMe().catch(() => {})

  if (!merchantState.loaded) {
    merchantState.fetchStore().catch(() => {})
  }
})

async function logout() {
  await authStore.logout()
  await router.push('/login')
}
</script>

<style scoped>
.shk-merchant-layout {
  min-height: 100dvh;
}

/* ─── App Bar ─── */
.appbar-container {
  max-width: 1800px;
  margin-inline: auto;
}

.border-b {
  border-bottom: 1px solid rgba(0, 36, 60, 0.08) !important;
  box-shadow: var(--shk-shadow-sm) !important;
}

.app-brand {
  color: var(--shk-color-ink);
  white-space: nowrap;
  text-decoration: none;
  transition: opacity var(--shk-duration-fast) ease;
}

.app-brand:hover {
  opacity: 0.75;
}

.brand-name {
  letter-spacing: 1px;
  font-size: 0.9rem;
}

.brand-sep {
  margin-inline: 0.5rem;
  color: var(--shk-color-gray-400);
}

.brand-sub {
  color: var(--shk-color-slate-600);
  font-size: 0.875rem;
}

.back-link {
  color: var(--shk-color-ink-soft);
  text-decoration: none;
  font-weight: 500;
  font-size: 0.875rem;
  border-radius: var(--shk-radius-lg);
  padding: 0.375rem 0.75rem;
  transition: color var(--shk-duration-fast) ease, background-color var(--shk-duration-fast) ease;
}

.back-link:hover {
  color: var(--shk-color-accent);
  background-color: var(--shk-color-accent-soft);
}

.account-chip {
  border-radius: var(--shk-radius-full) !important;
}

/* ─── Drawer ─── */
.merchant-drawer {
  background: var(--shk-gradient-admin) !important;
}

/* flex column يملأ الـdrawer بالكامل */
.drawer-inner {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
}

.sidebar-brand {
  border-bottom: 1px solid rgba(255, 255, 255, 0.10);
  padding-bottom: 1.125rem;
  flex-shrink: 0;
}

/* منطقة التمرير: تأخذ ما تبقّى بين الـheader والـfooter */
.nav-scroll-area {
  flex: 1 1 0;
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-width: thin;
  scrollbar-color: rgba(255,255,255,0.18) transparent;
}

.nav-scroll-area::-webkit-scrollbar {
  width: 4px;
}
.nav-scroll-area::-webkit-scrollbar-track {
  background: transparent;
}
.nav-scroll-area::-webkit-scrollbar-thumb {
  background: rgba(255,255,255,0.18);
  border-radius: 2px;
}

.brand-badge {
  width: 42px;
  height: 42px;
  border-radius: var(--shk-radius-xl);
  background: var(--shk-gradient-accent);
  box-shadow: 0 4px 14px rgba(201, 162, 39, 0.4);
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.brand-caption {
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.75rem;
  margin-top: 1px;
}

.sidebar-section-label {
  padding: 1rem 1.25rem 0.375rem;
  color: rgba(255, 255, 255, 0.45);
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

/* Nav items */
.merchant-nav-item {
  margin-block: 1px;
  transition: background-color var(--shk-duration-fast) var(--shk-ease-default),
              transform var(--shk-duration-fast) var(--shk-ease-default);
}

.merchant-nav-item:hover {
  transform: translateX(-2px);
}

:root[dir='ltr'] .merchant-nav-item:hover {
  transform: translateX(2px);
}

.merchant-nav-item .nav-icon {
  color: rgba(255, 255, 255, 0.65);
  transition: color var(--shk-duration-fast) ease;
}

.merchant-nav-item .nav-title {
  color: rgba(255, 255, 255, 0.82);
  transition: color var(--shk-duration-fast) ease;
}

.merchant-nav-item:hover .nav-icon,
.merchant-nav-item:hover .nav-title {
  color: rgba(255, 255, 255, 0.95);
}

.merchant-nav-active {
  background: var(--shk-gradient-accent) !important;
  box-shadow: 0 4px 14px rgba(201, 162, 39, 0.35) !important;
}

.merchant-nav-active .nav-icon,
.merchant-nav-active .nav-title {
  color: #fff !important;
}

.sidebar-footer {
  flex-shrink: 0;
  padding: 1rem 1.25rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(0, 0, 0, 0.12);
}

.footer-platform-link {
  color: rgba(255, 255, 255, 0.60);
  font-size: 0.8125rem;
  font-weight: 500;
  text-decoration: none;
  border-radius: var(--shk-radius-lg);
  padding: 0.5rem 0.75rem;
  margin: -0.5rem -0.75rem;
  transition: color var(--shk-duration-fast) ease, background-color var(--shk-duration-fast) ease;
}

.footer-platform-link:hover {
  color: #fff;
  background-color: rgba(255, 255, 255, 0.10);
}

/* ─── Main content area ─── */
.merchant-main {
  background-color: var(--shk-color-background);
}

.merchant-container {
  max-width: 1600px;
  margin-inline: auto;
}
</style>