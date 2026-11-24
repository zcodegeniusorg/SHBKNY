const CURRENCY_SYMBOLS: Record<string, string> = {
  KWD: 'د.ك',
  SAR: 'ر.س',
  USD: '$',
}

const DECIMALS: Record<string, number> = {
  KWD: 3,
  SAR: 2,
  USD: 2,
}

/** رمز العملة للعرض، مع الرجوع إلى كود العملة نفسه عند الغياب. */
export function currencySymbol(code: string): string {
  return CURRENCY_SYMBOLS[code] ?? code
}

/** عدد الخانات العشرية للعرض حسب العملة (الرجوع 3 لأي عملة غير معروفة). */
export function currencyDecimals(code: string): number {
  return DECIMALS[code] ?? 3
}

/**
 * تنسيق سعر مُرسَل من الـ Backend كسلسلة بالوحدة الرئيسية (مثل "120.500").
 * العرض فقط — لا يُجرى أي تحويل/حساب في الواجهة [2.2.6].
 */
export function formatPrice(price: string | number, currency: string): string {
  const value = Number(price)
  if (Number.isNaN(value)) {
    return String(price)
  }

  return new Intl.NumberFormat('ar-KW', {
    numberingSystem: 'latn',
    minimumFractionDigits: currencyDecimals(currency),
    maximumFractionDigits: currencyDecimals(currency),
  }).format(value)
}

/** سعر منسق مع رمز العملة، مثل "1.200 د.ك". */
export function displayPrice(price: string | number, currency: string): string {
  return `${formatPrice(price, currency)} ${currencySymbol(currency)}`
}