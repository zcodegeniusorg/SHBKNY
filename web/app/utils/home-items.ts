import type { HomeItem, HomeSection, HomeSectionType } from '~/types/home'
import type { Product } from '~/types/products'
import { productFromBrief } from '~/utils/minimal-product'

/** أنواع الأقسام التي تُعرض بمكونات الـRedesign المخصّصة. */
export const REDESIGNED_SECTION_TYPES: HomeSectionType[] = [
  'categories',
  'offers',
  'best_sellers',
  'popular_products',
  'featured_stores',
  'new_products',
  'recommended',
  'features',
  'services',
]

/** يرجّع أول قسم من النوع المطلوب (يتجاهل الأقسام الفارغة). */
export function findSection(
  sections: HomeSection[],
  ...types: HomeSectionType[]
): HomeSection | undefined {
  return types
    .map((type) => sections.find((section) => section.type === type))
    .find((section) => section?.items.length)
}

/** يحذف الأقسام التي استهلكها مكونات الـRedesign حتى لا تُكرَّر في الحلقة الديناميكية. */
export function excludeSections(sections: HomeSection[], types: HomeSectionType[]): HomeSection[] {
  return sections.filter((section) => !types.includes(section.type) || section.items.length === 0)
}

/** يحوّل مرجع المنتج المبسّط في أقسام الصفحة الرئيسية إلى كائن `Product` كامل. */
export function productFromHomeItem(item: HomeItem): Product | null {
  const product = item.product

  if (!product?.id) return null

  return productFromBrief({
    id: product.id,
    public_id: product.public_id,
    slug: product.slug,
    name: product.name,
    price: product.price,
    price_minor: product.price_minor,
    price_prev: product.price_prev,
    price_prev_minor: product.price_prev_minor,
    discount_percent: product.discount_percent,
    currency: product.currency,
    stock: product.stock,
    store: product.store,
    main_image: product.main_image,
    promoters: product.promoters,
    variants: product.variants,
  })
}

/** يحوّل مرجع المنتج في قسم إلى `Product` أو `null` (يتجاهل العناصر الناقصة). */
export function productListFromSection(section: HomeSection | undefined): Product[] {
  if (!section) return []

  return section.items
    .map((item) => productFromHomeItem(item))
    .filter((product): product is Product => product !== null)
}
