import type { ApiEnvelope } from '~/types/auth'

export interface CategoryNode {
  id: number
  name: string
  slug: string
  icon: string | null
  image_path: string | null
  image_url: string | null
  description: string | null
  sort_order: number
  is_active: boolean
  parent_id: number | null
  parent_name?: string | null
  children_count?: number
  children?: CategoryNode[]
}

export interface AdminCategoryNode {
  category: CategoryNode
  children: AdminCategoryNode[]
}

export type AdminCategoryTreeEnvelope = ApiEnvelope<AdminCategoryNode[]>

export interface Brand {
  id: number
  name: string
  slug: string
  logo_path: string | null
  logo_url: string | null
  is_active: boolean
}

export interface CatalogCategory {
  id: number
  name: string
  slug: string
  description: string | null
  meta_title: string | null
  meta_description: string | null
}

export interface CatalogProduct {
  id: number
  public_id: string
  name: string
  slug: string
  price: number
  price_minor?: number
  price_prev_minor?: number | null
  discount_percent?: number | null
  currency?: string | null
  main_image?: string | null
  rating?: number | null
  reviews_count?: number | null
  stock: number
  store?: { id: number; name: string; slug: string; currency?: string } | null
  brand?: { id: number; name: string } | null
  created_at: string | null
  /** تركيبات مختصرة لـ«إضافة سريعة» من البطاقة (تُحمَّل مع موارد المقطع العامة). */
  variants?: Array<{ id: number; is_active: boolean; stock: number; price_minor: number; has_stock: boolean }> | null
}

export type SearchType = 'all' | 'products' | 'stores' | 'categories' | 'brands'
export type SearchSort = 'relevance' | 'price_asc' | 'price_desc' | 'newest'

export interface SearchProductItem {
  id: number
  public_id: string
  name: string
  slug: string
  price: number
  currency?: string | null
  main_image: string | null
  store_name: string | null
  brand_name: string | null
}

export interface SearchStoreItem {
  id: number
  name: string
  slug: string
  description: string | null
}

export interface SearchCategoryItem {
  id: number
  name: string
  slug: string
  image_url: string | null
  parent_name: string | null
}

export interface SearchBrandItem {
  id: number
  name: string
  slug: string
  logo_url: string | null
}

export interface SearchGroup {
  items: unknown[]
  count: number
}

export interface SearchGroupedData {
  products: SearchGroup
  stores: SearchGroup
  categories: SearchGroup
  brands: SearchGroup
}

export interface SearchQueryParams {
  q: string
  type?: SearchType
  sort?: SearchSort
  min_price?: number
  max_price?: number
  brand_id?: number
  category_id?: number
  page?: number
  per_page?: number
}

export interface SuggestionItem {
  type: Exclude<SearchType, 'all'>
  id: number
  name: string
  slug: string
  subtitle: string
}

export interface SuggestionsData {
  items: SuggestionItem[]
}

export interface SearchHistoryItem {
  q: string
  count: number
  last_seen: string
}

export interface SearchHistoryData {
  items: SearchHistoryItem[]
}

export interface PopularTerm {
  q: string
  count: number
}

export interface PopularTermsData {
  items: PopularTerm[]
}

export interface PaginationMeta {
  current_page: number
  per_page: number
  total: number
  last_page: number
  from: number | null
  to: number | null
}

export type CategoryTreeEnvelope = ApiEnvelope<CategoryNode[]>
export type CategoryBrowseEnvelope = ApiEnvelope<CatalogProduct[]>
export type SearchGroupedEnvelope = ApiEnvelope<SearchGroupedData>
export type SearchPaginatedEnvelope = ApiEnvelope<unknown[]>
export type SuggestionsEnvelope = ApiEnvelope<SuggestionsData>
export type SearchHistoryEnvelope = ApiEnvelope<SearchHistoryData>
export type PopularTermsEnvelope = ApiEnvelope<PopularTermsData>
