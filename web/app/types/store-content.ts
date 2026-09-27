export interface StoreBanner {
  id: number
  store_id: number | null
  name_ar: string
  name_en: string | null
  image_desktop: string | null
  image_mobile: string | null
  link: string | null
  is_active: boolean
  sort_order: number
  created_at?: string
  updated_at?: string
}

export interface StoreBannerPayload {
  name_ar: string
  name_en?: string
  image_desktop?: File | null
  image_mobile?: File | null
  link?: string
  is_active: boolean
  sort_order?: number
}

export interface StoreBrand {
  id: number
  store_id: number | null
  name: string
  slug: string
  logo_url: string | null
  logo_path?: string | null
  category_id: number | null
  category?: { id: number; name: string; slug: string } | null
  is_active: boolean
}

export interface StoreBrandPayload {
  name: string
  logo?: File | null
  category_id?: number | null
  is_active: boolean
}

export interface PromoStrip {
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
  created_at?: string | null
  updated_at?: string | null
}

export interface PromoStripPayload {
  text_ar: string
  text_en?: string | null
  icon?: string | null
  link?: string | null
  is_active?: boolean
  sort_order?: number
  starts_at?: string | null
  ends_at?: string | null
}