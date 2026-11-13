import { currencySymbol, currencyDecimals, formatPrice, displayPrice } from '../../app/utils/money'

describe('money utils', () => {
  it('maps currency codes to symbols', () => {
    expect(currencySymbol('KWD')).toBe('د.ك')
    expect(currencySymbol('SAR')).toBe('ر.س')
    expect(currencySymbol('USD')).toBe('$')
    expect(currencySymbol('AED')).toBe('AED')
  })

  it('maps currency codes to decimals', () => {
    expect(currencyDecimals('KWD')).toBe(3)
    expect(currencyDecimals('SAR')).toBe(2)
    expect(currencyDecimals('USD')).toBe(2)
  })

  it('formats prices using the backing currency decimals (KWD 3)', () => {
    expect(formatPrice(12.5, 'KWD')).toBe('12.500')
  })

  it('formats prices using the backing currency decimals (SAR/USD 2)', () => {
    expect(formatPrice(12.5, 'SAR')).toBe('12.50')
    expect(formatPrice(12.5, 'USD')).toBe('12.50')
  })

  it('renders display price with symbol after the number', () => {
    expect(displayPrice(12.5, 'KWD')).toBe('12.500 د.ك')
    expect(displayPrice('99.00', 'SAR')).toBe('99.00 ر.س')
  })
})