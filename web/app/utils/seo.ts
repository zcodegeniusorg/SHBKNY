import type { Product } from '~/types/products'
import type { StoreDetail } from '~/types/merchant'

export type LdJson = Record<string, unknown>

export interface BreadcrumbItem {
  name: string
  path?: string
}

/** تحويل مسار نسبي إلى مطلق بالنسبة لأصل معيّن (site URL). */
export function absoluteUrl(path: string, base: string): string {
  if (!path) return base
  if (/^https?:\/\//i.test(path)) return path
  const normalized = base.replace(/\/+$/, '')
  return `${normalized}/${path.replace(/^\/+/, '')}`
}

export function absoluteAsset(path: string | null | undefined, apiBase: string): string {
  if (!path) return ''
  if (/^(https?:)?\/\//i.test(path)) return path
  if (path.startsWith('data:')) return path

  // المسار قد يكون `/storage/...` أو `products/...`. نطبّع الشرطة الأولى قبل
  // فحص بادئة `storage/` وإلا تكرّرت: `storage//storage/...`.
  const trimmed = path.replace(/^\/+/, '')
  const normalizedPath = trimmed.startsWith('storage/') ? trimmed : `storage/${trimmed}`

  return absoluteUrl(normalizedPath, apiBase)
}

export function ldOrganization(siteUrl: string, name = 'شبكني — SHBKNY'): LdJson {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name,
    url: absoluteUrl('/', siteUrl),
  }
}

export function ldWebSite(siteUrl: string, name = 'شبكني — SHBKNY'): LdJson {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name,
    url: absoluteUrl('/', siteUrl),
  }
}

export function ldBreadcrumb(items: BreadcrumbItem[], siteUrl: string): LdJson {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      ...(item.path ? { item: absoluteUrl(item.path, siteUrl) } : {}),
    })),
  }
}

export function ldProduct(product: Product, siteUrl: string, apiBase: string): LdJson {
  const image = product.main_image ? absoluteAsset(product.main_image, apiBase) : ''
  const offers: LdJson = {
    '@type': 'Offer',
    url: absoluteUrl(`/products/${product.public_id}`, siteUrl),
    price: product.price,
    priceCurrency: product.currency || 'KWD',
    availability: product.available_stock > 0
      ? 'https://schema.org/InStock'
      : 'https://schema.org/OutOfStock',
    itemCondition: 'https://schema.org/NewCondition',
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    ...(image ? { image } : {}),
    description: product.short_description || product.full_description || product.description || undefined,
    ...(product.sku ? { sku: product.sku } : {}),
    ...(product.brand ? { brand: { '@type': 'Brand', name: product.brand.name } } : {}),
    offers,
  }
}

export function ldStore(store: StoreDetail, siteUrl: string, apiBase: string): LdJson {
  const address: LdJson = {}
  if (store.country) address.addressCountry = store.country
  if (store.region) address.addressRegion = store.region

  const image = store.logo_path
    ? absoluteAsset(store.logo_path, apiBase)
    : store.cover_path
      ? absoluteAsset(store.cover_path, apiBase)
      : ''

  return {
    '@context': 'https://schema.org',
    '@type': 'Store',
    name: store.name,
    url: absoluteUrl(`/stores/${store.slug}`, siteUrl),
    ...(image ? { image } : {}),
    description: store.description || undefined,
    ...(Object.keys(address).length ? { address } : {}),
  }
}

export function ldCategoryPage(
  category: { name: string; slug: string; description?: string | null },
  siteUrl: string,
): LdJson {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: category.name,
    url: absoluteUrl(`/categories/${category.slug}`, siteUrl),
    description: category.description || undefined,
    isPartOf: { '@type': 'WebSite', name: 'شبكني — SHBKNY', url: absoluteUrl('/', siteUrl) },
  }
}

export function ldCollectionPage(
  entity: { name: string; slug?: string; description?: string | null },
  siteUrl: string,
  path?: string,
): LdJson {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: entity.name,
    url: absoluteUrl(path ?? `/${entity.slug}`, siteUrl),
    description: entity.description || undefined,
    isPartOf: { '@type': 'WebSite', name: 'شبكني — SHBKNY', url: absoluteUrl('/', siteUrl) },
  }
}

export function ldStorePage(store: StoreDetail, siteUrl: string): LdJson {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: store.name,
    url: absoluteUrl(`/stores/${store.slug}`, siteUrl),
    description: store.description || undefined,
    isPartOf: { '@type': 'WebSite', name: 'شبكني — SHBKNY', url: absoluteUrl('/', siteUrl) },
  }
}

/**
 * ملف مشهور عام — `ProfilePage` غلافاً و`Person` موضوعاً.
 *
 * `sameAs` من `social_links` (المصدر الوحيد الصالح للرابط الخارجي). لا
 * نمرّر `engagement_rate`/`followers_count` في JSON-LD: لا يوجد في
 * schema.org نوع موثوق لهذه الأرقام، وادّعاءها في البيانات المنظمة يعرض
 * الصفحة لمُدقّق يبسّط أو ينسخها بلا سند.
 */
export function ldInfluencerProfile(
  influencer: {
    username: string
    display_name: string
    bio?: string | null
    avatar?: string | null
    social_links?: Record<string, string> | null
    country_code?: string | null
  },
  siteUrl: string,
): LdJson {
  const profileUrl = absoluteUrl(`/${influencer.username}`, siteUrl)

  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: {
      '@type': 'Person',
      name: influencer.display_name,
      alternateName: `@${influencer.username}`,
      description: influencer.bio || undefined,
      url: profileUrl,
      image: influencer.avatar ? absoluteUrl(influencer.avatar, siteUrl) : undefined,
      address: influencer.country_code ? { '@type': 'PostalAddress', addressCountry: influencer.country_code } : undefined,
      sameAs: influencer.social_links ? Object.values(influencer.social_links) : undefined,
    },
    isPartOf: { '@type': 'WebSite', name: 'شبكني — SHBKNY', url: absoluteUrl('/', siteUrl) },
  }
}