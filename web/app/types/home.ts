import type { ApiErrorBody } from '~/types/auth'
import type { InfluencerCardRef } from '~/types/influencer'

export type HomeSectionType =
  | 'categories'
  | 'featured_stores'
  | 'popular_products'
  | 'new_products'
  | 'best_sellers'
  | 'recommended'
  | 'offers'
  | 'features'
  | 'services'

export type HomeItemType = 'product' | 'store' | 'category' | 'custom'

/**
 * مرجع المنتج في أقسام الرئيسية — `HomeService::product()`.
 *
 * كان سبعة حقول فقط بينما الخادم يرسل خمسة عشر ⇒ `productFromHomeItem` في
 * `utils/home-items.ts` صار يبني `Product` من `undefined` في `price_minor`
 * و`discount_percent`، فالسعر والخصم على الرئيسية يعتمدان على `price`
 * وحده. الحقول هنا تطابق الـService الآن.
 */
export interface HomeProductRef {
  id: number
  public_id: string
  slug: string
  name: string
  price: number
  price_minor: number
  price_prev: string | null
  price_prev_minor: number | null
  discount_percent: number
  currency: string
  stock: number
  main_image: string | null
  store: { id: number; name: string; slug: string } | null
  sold_count?: number | null
  views_count?: number | null
  promoters?: InfluencerCardRef[]
  /** تركيبات مختصرة لـ«إضافة سريعة» من البطاقة (نفس عقدة الـ API). */
  variants?: Array<{ id: number; is_active: boolean; stock: number; price_minor: number; has_stock: boolean }> | null
}

export interface HomeStoreRef {
  id: number
  slug: string
  name: string
  description: string | null
  country: string | null
  region: string | null
  products_count: number | null
  followers_count: number | null
  logo_path: string | null
  cover_path: string | null
  logo_url: string | null
  cover_url: string | null
}

export interface HomeCategoryRef {
  id: number
  slug: string
  name: string
  icon: string | null
  image_url?: string | null
}

export interface HomeCustomItemContent {
  icon?: string
  title?: string
  text?: string
  /** رابط CTA داخل البطاقة (صفحة الخدمات مثلًا). */
  cta_label?: string
  link?: string
}

export interface HomeItem {
  type: HomeItemType
  order: number
  product?: HomeProductRef
  store?: HomeStoreRef
  category?: HomeCategoryRef
  custom?: HomeCustomItemContent
}

export interface HomeSection {
  slug: string
  title: string
  type: HomeSectionType
  order: number
  is_visible: boolean
  content: Record<string, unknown> | null
  items: HomeItem[]
}

export interface HomeBanner {
  id: number
  store_id: number | null
  name_ar: string
  name_en: string | null
  image_desktop: string | null
  image_mobile: string | null
  link: string | null
  is_active: boolean
  sort_order: number
}

export interface HomeBrand {
  id: number
  store_id: number | null
  name: string
  slug: string
  logo_url: string | null
  is_active: boolean
}

export interface HomePromoStrip {
  id: number
  store_id: number | null
  text_ar: string
  text_en: string | null
  icon: string | null
  link: string | null
  is_active: boolean
  sort_order: number
  starts_at: string | null
  ends_at: string | null
  created_at: string | null
  updated_at: string | null
}

/** ميزة من قسم `features` في الصفحة الرئيسية. */
export interface HomeFeature {
  key?: string
  icon: string
  title: string
  text?: string
}

/** بانر جانبي في الـHero: إمّا صورة بانر من API أو بطاقة ترويجية ثابتة. */
export interface HomeHeroTile {
  key: string
  title: string
  text?: string
  icon: string
  link?: string | null
  image?: string | null
}

export interface HomeEnvelope {
  data: HomeSection[]
  meta: {
    banners?: HomeBanner[]
    brands?: HomeBrand[]
    promo_strips?: HomePromoStrip[]
  }
  errors: ApiErrorBody[]
}
