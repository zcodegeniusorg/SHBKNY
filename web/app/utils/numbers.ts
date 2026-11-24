export function formatNumber(value: number, options: Intl.NumberFormatOptions = {}): string {
  return new Intl.NumberFormat('ar-KW', { ...options, numberingSystem: 'latn' }).format(value)
}
