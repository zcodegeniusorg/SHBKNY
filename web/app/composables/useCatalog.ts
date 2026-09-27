import { useCatalogStore } from '~/stores/catalog'
import { mapFetchError } from '~/utils/http'

/**
 * Facade فوق مخزن الكتالوج (شجرة التصنيفات + تصفّح منتجات تصنيف).
 */
export function useCatalog() {
  const store = useCatalogStore()

  return {
    store,
    tree: store.tree,
    browseProducts: store.browseProducts,
    browseMeta: store.browseMeta,
    browseCategory: store.browseCategory,
    toError: mapFetchError,
  }
}