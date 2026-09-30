import type { ApiErrorBody } from '~/types/auth'

export type HomeSectionType =
  | 'categories'
  | 'featured_stores'
  | 'popular_products'
  | 'new_products'
  | 'best_sellers'
  | 'recommended'
  | 'offers'
  | 'features'

export type HomeItemType = 'product' | 'store' | 'category' | 'custom'

export interface HomeProductRef {
  id: number
  public_id: string
  slug: string
  name: string
  price: number
  stock: number
  main_image: string | null
  store: { id: number; name: string; slug: string } | null
}

export interface HomeStoreRef {
  id: number
  slug: string
  name: string
  description: string | null
  country: string | null
  region: string | null
  products_count: number | null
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
