<template>
  <div class="shk-home">
    <!-- لودنج يغطي الصفحة بالكامل حتى يصل ردّ الـAPI وتظهر البانرات -->
    <LoadingOverlay :loading="showBannerLoader" label="جارٍ تحميل الصفحة الرئيسية…" />

    <!-- ══ 1) شريط الإعلانات المتحرك ══ -->
    <PromoStripBar :strips="homeStore.promoStrips" />

    <!-- ══ 2) البانر الرئيسي ══ -->
    <HomeHero
      :banners="homeStore.banners"
      :banner="heroBanner"
      :tiles="heroTiles"
      :categories="heroCategories"
      :can-become-merchant="canBecomeMerchant"
    />

    <!-- ══ 3) شريط التصنيفات ══ -->
    <div class="shk-page home-cat-strip-wrap">
      <HomeCategoryStrip
        :categories="quickCategories"
        :title="categoriesTitle"
        :subtitle="categoriesSubtitle"
      />
    </div>

    <!-- ══ 4) بطاقتا الدعوة ══ -->
    <HomeCtaCards />

    <!-- ══ 5) المسوّقون النشطون ══ -->
    <HomeInfluencersRow />

    <!-- ══ 6) المتاجر الموثوقة ══ -->
    <HomeStoresGrid
      v-if="featuredStores.length"
      :stores="featuredStores"
      :title="featuredStoresTitle"
      :subtitle="sectionSubtitleOf(featuredStoresSection)"
      :to="sectionMoreLink('featured_stores')"
    />

    <!-- ══ 7) الأقسام الديناميكية (من /api/v1/home) ══ -->
    <section v-if="pending && !sections.length" class="section-block shk-page">
      <div v-for="n in 3" :key="n" class="section-block">
        <BaseSkeleton type="list" :lines="1" />
        <div class="d-flex flex-wrap gap-3">
          <BaseSkeleton v-for="m in 4" :key="m" type="card" class="skeleton-item" />
        </div>
      </div>
    </section>

    <section v-else-if="error" class="section-block shk-page">
      <BaseErrorState
        :code="errorCode"
        :title="'تعذّر تحميل الصفحة الرئيسية'"
        :description="errorMessage"
        @retry="refresh"
      />
    </section>

    <section v-else-if="!sections.length" class="section-block shk-page">
      <BaseEmptyState
        icon="mdi-view-dashboard-outline"
        title="لا توجد أقسام بعد"
        text="ستظهر أقسام الصفحة الرئيسية هنا بمجرد إعدادها من لوحة الإدارة."
      />
    </section>

    <template v-else>
      <!-- عروض اليوم: رف منتجات -->
      <HomeDealsSection
        v-if="dealsProducts.length"
        :products="dealsProducts"
        :title="dealsTitle"
        :subtitle="dealsSubtitle"
        :to="sectionMoreLink('offers')"
      />

      <!-- الأكثر مبيعًا -->
      <HomeBestSellers
        v-if="bestSellersSection"
        :products="bestSellersProducts"
        :title="bestSellersTitle"
        :subtitle="sectionSubtitleOf(bestSellersSection)"
        :to="sectionMoreLink(bestSellersSection?.type ?? 'best_sellers')"
      />

      <!-- الحملات التسويقية (فرص المشاهير) -->
      <HomeCampaignsRow />

      <!-- بانر عريض بين الأقسام -->
      <HomeWideBanner :banners="wideBanners" :height="wideBannerHeight" />

      <!-- وصل حديثًا -->
      <HomeProductShelf
        v-if="newArrivalsProducts.length"
        :products="newArrivalsProducts"
        title="وصل حديثًا"
        :subtitle="newArrivalsSubtitle"
        to="/products?sort=newest"
        badge="جديد"
        badge-tone="accent"
      />

      <!-- مختارات المنصة -->
      <HomeProductShelf
        v-if="selectionsProducts.length"
        :products="selectionsProducts"
        :title="selectionsTitle"
        :subtitle="selectionsSubtitle"
        :to="selectionsMoreLink"
      />

      <!-- العلامات التجارية -->
      <HomeBrandsRow :brands="homeStore.brands" />

      <!-- أي أقسام لم تأخذ مكوّنًا مخصّصًا -->
      <HomeSectionBox
        v-for="section in fallbackSections"
        :key="section.slug"
        :title="section.title"
        :subtitle="sectionSubtitle(section)"
        :to="sectionMoreLink(section.type)"
        label="عرض المزيد"
      >
        <HorizontalScroller>
          <div
            v-for="(product, index) in productListFromSection(section)"
            :key="product.public_id || product.id"
            class="home-box-item"
            data-aos="zoom-in"
            :data-aos-delay="index * 100"
          >
            <ProductCard :product="product" />
          </div>
        </HorizontalScroller>
      </HomeSectionBox>
    </template>

    <!-- ══ 8) شريط المزايا ══ -->
    <HomeFeatures
      v-if="features.length"
      :features="features"
      :title="featuresTitle"
      :subtitle="featuresSubtitle"
    />

    <!-- ══ 9) بانر عروض اليوم ══ -->
    <HomeDealsBanner :title="dealsTitle" :subtitle="dealsSubtitle" :image="dealsBannerImage" />
  </div>
</template>

<script setup lang="ts">
import type { HomeFeature, HomeHeroTile, HomeSection, HomeSectionType } from '~/types/home'
import { useDisplay } from 'vuetify'
import { mapFetchError } from '~/utils/http'
import { useHomeStore } from '~/stores/home'
import { useAuthStore } from '~/stores/auth'
import { absoluteUrl, ldOrganization, ldWebSite } from '~/utils/seo'
import { isAdminRole } from '~/utils/admin-access'
import { excludeSections, findSection, productListFromSection, REDESIGNED_SECTION_TYPES } from '~/utils/home-items'

const DEFAULT_SUBTITLES: Partial<Record<HomeSectionType, string>> = {
  categories: 'كل تصنيفات التسوّق في مكان واحد',
  featured_stores: 'متاجر موثوقة ومقيّمة من مجتمع شبكني',
  popular_products: 'الأكثر بحثًا هذا الأسبوع',
  offers: 'خصومات محدودة بوقت — بادر بالشراء',
  new_products: 'أحدث المنتجات على المنصة',
  best_sellers: 'اختارها عملاؤنا أكثر من غيرها',
  recommended: 'اختيارات بناءً على اهتماماتك',
  features: 'مزايا تجعل تجربة تسوّقك أذكى وأسهل',
}

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl

const authStore = useAuthStore()
const canBecomeMerchant = computed(
  () => !authStore.user || (!isAdminRole(authStore.user.role) && authStore.user.role !== 'store'),
)

useSeoMeta({
  title: 'شبكني — SHBKNY',
  description: 'منصة شبكني — كل ما تحتاجه من متاجر موثوقة في مكان واحد: وصل، ادفع بأمان، قيّم تجربتك، واكسب النقاط مع كل عملية شراء.',
  ogTitle: 'شبكني — SHBKNY',
  ogDescription: 'تسوّق من المتاجر الموثوقة في الكويت والمنطقة بثقة وأمان.',
  ogType: 'website',
})

useHead({
  link: () => [{ rel: 'canonical', href: absoluteUrl('/', siteUrl) }],
  script: () => [
    { type: 'application/ld+json', innerHTML: JSON.stringify([ldOrganization(siteUrl), ldWebSite(siteUrl)]), key: 'ld-schema' },
  ],
})

const homeStore = useHomeStore()
const { pending, error, refresh } = await useAsyncData('home', () => homeStore.fetchHome(), { lazy: true })

/**
 * اللودنج للزيارة الأولى (تحميل الصفحة) فقط، ولا يظهر أبدًا أثناء التنقل بين الصفحات.
 * يُلتقط كقيمة عادية وقت الإعداد لأن `isHydrating` يصبح `false` بعد انتهاء الترطيب.
 */
const isFirstVisit = useNuxtApp().isHydrating ?? false

/** البانرات تصل مع `/api/v1/home` في `meta.banners`، والمكوّن يعرض نفسه فقط بعد تجاوز عتبة التأخير. */
const showBannerLoader = computed(() => isFirstVisit && (pending.value || homeStore.loading))

const sections = computed(() => homeStore.sections)

/* ─── أقسام الـRedesign المخصّصة (كل قسم يُعرض بمكونه الخاص) ─── */
const dealsSection = computed(() => findSection(sections.value, 'offers'))
const bestSellersSection = computed(() => findSection(sections.value, 'best_sellers', 'popular_products'))
const featuredStoresSection = computed(() => findSection(sections.value, 'featured_stores'))
const newArrivalsSection = computed(() => findSection(sections.value, 'new_products'))
const selectionsSection = computed(() => findSection(sections.value, 'recommended'))
const featuresSection = computed(() => findSection(sections.value, 'features'))

const dealsProducts = computed(() => productListFromSection(dealsSection.value))
const bestSellersProducts = computed(() => productListFromSection(bestSellersSection.value))
const newArrivalsProducts = computed(() => productListFromSection(newArrivalsSection.value))
const selectionsProducts = computed(() => productListFromSection(selectionsSection.value))

/** يحوّل عناصر `features` إلى شكل المكوّن (يتجاهل العناصر بلا عنوان). */
const features = computed<HomeFeature[]>(() =>
  (featuresSection.value?.items ?? [])
    .map((item, index) => ({
      key: `feature-${index}`,
      icon: item.custom?.icon ?? 'mdi-heart-outline',
      title: item.custom?.title?.trim() ?? '',
      text: item.custom?.text?.trim() || undefined,
    }))
    .filter((feature) => feature.title !== ''),
)

/** مرجع المتجر في الـHome يفي بـ`MerchantStore` بعد A3 (logo_path/cover_path). */
const featuredStores = computed(() =>
  (featuredStoresSection.value?.items ?? [])
    .map((item) => item.store)
    .filter((store): store is NonNullable<typeof store> => Boolean(store?.slug)),
)

// نصوص بانر العروض: عنوان القسم من `/home` أولًا، ثم الإعدادات العامة
// المُدارة من «الصور والهوية»، ثم الافتراضي الثابت.
const publicSettings = usePublicSettings()
const dealsTitle = computed(
  () => dealsSection.value?.title?.trim() || publicSettings.str('site.deals_title') || 'عروض اليوم',
)
const dealsSubtitle = computed(
  () => sectionSubtitleOf(dealsSection.value) || publicSettings.str('site.deals_subtitle') || 'تخفيضات حصرية لفترة محدودة',
)
const dealsBannerImage = computed(() => publicSettings.str('site.deals_banner_url'))
const bestSellersTitle = computed(() => bestSellersSection.value?.title?.trim() || 'الأكثر مبيعًا')
const featuredStoresTitle = computed(() => featuredStoresSection.value?.title?.trim() || 'المتاجر الموثوقة')
const newArrivalsSubtitle = computed(() => sectionSubtitleOf(newArrivalsSection.value) || 'أحدث المنتجات على المنصة')
const selectionsTitle = computed(() => selectionsSection.value?.title?.trim() || 'مختارات لك')
const selectionsSubtitle = computed(() => sectionSubtitleOf(selectionsSection.value) || 'اختيارات بناءً على اهتماماتك')
const selectionsMoreLink = computed(() => sectionMoreLink('recommended') ?? '/products')
const featuresTitle = computed(() => featuresSection.value?.title?.trim() || 'مميزات شبكني')
const featuresSubtitle = computed(() => sectionSubtitleOf(featuresSection.value) || 'مزايا تجعل تجربة تسوّقك أذكى وأسهل')

/** البانر الأول هو السلايدر الرئيسي، وما بعده يُعرض في البانرين الجانبيين. */
const heroBanner = computed(() => homeStore.banners[0] ?? null)

const HERO_CATEGORY_LIMIT = 8
const QUICK_CATEGORY_LIMIT = 9

const categoriesSection = computed(() => sections.value.find((section) => section.type === 'categories'))

const allCategories = computed(() =>
  (categoriesSection.value?.items ?? [])
    .map((item) => item.category)
    .filter((category): category is NonNullable<typeof category> => Boolean(category?.slug)),
)

const heroCategories = computed(() => allCategories.value.slice(0, HERO_CATEGORY_LIMIT))
const quickCategories = computed(() => allCategories.value.slice(0, QUICK_CATEGORY_LIMIT))
const categoriesTitle = computed(() => categoriesSection.value?.title?.trim() || 'تسوّق حسب التصنيف')
const categoriesSubtitle = computed(() => {
  const section = categoriesSection.value

  return section ? sectionSubtitle(section) : ''
})

/** البانر الرابع: البانرات 1–3 للـHero، والرابع شريط عريض بين الأقسام. */
const wideBanners = computed(() => homeStore.banners.slice(1))

/** الأقسام التي لم تستهلكها مكوّنات الـRedesign (أنواع جديدة يضبطها الأدمن). */
const fallbackSections = computed(() =>
  excludeSections(sections.value, REDESIGNED_SECTION_TYPES).filter((section) => section.items.length > 0),
)

const FALLBACK_TILES: HomeHeroTile[] = [
  {
    key: 'fallback-shipping',
    title: 'توصيل مجاني للطلبات فوق 500 د.ك',
    text: 'توصيل سريع إلى باب منزلك خلال أقرب وقت.',
    icon: 'mdi-truck-fast-outline',
  },
  {
    key: 'fallback-points',
    title: 'اكسب نقاط SHBKNY مع كل عملية شراء',
    text: 'استبدل نقاطك بخصومات وهدايا من متاجرك المفضلة.',
    icon: 'mdi-hand-coin',
  },
]

const heroTiles = computed<HomeHeroTile[]>(() => {
  const fromBanners: HomeHeroTile[] = homeStore.banners.slice(1, 3).map((banner) => ({
    key: `banner-${banner.id}`,
    title: banner.name_ar,
    icon: 'mdi-bullhorn-outline',
    link: banner.link,
    image: banner.image_desktop ?? banner.image_mobile,
  }))

  return [...fromBanners, ...FALLBACK_TILES].slice(0, 2)
})

const errorCode = computed(() => (error.value ? mapFetchError(error.value).code : ''))
const errorMessage = computed(() => (error.value ? mapFetchError(error.value).message : ''))

/** ارتفاع البانر العريض حسب حجم الشاشة. */
const { width: viewportWidth } = useDisplay()

const wideBannerHeight = computed(() => {
  const width = viewportWidth.value

  return width >= 1280 ? 200 : width >= 768 ? 160 : 120
})

function sectionSubtitle(section: HomeSection): string {
  const contentSubtitle = section.content?.subtitle
  if (typeof contentSubtitle === 'string' && contentSubtitle.trim()) {
    return contentSubtitle
  }
  return DEFAULT_SUBTITLES[section.type] ?? ''
}

function sectionSubtitleOf(section: HomeSection | undefined): string | undefined {
  return section ? sectionSubtitle(section) : undefined
}

const SECTION_MORE_LINKS: Partial<Record<HomeSectionType, string>> = {
  categories: '/categories',
  featured_stores: '/stores',
  popular_products: '/products',
  offers: '/products?sort=offers',
  new_products: '/offers',
  best_sellers: '/best-sellers',
  recommended: '/products',
}

function sectionMoreLink(type: HomeSectionType): string | undefined {
  return SECTION_MORE_LINKS[type]
}
</script>

<style scoped>
/* ─── General sections ─── */
.shk-home {
  background: var(--shk-color-background);
}

.section-block {
  padding-top: 1rem;
  padding-bottom: 1rem;
}

.section-block > *:first-child {
  animation: shp-category-rise 0.5s var(--shk-ease-out) forwards;
}

.section-block > *:nth-child(2) {
  animation: shp-category-rise 0.5s var(--shk-ease-out) 0.08s forwards;
}

.section-block > *:nth-child(3) {
  animation: shp-category-rise 0.5s var(--shk-ease-out) 0.16s forwards;
}

@keyframes shp-category-rise {
  from { transform: translateY(24px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

.skeleton-item { flex: 1 1 200px; }

/* شريط التصنيفات أعلى قليلاً من سائر الأقسام ليشمّر بعد الـHero مباشرة. */
.home-cat-strip-wrap { padding-top: 1.1rem; padding-bottom: 0.4rem; }
</style>
