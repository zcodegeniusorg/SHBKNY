import { describe, expect, it } from 'vitest'
import { formatCount } from '../../app/utils/plural'
import { formatNumber } from '../../app/utils/numbers'

describe('Arabic counts with Western digits', () => {
  it.each([
    [0, '0 منتج', '0 متابع'],
    [1, 'منتج واحد', 'متابع واحد'],
    [2, 'منتجان', 'متابعان'],
    [3, '3 منتجات', '3 متابعين'],
    [10, '10 منتجات', '10 متابعين'],
    [11, '11 منتجًا', '11 متابعًا'],
    [100, '100 منتج', '100 متابع'],
  ] as const)('formats %s', (count, product, follower) => {
    expect(formatCount(count, 'product')).toBe(product)
    expect(formatCount(count, 'follower')).toBe(follower)
  })

  it('formats fractional numbers with Western digits', () => {
    expect(formatNumber(12.5, { maximumFractionDigits: 1 })).toBe('12.5')
  })
})
