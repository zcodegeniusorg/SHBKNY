<template>
  <div class="shk-layout">
    <VAppBar elevation="0" class="shk-header" color="primary" :height="128">
      <div class="header-top">
        <VContainer fluid class="header-top-inner px-4 px-xl-12">
          <VAppBarNavIcon v-if="!isDesktopNav" class="text-white d-none d-md-flex" :aria-label="'القائمة'" @click="drawer = true" />

          <NuxtLink to="/" :prefetch="false" class="app-brand" :aria-label="'شبكني — الرئيسية'">
            <span class="brand-lockup">
              <span class="brand-ar">شبكني</span>
              <span class="brand-latin">SHBKNY</span>
            </span>
          </NuxtLink>

          <nav class="nav-links d-none d-lg-flex align-center flex-grow-1 justify-center">
            <NuxtLink
              v-for="item in navItems"
              :key="item.label"
              :to="item.to"
              :prefetch="false"
              class="nav-link"
              :class="{ 'nav-link-active': isActive(item) }"
            >
              {{ item.label }}
            </NuxtLink>
            <NuxtLink
              v-if="authStore.isAuthenticated"
              to="/account/orders"
              class="nav-link"
              :class="{ 'nav-link-active': isActive({ to: '/account/orders' }) }"
            >
              طلباتي
            </NuxtLink>
          </nav>

          <!-- روابط سريعة للمشهور مباشرةً في الشريط -->
          <ClientOnly>
            <div v-if="isInfluencer" class="influencer-quicklinks d-none d-lg-flex align-center ms-2 ga-1">
              <VDivider vertical class="mx-1" style="opacity:0.3;height:20px" />
              <NuxtLink to="/account/influencer" class="iq-link" :class="{ 'iq-link--active': isActive({ to: '/account/influencer' }) }">
                <VIcon size="14" class="me-1">mdi-star-circle-outline</VIcon>
                لوحتي
              </NuxtLink>
              <NuxtLink to="/account/influencer?tab=links" class="iq-link" :class="{ 'iq-link--active': $route.query.tab === 'links' }">
                <VIcon size="14" class="me-1">mdi-link-variant</VIcon>
                روابطي
              </NuxtLink>
              <NuxtLink to="/campaigns" class="iq-link" :class="{ 'iq-link--active': isActive({ to: '/campaigns' }) }">
                <VIcon size="14" class="me-1">mdi-bullhorn-outline</VIcon>
                حملات
              </NuxtLink>
              <NuxtLink to="/account/influencer?tab=commissions" class="iq-link" :class="{ 'iq-link--active': $route.query.tab === 'commissions' }">
                <VIcon size="14" class="me-1">mdi-cash-multiple</VIcon>
                عمولاتي
              </NuxtLink>
            </div>
          </ClientOnly>

          <VSpacer class="d-md-none" />

          <VBtn
            v-if="isAdmin"
            to="/admin"
            variant="tonal"
            color="accent"
            size="small"
            class="admin-pill d-none d-lg-flex"
            :prepend-icon="'mdi-shield-crown-outline'"
          >
            لوحة الإدارة
          </VBtn>

          <VBtn
            variant="outlined"
            color="white"
            size="small"
            min-width="48"
            class="lang-toggle ms-2 d-none d-md-flex"
            :aria-label="'تبديل اللغة'"
            @click="toggleLanguage"
          >
            {{ langLabel }}
          </VBtn>

          <div class="header-icons d-none d-md-flex align-center ms-2">
            <VBtn icon variant="text" class="text-white" :aria-label="'المفضلة'" :title="'المفضلة'">
              <VBadge :content="favCount" :model-value="favCount > 0">
                <VIcon icon="mdi-heart-outline" />
              </VBadge>
            </VBtn>
            <VBtn icon variant="text" class="text-white" :aria-label="'السلة'" :title="'السلة'" @click="openCart">
              <VBadge :content="cartStore.productsCount" :model-value="cartStore.productsCount > 0" color="secondary">
                <VIcon icon="mdi-cart-outline" />
              </VBadge>
            </VBtn>
            <VBtn icon variant="text" class="text-white" :aria-label="'الإشعارات'" :title="'الإشعارات'">
              <VBadge :content="notifCount" :model-value="notifCount > 0" color="error">
                <VIcon icon="mdi-bell-outline" />
              </VBadge>
            </VBtn>
          </div>


          <div class="auth-area d-none d-md-flex align-center ms-2">
            <ClientOnly>
              <template v-if="authStore.isAuthenticated">
                <VMenu location="bottom end">
                  <template #activator="{ props }">
                    <VBtn v-bind="props" variant="tonal" class="account-chip">
                      <VAvatar size="28" color="accent" class="me-1">
                        <span class="text-subtitle-2 font-weight-bold text-on-accent">{{ initials }}</span>
                      </VAvatar>
                      <span class="d-none d-sm-inline text-body-2">{{ authStore.user?.name }}</span>
                      <VIcon icon="mdi-chevron-down" size="18" class="ms-1" />
                    </VBtn>
                  </template>
                  <VList density="comfortable" min-width="240">
                    <VListItem class="pe-4">
                      <template #prepend>
                        <VAvatar size="36" color="accent" class="me-1">
                          <span class="text-subtitle-1 font-weight-bold text-on-accent">{{ initials }}</span>
                        </VAvatar>
                      </template>
                      <div>
                        <div class="font-weight-bold text-body-2">{{ authStore.user?.name }}</div>
                        <div class="text-caption">{{ roleLabel }}</div>
                      </div>
                    </VListItem>
                    <VDivider class="my-2" />
                    <VListItem
                      v-for="item in adminAllowedItems"
                      :key="item.to"
                      :to="item.to"
                      class="admin-dropdown-item"
                    >
                      <template #prepend>
                        <VIcon :icon="item.icon" color="accent" />
                      </template>
                      <VListItemTitle class="font-weight-bold">{{ item.label }}</VListItemTitle>
                    </VListItem>
                    <VDivider v-if="isAdmin" class="my-2" />
                    <template v-if="isMerchant">
                      <VListItem
                        v-for="item in merchantNavItems"
                        :key="item.to"
                        :to="item.to"
                        class="merchant-dropdown-item"
                      >
                        <template #prepend>
                          <VIcon :icon="item.icon" color="primary" />
                        </template>
                        <VListItemTitle class="font-weight-bold">{{ item.label }}</VListItemTitle>
                      </VListItem>
                    </template>
                    <VDivider v-if="isAdmin || isMerchant" class="my-2" />
                    <template v-if="isInfluencer">
                      <VListItem
                        v-for="item in influencerNavItems"
                        :key="item.to"
                        :to="item.to"
                        class="merchant-dropdown-item"
                      >
                        <template #prepend>
                          <VIcon :icon="item.icon" color="accent" />
                        </template>
                        <VListItemTitle class="font-weight-bold">{{ item.label }}</VListItemTitle>
                      </VListItem>
                      <VDivider class="my-2" />
                    </template>
                    <VListItem v-if="isDeveloper" to="/dev/plan" class="merchant-dropdown-item">
                      <template #prepend>
                        <VIcon icon="mdi-clipboard-list-outline" color="accent" />
                      </template>
                      <VListItemTitle class="font-weight-bold">خطة التطوير</VListItemTitle>
                    </VListItem>
                    <VListItem :to="'/account/profile'">
                      <template #prepend>
                        <VIcon icon="mdi-account-outline" />
                      </template>
                      <VListItemTitle>الملف الشخصي</VListItemTitle>
                    </VListItem>
                    <VListItem :to="'/account/addresses'">
                      <template #prepend>
                        <VIcon icon="mdi-map-marker-outline" />
                      </template>
                      <VListItemTitle>دفتر العناوين</VListItemTitle>
                    </VListItem>
                    <VListItem :to="'/account/settings'">
                      <template #prepend>
                        <VIcon icon="mdi-cog-outline" />
                      </template>
                      <VListItemTitle>الإعدادات</VListItemTitle>
                    </VListItem>
                    <VDivider class="my-2" />
                    <VListItem @click="logout">
                      <template #prepend>
                        <VIcon icon="mdi-logout" />
                      </template>
                      <VListItemTitle>تسجيل الخروج</VListItemTitle>
                    </VListItem>
                  </VList>
                </VMenu>
              </template>
              <template v-else>
                <NuxtLink to="/login" :prefetch="false">
                  <BaseButton label="دخول" variant="outline" size="small" color="white" class="me-1" />
                </NuxtLink>
                <NuxtLink to="/register" :prefetch="false">
                  <BaseButton label="تسجيل" size="small" color="accent" />
                </NuxtLink>
              </template>
              <template #fallback>
                <div style="width: 140px; height: 32px;" class="d-flex align-center justify-center">
                  <VProgressCircular indeterminate color="white" size="20" width="2" />
                </div>
              </template>
            </ClientOnly>
          </div>
        </VContainer>
      </div>

      <div class="header-bottom">
        <VContainer fluid class="header-bottom-inner px-4 px-xl-12">
          <VAppBarNavIcon class="text-white d-md-none" aria-label="القائمة" @click="drawer = true" />
          <div class="header-search w-100 flex-grow-1 d-flex justify-center">
            <BaseTextField
              v-model="query"
              label="ابحث عن منتج أو متجر…"
              variant="solo"
              density="comfortable"
              hide-details
              rounded="pill"
              prepend-inner-icon="mdi-magnify"
              class="search-field w-100"
              style="max-width: 800px;"
              @keyup.enter="submitSearch"
              @update:model-value="onQueryChange"
            />
          </div>
          <div class="mobile-cart d-md-none">
            <VBtn icon variant="text" class="text-white" aria-label="السلة" title="السلة" @click="openCart">
              <VBadge :content="cartStore.productsCount" :model-value="cartStore.productsCount > 0" color="secondary">
                <VIcon icon="mdi-cart-outline" />
              </VBadge>
            </VBtn>
          </div>
        </VContainer>
      </div>
    </VAppBar>

    <VNavigationDrawer v-model="drawer" temporary location="end" width="300">
      <div class="pa-4">
        <div class="text-subtitle-1 font-weight-bold mb-3">تصفّح شبكني</div>
        <BaseTextField
          ref="drawerSearch"
          v-model="query"
          label="ابحث عن منتج أو متجر…"
          variant="solo"
          density="compact"
          hide-details
          rounded="pill"
          prepend-inner-icon="mdi-magnify"
          class="mb-4"
          @keyup.enter="submitSearch"
          @update:model-value="onQueryChange"
        />
        <nav class="d-flex flex-column ga-1 mb-4">
                <NuxtLink v-for="item in navItems" :key="item.label" :to="item.to" :prefetch="false" class="drawer-link">
            {{ item.label }}
          </NuxtLink>
          <NuxtLink to="/guide" :prefetch="false" class="drawer-link">
            دليل الاستخدام
          </NuxtLink>
        </nav>

        <VDivider class="my-2" />
        <div class="text-subtitle-1 font-weight-bold mb-1 mt-3">حسابي</div>
        <nav class="d-flex flex-column ga-1">
          <ClientOnly>
            <template v-if="authStore.isAuthenticated">
                <template v-if="isAdmin">
                <div class="text-subtitle-1 font-weight-bold mb-1 mt-2">الإدارة</div>
                <NuxtLink v-for="item in adminAllowedItems" :key="item.to" :to="item.to" :prefetch="false" class="drawer-link">
                  {{ item.label }}
                </NuxtLink>
                <NuxtLink to="/guide" :prefetch="false" class="drawer-link">
                  دليل الاستخدام
                </NuxtLink>
                <VDivider class="my-3" />
              </template>
              <template v-if="isInfluencer">
                <div class="text-subtitle-1 font-weight-bold mb-1 mt-2">المشهور</div>
                <NuxtLink
                  v-for="item in influencerNavItems"
                  :key="item.to"
                  :to="item.to"
                  :prefetch="false"
                  class="drawer-link"
                >
                  {{ item.label }}
                </NuxtLink>
                <VDivider class="my-3" />
              </template>
              <NuxtLink to="/account/profile" :prefetch="false" class="drawer-link">الملف الشخصي</NuxtLink>
              <NuxtLink to="/account/orders" :prefetch="false" class="drawer-link">طلباتي</NuxtLink>
              <NuxtLink to="/account/addresses" :prefetch="false" class="drawer-link">دفتر العناوين</NuxtLink>
              <NuxtLink to="/account/settings" :prefetch="false" class="drawer-link">الإعدادات</NuxtLink>
              <NuxtLink to="/guide" :prefetch="false" class="drawer-link">دليل الاستخدام</NuxtLink>
              <button type="button" class="drawer-link drawer-action" @click="logout">تسجيل الخروج</button>
            </template>
            <template v-else>
              <NuxtLink to="/login" :prefetch="false" class="drawer-link">دخول</NuxtLink>
              <NuxtLink to="/register" :prefetch="false" class="drawer-link">تسجيل</NuxtLink>
            </template>
          </ClientOnly>
        </nav>
      </div>
    </VNavigationDrawer>

    <VMain>
      <slot />
    </VMain>

    <TheFooter />

    <ConsentDialog v-model="showConsentGate" />

    <CartDrawer />

    <VSnackbar
      :model-value="cartStore.noticeText !== ''"
      :color="cartStore.noticeType === 'error' ? 'error' : 'success'"
      location="bottom"
      :timeout="2600"
      @update:model-value="cartStore.noticeText = ''"
    >
      {{ cartStore.noticeText }}
    </VSnackbar>
  </div>
</template>

<script setup lang="ts">
import { useDisplay } from 'vuetify'
import { useAuthStore } from '~/stores/auth'
import { useCartStore } from '~/stores/cart'
import { useDirection } from '~/composables/useDirection'
import { useConsent } from '~/composables/useConsent'
import { can as canPermission, isAdminRole, isDeveloperRole } from '~/utils/admin-access'
import type { AdminPermission } from '~/utils/admin-access'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const cartStore = useCartStore()
const direction = useDirection()
const { lgAndUp } = useDisplay()

const drawer = ref(false)
const query = ref('')
const favCount = ref(0)
const notifCount = 0

const isDesktopNav = computed(() => lgAndUp.value)
const isAdmin = computed(() => isAdminRole(authStore.user?.role))

const adminNavItems: Array<{ label: string; to: string; icon: string; permission: AdminPermission }> = [
  { label: 'نظرة عامة', to: '/admin', icon: 'mdi-view-dashboard-outline', permission: 'reports.manage' },
  { label: 'الإعدادات', to: '/admin/settings', icon: 'mdi-cog-outline', permission: 'settings.view' },
  { label: 'مفاتيح الميزات', to: '/admin/feature-flags', icon: 'mdi-flag-outline', permission: 'feature_flags.view' },
  { label: 'الصفحات القانونية', to: '/admin/legal-pages', icon: 'mdi-file-document-edit-outline', permission: 'legal_pages.view' },
    { label: 'سجل التدقيق', to: '/admin/audit-log', icon: 'mdi-history', permission: 'audit.view' },
  ]

const adminAllowedItems = computed(() =>
  adminNavItems.filter((item) => canPermission(authStore.user?.role, item.permission)),
)

const merchantNavItems: Array<{ label: string; to: string; icon: string }> = [
  { label: 'متجري', to: '/account/store', icon: 'mdi-store-outline' },
  { label: 'منتجات متجري', to: '/account/store/products', icon: 'mdi-package-variant-closed' },
  { label: 'مؤثري المتجر', to: '/account/store/influencers', icon: 'mdi-account-star-outline' },
  { label: 'بانرات متجري', to: '/account/store/banners', icon: 'mdi-image-edit-outline' },
  { label: 'علامات متجري التجارية', to: '/account/store/brands', icon: 'mdi-tag-heart-outline' },
]

const isMerchant = computed(() => authStore.user?.role === 'store')

/**
 * دور المطور: رابط واحد فقط داخل قائمة الحساب — لا يدخل `isAdminRole`
 * ولا يفتح `/admin`. الفحص يُكرَّر في `middleware/developer.ts` وفي
 * `permission:dev_plans.view` على الخادم.
 */
const isDeveloper = computed(() => isDeveloperRole(authStore.user?.role))

/*
 * المشهور ليس دوراً: أي مستخدم قد يملك ملف مشهور. الحقل
 * `has_influencer_profile` يأتي من `GET /auth/me` (UserResource) فيظهر
 * الروابط فور تسجيل الدخول دون طلب إضافي لكل صفحة.
 */
const isInfluencer = computed(() => authStore.user?.has_influencer_profile === true)

const influencerNavItems: Array<{ label: string; to: string; icon: string }> = [
  { label: 'لوحة المشهور', to: '/account/influencer', icon: 'mdi-star-circle-outline' },
  { label: 'الحملات الإعلانية', to: '/account/influencer?tab=campaigns', icon: 'mdi-bullhorn-outline' },
  { label: 'روابط التتبع', to: '/account/influencer?tab=links', icon: 'mdi-link-variant' },
  { label: 'العمولات', to: '/account/influencer?tab=commissions', icon: 'mdi-cash-multiple' },
]

const roleLabels: Record<string, string> = {
  super_admin: 'مدير عام',
  finance: 'المالية',
  moderation: 'الإشراف والمحتوى',
  marketing: 'التسويق',
  support: 'الدعم',
  store_management: 'إدارة المتاجر',
  store: 'تاجر',
  customer: 'عميل',
  developer: 'مطور',
}

const roleLabel = computed(() => {
  const role = authStore.user?.role ?? ''
  return roleLabels[role] ?? (isAdminRole(role) ? role : 'عميل')
})

const navItems = [
  { label: 'التصنيفات', to: '/categories' },
  { label: 'المتاجر', to: '/stores' },
  { label: 'العروض', to: '/offers' },
  { label: 'الأكثر مبيعًا', to: '/best-sellers' },
  { label: 'المشاهير', to: '/influencers' },
  { label: 'الحملات', to: '/campaigns' },
]

const langLabel = computed(() => (direction.language.value === 'ar' ? 'EN' : 'ع'))

function toggleLanguage() {
  direction.setLanguage(direction.language.value === 'ar' ? 'en' : 'ar')
}

function isActive(item: { to: string }) {
  return route.path === item.to || route.path.startsWith(`${item.to}/`)
}

const initials = computed(() => {
  const name = authStore.user?.name ?? '؟'
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join('')
})

const showConsentGate = ref(false)
const consent = useConsent()

onMounted(async () => {
  authStore.fetchMe().catch(() => {}) // Run in background

  if (import.meta.client) {
    window.addEventListener('shk:session-expired', onSessionExpired)
  }

  if (authStore.isAuthenticated) {
    cartStore.refreshCount().catch(() => {})
    try {
      await consent.store.fetchRequired()
      showConsentGate.value = consent.store.hasRequired
    } catch {
      /* تُعرض الموافقات المطلوبة لاحقًا عند الحاجة */
    }
  }
})

onBeforeUnmount(() => {
  if (import.meta.client) {
    window.removeEventListener('shk:session-expired', onSessionExpired)
  }
})

/** جلسة منتهية من أي طلب مصادَق (401): نُصفّر الحالة محليًا ونعرض الدخول (الـ storage صُفّر من http.ts). */
function onSessionExpired(): void {
  authStore.token = null
  authStore.user = null
  cartStore.reset()
  if (route.path === '/login') {
    return
  }
  router.push({ path: '/login', query: { redirect: route.fullPath } })
}

function openCart(): void {
  if (authStore.isAuthenticated) {
    cartStore.openDrawer()
    return
  }
  router.push({ path: '/login', query: { redirect: route.fullPath } })
}

async function logout() {
  await authStore.logout()
  cartStore.reset()
  consent.store.reset()
  showConsentGate.value = false
  await router.push('/login')
}

function submitSearch() {
  const term = query.value.trim()
  if (!term) return
  drawer.value = false
  router.push({ path: '/search', query: { q: term } })
}

function onQueryChange(value: string | number | null | undefined) {
  query.value = String(value ?? '')
}
</script>

<style scoped>
.shk-layout {
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
}

.shk-layout :deep(.v-main) {
  padding-top: 0 !important;
}

/* ─── App Bar / Header ─── */
.shk-layout :deep(.v-main > *:first-child) {
  padding-top: 0 !important;
  margin-top: 0 !important;
}

.shk-header {
  overflow: visible;
  background: var(--shk-gradient-hero) !important;
  position: sticky !important;
  top: 0;
  z-index: var(--shk-z-sticky);
}

.shk-header::after {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(0, 36, 60, 0.12);
  pointer-events: none;
}

.shk-header :deep(.v-toolbar__content) {
  flex-direction: column;
  align-items: stretch;
  padding: 0;
}

/* Top strip */
.header-top {
  height: 64px;
  width: 100%;
  position: relative;
  background: transparent;
}

.header-top-inner {
  height: 100%;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

/* Bottom strip – search bar */
.header-bottom {
  height: 64px;
  width: 100%;
  padding-bottom: 12px;
  background: rgba(0, 24, 40, 0.25);
  backdrop-filter: var(--shk-glass-backdrop);
  -webkit-backdrop-filter: var(--shk-glass-backdrop);
  border-top: 1px solid var(--shk-glass-border);
}

.header-bottom-inner {
  position: relative;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
}

/* Brand */
.app-brand {
  display: inline-flex;
  align-items: center;
  color: #fff;
  text-decoration: none;
  white-space: nowrap;
  transition: opacity var(--shk-duration-fast) var(--shk-ease-default);
}

.app-brand:hover {
  opacity: 0.85;
}

.brand-lockup {
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
  line-height: 1;
}

.brand-ar {
  font-size: 1.15rem;
  font-weight: var(--shk-font-weight-bold);
  letter-spacing: -0.01em;
}

.brand-latin {
  font-family: var(--shk-font-family-latin);
  font-size: 0.68rem;
  font-weight: var(--shk-font-weight-semibold);
  letter-spacing: 0.2em;
  color: var(--shk-color-accent-vivid);
  opacity: 0.9;
}

/* Search field */
.header-search {
  flex: 1 1 auto;
  max-width: 640px;
  margin-inline: 1.5rem;
}

.search-field {
  border-radius: var(--shk-radius-full);
}

.search-field :deep(.v-field--variant-solo) {
  background-color: rgba(255, 255, 255, 0.96);
  border-radius: var(--shk-radius-full);
  box-shadow: 0 2px 16px rgba(0, 36, 60, 0.18), 0 1px 4px rgba(0, 36, 60, 0.12);
  transition: box-shadow var(--shk-duration-base) var(--shk-ease-default);
}

.search-field :deep(.v-field--variant-solo:hover),
.search-field :deep(.v-field--variant-solo.v-field--focused) {
  box-shadow: 0 4px 24px rgba(0, 160, 187, 0.28), 0 1px 4px rgba(0, 36, 60, 0.10);
}

.search-field :deep(.v-field__input) {
  color: var(--shk-color-ink);
  min-height: 42px;
  font-weight: var(--shk-font-weight-medium);
}

.search-field :deep(.v-field__prepend-inner .v-icon) {
  color: var(--shk-color-accent);
  opacity: 1;
}

/* Icon buttons in header */
.header-icons {
  gap: 0.125rem;
}

.header-icons :deep(.v-btn) {
  transition: background-color var(--shk-duration-fast) ease, transform var(--shk-duration-fast) ease;
}

.header-icons :deep(.v-btn:hover) {
  background-color: var(--shk-glass-bg-strong) !important;
  transform: translateY(-1px);
}

/* Account chip */
.account-chip {
  border-radius: var(--shk-radius-full) !important;
  background-color: var(--shk-glass-bg-strong) !important;
  color: #fff !important;
  border: 1px solid var(--shk-glass-border-strong) !important;
  padding-inline: 0.875rem !important;
  backdrop-filter: blur(6px);
  transition: background-color var(--shk-duration-fast) ease, border-color var(--shk-duration-fast) ease, transform var(--shk-duration-fast) ease;
}

.account-chip:hover {
  background-color: rgba(255, 255, 255, 0.22) !important;
  border-color: rgba(255, 255, 255, 0.38) !important;
  transform: translateY(-1px);
}

/* Admin dropdown */
.admin-dropdown-item {
  color: var(--shk-color-accent);
  border-radius: var(--shk-radius-lg);
  margin-inline: 0.25rem;
  transition: background-color var(--shk-duration-fast) ease;
}

.admin-dropdown-item:hover {
  background-color: var(--shk-color-accent-soft);
}

/* Merchant dropdown */
.merchant-dropdown-item {
  color: var(--shk-color-primary);
  border-radius: var(--shk-radius-lg);
  margin-inline: 0.25rem;
  transition: background-color var(--shk-duration-fast) ease;
}

.merchant-dropdown-item:hover {
  background-color: var(--shk-color-accent-soft);
}

/* ─── Influencer Quick-links (inline in header) ─── */
.influencer-quicklinks {
  flex-shrink: 0;
}

.iq-link {
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.6rem;
  border-radius: var(--shk-radius-full);
  font-size: 0.72rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.82);
  text-decoration: none;
  white-space: nowrap;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.15);
  transition: background 0.15s ease, color 0.15s ease, transform 0.15s ease;
}

.iq-link:hover {
  background: rgba(255, 255, 255, 0.18);
  color: #fff;
  transform: translateY(-1px);
}

.iq-link--active {
  background: var(--shk-color-accent);
  border-color: transparent;
  color: #fff !important;
}


/* Navigation links */
.nav-links {
  justify-content: center;
  gap: 0.5rem;
}

.nav-link {
  position: relative;
  padding: 0.5rem 1rem;
  color: rgba(255, 255, 255, 0.85);
  font-size: 0.95rem;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
  border-radius: var(--shk-radius-full);
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  overflow: hidden;
}

.nav-link::before {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--shk-gradient-accent);
  opacity: 0;
  transition: opacity 0.3s ease;
  z-index: -1;
  border-radius: inherit;
}

.nav-link:hover {
  color: #fff;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 160, 187, 0.3);
}

.nav-link:hover::before {
  opacity: 0.8;
}

.nav-link-active {
  color: #fff;
  box-shadow: 0 4px 15px rgba(0, 160, 187, 0.4);
}

.nav-link-active::before {
  opacity: 1;
}

/* Admin pill */
.admin-pill {
  font-weight: var(--shk-font-weight-semibold) !important;
  letter-spacing: 0 !important;
  transition: box-shadow var(--shk-duration-fast) ease, transform var(--shk-duration-fast) ease !important;
}

.admin-pill:hover {
  box-shadow: var(--shk-shadow-accent) !important;
  transform: translateY(-1px);
}

/* Language toggle */
.lang-toggle {
  font-weight: var(--shk-font-weight-bold) !important;
  border-color: rgba(255,255,255,0.32) !important;
  transition: border-color var(--shk-duration-fast) ease, background-color var(--shk-duration-fast) ease !important;
}

.lang-toggle:hover {
  background-color: var(--shk-glass-bg) !important;
  border-color: rgba(255,255,255,0.55) !important;
}

/* Drawer links */
.drawer-link {
  display: block;
  padding: 0.625rem 0.875rem;
  border-radius: var(--shk-radius-lg);
  color: var(--shk-color-ink);
  font-weight: var(--shk-font-weight-medium);
  text-decoration: none;
  transition: background-color var(--shk-duration-fast) ease, color var(--shk-duration-fast) ease, transform var(--shk-duration-fast) ease;
}

.drawer-link:hover {
  background-color: var(--shk-color-accent-soft);
  color: var(--shk-color-accent);
  transform: translateX(-2px);
}

:root[dir='ltr'] .drawer-link:hover {
  transform: translateX(2px);
}

.drawer-action {
  background: none;
  border: none;
  width: 100%;
  text-align: start;
  cursor: pointer;
  font-size: var(--shk-font-size-base);
  font-family: inherit;
}
.mobile-cart { flex-shrink: 0; }
@media (max-width: 839.98px) {
  .shk-header { top: -64px !important; }
  .header-top-inner { justify-content: center; }
  .header-search { min-width: 0; margin-inline: 0; }
}
</style>
