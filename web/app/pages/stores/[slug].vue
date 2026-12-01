<template>
  <div>
    <!-- Loading State -->
    <VContainer v-if="status === 'pending'" class="py-8">
      <BaseSkeleton type="media" class="mb-4" />
      <BaseSkeleton type="list" :lines="3" />
    </VContainer>

    <!-- Error State -->
    <BaseErrorState
      v-else-if="error || !store"
      title="متجر غير موجود"
      :description="error?.message || 'لم نتمكن من العثور على هذا المتجر.'"
      class="my-12"
    />

    <!-- Store Profile -->
    <div v-else>
      <!-- ─── الغلاف الداكن: الكفر + اسم المتجر + الشارة الدائرية ─── -->
      <section class="store-cover">
        <div class="store-cover-bg" :style="{ backgroundImage: `url(${coverSrc})` }" />
        <div class="store-cover-veil" />
        <!-- تاج ذهبي كبير زخرفي خلف النص (كالمصمم) -->
        <VIcon class="store-cover-crown" size="92" color="rgba(247,207,116,.92)">mdi-crown</VIcon>
        <VContainer class="store-cover-inner" :max-width="'var(--shk-container-max-width)'">
          <div class="store-cover-text">
            <h1 class="store-name">
              {{ store.name }}
              <VIcon v-if="isVerified" size="26" color="#F7CF74">mdi-crown</VIcon>
            </h1>
            <p v-if="store.description" class="store-tagline">{{ store.description }}</p>
          </div>

          <div class="store-badge">
            <div class="store-badge-avatar">
              <span class="store-badge-name">{{ store.name }}</span>
            </div>
            <VIcon size="24" color="#E8C766" class="store-badge-crown">mdi-crown</VIcon>
            <span v-if="isVerified" class="store-badge-verified" title="متجر موثق">
              <VIcon size="13">mdi-check</VIcon>
            </span>
          </div>
        </VContainer>
      </section>

      <!-- ─── شريط الإحصائيات: أزرار + 5 مقاييس ─── -->
      <section class="store-statsbar">
        <VContainer :max-width="'var(--shk-container-max-width)'">
          <div class="store-statsbar-inner">
            <div class="store-statlist">
              <div v-for="stat in statItems" :key="stat.label" class="sp-stat">
                <VIcon size="26" color="#8A8F98" class="sp-stat-icon">{{ stat.icon }}</VIcon>
                <div class="sp-stat-text">
                  <div class="sp-stat-value">{{ stat.value }}</div>
                  <div class="sp-stat-label">{{ stat.label }}</div>
                </div>
              </div>
            </div>

            <div class="store-actions">
              <a v-if="store.whatsapp" :href="whatsappHref" target="_blank" rel="noopener" class="sp-contact-btn">
                <VIcon size="16">mdi-message-text-outline</VIcon>
                تواصل معنا
              </a>
              <a
                v-else-if="store.contact_phone || store.contact_email"
                :href="store.contact_phone ? `tel:${store.contact_phone}` : `mailto:${store.contact_email}`"
                class="sp-contact-btn"
              >
                <VIcon size="16">mdi-message-text-outline</VIcon>
                تواصل معنا
              </a>

              <NuxtLink
                v-if="!isOwner"
                to="#"
                class="sp-follow-btn"
                :class="{ 'is-followed': followStore.isFollowed.value }"
                @click.prevent="followStore.toggle"
              >
                <VIcon size="16" :icon="followStore.isFollowed.value ? 'mdi-check' : 'mdi-plus'">
                </VIcon>
                {{ followStore.isFollowed.value ? 'متابَع' : 'تابع المتجر' }}
              </NuxtLink>
              <BaseButton v-else :label="'متابَع'" variant="outline" color="primary" density="comfortable" size="small" />
            </div>
          </div>
        </VContainer>
      </section>

      <!-- ─── تبويبات المتجر (شريط داكن) ─── -->
      <section class="store-tabbar">
        <VContainer :max-width="'var(--shk-container-max-width)'">
          <div class="store-tabbar-inner">
            <div class="store-pills" role="tablist">
              <a
                v-for="tab in tabs"
                :key="tab.key"
                href="#"
                class="sp-pill"
                :class="{ active: activeTab === tab.key }"
                @click.prevent="switchTab(tab.key)"
              >
                <VIcon size="15">{{ tab.icon }}</VIcon>
                {{ tab.label }}
              </a>
            </div>
            <div class="store-tabbar-extras">
              <button type="button" class="sp-tabsearch" :title="tabSearchPlaceholder" aria-label="بحث في المتجر">
                <VIcon size="15">mdi-magnify</VIcon>
                <input v-model="tabSearch" type="text" :placeholder="tabSearchPlaceholder" @focus="onTabSearchFocus" @blur="onTabSearchBlur" />
              </button>
              <button type="button" class="sp-tabinfo" title="معلومات المتجر" @click="showStoreInfo = !showStoreInfo">
                <VIcon size="17">mdi-information-outline</VIcon>
              </button>
            </div>
          </div>
        </VContainer>
      </section>

      <!-- نافذة معلومات المتجر (حول المتجر) -->
      <VContainer v-if="showStoreInfo" :max-width="'var(--shk-container-max-width)'" class="mt-4">
        <BaseCard class="pa-10">
          <h3 class="text-h6 font-weight-bold mb-4">نبذة عن المتجر</h3>
          <p class="text-body-1 text-slate-700 whitespace-pre-wrap leading-relaxed mb-4">
            {{ store.full_description || store.description || 'لا يوجد وصف متاح لهذا المتجر حاليًا.' }}
          </p>
          <div class="d-flex flex-wrap gap-4 text-body-2 text-slate-600">
            <span v-if="store.region || store.country">
              <VIcon size="16" class="me-1">mdi-map-marker-outline</VIcon>{{ locationLabel }}
            </span>
            <span v-if="store.contact_email">
              <VIcon size="16" class="me-1">mdi-email-outline</VIcon>{{ store.contact_email }}
            </span>
            <span v-if="store.contact_phone">
              <VIcon size="16" class="me-1">mdi-phone-outline</VIcon>{{ store.contact_phone }}
            </span>
          </div>
          <VExpansionPanels v-if="hasPolicies" variant="accordion" class="mt-4">
            <VExpansionPanel v-if="store.shipping_policy" title="سياسة الشحن والتوصيل">
              <VExpansionPanelText class="text-body-2 text-slate-700 whitespace-pre-wrap pt-4">{{ store.shipping_policy }}</VExpansionPanelText>
            </VExpansionPanel>
            <VExpansionPanel v-if="store.return_policy" title="سياسة الاسترجاع والاستبدال">
              <VExpansionPanelText class="text-body-2 text-slate-700 whitespace-pre-wrap pt-4">{{ store.return_policy }}</VExpansionPanelText>
            </VExpansionPanel>
            <VExpansionPanel v-if="store.replacement_policy" title="سياسة الاستبدال">
              <VExpansionPanelText class="text-body-2 text-slate-700 whitespace-pre-wrap pt-4">{{ store.replacement_policy }}</VExpansionPanelText>
            </VExpansionPanel>
            <VExpansionPanel v-if="store.warranty_policy" title="سياسة الضمان">
              <VExpansionPanelText class="text-body-2 text-slate-700 whitespace-pre-wrap pt-4">{{ store.warranty_policy }}</VExpansionPanelText>
            </VExpansionPanel>
          </VExpansionPanels>
        </BaseCard>
      </VContainer>

      <!-- شرائح/بانرات المتجر النشطة -->
      <!-- <PromoStripBar v-if="store.promo_strips?.length" :strips="store.promo_strips" :scope="store.id" class="mt-4" /> -->
      <!-- <BannerSlider v-else-if="store.banners?.length" :banners="store.banners" contained :height="120" class="mt-4" /> -->

      <!-- ─── بانر العروض الخاصة ─── -->
      <section class="sp-offers-banner mt-4" role="img" :aria-label="offersBannerTitle">
        <div class="sp-offers-banner-bg" :style="{ backgroundImage: `url(${offersBg})` }" />
        <div class="sp-offers-banner-veil" />
        <VContainer :max-width="'var(--shk-container-max-width)'" class="position-relative">
          <div class="sp-offers-banner-inner">
            <div class="sp-offers-text">
              <h2 class="sp-offers-title">{{ offersBannerTitle }}</h2>
              <p class="sp-offers-sub">{{ offersBannerSubtitle }}</p>
            </div>
            <NuxtLink to="#" class="sp-offers-badge" @click.prevent="switchTab('offers')">
              <span class="sp-offers-badge-small">خصم حتى</span>
              <span class="sp-offers-badge-big">{{ maxDiscount }}%</span>
            </NuxtLink>
          </div>
        </VContainer>
      </section>

      <!-- ─── المحتوى: شبكة المنتجات (يمين) + الشريط الجانبي (يسار) ─── -->
      <VContainer :max-width="'var(--shk-container-max-width)'" class="mt-6 mb-14">
        <VRow>
          <!-- الشبكة الرئيسية -->
          <VCol class="d-flex flex-column" cols="12" lg="8">
            <h2 class="text-h6 font-weight-bold text-ink d-flex align-center gap-2 mb-4">
              <VIcon size="22" color="#C29A4B">mdi-inbox-multiple-outline</VIcon>
              {{ sectionTitle }}
            </h2>

            <!-- تقييمات المتجر (تبويب التقييمات) -->
            <BaseCard v-if="activeTab === 'reviews'" class="pa-8">
              <VRow v-if="reviewsStatus === 'pending'">
                <VCol>
                  <BaseSkeleton type="card" :lines="3" />
                </VCol>
              </VRow>
              <template v-else-if="storeReviews.length">
                <div v-for="(review, i) in storeReviews" :key="review.id" class="sp-row-item" :class="{ 'sp-row-item--alt': i % 2 === 1 }">
                  <div class="sp-row-main">
                    <span class="text-body-2 font-weight-bold text-ink">{{ review.user?.name ?? 'عميل' }}</span>
                    <span class="ms-2 sp-stars">
                      <VIcon v-for="s in 5" :key="s" size="13" :icon="s <= (review.rating ?? 0) ? 'mdi-star' : 'mdi-star-outline'" style="color: #F7CF74" />
                    </span>
                  </div>
                  <div class="sp-row-sub">
                    <VIcon size="15">mdi-package-variant</VIcon>
                    <NuxtLink v-if="review.product" :to="`/products/${review.product.public_id}`" class="text-body-2 text-ink text-decoration-none">
                      {{ review.product.name }}
                    </NuxtLink>
                    <span v-else class="text-body-2 text-slate-500">منتج</span>
                    <span class="ms-auto text-caption text-slate-500">{{ formatReviewDate(review.created_at) }}</span>
                  </div>
                  <p v-if="review.comment" class="text-body-2 text-slate-700 mt-2 mb-0">{{ review.comment }}</p>
                </div>
              </template>
              <BaseEmptyState v-else icon="mdi-star-outline" title="لا توجد تقييمات بعد" text="أتمم شراء منتجًا من المتجر لتظهر تقييمات عملائه هنا." />
            </BaseCard>

            <!-- تحميل المنتجات -->
            <div v-else-if="activeTab !== 'about' && productsStatus === 'pending'">
              <VRow>
                <VCol v-for="i in 6" :key="i" cols="12" sm="6" lg="4">
                  <BaseSkeleton type="card" :lines="3" />
                </VCol>
              </VRow>
            </div>

            <BaseEmptyState
              v-else-if="activeTab !== 'about' && storeProducts.length === 0"
              icon="mdi-package-variant-closed"
              :title="isOwner && activeTab === 'home' ? 'أنشئ منتجًا ليظهر للعملاء' : 'لا توجد منتجات في هذا القسم بعد'"
              :text="isOwner ? 'أنشئ منتجًا وانشره (بحالة «نشط») ليظهر للعملاء هنا.' : 'لم يقم المتجر بعرض منتجات في هذا القسم بعد.'"
            />

            <template v-else-if="activeTab !== 'about'">
              <VRow class="store-products-grid">
                <VCol
                  v-for="(product, index) in storeProducts"
                  :key="product.public_id"
                  cols="12"
                  sm="6"
                  lg="4"
                  class="pa-3"
                >
                  <ProductCard :product="product" />
                </VCol>
              </VRow>

              <div v-if="storeProductsMeta && storeProductsMeta.last_page > 1" class="d-flex justify-center mt-8 mb-4">
                <VPagination v-model="storeProductsPage" :length="storeProductsMeta.last_page" :total-visible="5" color="accent" />
              </div>
            </template>
          </VCol>

          <!-- الشريط الجانبي الأيسر -->
          <VCol class="d-flex flex-column" cols="12" lg="4">
            <div class="sp-panel">
              <h3 class="sp-panel-title">
                <VIcon size="17" color="#C29A4B">mdi-store-outline</VIcon>
                نبذة عن المتجر
              </h3>
              <p class="sp-about-text">{{ store.full_description || store.description || 'لا يوجد وصف متاح حاليًا.' }}</p>
            </div>

            <div class="sp-panel">
              <h3 class="sp-panel-title">
                <VIcon size="17" color="#C29A4B">mdi-shield-check-outline</VIcon>
                موثّق ومعتمد
              </h3>
              <ul class="sp-credentials">
                <li v-for="item in credentials" :key="item.text">
                  <VIcon size="18" color="#C29A4B">{{ item.icon }}</VIcon>
                  <span>{{ item.text }}</span>
                </li>
              </ul>
            </div>

            <div v-if="socialLinks.length" class="sp-panel">
              <h3 class="sp-panel-title">
                <VIcon size="17" color="#C29A4B">mdi-share-variant-outline</VIcon>
                وسائل التواصل
              </h3>
              <div class="d-flex gap-3">
                <a
                  v-for="social in socialLinks"
                  :key="social.key"
                  :href="social.href"
                  target="_blank"
                  rel="noopener"
                  class="sp-social"
                  :class="`sp-social--${social.key}`"
                  :title="social.key"
                >
                  <VIcon size="21">{{ social.icon }}</VIcon>
                </a>
              </div>
            </div>

            <div class="sp-panel">
              <h3 class="sp-panel-title">
                <VIcon size="17" color="#C29A4B">mdi-link-variant</VIcon>
                روابط مهمة
              </h3>
              <a v-for="link in linkItems" :key="link.label" href="#" class="sp-link" @click.prevent="link.action">
                <span>{{ link.label }}</span>
                <VIcon size="16">mdi-chevron-left</VIcon>
              </a>
            </div>

            <NuxtLink to="/account/influencer" class="sp-promo-banner" target="_blank">
              <div class="sp-promo-banner-bg" :style="affiliateArtStyle" />
              <div class="sp-promo-banner-veil" />
              <div class="sp-promo-banner-content position-relative">
                <div>
                  <div class="sp-promo-title">انضم كمسوّق لمتجرنا</div>
                  <div class="sp-promo-sub">
                    رُبح عمولة تصل إلى <strong class="text-accent">{{ affiliateCommission }}%</strong> في كل عملية بيع
                  </div>
                  <span class="sp-promo-btn">
                    <VIcon size="15">mdi-link-box</VIcon>
                    <span>الحصول على رابط التسويق</span>
                  </span>
                </div>
                <div class="sp-promo-coin">
                  <VIcon size="26" color="#F7CF74">mdi-coins</VIcon>
                </div>
              </div>
            </NuxtLink>
          </VCol>
        </VRow>
      </VContainer>

      <!-- ─── بانر الهدية الذهبي (أسفل الصفحة) ─── -->
      <section class="sp-gift-banner">
        <div class="sp-gift-banner-bg" :style="{ backgroundImage: `url(${giftBanner})` }" />
        <div class="sp-gift-banner-veil" />
        <VContainer :max-width="'var(--shk-container-max-width)'" class="position-relative">
          <div class="sp-gift-banner-inner">
            <div class="sp-gift-text">
              <h3 class="sp-gift-title">{{ giftBannerTitle }}</h3>
              <p class="sp-gift-sub">{{ giftBannerSubtitle }}</p>
            </div>
            <VIcon size="44" color="#F7CF74" class="sp-gift-icon">mdi-gift-outline</VIcon>
          </div>
        </VContainer>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { api } from '~/utils/http'
import type { StoreDetail } from '~/types/merchant'
import type { PaginatedProductEnvelope, Product } from '~/types/products'
import { useAuthStore } from '~/stores/auth'
import { useFollowStore } from '~/composables/useFollowStore'
import { absoluteAsset, absoluteUrl, ldBreadcrumb, ldStore, ldStorePage } from '~/utils/seo'

// صفحة المتجر الخاصة: بدون هيدر المنصة (بدون شعار الشبكة) — تبدأ مباشرةً من غلاف المتجر (مثل 3.jpeg).
definePageMeta({
  layout: 'store',
})

const route = useRoute()
const slug = route.params.slug as string
const authStore = useAuthStore()

const { data, status, error } = await useAsyncData(`store-${slug}`, async () => {
  const res = await api<{ data: StoreDetail }>(`/api/v1/stores/${slug}`)
  return res.data
}, { lazy: true })

// ── تبويبات الصفحة (7 تبويبات مطابقة للمصمم) ──
type TabKey = 'home' | 'products' | 'offers' | 'best' | 'latest' | 'reviews' | 'about'
interface TabDef {
  key: TabKey
  label: string
  icon: string
  /** ترتيب المنتجات عند التبويب — null يعني تبويب غير منتجات (رابط/تقييمات/معلومات). */
  sort: 'latest' | 'best-sellers' | 'offers' | null
  /** إن وُجد: يحوّل لصفحة أخرى بدل تغيير القسم (تبويب «المتاجر»). */
  href?: string
}
const tabs: TabDef[] = [
  { key: 'home',    label: 'الرئيسية',     icon: 'mdi-home-outline',        sort: 'latest' },
  { key: 'products', label: 'المنتجات',   icon: 'mdi-package-variant-outline', sort: 'latest' },
  { key: 'offers',  label: 'العروض',      icon: 'mdi-tag-outline',         sort: 'offers' },
  { key: 'best',    label: 'الأكثر مبيعا', icon: 'mdi-fire',                sort: 'best-sellers' },
  { key: 'latest',  label: 'الجديد',      icon: 'mdi-new-box-outline',     sort: 'latest' },
  { key: 'reviews', label: 'التقييمات',   icon: 'mdi-star-outline',        sort: null },
  { key: 'about',   label: 'حول المتجر',  icon: 'mdi-information-outline', sort: null },
]
const activeTab = ref<TabKey>('home')
const activeTabDef = computed(() => tabs.find(t => t.key === activeTab.value) ?? tabs[0])

function switchTab(key: TabKey) {
  const def = tabs.find(t => t.key === key)
  if (def?.href) {
    // تبويب «المتاجر» يحوّل لمجلد المتاجر (تنقّل داخلي بلا إعادة تحميل).
    navigateTo(def.href)
    return
  }
  activeTab.value = key
  if (key === 'about') {
    showStoreInfo.value = true
    nextTick(() => {
      const el = document.querySelector('.sp-offers-banner')
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }
  if (key === 'reviews') {
    nextTick(() => loadReviews())
  }
  if (key !== 'reviews' && key !== 'about') {
    storeProductsPage.value = 1
  }
}

// ── تبويب حول المتجر (نافذة معلومات) ──
const showStoreInfo = ref(false)

// ── الشريط الجانبي: نبذة / موثّق / روابط / تواصل ──
const credentials = [
  { icon: 'mdi-medal-outline',        text: 'منتجات أصلية 100%' },
  { icon: 'mdi-truck-check-outline',  text: 'شحن سريع وآمن' },
  { icon: 'mdi-swap-vertical',        text: 'إرجاع واستبدال سهل' },
  { icon: 'mdi-shield-key-outline',   text: 'دفع آمن وموثوق' },
]

const linkItems = computed(() => [
  { label: 'سياسة الشحن والتوصيل',      action: () => { showStoreInfo.value = true; scrollInfo() } },
  { label: 'سياسة الاسترجاع والاستبدال',  action: () => { showStoreInfo.value = true; scrollInfo() } },
  { label: 'الأدلة الشائعة',       action: () => { showStoreInfo.value = true; scrollInfo() } },
  { label: 'خدمة العملاء',            action: () => { if (store.value?.whatsapp) window.open(whatsappHref.value, '_blank') } },
])

function scrollInfo() {
  nextTick(() => {
    const el = document.querySelector('.sp-offers-banner')
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  })
}

const socialLinks = computed(() => {
  const s = store.value?.socials
  if (!s) return [] as Array<{ key: string; icon: string; href: string }>
  const out: Array<{ key: string; icon: string; href: string }> = []
  const map: Record<string, string> = {
    whatsapp:  'mdi-whatsapp',
    instagram: 'mdi-instagram',
    tiktok:    'mdi-tiktok',
    snapchat:  'mdi-snapchat',
    youtube:   'mdi-youtube',
    x:         'mdi-x',
    facebook:  'mdi-facebook',
    twitter:   'mdi-twitter',
  }
  for (const [key, val] of Object.entries(s)) {
    if (val) out.push({ key, icon: map[key] ?? 'mdi-share-social', href: String(val) })
  }
  return out
})

const whatsappHref = computed(() => {
  const w = store.value?.whatsapp
  if (!w) return '#'
  if (w.startsWith('http')) return w
  return `https://wa.me/${w.replace(/\D/g, '')}`
})

const affiliateCommission = computed(() => store.value?.affiliate_commission_percent ?? 15)
const maxDiscount = computed(() => store.value?.max_discount_percent ?? 0)

// ── بانرات المتجر (عروض خاصة / هدية فاخرة): صورة + نصوص من `StoreResource`،
//    وإن لم يضبط التاجر شيئًا تظهر القيم الافتراضية الثابتة. ──
const offersBannerTitle = computed(
  () => store.value?.offers_banner?.title?.trim() || 'عروض خاصة',
)
const offersBannerSubtitle = computed(
  () => store.value?.offers_banner?.subtitle?.trim() || 'على تشكيلة مختارة من منتجات المتجر',
)
const offersBg = computed(
  () => store.value?.offers_banner?.image_url || absoluteAsset(store.value?.offers_banner?.image_path, apiBase) || '/images/store-promo-bottles.jpg',
)

const giftBannerTitle = computed(
  () => store.value?.gift_banner?.title?.trim() || 'هدية فاخرة مع كل طلب',
)
const giftBannerSubtitle = computed(
  () => store.value?.gift_banner?.subtitle?.trim() || 'لفترة محدودة',
)
const giftBanner = computed(
  () => store.value?.gift_banner?.image_url || absoluteAsset(store.value?.gift_banner?.image_path, apiBase) || '/images/store/gift-photo.jpg',
)

// كرت «انضم كمسوّق» الجانبي — نفس نص/نسبة العمولة، مع رسمة من الإعدادات العامة
// إن ضبّطها الأدمن (`site.cta_marketer_image_url`) وإلا الرسمة الثابتة.
// (الصفحة على layout `store` ولا يجر فيها الـdefault layout — المخزن يمنع تكرار الطلب.)
const publicSettings = usePublicSettings()
void publicSettings.fetchPublicSettings()
const affiliateArtStyle = computed(() => {
  const path = publicSettings.str('site.cta_marketer_image_url')
  return path ? { backgroundImage: `url(${assetUrl(path)})` } : undefined
})

// ── إحصائيات رأس المتجر (5 مقاييس) ──
const statItems = computed(() => {
  const s = store.value
  if (!s) return [] as Array<{ icon: string; value: string; label: string }>
  const ratingText = s.rating != null ? Number(s.rating).toFixed(1) : '—'
  const since = new Date(s.created_at)
  const months: Record<number, string> = {
    0: 'يناير', 1: 'فبراير', 2: 'مارس', 3: 'أبريل', 4: 'مايو', 5: 'يونيو',
    6: 'يوليو', 7: 'أغسطس', 8: 'سبتمبر', 9: 'أكتوبر', 10: 'نوفمبر', 11: 'ديسمبر',
  }
  const sinceTxt = `${months[since.getMonth()] ?? ''} ${since.getFullYear()}`.trim()
  return [
    { icon: 'mdi-calendar-outline',         value: sinceTxt,                       label: 'منذ' },
    { icon: 'mdi-package-variant',          value: formatCount(s.products_count),  label: 'منتج' },
    { icon: 'mdi-cart-outline',             value: formatCount(s.orders_count),    label: 'طلب مكتمل' },
    { icon: 'mdi-star-outline',             value: ratingText,                     label: `تقييم (${(s.reviews_count ?? 0).toLocaleString('en-US')})` },
    { icon: 'mdi-account-multiple-outline', value: formatCount(s.followers_count), label: 'متابع' },
  ]
})

function formatCount(n?: number | null): string {
  const v = n ?? 0
  return v >= 10000 ? `${(v / 1000).toFixed(v % 1000 === 0 ? 0 : 1)}K` : v.toLocaleString('en-US')
}

function formatReviewDate(iso?: string): string {
  if (!iso) return ''
  const d = new Date(iso)
  return `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')}`
}

const store = computed(() => data.value)
const analytics = useAnalytics()
watch(() => store.value?.slug, (v, old) => {
  if (v && v !== old) analytics.track('store_view', { store_slug: v })
}, { immediate: true })
const isOwner = computed(() => authStore.isAuthenticated && authStore.user?.id === store.value?.owner?.id)
const isVerified = computed(() => store.value?.is_verified === true
  || !!store.value?.badges?.some(b => b.badge === 'verified'))

const locationLabel = computed(() => {
  const s = store.value
  if (s?.region && s?.country) return `${s.region}، ${s.country}`
  return s?.country || s?.region || 'غير محدد'
})

const hasPolicies = computed(() => !!(store.value?.shipping_policy || store.value?.return_policy
  || store.value?.replacement_policy || store.value?.warranty_policy))

const sectionTitle = computed(() => {
  switch (activeTab.value) {
    case 'offers':    return 'العروض'
    case 'best':      return 'الأكثر مبيعا'
    case 'latest':    return 'الجديد'
    case 'reviews':   return 'التقييمات'
    case 'about':     return 'حول المتجر'
    case 'home':
    default:          return 'أحدث المنتجات'
  }
})

const tabSearchPlaceholder = 'بحث في المتجر…'
const tabSearch = ref('')

let searchDebounceTimer: ReturnType<typeof setTimeout> | null = null

// نسخة مؤجَّلة (debounced) من البحث حتى لا يُحدَّث الجلب مع كل ضغطة مفاتيح.
const debouncedSearch = ref('')
watch(tabSearch, (v) => {
  if (searchDebounceTimer) clearTimeout(searchDebounceTimer)
  searchDebounceTimer = setTimeout(() => {
    debouncedSearch.value = v.trim()
    storeProductsPage.value = 1
  }, 400)
})

function onTabSearchFocus() { /* noop */ }
function onTabSearchBlur() {
  if (searchDebounceTimer) {
    clearTimeout(searchDebounceTimer)
    searchDebounceTimer = null
    debouncedSearch.value = tabSearch.value.trim()
    storeProductsPage.value = 1
  }
}

const storeProductsSort = ref<'latest' | 'price-asc' | 'price-desc' | 'best-sellers' | 'offers'>(
  activeTabDef.value?.sort ?? 'latest',
)
const storeSortOptions = [
  { label: 'الأحدث',     value: 'latest' },
  { label: 'السعر: من الأقل',  value: 'price-asc' },
  { label: 'السعر: من الأعلى', value: 'price-desc' },
]

const storeProductsPage = ref(1)

const { data: storeProductsData, status: productsStatus } = await useAsyncData(
  `store-products-${slug}`,
  async () => {
    const storeId = store.value?.id
    if (!storeId || activeTab.value === 'reviews' || activeTab.value === 'about') {
      return { products: [], total: 0, meta: null }
    }

    const params = new URLSearchParams({
      store_id: String(storeId),
      page: String(storeProductsPage.value),
      per_page: '12',
    })
    params.set('sort', storeProductsSort.value)
    if (debouncedSearch.value) params.set('search', debouncedSearch.value)

    const res = await api<PaginatedProductEnvelope>(`/api/v1/products?${params.toString()}`)
    return {
      products: res.data,
      total: res.meta?.pagination?.total ?? res.data.length,
      meta: res.meta?.pagination ?? null,
    }
  },
  {
    lazy: true,
    default: () => ({ products: [] as Product[], total: 0, meta: null }),
    watch: [storeProductsPage, storeProductsSort, debouncedSearch, activeTab, store],
  },
)

// تبديل التبويب = إعادة الضبط للصفحة الأولى + ترتيب التبويب.
watch(activeTab, () => {
  storeProductsPage.value = 1
  storeProductsSort.value = activeTabDef.value?.sort ?? 'latest'
})

const storeProducts = computed(() => storeProductsData.value.products ?? [])
const storeProductsMeta = computed(() => storeProductsData.value.meta ?? null)

// ── Follow store ──
const followStore = useFollowStore(
  () => slug,
  store.value?.is_followed ?? false,
  store.value?.followers_count ?? 0,
)
// مزامنة الحالة الأولية بعد اكتمال تحميل بيانات المتجر.
watchEffect(() => {
  if (store.value) {
    if (!followStore.isFollowed.value && store.value.is_followed) followStore.isFollowed.value = true
    followStore.followersCount.value = store.value.followers_count ?? followStore.followersCount.value
  }
})

// ── تقييمات المتجر (تبويب التقييمات) ──
interface StoreReviewRow {
  id: number
  rating?: number
  comment?: string | null
  user?: { id: number; name: string }
  product?: { public_id: string; name: string; main_image?: string | null }
  created_at: string
}
interface StoreReviewsEnvelope {
  data: StoreReviewRow[]
  meta?: { pagination?: unknown; rating?: number | null; reviews_count?: number }
}
const { data: storeReviewsData, status: reviewsStatus, execute: loadReviews } = await useAsyncData(
  `store-reviews-${slug}`,
  async () => {
    const res = await api<StoreReviewsEnvelope>(`/api/v1/stores/${slug}/reviews?per_page=20`)
    return res
  },
  { lazy: true, default: () => ({ data: [] as StoreReviewRow[], meta: undefined }) },
)
const storeReviews = computed(() => storeReviewsData.value?.data ?? [])

// ── SEO ──
const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const apiBase = config.public.apiBase
const assetUrl = useAssetUrl()

const storeImage = computed(() => {
  if (!store.value) return undefined
  return (
    store.value.cover_url
    || store.value.logo_url
    || absoluteAsset(store.value.cover_path || store.value.logo_path, apiBase)
    || undefined
  )
})

const coverSrc = computed(() =>
  store.value?.cover_url
  || store.value?.logo_url
  || assetUrl(store.value?.cover_path)
  || assetUrl(store.value?.logo_path)
  || '/images/store-hero-royal.jpg',
)

useSeoMeta({
  title: () => (store.value ? `${store.value.name} | SHBKNY` : 'متجر | SHBKNY'),
  description: () => store.value?.description || '',
  ogTitle: () => store.value?.name,
  ogDescription: () => store.value?.description || '',
  ogType: 'website',
  ogImage: () => storeImage.value,
  ogImageAlt: () => store.value?.name,
})

useHead({
  link: () => [{ rel: 'canonical', href: absoluteUrl(`/stores/${slug}`, siteUrl) }],
  script: () => store.value ? [
    { type: 'application/ld+json', innerHTML: JSON.stringify(ldStore(store.value, siteUrl, apiBase)), key: 'ld-store' },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(ldBreadcrumb(
        [
          { name: 'الرئيسية', path: '/' },
          { name: 'المتاجر', path: '/stores' },
          { name: store.value.name },
        ],
        siteUrl,
      )),
      key: 'ld-store-breadcrumb',
    },
    { type: 'application/ld+json', innerHTML: JSON.stringify(ldStorePage(store.value, siteUrl)), key: 'ld-store-page' },
  ] : [],
})
</script>

<style scoped>
/* ═══════════════════════════════════════════════════════════
   غلاف المتجر الداكن (كفر + اسم + الشارة الدائرية)
   ═══════════════════════════════════════════════════════════ */
.store-cover {
  position: relative;
  background: var(--shk-color-navy-900);
}

.store-cover-bg {
  position: absolute;
  inset: 0;
  background-position: center top;
  background-size: cover;
  background-repeat: no-repeat;
  opacity: 0.92;
}

.store-cover-veil {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(205deg, rgba(4, 12, 26, 0.28) 0%, rgba(4, 12, 26, 0.62) 55%, rgba(4, 12, 26, 0.86) 100%),
    linear-gradient(to left, rgba(6, 14, 28, 0.15) 0%, transparent 60%);
  pointer-events: none;
}

.store-cover-inner {
  position: relative;
  min-height: 340px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: flex-start;
  padding-top: 2.5rem;
  padding-bottom: 3.2rem;
}

.store-cover-text {
  width: 100%;
  padding-top: 2rem;
  padding-bottom: 2.6rem;
  text-align: start;
}

.store-cover-crown {
  position: absolute;
  left: 56%;
  top: 0.4rem;
  transform: translateX(-50%);
  opacity: 0.95;
  filter: drop-shadow(0 2px 10px rgba(223, 170, 89, 0.55));
  pointer-events: none;
}

.store-name {
  margin: 0;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: clamp(1.7rem, 4vw, 2.5rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  background: var(--shk-gradient-gold);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 2px 18px rgba(0, 0, 0, 0.45));
}

.store-tagline {
  margin: 0.4rem 0 0;
  color: #EAE6DF;
  font-size: 1.05rem;
  font-weight: 500;
  text-shadow: 0 1px 8px rgba(0, 0, 0, 0.5);
}

/* ─── الشارة الدائرية (لوغو + تاج + تأييد) ─── */
.store-badge {
  position: absolute;
  inset-inline-start: max(1.25rem, calc((100% - var(--shk-container-max-width)) / 2 + 1.25rem));
  bottom: -58px;
  width: 128px;
  height: 128px;
}

.store-badge-avatar {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: #060D1B;
  border: 3px solid #E8C766;
  box-shadow: 0 0 0 4px rgba(232, 199, 102, 0.18), 0 18px 40px rgba(0, 0, 0, 0.6);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.15rem;
  padding: 0 0.55rem;
  text-align: center;
}

.store-badge-name {
  background: var(--shk-gradient-gold);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
  font-weight: 800;
  font-size: 0.95rem;
  line-height: 1.3;
  filter: drop-shadow(0 1px 6px rgba(0, 0, 0, 0.5));
}

.store-badge-crown {
  position: absolute;
  top: -17px;
  left: 50%;
  transform: translateX(-50%);
  filter: drop-shadow(0 2px 8px rgba(223, 170, 89, 0.7));
}

.store-badge-verified {
  position: absolute;
  bottom: -4px;
  inset-inline-end: -4px;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #1B76F0;
  color: #fff;
  border: 2.5px solid #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
}

/* ═══════════════════════════════════════════════════════════
   الشريط الفاتح: أزرار + 5 مقاييس
   ═══════════════════════════════════════════════════════════ */
.store-statsbar {
  background: linear-gradient(to bottom, #FBFAF7 0%, #F6F5F2 100%);
  border-bottom: 1px solid #ECEBE7;
}

.store-statsbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  padding-block: 0.9rem;
}

.store-actions {
  display: flex;
  align-items: center;
  gap: 0.7rem;
}

/* زر «تابع المتجر» — ذهبي */
.sp-follow-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  height: 40px;
  padding: 0 1.1rem;
  border-radius: var(--shk-radius-sm);
  background: linear-gradient(120deg, #E7B45E 0%, #D9A146 100%);
  color: #fff;
  font-weight: 700;
  font-size: 0.9rem;
  box-shadow: 0 6px 16px rgba(201, 150, 63, 0.35);
  transition: transform var(--shk-duration-fast) ease, box-shadow var(--shk-duration-fast) ease;
}

.sp-follow-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 20px rgba(201, 150, 63, 0.45);
}

.sp-follow-btn.is-followed {
  background: #fff;
  color: #1B76F0;
  border: 1.5px solid #1B76F0;
  box-shadow: none;
}

/* زر «تواصل معنا» — داكن */
.sp-contact-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  height: 40px;
  padding: 0 1.1rem;
  border-radius: var(--shk-radius-sm);
  background: var(--shk-color-navy-900);
  color: #fff;
  font-weight: 600;
  font-size: 0.9rem;
  transition: background var(--shk-duration-fast) ease, transform var(--shk-duration-fast) ease;
}

.sp-contact-btn:hover {
  background: #0F2244;
  transform: translateY(-1px);
}

/* 5 مقاييس — أيقونة فوق القيم (كالمصمم) */
.store-statlist {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.75rem;
  flex-wrap: wrap;
  flex-grow: 1;
}

.sp-stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.2rem;
  min-width: 72px;
}

.sp-stat-icon {
  opacity: 0.9;
}

.sp-stat-text {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.sp-stat-value {
  font-size: 1.15rem;
  font-weight: 800;
  color: var(--shk-color-ink);
}

.sp-stat-label {
  font-size: 0.74rem;
  color: var(--shk-color-slate-600);
  white-space: nowrap;
}

/* ═══════════════════════════════════════════════════════════
   شريط التبويبات الداكن
   ═══════════════════════════════════════════════════════════ */
.store-tabbar {
  background: var(--shk-color-navy-900);
  margin-top: 0.9rem;
  border-radius: var(--shk-radius-md);
  box-shadow: 0 8px 24px rgba(4, 12, 26, 0.12);
}

.store-tabbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.6rem;
  padding: 0.55rem 0.75rem;
}

.store-pills {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  overflow-x: auto;
  scrollbar-width: none;
}

.store-pills::-webkit-scrollbar { display: none; }

.sp-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  height: 34px;
  padding: 0 0.9rem;
  white-space: nowrap;
  border-radius: var(--shk-radius-full);
  color: #F1EEE8;
  font-size: 0.85rem;
  font-weight: 600;
  transition: background var(--shk-duration-fast) ease, color var(--shk-duration-fast) ease;
}

.sp-pill:hover {
  background: rgba(247, 226, 157, 0.14);
}

.sp-pill.active {
  background: linear-gradient(120deg, #E7B45E 0%, #D9A146 100%);
  color: var(--shk-color-navy-900);
  box-shadow: 0 4px 14px rgba(201, 150, 63, 0.4);
}

.store-tabbar-extras {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.sp-tabsearch {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  height: 34px;
  padding: 0 0.65rem;
  border-radius: var(--shk-radius-sm);
  background: rgba(255, 255, 255, 0.06);
  color: #B9C0CE;
  min-width: 150px;
  transition: background var(--shk-duration-fast) ease;
}

.sp-tabsearch:focus-within {
  background: rgba(255, 255, 255, 0.12);
}

.sp-tabsearch input {
  flex: 1;
  min-width: 0;
  background: transparent;
  border: 0;
  outline: none;
  color: #fff;
  font-size: 0.82rem;
}

.sp-tabsearch input::placeholder { color: #8d97a8; }

.sp-tabinfo {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: var(--shk-radius-sm);
  background: rgba(255, 255, 255, 0.06);
  color: #F1EEE8;
  transition: background var(--shk-duration-fast) ease;
  cursor: pointer;
}

.sp-tabinfo:hover { background: rgba(255, 255, 255, 0.14); }

/* ═══════════════════════════════════════════════════════════
   بانر العروض الخاصة (50%)
   ═══════════════════════════════════════════════════════════ */
.sp-offers-banner {
  position: relative;
  border-radius: var(--shk-radius-lg);
  overflow: hidden;
  box-shadow: var(--shk-shadow-md);
  min-height: 150px;
}

.sp-offers-banner-bg {
  position: absolute;
  inset: 0;
  background-position: center;
  background-size: cover;
  background-color: #1a1208;
}

.sp-offers-banner-veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(105deg, rgba(5, 9, 18, 0.94) 0%, rgba(5, 9, 18, 0.72) 42%, rgba(5, 9, 18, 0.3) 75%, rgba(5, 9, 18, 0.15) 100%);
}

.sp-offers-banner-inner {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-block: 1.6rem;
}

.sp-offers-title {
  margin: 0;
  font-size: 1.6rem;
  font-weight: 800;
  background: var(--shk-gradient-gold);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
}

.sp-offers-sub {
  margin: 0.25rem 0 0;
  color: #E8E4DC;
  font-size: 0.95rem;
}

.sp-offers-badge {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.15rem;
  padding: 0.8rem 1.3rem;
  border-radius: var(--shk-radius-md);
  background: linear-gradient(150deg, #F2C879 0%, #E0A24B 60%, #C88A30 100%);
  color: var(--shk-color-navy-900);
  box-shadow: 0 10px 26px rgba(223, 170, 89, 0.45);
  transition: transform var(--shk-duration-fast) ease;
}

.sp-offers-badge:hover { transform: translateY(-2px); }

.sp-offers-badge-small {
  font-size: 0.8rem;
  font-weight: 700;
}

.sp-offers-badge-big {
  font-size: 1.9rem;
  font-weight: 900;
  line-height: 1;
}

/* ═══════════════════════════════════════════════════════════
   الشريط الجانبي (اليسار)
   ═══════════════════════════════════════════════════════════ */
.sp-panel {
  background: #fff;
  border: 1px solid #ECEAE4;
  border-radius: var(--shk-radius-lg);
  padding: 1.1rem 1.2rem;
  box-shadow: 0 2px 10px rgba(16, 24, 40, 0.04);
  margin-bottom: 1rem;
}

.sp-panel-title {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  margin-bottom: 0.85rem;
  font-size: 1rem;
  font-weight: 800;
  color: var(--shk-color-ink);
}

.sp-about-text {
  margin: 0;
  font-size: 0.86rem;
  line-height: 1.75;
  color: var(--shk-color-slate-700);
}

/* قائمة «موثّق ومعتمد» */
.sp-credentials {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}

.sp-credentials li {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  background: #FBFAF7;
  border: 1px solid #F0EEE8;
  border-radius: var(--shk-radius-sm);
  padding: 0.6rem 0.85rem;
  font-size: 0.86rem;
  font-weight: 600;
  color: #2A3340;
}

/* وسائل التواصل */
.sp-social {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #64748B;
  color: #fff;
  transition: transform var(--shk-duration-fast) ease, box-shadow var(--shk-duration-fast) ease;
}

.sp-social:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.18);
}

.sp-social--whatsapp { background: #25D366; }
.sp-social--instagram { background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%); }
.sp-social--tiktok { background: #010101; }
.sp-social--snapchat { background: #FFFC00; color: #111; }
.sp-social--youtube { background: #FF0000; }
.sp-social--x, .sp-social--twitter { background: #1DA1F2; }
.sp-social--facebook { background: #1877F2; }

/* روابط مهمة */
.sp-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.75rem 0.25rem;
  font-size: 0.86rem;
  font-weight: 600;
  color: #33415C;
  border-bottom: 1px dashed #ECEAE4;
  transition: color var(--shk-duration-fast) ease, padding var(--shk-duration-fast) ease;
}

.sp-link:last-child { border-bottom: 0; }

.sp-link:hover {
  color: var(--shk-color-accent-hover);
  padding-inline-start: 0.5rem;
}

/* بانر «انضم كمسوّق لمتجرنا» */
.sp-promo-banner {
  position: relative;
  display: block;
  border-radius: var(--shk-radius-lg);
  overflow: hidden;
  padding: 1.15rem 1.2rem;
  background: linear-gradient(120deg, #0B1B34 0%, #10233F 100%);
  box-shadow: 0 10px 28px rgba(8, 16, 32, 0.28);
  margin-bottom: 0.25rem;
  transition: transform var(--shk-duration-fast) ease;
}

.sp-promo-banner:hover { transform: translateY(-2px); }

.sp-promo-banner-bg,
.sp-promo-banner-veil {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

/* رسم مخطط النمو + العملات (يمين الصورة = اليسار في RTL) */
.sp-promo-banner-bg {
  background-image: url('/images/store/affiliate-art.png');
  background-repeat: no-repeat;
  background-position: left center;
  background-size: auto 115%;
}

.sp-promo-banner-content {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.8rem;
}

.sp-promo-title {
  color: #fff;
  font-weight: 800;
  font-size: 0.98rem;
  margin-bottom: 0.2rem;
}

.sp-promo-sub {
  color: #C9CDD6;
  font-size: 0.8rem;
  line-height: 1.6;
  max-width: 220px;
}

.sp-promo-sub .text-accent { color: #F0CE88; }

.sp-promo-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin-top: 0.75rem;
  padding: 0.5rem 0.9rem;
  border-radius: var(--shk-radius-sm);
  background: linear-gradient(120deg, #E7B45E 0%, #D9A146 100%);
  color: var(--shk-color-navy-900);
  font-size: 0.8rem;
  font-weight: 700;
  box-shadow: 0 6px 16px rgba(201, 150, 63, 0.4);
}

.sp-promo-coin {
  display: flex;
  align-items: center;
  justify-content: center;
}

/* ═══════════════════════════════════════════════════════════
   شبكة المنتجات
   ═══════════════════════════════════════════════════════════ */
.store-products-grid {
  margin: -12px;
}

.store-products-grid > .v-col {
  padding: 12px !important;
}

/* تقييمات داخل الشبكة (تبويب التقييمات) */
.sp-row-item {
  padding: 0.85rem 0.5rem;
  border-bottom: 1px solid #F0EEE8;
}

.sp-row-item--alt { background: #FCFBF9; border-radius: var(--shk-radius-sm); }

.sp-row-main {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.sp-row-sub {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  margin-top: 0.4rem;
  color: var(--shk-color-slate-600);
}

.sp-stars { display: inline-flex; gap: 1px; }

/* ═══════════════════════════════════════════════════════════
   بانر الهدية الذهبي (أسفل الصفحة)
   ═══════════════════════════════════════════════════════════ */
.sp-gift-banner {
  position: relative;
  overflow: hidden;
  min-height: 130px;
  border-radius: var(--shk-radius-lg);
  box-shadow: var(--shk-shadow-md);
}

.sp-gift-banner-bg {
  position: absolute;
  inset: 0;
  background-position: center;
  background-size: cover;
}

.sp-gift-banner-veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(105deg, rgba(8, 6, 2, 0.72) 0%, rgba(8, 6, 2, 0.42) 60%, rgba(8, 6, 2, 0.28) 100%);
}

.sp-gift-banner-inner {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-block: 1.4rem;
}

.sp-gift-title {
  margin: 0;
  color: #F5E3B4;
  font-size: 1.5rem;
  font-weight: 800;
}

.sp-gift-sub {
  margin: 0.25rem 0 0;
  color: #D8C69A;
  font-size: 0.95rem;
}

.sp-gift-icon {
  filter: drop-shadow(0 6px 18px rgba(223, 170, 89, 0.5));
}

/* ─── أدوات عامة ─── */
.whitespace-pre-wrap { white-space: pre-wrap; }
.leading-relaxed { line-height: 1.625; }

/* استجابة للموبيل */
@media (max-width: 768px) {
  .store-cover-inner { min-height: 280px; }
  .store-badge { width: 96px; height: 96px; bottom: -44px; inset-inline-start: 1rem; }
  .store-badge-name { font-size: 0.8rem; }
  .store-badge-avatar { width: 82px; height: 82px; }
  .store-statlist { justify-content: center; gap: 1rem; }
  .sp-offers-banner-inner { padding-block: 1.2rem; }
  .sp-gift-banner-inner { padding-block: 1.1rem; }
}
</style>
