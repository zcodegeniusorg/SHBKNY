const attributeLabels: Record<string, string> = {
  size: 'المقاس',
  color: 'اللون',
  volume: 'الحجم',
  storage: 'السعة',
}

export function variantAttributeLabel(key: string): string {
  return attributeLabels[key] ?? key
}

export interface PriceFields {
  price: string
  price_minor: number
  price_prev: string | null
  price_prev_minor: number | null
  discount_percent: number
}

/**
 * Prices shown on the product page for the selected option.
 * Owner rule (2026-11-13, provisional): the product's discount also applies to an option that
 * sells at the product's price and has no previous price of its own. Display only — stored data,
 * the cart and the merchant form keep the option's own values.
 */
export function effectivePricing<T extends PriceFields>(product: PriceFields, variant: T | null): PriceFields {
  if (variant === null) return product
  const inherits = variant.price_prev_minor === null
    && product.price_prev_minor !== null
    && variant.price_minor === product.price_minor

  return inherits
    ? { ...variant, price_prev: product.price_prev, price_prev_minor: product.price_prev_minor, discount_percent: product.discount_percent }
    : variant
}
