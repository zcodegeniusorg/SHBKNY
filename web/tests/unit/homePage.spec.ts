import { describe, expect, it, vi } from 'vitest'
import { createSSRApp, reactive } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createTestingPinia } from '@pinia/testing'

import { createTestVuetify } from '../helpers/vuetify'
import { baseComponents } from '../helpers/mount'
import BaseEmptyState from '../../app/components/base/BaseEmptyState.vue'
import BaseErrorState from '../../app/components/base/BaseErrorState.vue'
import BaseSkeleton from '../../app/components/base/BaseSkeleton.vue'
import BannerSlide from '../../app/components/feature/BannerSlide.vue'
import BannerSlideMedia from '../../app/components/feature/BannerSlideMedia.vue'
import BannerSlider from '../../app/components/feature/BannerSlider.vue'
import HomeBestSellers from '../../app/components/feature/HomeBestSellers.vue'
import HomeBrandsRow from '../../app/components/feature/HomeBrandsRow.vue'
import HomeCampaignsRow from '../../app/components/feature/HomeCampaignsRow.vue'
import HomeCategoryStrip from '../../app/components/feature/HomeCategoryStrip.vue'
import HomeCountdown from '../../app/components/feature/HomeCountdown.vue'
import HomeCtaCards from '../../app/components/feature/HomeCtaCards.vue'
import HomeDealsBanner from '../../app/components/feature/HomeDealsBanner.vue'
import HomeDealsSection from '../../app/components/feature/HomeDealsSection.vue'
import HomeFeatures from '../../app/components/feature/HomeFeatures.vue'
import HomeHero from '../../app/components/feature/HomeHero.vue'
import HomeInfluencersRow from '../../app/components/feature/HomeInfluencersRow.vue'
import HomeProductShelf from '../../app/components/feature/HomeProductShelf.vue'
import HomeStoresGrid from '../../app/components/feature/HomeStoresGrid.vue'
import HomeWideBanner from '../../app/components/feature/HomeWideBanner.vue'
import HorizontalScroller from '../../app/components/feature/HorizontalScroller.vue'
import ProductCard from '../../app/components/feature/ProductCard.vue'
import PromoStripBar from '../../app/components/feature/PromoStripBar.vue'
import SectionHeading from '../../app/components/feature/SectionHeading.vue'
import StoreCard from '../../app/components/feature/StoreCard.vue'
import HomePage from '../../app/pages/index.vue'
import type { HomeSection, HomeSectionType } from '../../app/types/home'

const { store } = vi.hoisted(() => ({ store: { current: null as unknown } }))

vi.mock('~/stores/home', () => ({ useHomeStore: () => store.current }))
vi.mock('~/stores/auth', () => ({ useAuthStore: () => ({ user: null }) }))
vi.mock('vue-router', () => ({ useRouter: () => ({ push: vi.fn() }), useRoute: () => ({ path: '/', fullPath: '/', query: {} }) }))

const components = {
  ...baseComponents,
  BaseEmptyState,
  BaseErrorState,
  BaseSkeleton,
  BannerSlide,
  BannerSlideMedia,
  BannerSlider,
  HomeBestSellers,
  HomeBrandsRow,
  HomeCampaignsRow,
  HomeCategoryStrip,
  HomeCountdown,
  HomeCtaCards,
  HomeDealsBanner,
  HomeDealsSection,
  HomeFeatures,
  HomeHero,
  HomeInfluencersRow,
  HomeProductShelf,
  HomeStoresGrid,
  HomeWideBanner,
  HorizontalScroller,
  ProductCard,
  PromoStripBar,
  SectionHeading,
  StoreCard,
  NuxtLink: { props: ['to'], template: '<a :href="to"><slot /></a>' },
}

function section(type: HomeSectionType, slug: string, title: string, items: HomeSection['items']): HomeSection {
  return { slug, title, type, order: 1, is_visible: true, content: null, items }
}

function product(id: number, name: string) {
  return {
    type: 'product' as const,
    order: id,
    product: {
      id,
      public_id: `PRD${id}`,
      slug: `p-${id}`,
      name,
      price: 20,
      stock: 3,
      main_image: null,
      store: { id: 1, name: 'متجر تجريبي', slug: 'test-store' },
    },
  }
}

function storeItem(id: number, name: string) {
  return {
    type: 'store' as const,
    order: id,
    store: { id, slug: `store-${id}`, name, description: null },
  }
}

function banner(id: number, name: string) {
  return {
    id,
    store_id: null,
    name_ar: name,
    name_en: null,
    image_desktop: `/banners/${id}.png`,
    image_mobile: null,
    link: '/products',
    is_active: true,
    sort_order: id,
  }
}

async function renderPage(overrides: Partial<Record<string, unknown>> = {}) {
  store.current = reactive({
    sections: [] as HomeSection[],
    banners: [] as ReturnType<typeof banner>[],
    brands: [],
    promoStrips: [],
    ...overrides,
  })

  const app = createSSRApp(HomePage)
  app.use(createTestVuetify('ar'))
  // Pinia is needed by `usePublicSettings` (page, hero) and by the self-fetching rows.
  app.use(createTestingPinia({ createSpy: vi.fn }))
  Object.entries(components).forEach(([name, component]) => app.component(name, component as never))

  return renderToString(app)
}

const fullSections: HomeSection[] = [
  section('categories', 'cats', 'تسوّق حسب التصنيف', [
    { type: 'category', order: 1, category: { id: 1, slug: 'electronics', name: 'إلكترونيات', icon: null } },
  ]),
  section('offers', 'offers', 'عروض اليوم', [product(1, 'سماعة'), product(2, 'ساعة')]),
  section('best_sellers', 'best', 'الأكثر مبيعًا', [product(3, 'منتج رائج')]),
  section('featured_stores', 'stores', 'متاجر موثوقة', [storeItem(1, 'متجر الرياض')]),
  section('new_products', 'new', 'وصل حديثًا', [product(4, 'وصل حديثًا')]),
  section('recommended', 'rec', 'مختارات لك', [product(5, 'مختارة')]),
  section('features', 'feat', 'مميزات شبكني', [
    { type: 'custom', order: 1, custom: { icon: 'mdi-truck', title: 'توصيل سريع', text: 'خلال 24 ساعة' } },
  ]),
]

describe('home page (SSR smoke)', () => {
  it('renders every redesigned section in the approved order', async () => {
    const html = await renderPage({
      sections: fullSections,
      banners: [banner(1, 'البانر الرئيسي'), banner(2, 'جانبي ١'), banner(3, 'جانبي ٢'), banner(4, 'بانر عريض')],
    })

    /* الترتيب الحالي في `pages/index.vue`:
       الهيرو ← التصنيفات ← بطاقتا الدعوة ← المسوّقون ← المتاجر ← عروض اليوم ← الأكثر مبيعًا
       ← البانر العريض ← مختارات لك ← المزايا ← بانر عروض اليوم. */
    const order = [
      'home-hero',
      'home-cat-strip',
      'cta-grid',
      'influencers-row',
      'stores-row',
      'سماعة',
      'best-list',
      'home-wide-banner',
      'مختارة',
      'features-row',
      'deals-banner',
    ]

    let cursor = -1
    for (const className of order) {
      const index = html.indexOf(className)
      expect(index, `missing ${className}`).toBeGreaterThan(-1)
      expect(index, `${className} is out of order`).toBeGreaterThan(cursor)
      cursor = index
    }

    expect(html).toContain('مختارات لك')
    expect(html).not.toContain('WELCOME50')
  })

  it('feeds the banners after the first one to the wide banner and hides it when only the hero banner exists', async () => {
    const withBanners = await renderPage({
      sections: fullSections,
      banners: [banner(1, 'بانر الهيرو'), banner(2, 'بانر ثانٍ'), banner(3, 'بانر ثالث')],
    })
    expect(withBanners).toContain('home-wide-banner')
    expect(withBanners).toContain('بانر ثانٍ')
    expect(withBanners).not.toContain('بانر الهيرو')

    const withoutBanner = await renderPage({ sections: fullSections, banners: [banner(1, 'بانر الهيرو')] })
    expect(withoutBanner).not.toContain('home-wide-banner')
  })

  it('does not repeat a section that already has a dedicated component', async () => {
    const html = await renderPage({ sections: fullSections, banners: [] })

    /* عدد العناصر التي تحمل الصنف كاملًا (لا كجزء من اسم صنف آخر). */
    const count = (token: string) =>
      [...html.matchAll(/class="([^"]*)"/g)].filter((match) => match[1]!.split(/\s+/).includes(token)).length

    expect(count('stores-row')).toBe(1)
    expect(count('best-item')).toBe(1)
    expect(count('home-cat-item')).toBe(2) // بلاطة «كل الأقسام» + التصنيف
    expect(count('features-row')).toBe(1)
    expect(count('cta-grid')).toBe(1)
    expect(count('deals-banner')).toBe(1)
  })

  it('falls back to popular products for the best sellers list', async () => {
    const html = await renderPage({
      sections: [section('popular_products', 'popular', 'الأكثر بحثًا', [product(9, 'منتج شائع')])],
      banners: [],
    })

    expect(html).toContain('best-list')
    expect(html).toContain('منتج شائع')
  })

  it('wraps every content section in the shared home box and sizes product cards alike', async () => {
    const html = await renderPage({
      sections: fullSections,
      banners: [banner(1, 'البانر الرئيسي'), banner(4, 'بانر عريض')],
    })

    /* B1: كل قسم محتوى داخل `.home-box`، وبطاقات المنتجات كلها `.home-box-item`. */
    const boxes = (html.match(/class="home-box"/g) ?? []).length
    const offers = new RegExp(`${'عروض اليوم'}[\\s\\S]*?home-box-item`).test(html)

    expect(boxes).toBeGreaterThanOrEqual(4)
    expect(offers).toBe(true)
    expect(html).not.toContain('product-item')
    expect(html).not.toContain('shk-scroller-item')
  })

  it('shows the empty state when the home payload has no sections', async () => {
    const html = await renderPage({ sections: [], banners: [] })

    expect(html).toContain('لا توجد أقسام بعد')
  })

  it('keeps the hero and shows only the all-categories tile when there are no categories', async () => {
    const html = await renderPage({ sections: [], banners: [] })

    expect(html).toContain('home-hero')
    expect(html).toContain('hero-title')
    expect(html).toContain('home-cat-strip')
    expect(html).toContain('كل الأقسام')
    expect(html).not.toContain('إلكترونيات')
  })

  it('never covers the page with a loading overlay when arriving through navigation', async () => {
    /* The `useNuxtApp` stub reports `isHydrating: false`, i.e. a client-side navigation,
       which must never show the full-page overlay. */
    const html = await renderPage({ sections: [], banners: [] })

    expect(html).not.toContain('shk-page-overlay')
  })
})
