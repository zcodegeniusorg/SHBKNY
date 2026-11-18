import type { ApiEnvelope } from '~/types/auth'
import type { PaginationMeta } from '~/types/account'
import type { InfluencerCardRef } from '~/types/influencer'

export interface ProductStoreBrief {
  public_id: string
  id: number
  name: string
  slug: string
}

export interface ProductBrandBrief {
  id: number
  name: string
  slug: string | null
}

export interface ProductCategoryBrief {
  id: number
  name: string
  slug: string
}

export interface ProductImage {
  id: number
  path: string | null
  order: number
  is_main: boolean
  variant_id: number | null
}

export interface ProductVideo {
  id: number
  url: string
  thumbnail: string | null
  order: number
}

export interface ProductVariant {
  id: number
  attributes: Record<string, string> | null
  sku: string | null
  barcode: string | null
  price: string
  price_minor: number
  price_prev: string | null
  price_prev_minor: number | null
  discount_percent: number
  stock: number
  stock_alert: number
  image: string | null
  is_active: boolean
  has_stock: boolean
}

export interface ProductDimensions {
  length_cm: number | null
  width_cm: number | null
  height_cm: number | null
}

export interface Product {
  public_id: string
  id: number
  name: string
  slug: string
  description: string | null
  short_description: string | null
  full_description: string | null
  main_image: string | null
  sku: string | null
  barcode: string | null
  price: string
  price_minor: number
  price_prev: string | null
  price_prev_minor: number | null
  discount_percent: number
  currency: string
  rating?: number | null
  reviews_count?: number | null
  stock: number
  available_stock: number
  stock_alert: number
  weight_grams: number | null
  dimensions: ProductDimensions
  warranty: string | null
  lead_time_days: number
  shipping_info: Record<string, unknown> | null
  seo: Record<string, unknown> | null
  status: string
  store?: ProductStoreBrief | null
  brand?: ProductBrandBrief | null
  brand_id: number | null
  category_id: number | null
  category?: ProductCategoryBrief | null
  categories?: ProductCategoryBrief[]
  variants?: ProductVariant[]
  images?: ProductImage[]
  videos?: ProductVideo[]
  /**
   * منظّمو المنتج من `ProductResource::promoters`.
   *
   * كان معرّفاً بثلاثة حقول فقط بينما الخادم يرسل تسعة ⇒ `InfluencerCard`
   * كان سيعرض «0 متابع» و«—» لمنظّم أرقامه واضحة. النوع يطابق الـResource
   * الآن عبر `InfluencerCardRef` الموحّد.
   */
  promoters?: InfluencerCardRef[]
  is_verified: boolean
  created_at: string | null
  updated_at: string | null
}

export type ProductEnvelope = ApiEnvelope<Product>
export type ProductListEnvelope = ApiEnvelope<Product[]>
export type RelatedProductEnvelope = ApiEnvelope<Product[]>

export interface PaginatedProductEnvelope {
  data: Product[]
  meta: { pagination: PaginationMeta }
  errors: unknown[]
}