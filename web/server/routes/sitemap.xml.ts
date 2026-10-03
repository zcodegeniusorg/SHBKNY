type Paginated<T> = { data: T[]; meta?: { pagination?: { last_page: number } } }

interface CategoryNode {
  slug: string
  children?: CategoryNode[]
}

interface StoreItem {
  slug: string
  updated_at?: string | null
}

interface ProductItem {
  public_id: string
  updated_at?: string | null
}

interface InfluencerItem {
  username: string
  updated_at?: string | null
}

function escapeXml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const apiBase: string = config.public.apiBase
  const siteUrl: string = config.public.siteUrl

  const entries: string[] = []
  const add = (path: string, lastmod?: string): void => {
    entries.push(
      `  <url><loc>${escapeXml(`${siteUrl.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`)}</loc>${
        lastmod ? `<lastmod>${escapeXml(lastmod.slice(0, 10))}</lastmod>` : ''
      }</url>`,
    )
  }

  add('')
  add('products')
  add('stores')
  add('categories')

  const fetchAll = async <T>(path: string, pageSize = 100): Promise<T[]> => {
    const out: T[] = []
    let page = 1
    let lastPage = 1
    do {
      const res = await $fetch<Paginated<T>>(`${apiBase}${path}&per_page=${pageSize}&page=${page}`, {
        timeout: 8000,
      })
      out.push(...(res.data ?? []))
      lastPage = res.meta?.pagination?.last_page ?? page
      page++
    } while (page <= lastPage && page <= 50)
    return out
  }

  // التصنيفات (شجرة)
  try {
    const envelope = await $fetch<{ data: CategoryNode[] }>(`${apiBase}/api/v1/categories`, { timeout: 8000 })
    const walk = (nodes: CategoryNode[]): void => {
      for (const node of nodes) {
        add(`categories/${node.slug}`)
        if (node.children?.length) walk(node.children)
      }
    }
    walk(envelope.data ?? [])
  } catch {
    // استمرار ممّا تبقّى عند فشل جزء
  }

  // المتاجر
  try {
    const stores = await fetchAll<StoreItem>('/api/v1/stores?')
    for (const store of stores) add(`stores/${store.slug}`, store.updated_at ?? undefined)
  } catch {
    // تجاهل
  }

  // المنتجات
  try {
    const products = await fetchAll<ProductItem>('/api/v1/products?')
    for (const product of products) add(`products/${product.public_id}`, product.updated_at ?? undefined)
  } catch {
    // تجاهل
  }

  // المشاهير — `/{@username}` [63/13].
  // نأخذ `is_hidden=false` من الفلترة الجاهزة على الخادم (`visible()`)،
  // فلا يُفهرس ملف مخفي أو موقوف. و`sort=joined` والأحدث أولاً يرفع
  // الملفات الجديدة إلى أول صفحة بدل أن تدفع القديمة خارج الحد.
  try {
    const influencers = await fetchAll<InfluencerItem>('/api/v1/influencers?sort=joined')
    for (const influencer of influencers) add(influencer.username, influencer.updated_at ?? undefined)
  } catch {
    // تجاهل
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>`

  return new Response(body, {
    headers: { 'content-type': 'text/xml; charset=utf-8' },
  })
})