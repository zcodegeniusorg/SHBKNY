import { defineStore } from 'pinia'
import type {
  CategoryBrowseEnvelope,
  CategoryNode,
  CatalogCategory,
  CatalogProduct,
  CategoryTreeEnvelope,
  PaginationMeta,
  SearchSort,
} from '~/types/catalog'
import { api } from '~/utils/http'

export const useCatalogStore = defineStore('catalog', () => {
  const tree = ref<CategoryNode[]>([])
  const treeLoading = ref(false)
  const treeError = ref('')
  const treeLoaded = ref(false)

  const browseProducts = ref<CatalogProduct[]>([])
  const browseMeta = ref<PaginationMeta | null>(null)
  const browseCategory = ref<CatalogCategory | null>(null)
  const browseLoading = ref(false)
  const browseError = ref('')

  async function fetchTree(): Promise<CategoryNode[]> {
    treeLoading.value = true
    treeError.value = ''
    try {
      const res = await api<CategoryTreeEnvelope>('/api/v1/categories')
      tree.value = res.data
      treeLoaded.value = true
      return res.data
    } catch (error) {
      treeError.value = (error as Error).message
      throw error
    } finally {
      treeLoading.value = false
    }
  }

  async function browse(
    slug: string,
    params: { sort?: SearchSort; min_price?: number; max_price?: number; brand_id?: number; page?: number; per_page?: number } = {},
  ): Promise<CatalogProduct[]> {
    browseLoading.value = true
    browseError.value = ''
    try {
      const search = new URLSearchParams()
      if (params.sort && params.sort !== 'relevance') search.set('sort', params.sort)
      if (typeof params.min_price === 'number') search.set('min_price', String(params.min_price))
      if (typeof params.max_price === 'number') search.set('max_price', String(params.max_price))
      if (typeof params.brand_id === 'number') search.set('brand_id', String(params.brand_id))
      search.set('page', String(params.page ?? 1))
      search.set('per_page', String(params.per_page ?? 20))
      const qs = search.toString()

      const res = await api<CategoryBrowseEnvelope>(`/api/v1/categories/${encodeURIComponent(slug)}?${qs}`)
      const meta = res.meta as { pagination?: PaginationMeta; category?: CatalogCategory }
      browseProducts.value = res.data
      browseMeta.value = meta.pagination ?? null
      browseCategory.value = meta.category ?? null
      return res.data
    } catch (error) {
      browseError.value = (error as Error).message
      throw error
    } finally {
      browseLoading.value = false
    }
  }

  function reset() {
    tree.value = []
    treeLoading.value = false
    treeError.value = ''
    treeLoaded.value = false
    browseProducts.value = []
    browseMeta.value = null
    browseCategory.value = null
    browseLoading.value = false
    browseError.value = ''
  }

  return {
    tree,
    treeLoading,
    treeError,
    treeLoaded,
    browseProducts,
    browseMeta,
    browseCategory,
    browseLoading,
    browseError,
    fetchTree,
    browse,
    reset,
  }
})