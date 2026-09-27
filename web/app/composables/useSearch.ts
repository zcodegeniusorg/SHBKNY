import type {
  PopularTermsEnvelope,
  PopularTermsData,
  SearchGroupedEnvelope,
  SearchGroupedData,
  SearchHistoryEnvelope,
  SearchHistoryData,
  SearchPaginatedEnvelope,
  SearchQueryParams,
  SearchType,
  SuggestionsEnvelope,
  SuggestionsData,
} from '~/types/catalog'
import { api, mapFetchError } from '~/utils/http'

/**
 * عمليات البحث المركّب واقتراحات الإكمال التلقائي والتاريخ والشائع.
 */
export function useSearch() {
  function queryString(params: SearchQueryParams): string {
    const search = new URLSearchParams()
    search.set('q', params.q)
    if (params.type && params.type !== 'all') search.set('type', params.type)
    if (params.sort && params.sort !== 'relevance') search.set('sort', params.sort)
    if (typeof params.min_price === 'number') search.set('min_price', String(params.min_price))
    if (typeof params.max_price === 'number') search.set('max_price', String(params.max_price))
    if (typeof params.brand_id === 'number') search.set('brand_id', String(params.brand_id))
    if (typeof params.category_id === 'number') search.set('category_id', String(params.category_id))
    if (typeof params.page === 'number' && params.page > 1) search.set('page', String(params.page))
    if (typeof params.per_page === 'number') search.set('per_page', String(params.per_page))
    return search.toString()
  }

  /**
   * بحث. يُستدعى مع `type=all` لإرجاع خلاصة مصنّفة، أو مع نوع محدد لإرجاع
   * صفحة مفهرسة من `data`.
   */
  async function search(params: SearchQueryParams): Promise<SearchGroupedEnvelope | SearchPaginatedEnvelope | null> {
    const qs = queryString(params)

    if ((params.type ?? 'all') === 'all') {
      return api<SearchGroupedEnvelope>(`/api/v1/search?${qs}`)
    }

    return api<SearchPaginatedEnvelope>(`/api/v1/search?${qs}`)
  }

  async function suggest(q: string): Promise<SuggestionsData['items']> {
    const res = await api<SuggestionsEnvelope>(`/api/v1/search/suggest?q=${encodeURIComponent(q)}`)
    return res.data.items
  }

  async function history(): Promise<SearchHistoryData['items']> {
    const res = await api<SearchHistoryEnvelope>('/api/v1/search/history')
    return res.data.items
  }

  async function popular(): Promise<PopularTermsData['items']> {
    const res = await api<PopularTermsEnvelope>('/api/v1/search/popular')
    return res.data.items
  }

  return {
    search,
    suggest,
    history,
    popular,
    toError: mapFetchError,
  }
}