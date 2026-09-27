export interface CountryOption {
  title: string
  value: string
}

export const countries: CountryOption[] = [
  { title: 'السعودية', value: 'SA' },
  { title: 'الإمارات', value: 'AE' },
  { title: 'الكويت', value: 'KW' },
  { title: 'قطر', value: 'QA' },
  { title: 'البحرين', value: 'BH' },
  { title: 'عمان', value: 'OM' },
  { title: 'مصر', value: 'EG' },
  { title: 'الأردن', value: 'JO' },
  { title: 'العراق', value: 'IQ' },
  { title: 'لبنان', value: 'LB' },
  { title: 'المغرب', value: 'MA' },
  { title: 'الجزائر', value: 'DZ' },
  { title: 'تونس', value: 'TN' },
  { title: 'ليبيا', value: 'LY' },
  { title: 'السودان', value: 'SD' },
  { title: 'اليمن', value: 'YE' },
  { title: 'سوريا', value: 'SY' },
  { title: 'فلسطين', value: 'PS' },
]

export function countryTitle(code: string | null): string {
  if (!code) {
    return ''
  }
  return countries.find((item) => item.value === code.toUpperCase())?.title ?? code
}