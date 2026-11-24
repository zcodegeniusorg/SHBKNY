import { describe, expect, it } from 'vitest'
import { effectivePricing, variantAttributeLabel } from '../../app/utils/variants'

describe('variant attribute labels', () => {
  it.each([
    ['size', 'المقاس'], ['color', 'اللون'], ['volume', 'الحجم'], ['storage', 'السعة'], ['material', 'material'],
  ])('labels %s', (key, label) => {
    expect(variantAttributeLabel(key)).toBe(label)
  })
})

describe('effective pricing on the product page', () => {
  const product = { price: '13.250', price_minor: 13250, price_prev: '15.250', price_prev_minor: 15250, discount_percent: 13 }
  const option = (over: Partial<typeof product>) => ({ id: 1, ...product, price_prev: null, price_prev_minor: null, discount_percent: 0, ...over })

  it('uses the product when no option is selected', () => {
    expect(effectivePricing(product, null)).toBe(product)
  })

  it('applies the product discount to a same-price option without its own previous price', () => {
    expect(effectivePricing(product, option({}))).toMatchObject({ price: '13.250', price_prev: '15.250', discount_percent: 13 })
  })

  it('keeps an option with a different price undiscounted', () => {
    expect(effectivePricing(product, option({ price: '14.000', price_minor: 14000 }))).toMatchObject({ price: '14.000', price_prev: null, discount_percent: 0 })
  })

  it('keeps an option\'s own previous price', () => {
    const own = option({ price_prev: '16.000', price_prev_minor: 16000, discount_percent: 17 })
    expect(effectivePricing(product, own)).toBe(own)
  })

  it('adds nothing when the product has no discount', () => {
    const plain = { ...product, price_prev: null, price_prev_minor: null, discount_percent: 0 }
    expect(effectivePricing(plain, option({}))).toMatchObject({ price_prev: null, discount_percent: 0 })
  })
})
