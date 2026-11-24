<template>
  <div class="shk-layout">

    <!-- ══════════════════════════════════════════
         الشريط العلوي – Top Bar
         ══════════════════════════════════════════ -->
    <div class="top-bar">
      <VContainer fluid class="top-bar-inner px-4 px-xl-12">
        <!-- يمين: التطبيق + المفضلة + الدعم + تتبع الطلب -->
        <div class="top-bar-right d-none d-md-flex align-center ga-3">
          <a href="#" class="top-bar-app">
            <VIcon size="14" class="me-1">mdi-cellphone</VIcon>
            تطبيق SHBKNY
          </a>
          <span class="top-bar-sep" />
          <NuxtLink to="/account/profile" class="top-bar-link" :prefetch="false">
            <VIcon size="14" class="me-1">mdi-heart-outline</VIcon>
            المفضلة
          </NuxtLink>
          <span class="top-bar-sep" />
          <a href="#" class="top-bar-link">
            <VIcon size="14" class="me-1">mdi-headset</VIcon>
            الدعم
          </a>
          <span class="top-bar-sep" />
          <NuxtLink to="/account/orders" class="top-bar-link" :prefetch="false">
            <VIcon size="14" class="me-1">mdi-truck-fast-outline</VIcon>
            تتبع الطلب
          </NuxtLink>
        </div>

        <!-- يسار: اللغة + العملة -->
        <div class="top-bar-left d-flex align-center ga-2">
          <button class="top-bar-link" @click="toggleLanguage">
            <VIcon size="14" class="me-1">mdi-web</VIcon>
            {{ langLabel }}
            <VIcon size="12" class="ms-1">mdi-chevron-down</VIcon>
          </button>
          <span class="top-bar-sep d-none d-md-inline-block" />
          <button class="top-bar-link d-none d-md-inline-flex">
            <VIcon size="14" class="me-1">mdi-cash-multiple</VIcon>
            د.ك KD
            <VIcon size="12" class="ms-1">mdi-chevron-down</VIcon>
          </button>
        </div>
      </VContainer>
    </div>

    <!-- ══════════════════════════════════════════
         الهيدر الرئيسي – Main Header
         ══════════════════════════════════════════ -->
    <header class="main-header">
      <VContainer fluid class="main-header-inner px-4 px-xl-12">

        <!-- أيقونات + المصادقة (الطرف الأيمن) -->
        <div class="header-actions d-flex align-center ga-1">

          <div class="header-icons d-none d-md-flex align-center">
            <VBtn icon variant="text" class="text-white header-icon-btn" aria-label="الإشعارات" title="الإشعارات" @click="router.push('/account/notifications')">
              <VBadge :content="notifCount" :model-value="notifCount > 0" color="error">
                <VIcon icon="mdi-bell-outline" />
              </VBadge>
            </VBtn>
            <VBtn icon variant="text" class="text-white header-icon-btn" aria-label="المفضلة" title="المفضلة">
              <VBadge :content="favCount" :model-value="favCount > 0">
                <VIcon icon="mdi-heart-outline" />
              </VBadge>
            </VBtn>
            <VBtn icon variant="text" class="text-white header-icon-btn" aria-label="السلة" title="السلة" @click="openCart">
              <VBadge :content="cartStore.productsCount" :model-value="cartStore.productsCount > 0" color="error">
                <VIcon icon="mdi-cart-outline" />
              </VBadge>
            </VBtn>
          </div>

          <!-- Admin pill -->
          <VBtn
            v-if="isAdmin"
            to="/admin"
            variant="tonal"
            color="accent"
            size="small"
            class="admin-pill d-none d-lg-flex"
            prepend-icon="mdi-shield-crown-outline"
          >
            لوحة الإدارة
          </VBtn>

          <!-- منطقة المصادقة -->
          <div class="auth-area d-flex align-center ga-2">
            <ClientOnly>
              <template v-if="authStore.isAuthenticated">
                <VMenu location="bottom end">
                  <template #activator="{ props }">
                    <VBtn v-bind="props" variant="text" class="account-chip">
                      <VIcon icon="mdi-account-circle-outline" size="26" />
                      <span class="account-chip-label d-none d-lg-inline">حسابي</span>
                    </VBtn>
                  </template>
                  <VList density="comfortable" min-width="240">
                    <VListItem class="pe-4">
                      <template #prepend>
                        <VAvatar size="36" color="accent" class="me-1">
                          <span class="text-subtitle-2 font-weight-bold" style="color:#0A152A">{{ initials }}</span>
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
                    </template>
                    <VDivider v-if="isAdmin || isMerchant || isInfluencer" class="my-2" />
                    <VListItem v-if="isDeveloper" to="/dev/plan" class="merchant-dropdown-item">
                      <template #prepend><VIcon icon="mdi-clipboard-list-outline" color="accent" /></template>
                      <VListItemTitle>خطة التطوير</VListItemTitle>
                    </VListItem>
                    <VListItem :to="'/account/profile'">
                      <template #prepend><VIcon icon="mdi-account-outline" /></template>
                      <VListItemTitle>الملف الشخصي</VListItemTitle>
                    </VListItem>
                    <VListItem :to="'/account/addresses'">
                      <template #prepend><VIcon icon="mdi-map-marker-outline" /></template>
                      <VListItemTitle>دفتر العناوين</VListItemTitle>
                    </VListItem>
                    <VListItem :to="'/account/settings'">
                      <template #prepend><VIcon icon="mdi-cog-outline" /></template>
                      <VListItemTitle>الإعدادات</VListItemTitle>
                    </VListItem>
                    <VDivider class="my-2" />
                    <VListItem @click="logout">
                      <template #prepend><VIcon icon="mdi-logout" /></template>
                      <VListItemTitle>تسجيل الخروج</VListItemTitle>
                    </VListItem>
                  </VList>
                </VMenu>
              </template>
              <template v-else>
                <NuxtLink to="/login" :prefetch="false" class="d-none d-sm-block">
                  <button class="btn-login">
                    <VIcon size="18" class="me-1">mdi-account-circle-outline</VIcon>
                    تسجيل الدخول
                  </button>
                </NuxtLink>
                <NuxtLink to="/register" :prefetch="false">
                  <button class="btn-register">
                    <VIcon size="16" class="me-1">mdi-account-plus-outline</VIcon>
                    إنشاء حساب
                  </button>
                </NuxtLink>
              </template>
              <template #fallback>
                <div style="width:140px;height:36px;" class="d-flex align-center justify-center">
                  <VProgressCircular indeterminate color="white" size="20" width="2" />
                </div>
              </template>
            </ClientOnly>
          </div>
        </div>

        <VSpacer class="d-none d-md-flex" />

        <!-- حقل البحث (في المنتصف) -->
        <div class="main-search d-none d-md-flex align-center justify-center">
          <div class="search-wrap">
            <input
              v-model="query"
              class="search-input"
              placeholder="ابحث عن منتج أو متجر أو ممسوق أو خدمة ..."
              dir="rtl"
              @keyup.enter="submitSearch"
            />
            <VIcon class="search-icon-start">mdi-magnify</VIcon>
            <button class="search-camera-btn" aria-label="بحث بالصورة">
              <VIcon size="20">mdi-camera-outline</VIcon>
            </button>
          </div>
        </div>

        <VSpacer class="d-none d-md-flex" />

        <!-- الشعار (في أقصى اليسار) — من هوية المنصة عبر الإعدادات العامة -->
        <NuxtLink to="/" :prefetch="false" class="app-brand" aria-label="شبكني — الرئيسية">
          <img :src="logoSrc" alt="SHBKNY" class="brand-mark" width="52" height="38" />
          <span class="brand-lockup">
            <span class="brand-latin">SHBKNY</span>
            <span class="brand-ar">منصة المتاجر والمسوقين والخدمات</span>
          </span>
        </NuxtLink>
      </VContainer>
    </header>

    <!-- ══════════════════════════════════════════
         شريط التنقل – Nav Bar
         ══════════════════════════════════════════ -->
    <nav class="nav-bar">
      <VContainer fluid class="nav-bar-inner px-4 px-xl-12">

        <!-- زر القائمة (يمين، جمل لينك «الرئيسية») -->
        <button class="nav-menu-btn" aria-label="القائمة" @click="drawer = true">
          <VIcon size="24">mdi-menu</VIcon>
        </button>

        <!-- روابط التنقل -->
        <div class="nav-links d-flex align-center">
          <NuxtLink
            v-for="item in navItems"
            :key="item.label"
            :to="item.to"
            :prefetch="false"
            class="nav-link"
            :class="{ 'nav-link-active': isActive(item) }"
          >
            <VIcon :icon="item.icon" size="18" class="me-1" />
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
        </div>

        <VSpacer />

        <!-- روابط سريعة للمشهور -->
        <ClientOnly>
          <div v-if="isInfluencer" class="influencer-quicklinks d-flex align-center ga-1">
            <VDivider vertical class="mx-1" style="opacity:0.3;height:18px" />
            <NuxtLink to="/account/influencer" class="iq-link" :class="{ 'iq-link--active': isActive({ to: '/account/influencer' }) }">
              <VIcon size="13" class="me-1">mdi-star-circle-outline</VIcon>لوحتي
            </NuxtLink>
            <NuxtLink to="/account/influencer?tab=links" class="iq-link" :class="{ 'iq-link--active': $route.query.tab === 'links' }">
              <VIcon size="13" class="me-1">mdi-link-variant</VIcon>روابطي
            </NuxtLink>
          </div>
        </ClientOnly>

        <!-- الأزرار (يسار شريط التنقل) -->
        <div class="nav-actions d-flex align-center ga-2 ms-3">
          <NuxtLink to="/account/influencer" :prefetch="false" class="btn-join-influencer">
            <VIcon size="16" class="me-1">mdi-bullhorn-outline</VIcon>
            انضم كمسوّق
          </NuxtLink>
          <NuxtLink to="/stores/create" :prefetch="false" class="btn-create-store">
            <VIcon size="16" class="me-1">mdi-store-plus-outline</VIcon>
            أنشئ متجرك
          </NuxtLink>
        </div>
      </VContainer>
    </nav>

    <!-- ══════════════════════════════════════════
         Drawer (موبايل)
         ══════════════════════════════════════════ -->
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
          <NuxtLink to="/guide" :prefetch="false" class="drawer-link">دليل الاستخدام</NuxtLink>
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
                >{{ item.label }}</NuxtLink>
                <VDivider class="my-3" />
              </template>
              <NuxtLink to="/account/profile" :prefetch="false" class="drawer-link">الملف الشخصي</NuxtLink>
              <NuxtLink to="/account/orders" :prefetch="false" class="drawer-link">طلباتي</NuxtLink>
              <NuxtLink to="/account/addresses" :prefetch="false" class="drawer-link">دفتر العناوين</NuxtLink>
              <NuxtLink to="/account/settings" :prefetch="false" class="drawer-link">الإعدادات</NuxtLink>
              <button type="button" class="drawer-link drawer-action" @click="logout">تسجيل الخروج</button>
            </template>
            <template v-else>
              <NuxtLink to="/login" :prefetch="false" class="drawer-link">تسجيل الدخول</NuxtLink>
              <NuxtLink to="/register" :prefetch="false" class="drawer-link">إنشاء حساب</NuxtLink>
            </template>
          </ClientOnly>
        </nav>
      </div>
    </VNavigationDrawer>

    <!-- ══════════════════════════════════════════
         المحتوى الرئيسي
         ══════════════════════════════════════════ -->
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
import { api } from '~/utils/http'
import { useDirection } from '~/composables/useDirection'
import { useConsent } from '~/composables/useConsent'
import { useAssetUrl } from '~/composables/useAssetUrl'
import { usePublicSettings } from '~/composables/usePublicSettings'
import { can as canPermission, isAdminRole, isDeveloperRole } from '~/utils/admin-access'
import type { AdminPermission } from '~/utils/admin-access'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const cartStore = useCartStore()
const direction = useDirection()
const consent = useConsent()
const { lgAndUp } = useDisplay()
const site = usePublicSettings()
const assetUrl = useAssetUrl()

// شعارات: قيمة `site.logo_url` من الإعدادات العامة (مسار تخزين) أو الـfallback.
const logoSrc = computed(
  () => site.str('site.logo_url') ? assetUrl(site.str('site.logo_url')) : '/images/logo-sk.png',
)

const drawer = ref(false)
const query = ref('')
const favCount = ref(0)
const notifCount = ref(0)

async function refreshNotifCount() {
  if (!authStore.isAuthenticated) {
    notifCount.value = 0
    return
  }
  try {
    const res = await api<{ data: { count: number } }>('/api/v1/account/notifications/unread-count')
    notifCount.value = res.data.count ?? 0
  } catch {
    notifCount.value = 0
  }
}

onMounted(() => refreshNotifCount())
watch(() => authStore.isAuthenticated, () => refreshNotifCount())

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
const isDeveloper = computed(() => isDeveloperRole(authStore.user?.role))
const isInfluencer = computed(() => authStore.user?.has_influencer_profile === true)

const influencerNavItems: Array<{ label: string; to: string; icon: string }> = [
  { label: 'لوحة المشهور', to: '/account/influencer', icon: 'mdi-star-circle-outline' },
  { label: 'الحملات الإعلانية', to: '/account/influencer?tab=campaigns', icon: 'mdi-bullhorn-outline' },
  { label: 'روابط التتبع', to: '/account/influencer?tab=links', icon: 'mdi-link-variant' },
  { label: 'العمولات', to: '/account/influencer?tab=commissions', icon: 'mdi-cash-multiple' },
]

const roleLabels: Record<string, string> = {
  admin: 'مدير',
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
  { label: 'الرئيسية', to: '/', icon: 'mdi-home-variant-outline' },
  { label: 'المتاجر', to: '/stores', icon: 'mdi-storefront-outline' },
  { label: 'المسوقون', to: '/influencers', icon: 'mdi-account-group-outline' },
  { label: 'العروض', to: '/offers', icon: 'mdi-tag-outline' },
  { label: 'الخدمات', to: '/services', icon: 'mdi-layers-outline' },
]

const langLabel = computed(() => (direction.language.value === 'ar' ? 'AR' : 'EN'))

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

onMounted(async () => {
  // الإعدادات العامة (شعار/نصوص الهوية) — المخزن يمنع تكرار الطلب بين المكونات.
  void site.fetchPublicSettings()

  authStore.fetchMe().catch(() => {})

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

function onSessionExpired(): void {
  authStore.token = null
  authStore.user = null
  cartStore.reset()
  if (route.path === '/login') return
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
/* ═══════════════════════════════════════════════
   Layout Shell
   ═══════════════════════════════════════════════ */
.shk-layout {
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  background: var(--shk-color-background);
}

.shk-layout :deep(.v-main) {
  padding-top: 0 !important;
  background: var(--shk-color-background);
}

/* ═══════════════════════════════════════════════
   Top Bar
   ═══════════════════════════════════════════════ */
.top-bar {
  background: var(--shk-color-navy-500);
  color: #fff;
  position: relative;
  z-index: 102;
}

.top-bar-inner {
  height: var(--shk-topbar-height);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.top-bar-left,
.top-bar-right {
  display: flex;
  align-items: center;
}

.top-bar-link {
  display: inline-flex;
  align-items: center;
  color: rgba(255, 255, 255, 0.82);
  font-size: 0.74rem;
  font-weight: 600;
  text-decoration: none;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  transition: color 0.15s ease;
  white-space: nowrap;
}

.top-bar-link:hover {
  color: var(--shk-color-gold-200);
}

.top-bar-app {
  display: inline-flex;
  align-items: center;
  background: var(--shk-gradient-gold);
  color: var(--shk-color-navy-800);
  font-size: 0.72rem;
  font-weight: 800;
  padding: 0.2rem 0.75rem;
  border-radius: var(--shk-radius-full);
  text-decoration: none;
  white-space: nowrap;
  box-shadow: 0 2px 8px rgba(223, 170, 89, 0.35);
  transition: box-shadow 0.2s ease, transform 0.15s ease;
}

.top-bar-app:hover {
  box-shadow: var(--shk-shadow-accent);
  transform: translateY(-1px);
}

.top-bar-sep {
  color: rgba(255, 255, 255, 0.22);
  font-size: 0.74rem;
  user-select: none;
}

/* ═══════════════════════════════════════════════
   Main Header
   ═══════════════════════════════════════════════ */
.main-header {
  background: var(--shk-color-navy-800);
  position: sticky;
  top: 0;
  z-index: 101;
  box-shadow: 0 2px 18px rgba(5, 15, 33, 0.45);
}

.main-header-inner {
  height: var(--shk-header-height);
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

/* Brand (يمين الهيدر الرئيسي) */
.app-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  text-decoration: none;
  color: #fff;
  flex-shrink: 0;
  transition: opacity 0.15s ease;
}

.app-brand:hover {
  opacity: 0.9;
}

.brand-mark {
  height: 38px;
  width: auto;
  object-fit: contain;
  filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.45));
}

.brand-lockup {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.brand-latin {
  font-family: var(--shk-font-family-brand);
  font-size: 1.45rem;
  font-weight: 900;
  letter-spacing: 0.06em;
  color: #fff;
  line-height: 1;
}

.brand-ar {
  font-size: 0.63rem;
  font-weight: 500;
  color: var(--shk-color-gold-200);
  letter-spacing: 0.01em;
  opacity: 0.95;
  margin-top: 2px;
}

/* ─── شعار الموبايل ─── */
.mobile-brand-mark {
  height: 24px;
  width: auto;
  object-fit: contain;
}

/* ─── Search ─── */
.main-search {
  flex: 1 1 auto;
  max-width: 460px;
  margin-inline: 1.25rem;
}

.search-wrap {
  position: relative;
  width: 100%;
  display: flex;
  align-items: center;
  background: #fff;
  border-radius: var(--shk-radius-full);
  box-shadow: 0 2px 14px rgba(0, 0, 0, 0.35);
  overflow: hidden;
  transition: box-shadow 0.2s ease;
}

.search-wrap:focus-within {
  box-shadow: 0 4px 22px rgba(223, 170, 89, 0.45), 0 2px 8px rgba(0, 0, 0, 0.25);
}

.search-icon-end {
  color: var(--shk-color-navy-800) !important;
  margin-inline-end: 14px;
  flex-shrink: 0;
  font-size: 21px !important;
}

.search-input {
  flex: 1 1 auto;
  border: none;
  outline: none;
  padding: 0 0.75rem;
  height: 44px;
  font-size: 0.88rem;
  font-weight: 500;
  color: #111;
  background: transparent;
  font-family: inherit;
  text-align: right;
}

.search-input::placeholder {
  color: #9a9a9a;
  font-weight: 400;
}

.search-camera-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  background: #f3f3f3;
  border: none;
  border-inline-end: 1px solid #e6e6e6;
  cursor: pointer;
  color: #616161;
  flex-shrink: 0;
  transition: background 0.15s ease, color 0.15s ease;
}

.search-camera-btn:hover {
  background: var(--shk-color-accent);
  color: #fff;
}

/* ─── Header Icons ─── */
.header-icons {
  gap: 0;
}

.header-icon-btn {
  opacity: 0.92;
}

.header-icon-btn:hover {
  opacity: 1;
  color: var(--shk-color-gold-200) !important;
}

.header-actions {
  flex-shrink: 0;
}

/* ─── Auth Buttons ─── */
.btn-login {
  display: inline-flex;
  align-items: center;
  padding: 0 0.9rem;
  height: 38px;
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.28);
  border-radius: var(--shk-radius-full);
  color: #fff;
  font-size: 0.82rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  white-space: nowrap;
  transition: border-color 0.15s ease, background 0.15s ease;
}

.btn-login:hover {
  border-color: rgba(255, 255, 255, 0.6);
  background: rgba(255, 255, 255, 0.08);
}

.btn-register {
  display: inline-flex;
  align-items: center;
  padding: 0 1.05rem;
  height: 38px;
  background: var(--shk-gradient-gold);
  border: none;
  border-radius: var(--shk-radius-full);
  color: var(--shk-color-navy-800);
  font-size: 0.82rem;
  font-weight: 800;
  font-family: inherit;
  cursor: pointer;
  white-space: nowrap;
  box-shadow: 0 3px 12px rgba(223, 170, 89, 0.45);
  transition: box-shadow 0.2s ease, transform 0.15s ease;
}

.btn-register:hover {
  box-shadow: var(--shk-shadow-accent-strong);
  transform: translateY(-1px);
}

/* ─── Account chip ─── */
.account-chip {
  border-radius: var(--shk-radius-full) !important;
  background: transparent !important;
  color: #fff !important;
  padding-inline: 0.5rem !important;
  min-height: 38px !important;
  text-transform: none !important;
  letter-spacing: 0 !important;
  transition: background 0.15s ease;
}

.account-chip:hover {
  background: rgba(255, 255, 255, 0.08) !important;
}

.account-chip-label {
  font-size: 0.8rem;
  font-weight: 600;
  margin-inline-start: 0.25rem;
}

/* ─── Admin pill ─── */
.admin-pill {
  font-weight: var(--shk-font-weight-semibold) !important;
  letter-spacing: 0 !important;
  transition: box-shadow 0.15s ease, transform 0.15s ease !important;
}

.admin-pill:hover {
  box-shadow: var(--shk-shadow-accent) !important;
  transform: translateY(-1px);
}

/* ═══════════════════════════════════════════════
   Nav Bar (Row 3)
   ═══════════════════════════════════════════════ */
.nav-bar {
  background: var(--shk-color-navy-900);
  border-bottom: 1px solid rgba(223, 170, 89, 0.18);
  position: sticky;
  top: var(--shk-header-height);
  z-index: 100;
}

.nav-bar-inner {
  height: var(--shk-navbar-height);
  display: flex;
  align-items: center;
  gap: 0;
}

/* Nav links */
.nav-links {
  display: flex;
  align-items: center;
  gap: 0.15rem;
}

.nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  padding: 0.35rem 0.95rem;
  color: rgba(255, 255, 255, 0.86);
  font-size: 0.88rem;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
  border-radius: var(--shk-radius-full);
  transition: color 0.2s ease, background 0.2s ease;
}

.nav-link:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.08);
}

.nav-link-active {
  background: var(--shk-gradient-gold);
  color: var(--shk-color-navy-800) !important;
  font-weight: 700;
}

.nav-link-active:hover {
  background: var(--shk-gradient-gold);
  color: var(--shk-color-navy-800) !important;
}

/* Nav action buttons (يسار شريط التنقل) */
.nav-actions {
  flex-shrink: 0;
}

/* زر القائمة في نهاية شريط التنقل (الطرف الأيسر) */
.nav-menu-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  margin-inline-start: 0.5rem;
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.34);
  border-radius: var(--shk-radius-lg);
  color: rgba(255, 255, 255, 0.9);
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease, background 0.15s ease;
}

.nav-menu-btn:hover {
  border-color: var(--shk-color-gold-300);
  color: var(--shk-color-gold-200);
  background: rgba(255, 255, 255, 0.06);
}

.btn-join-influencer {
  display: inline-flex;
  align-items: center;
  padding: 0 1rem;
  height: 34px;
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.34);
  border-radius: var(--shk-radius-full);
  color: rgba(255, 255, 255, 0.92);
  font-size: 0.8rem;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
  transition: border-color 0.15s ease, background 0.15s ease;
}

.btn-join-influencer:hover {
  border-color: var(--shk-color-gold-300);
  background: rgba(223, 170, 89, 0.12);
  color: #fff;
}

.btn-create-store {
  display: inline-flex;
  align-items: center;
  padding: 0 1.1rem;
  height: 34px;
  background: var(--shk-gradient-gold);
  border: none;
  border-radius: var(--shk-radius-full);
  color: var(--shk-color-navy-800);
  font-size: 0.8rem;
  font-weight: 800;
  text-decoration: none;
  white-space: nowrap;
  box-shadow: 0 3px 10px rgba(223, 170, 89, 0.4);
  transition: box-shadow 0.2s ease, transform 0.15s ease;
}

.btn-create-store:hover {
  box-shadow: var(--shk-shadow-accent-strong);
  transform: translateY(-1px);
}

/* ═══════════════════════════════════════════════
   Mobile bar
   ═══════════════════════════════════════════════ */
.mobile-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 52px;
  padding-inline: 1rem;
  background: var(--shk-color-navy-800);
  border-bottom: 1px solid rgba(223, 170, 89, 0.18);
  position: sticky;
  top: 0;
  z-index: 101;
}

.mobile-bar-btn {
  background: none;
  border: none;
  color: #fff;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: var(--shk-radius-full);
}

.mobile-bar-btn:hover {
  background: rgba(255, 255, 255, 0.08);
}

.mobile-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  text-decoration: none;
}

.mobile-brand-text {
  font-family: var(--shk-font-family-brand);
  font-weight: 900;
  font-size: 1.05rem;
  letter-spacing: 0.06em;
  color: #fff;
}

/* ═══════════════════════════════════════════════
   Influencer quick-links
   ═══════════════════════════════════════════════ */
.influencer-quicklinks {
  flex-shrink: 0;
}

.iq-link {
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.7rem;
  border-radius: var(--shk-radius-full);
  font-size: 0.74rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  white-space: nowrap;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.14);
  transition: background 0.15s ease, color 0.15s ease;
}

.iq-link:hover {
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
}

.iq-link--active {
  background: var(--shk-color-accent);
  border-color: transparent;
  color: var(--shk-color-navy-800) !important;
}

/* ═══════════════════════════════════════════════
   Dropdown items
   ═══════════════════════════════════════════════ */
.admin-dropdown-item {
  color: var(--shk-color-accent);
  border-radius: var(--shk-radius-lg);
  margin-inline: 0.25rem;
  transition: background-color 0.15s ease;
}

.admin-dropdown-item:hover {
  background-color: var(--shk-color-accent-soft);
}

.merchant-dropdown-item {
  color: var(--shk-color-primary);
  border-radius: var(--shk-radius-lg);
  margin-inline: 0.25rem;
  transition: background-color 0.15s ease;
}

.merchant-dropdown-item:hover {
  background-color: var(--shk-color-accent-soft);
}

/* ═══════════════════════════════════════════════
   Drawer Links
   ═══════════════════════════════════════════════ */
.drawer-link {
  display: block;
  padding: 0.625rem 0.875rem;
  border-radius: var(--shk-radius-lg);
  color: var(--shk-color-ink);
  font-weight: var(--shk-font-weight-medium);
  text-decoration: none;
  transition: background-color 0.15s ease, color 0.15s ease, transform 0.15s ease;
}

.drawer-link:hover {
  background-color: var(--shk-color-accent-soft);
  color: var(--shk-color-accent-hover);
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
</style>
