import type { Product, ProductVariant } from '~/types/products'
import type { InfluencerCardRef } from '~/types/influencer'

/**
 * يبني كائن منتج كاملًا من الاستجابة المبسّطة لمرجع منتج من قوائم
 * الصفحة الرئيسية/التصنيفات (قد تفتقر للـ public_id والصورة) — كي تُعرض
 * داخل `ProductCard` بلاشكالات نفس العقد.
 */
export function productFromBrief(input: {
  id: number
  slug: string
  name: string
  price: number | string
  price_minor?: number
  price_prev?: string | null
  price_prev_minor?: number | null
  discount_percent?: number
  stock: number
  store?: { id: number; name: string; slug: string; public_id?: string } | null
  public_id?: string
  main_image?: string | null
  currency?: string
  created_at?: string | null
  promoters?: InfluencerCardRef[] | null
  /** تركيبات مختصرة من الموارد العامة (إضافة سريعة من البطاقة). */
  variants?: Array<{ id: number; is_active: boolean; stock: number; price_minor: number; has_stock: boolean }> | null
}): Product {
  return {
    public_id: input.public_id ?? '',
    id: input.id,
    name: input.name,
    slug: input.slug,
    description: null,
    short_description: null,
    full_description: null,
    main_image: input.main_image ?? null,
    sku: null,
    barcode: null,
    price: String(input.price),
    price_minor: input.price_minor ?? 0,
    price_prev: input.price_prev ?? null,
    price_prev_minor: input.price_prev_minor ?? null,
    discount_percent: input.discount_percent ?? 0,
    currency: input.currency ?? 'KWD',
    stock: input.stock,
    available_stock: input.stock,
    stock_alert: 0,
    weight_grams: null,
    dimensions: { length_cm: null, width_cm: null, height_cm: null },
    warranty: null,
    lead_time_days: 1,
    shipping_info: null,
    seo: null,
    status: 'active',
    store: input.store
      ? { public_id: input.store.public_id ?? '', id: input.store.id, name: input.store.name, slug: input.store.slug }
      : null,
    brand: null,
    brand_id: null,
    category_id: null,
    category: null,
    categories: [],
    // العقدتان متوافقتان (عقدة ProductVariant هي فرعية من عقدة resource الممتدّة).
    variants: (input.variants ?? []) as ProductVariant[],
    images: [],
    videos: [],
    promoters: input.promoters ?? [],
    is_verified: false,
    created_at: input.created_at ?? null,
    updated_at: null,
  }
}