import { formatNumber } from './numbers'

const rules = new Intl.PluralRules('ar')

export function formatCount(count: number, kind: 'product' | 'follower'): string {
  const forms = kind === 'product'
    ? { one: 'منتج واحد', two: 'منتجان', few: 'منتجات', many: 'منتجًا', other: 'منتج' }
    : { one: 'متابع واحد', two: 'متابعان', few: 'متابعين', many: 'متابعًا', other: 'متابع' }
  const category = rules.select(count)
  if (category === 'one' || category === 'two') return forms[category]
  return `${formatNumber(count)} ${category === 'few' || category === 'many' ? forms[category] : forms.other}`
}
