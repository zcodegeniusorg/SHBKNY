import type { HomeBanner, HomeBrand, HomePromoStrip } from '~/types/home'
import type { InfluencerCardRef } from '~/types/influencer'
import type { Product } from '~/types/products'

export type StoreStatus = 'pending' | 'active' | 'suspended' | 'rejected'

export interface MerchantStore {
  id: number
  name: string
  slug: string
  description: string | null
  full_description: string | null
  logo_path: string | null
  cover_path: string | null
  logo_url: string | null
  cover_url: string | null
  country: string | null
  region: string | null
  contact_email: string | null
  contact_phone: string | null
  whatsapp: string | null
  socials: Record<string, string> | null
  business_hours: Record<string, string> | null
  shipping_policy: string | null
  return_policy: string | null
  replacement_policy: string | null
  warranty_policy: string | null
  status: StoreStatus
  products_count?: number
  orders_count?: number
  reviews_count?: number
  max_discount_percent?: number
  affiliate_commission_percent?: number
  rating?: number | null
  is_verified?: boolean
  is_followed?: boolean
  followers_count?: number
  badges?: Array<{ badge: string; type: 'performance' | 'advertising'; label: string | null }>
  owner?: {
    id: number
    name: string
  }
  moderation_note: string | null
  created_at: string
  updated_at: string
}

export interface StoreCardData {
  id: number
  name: string
  slug: string
  description: string | null
  logo_path: string | null
  cover_path: string | null
  logo_url: string | null
  cover_url: string | null
  country?: string | null
  region?: string | null
  products_count?: number | null
  followers_count?: number | null
  rating?: number | null
  promoters?: InfluencerCardRef[]
}

export interface StoreApplicationPayload {
  name: string
  slug: string
  description?: string | null
  full_description?: string | null
  country?: string | null
  region?: string | null
  contact_email?: string | null
  contact_phone?: string | null
  whatsapp?: string | null
  commercial_registration?: string | null
  logo?: File | null
}

export interface UpdateStorePayload {
  name?: string
  slug?: string
  description?: string | null
  full_description?: string | null
  country?: string | null
  region?: string | null
  contact_email?: string | null
  contact_phone?: string | null
  whatsapp?: string | null
  shipping_policy?: string | null
  return_policy?: string | null
  replacement_policy?: string | null
  warranty_policy?: string | null
  logo?: File | null
  logo_remove?: boolean
}

export interface StoreDetail extends MerchantStore {
  public_id?: string
  followers_count?: number
  is_followed?: boolean
  categories?: Array<{ id: number; name: string; slug: string }>
  badges?: Array<{ badge: string; type: 'performance' | 'advertising'; label: string | null }>
  banners?: HomeBanner[]
  /** شرائط ترويج المتجر النشطة في نافذتها الزمنية (لا تشمل شرائط المنصة). */
  promo_strips?: HomePromoStrip[]
  brands?: HomeBrand[]
  /** أقسام المتجر الظاهرة فقط، مرتبة (StoreSectionService::sectionsFor). */
  sections?: Array<{ type: string; title: string; products: Product[] }>
}
