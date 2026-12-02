<template>
  <VLayout class="shk-admin-layout">
    <!-- App bar -->
    <VAppBar elevation="0" color="surface" class="border-b" :height="64">
      <VContainer fluid class="d-flex align-center px-4 appbar-container">
        <VAppBarNavIcon v-if="!permanentNav" color="primary" :aria-label="'فهرس الإدارة'" @click="drawer = true" />

        <NuxtLink to="/admin" :prefetch="false" class="app-brand d-flex align-center text-decoration-none">
          <VIcon icon="mdi-hexagon-multiple" size="26" class="me-2 text-accent" />
          <span class="font-weight-bold brand-name">SHBKNY</span>
          <span class="brand-sep">•</span>
          <span class="brand-sub font-weight-medium">لوحة الإدارة</span>
        </NuxtLink>

        <BaseTextField
          v-model="quickSearch"
          label="بحث سريع…"
          variant="solo"
          density="compact"
          hide-details
          rounded="pill"
          prepend-inner-icon="mdi-magnify"
          class="quick-search d-none d-md-flex"
        />

        <VSpacer />

        <NuxtLink to="/" :prefetch="false" class="back-link d-none d-sm-flex align-center">
          <VIcon icon="mdi-storefront-outline" size="20" class="me-1" />
          <span>المتجر</span>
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
      class="admin-drawer"
    >
      <!-- المحتوى كـflex-column حتى تأخذ القائمة ما تبقّى وتتمرّر -->
      <div class="drawer-inner">
        <!-- Header -->
        <div class="sidebar-brand d-flex align-center ga-2 px-4 py-5">
          <div class="brand-badge d-flex align-center justify-center">
            <VIcon icon="mdi-hexagon-multiple" size="24" class="text-on-primary" />
          </div>
          <NuxtLink to="/admin" :prefetch="false" class="text-decoration-none">
            <div class="text-white font-weight-bold brand-name">SHBKNY</div>
            <div class="brand-caption">لوحة الإدارة</div>
          </NuxtLink>
        </div>

        <!-- Nav (scrollable) -->
        <div class="nav-scroll-area">
          <div class="sidebar-section-label">القائمة الرئيسية</div>
          <ClientOnly>
            <VList density="comfortable" class="px-2">
              <VListItem
                v-for="item in allowedItems"
                :key="item.to"
                :to="item.to"
                :active="isActive(item.to)"
                active-class="admin-nav-active"
                rounded="lg"
                class="admin-nav-item"
              >
                <template #prepend>
                  <VIcon :icon="item.icon" size="20" class="nav-icon" />
                </template>
                <VListItemTitle class="font-weight-medium nav-title">{{ item.label }}</VListItemTitle>
              </VListItem>
            </VList>
          </ClientOnly>
        </div>

        <!-- Footer -->
        <div class="sidebar-footer">
          <NuxtLink to="/" :prefetch="false" class="footer-store-link d-flex align-center ga-2">
            <VIcon icon="mdi-storefront-outline" size="18" />
            <span>العودة إلى المتجر</span>
          </NuxtLink>
        </div>
      </div>
    </VNavigationDrawer>

    <!-- Main -->
    <VMain class="admin-main">
      <VContainer fluid class="py-6 admin-container">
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
import { useAdmin } from '~/composables/useAdmin'
import { useAuthStore } from '~/stores/auth'
import type { AdminPermission } from '~/utils/admin-access'
import { ADMIN_ROLE_NAMES } from '~/utils/admin-access'

useSeoMeta({ robots: 'noindex, nofollow' })

const route = useRoute()
const router = useRouter()
const { can } = useAdmin()
const authStore = useAuthStore()
const { lgAndUp } = useDisplay()

const drawer = ref(lgAndUp.value)
const quickSearch = ref('')
const permanentNav = computed(() => lgAndUp.value)

watch(lgAndUp, (val) => {
  if (val) {
    drawer.value = true
  }
})

const roleLabels: Record<string, string> = {
  admin: 'مدير',
  finance: 'المالية',
  moderation: 'الإشراف والمحتوى',
  marketing: 'التسويق',
  support: 'الدعم',
  store_management: 'إدارة المتاجر',
  store: 'تاجر',
  customer: 'عميل',
}

const role = computed(() => authStore.user?.role ?? '')
const roleLabel = computed(() => roleLabels[role.value] ?? (ADMIN_ROLE_NAMES.includes(role.value) ? role.value : 'موظف'))

const initials = computed(() => {
  const name = authStore.user?.name ?? '؟'
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join('')
    .toUpperCase()
})

const navItems: Array<{ label: string; to: string; icon: string; permission?: AdminPermission }> = [
  { label: 'نظرة عامة', to: '/admin', icon: 'mdi-view-dashboard-outline', permission: 'reports.manage' },
  { label: 'إحصائيات المنصة', to: '/admin/stats', icon: 'mdi-chart-box-outline', permission: 'reports.manage' },
  { label: 'المستخدمون', to: '/admin/users', icon: 'mdi-account-group-outline', permission: 'users.view' },
  { label: 'الأدوار', to: '/admin/roles', icon: 'mdi-shield-account-outline', permission: 'roles.view' },
  { label: 'البلاغات', to: '/admin/reports', icon: 'mdi-flag-outline', permission: 'reports.manage' },
  { label: 'أقسام الصفحة الرئيسية', to: '/admin/home-sections', icon: 'mdi-view-dashboard-outline', permission: 'home_sections.view' },
  { label: 'تقرير الربح', to: '/admin/profit', icon: 'mdi-chart-line', permission: 'finance.view' },
  { label: 'المحاسبة', to: '/admin/accounting', icon: 'mdi-book-open-variant', permission: 'accounting.view' },
  { label: 'مفاتيح النظام', to: '/admin/system-switches', icon: 'mdi-toggle-switch-outline', permission: 'settings.view' },
  { label: 'عمولة المنصة', to: '/admin/commission', icon: 'mdi-percent-outline', permission: 'settings.view' },
  { label: 'الضرائب والدفع', to: '/admin/finance-settings', icon: 'mdi-percent-outline', permission: 'settings.view' },
  { label: 'الفواتير', to: '/admin/invoices', icon: 'mdi-file-document-outline', permission: 'invoices.view' },
  { label: 'المرتجعات', to: '/admin/returns', icon: 'mdi-keyboard-return', permission: 'returns.view' },
  { label: 'المنتجات', to: '/admin/products', icon: 'mdi-package-variant-closed', permission: 'products.view' },
  { label: 'الطلبات', to: '/admin/orders', icon: 'mdi-receipt-text-outline', permission: 'orders.view' },
  { label: 'إدارة المتاجر', to: '/admin/stores', icon: 'mdi-store-cog-outline', permission: 'stores.view' },
  { label: 'إدارة المشاهير', to: '/admin/influencers', icon: 'mdi-account-star-outline', permission: 'influencers.view' },
  { label: 'بانرات المنصة', to: '/admin/banners', icon: 'mdi-image-multiple-outline', permission: 'home_sections.view' },
  { label: 'شرائط الترويج', to: '/admin/promo-strips', icon: 'mdi-message-badge-outline', permission: 'home_sections.view' },
  { label: 'العلامات التجارية', to: '/admin/brands', icon: 'mdi-tag-heart-outline', permission: 'catalog.view' },
  { label: 'الكوبونات', to: '/admin/coupons', icon: 'mdi-ticket-percent-outline', permission: 'coupons.view' },
  { label: 'طلبات السحب', to: '/admin/withdrawals', icon: 'mdi-cash-remove', permission: 'finance.view' },
  { label: 'التصنيفات', to: '/admin/categories', icon: 'mdi-shape-outline', permission: 'catalog.view' },
  { label: 'الصور والهوية', to: '/admin/branding', icon: 'mdi-palette-swatch-outline', permission: 'settings.view' },
  { label: 'الإعدادات', to: '/admin/settings', icon: 'mdi-cog-outline', permission: 'settings.view' },
  { label: 'مفاتيح الميزات', to: '/admin/feature-flags', icon: 'mdi-flag-outline', permission: 'feature_flags.view' },
  { label: 'الصفحات القانونية', to: '/admin/legal-pages', icon: 'mdi-file-document-edit-outline', permission: 'legal_pages.view' },
  { label: 'سجل التدقيق', to: '/admin/audit-log', icon: 'mdi-history', permission: 'audit.view' },
  { label: 'دليل المستخدم', to: '/guide', icon: 'mdi-help-circle-outline' },
]

const allowedItems = computed(() => navItems.filter((item) => !item.permission || can(item.permission)))

function isActive(to: string) {
  return route.path === to
}

onMounted(() => {
  authStore.fetchMe().catch(() => {})
})

async function logout() {
  await authStore.logout()
  await router.push('/login')
}
</script>

<style scoped>
.shk-admin-layout {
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

.quick-search {
  max-width: 380px;
  margin-inline: 1rem;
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
.admin-drawer {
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
  /* Custom scrollbar شفافة لتناسب خلفية الـdrawer */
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
.admin-nav-item {
  margin-block: 1px;
  transition: background-color var(--shk-duration-fast) var(--shk-ease-default),
              transform var(--shk-duration-fast) var(--shk-ease-default);
}

.admin-nav-item:hover {
  transform: translateX(-2px);
}

:root[dir='ltr'] .admin-nav-item:hover {
  transform: translateX(2px);
}

.admin-nav-item .nav-icon {
  color: rgba(255, 255, 255, 0.65);
  transition: color var(--shk-duration-fast) ease;
}

.admin-nav-item .nav-title {
  color: rgba(255, 255, 255, 0.82);
  transition: color var(--shk-duration-fast) ease;
}

.admin-nav-item:hover .nav-icon,
.admin-nav-item:hover .nav-title {
  color: rgba(255, 255, 255, 0.95);
}

.admin-nav-active {
  background: var(--shk-gradient-accent) !important;
  box-shadow: 0 4px 14px rgba(201, 162, 39, 0.35) !important;
}

.admin-nav-active .nav-icon,
.admin-nav-active .nav-title {
  color: #fff !important;
}

.sidebar-footer {
  flex-shrink: 0;
  padding: 1rem 1.25rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(0, 0, 0, 0.12);
}

.footer-store-link {
  color: rgba(255, 255, 255, 0.60);
  font-size: 0.8125rem;
  font-weight: 500;
  text-decoration: none;
  border-radius: var(--shk-radius-lg);
  padding: 0.5rem 0.75rem;
  margin: -0.5rem -0.75rem;
  transition: color var(--shk-duration-fast) ease, background-color var(--shk-duration-fast) ease;
}

.footer-store-link:hover {
  color: #fff;
  background-color: rgba(255, 255, 255, 0.10);
}

/* ─── Main content area ─── */
.admin-main {
  background-color: var(--shk-color-background);
}

.admin-container {
  max-width: 1600px;
  margin-inline: auto;
}
</style>