import {
  absoluteUrl,
  absoluteAsset,
  ldOrganization,
  ldWebSite,
  ldBreadcrumb,
  ldProduct,
  ldStore,
  ldCategoryPage,
  ldCollectionPage,
} from '../../app/utils/seo'
import type { Product } from '../../app/types/products'

const SITE = 'https://shbkny.example'
const API = 'https://api.shbkny.example'

const product = {
  public_id: '01JZTEST000000000000000000',
  name: 'ساعة ذكية',
  price: '15.500',
  currency: 'KWD',
  price_minor: 15500,
  available_stock: 3,
  main_image: '/storage/products/1/watch.jpg',
  short_description: 'ساعة ذكية مقاومة للماء',
  full_description: null,
  description: null,
  sku: 'W-100',
  brand: { id: 1, name: 'سامسونج', slug: 'samsung' },
} as unknown as Product

const store = {
  id: 1,
  name: 'متجر الإلكترونيات',
  slug: 'electronics-store',
  description: 'متجر متخصص في الإلكترونيات',
  country: 'الكويت',
  region: 'حولي',
  logo_path: '/storage/stores/1/logo.png',
  cover_path: null,
} as any

describe('seo utils', () => {
  it('joins relative paths to absolute site urls', () => {
    expect(absoluteUrl('/products', SITE)).toBe('https://shbkny.example/products')
    expect(absoluteUrl('products/5', SITE)).toBe('https://shbkny.example/products/5')
    expect(absoluteUrl('https://other.example/x', SITE)).toBe('https://other.example/x')
  })

  it('resolves assets against the api base', () => {
    expect(absoluteAsset('/storage/products/1/x.jpg', API)).toBe('https://api.shbkny.example/storage/products/1/x.jpg')
    expect(absoluteAsset('data:image/png;base64,AAA', API)).toBe('data:image/png;base64,AAA')
    expect(absoluteAsset(null, API)).toBe('')
  })

  it('builds organization and website schema', () => {
    expect(ldOrganization(SITE)['@type']).toBe('Organization')
    expect(ldOrganization(SITE).url).toBe(`${SITE}/`)
    expect(ldWebSite(SITE)['@type']).toBe('WebSite')
    expect(ldWebSite(SITE).url).toBe(`${SITE}/`)
  })

  it('builds breadcrumb list with positions', () => {
    const crumb = ldBreadcrumb(
      [
        { name: 'الرئيسية', path: '/' },
        { name: 'المنتجات', path: '/products' },
        { name: 'ساعة ذكية' },
      ],
      SITE,
    )
    const items = crumb.itemListElement as Array<Record<string, unknown>>
    expect(items).toHaveLength(3)
    expect(items[0]).toMatchObject({ position: 1, name: 'الرئيسية', item: `${SITE}/` })
    expect(items[2].item).toBeUndefined()
  })

  it('builds Product schema with offer and absolute image', () => {
    const schema = ldProduct(product, SITE, API)
    expect(schema['@type']).toBe('Product')
    expect(schema.name).toBe('ساعة ذكية')
    expect(schema.image).toBe(`${API}/storage/products/1/watch.jpg`)
    const offer = schema.offers as Record<string, unknown>
    expect(offer.price).toBe('15.500')
    expect(offer.priceCurrency).toBe('KWD')
    expect(offer.availability).toBe('https://schema.org/InStock')
  })

  it('marks out of stock products as OutOfStock', () => {
    const out = { ...product, available_stock: 0 } as unknown as Product
    const schema = ldProduct(out, SITE, API)
    const offer = schema.offers as Record<string, unknown>
    expect(offer.availability).toBe('https://schema.org/OutOfStock')
  })

  it('builds Store schema with address', () => {
    const schema = ldStore(store, SITE, API)
    expect(schema['@type']).toBe('Store')
    expect(schema.url).toBe(`${SITE}/stores/electronics-store`)
    const address = schema.address as Record<string, unknown>
    expect(address).toMatchObject({ addressCountry: 'الكويت', addressRegion: 'حولي' })
  })

  it('builds CollectionPage for category and generic list pages', () => {
    expect(ldCategoryPage({ name: 'الإلكترونيات', slug: 'electronics' }, SITE)['@type']).toBe('CollectionPage')
    const list = ldCollectionPage({ name: 'المنتجات', description: 'كل المنتجات' }, SITE, '/products')
    expect(list['@type']).toBe('CollectionPage')
    expect(list.url).toBe(`${SITE}/products`)
  })
})