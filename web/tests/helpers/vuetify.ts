import { ar, en } from 'vuetify/locale'
import { createVuetify } from 'vuetify'

export function createTestVuetify(locale: 'ar' | 'en' = 'ar') {
  return createVuetify({
    locale: {
      locale,
      fallback: 'en',
      messages: { ar, en },
      rtl: { ar: true, en: false },
    },
  })
}