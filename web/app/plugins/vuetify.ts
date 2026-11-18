import type { ThemeDefinition } from 'vuetify'
import { createVuetify } from 'vuetify'
import { ar, en } from 'vuetify/locale'

/**
 * الثيم الفاتح — يطابق الموك-أب (1.jpeg):
 * جسم أبيض/رمادي فاتح + كحلي للهيدر والفوتر + ذهبي للتأكيد.
 */
const shbknyLight: ThemeDefinition = {
  dark: false,
  colors: {
    background: '#F6F5F5',
    surface: '#FFFFFF',
    'surface-variant': '#F2F3F3',
    'surface-soft': '#F0EFEE',
    'surface-cream': '#F7F0E3',
    primary: '#0A152A',
    'primary-emphasis': '#051434',
    'primary-hover': '#12203F',
    'primary-soft': '#18284E',
    'on-primary': '#FFFFFF',
    secondary: '#DFAA59',
    'secondary-emphasis': '#F3DB9F',
    'secondary-hover': '#C9963F',
    'secondary-soft': '#F5EBD8',
    'on-secondary': '#0A152A',
    accent: '#DFAA59',
    'accent-emphasis': '#F3DB9F',
    'accent-vivid': '#E3A41C',
    'on-accent': '#0A152A',
    info: '#0F6FD8',
    success: '#1E9E6E',
    warning: '#C77A1E',
    error: '#C7362E',
    'on-surface': '#101828',
    'on-background': '#101828',
  },
  variables: {
    'font-family': "'IBM Plex Sans Arabic', 'Tajawal', 'Inter', 'Segoe UI', sans-serif",
    'border-color': '#E6E4E1',
    'border-opacity': 1,
    'card-shadow': '0 1px 2px rgba(16,24,40,0.06)',
    'elevated-shadow': '0 12px 32px rgba(16,24,40,0.12)',
  },
}

/**
 * الثيم الداكن — للوحة تحكم المتجر ولوحة الأدمن (4.jpeg): كحلي عميق + ذهبي.
 */
const shbknyDark: ThemeDefinition = {
  dark: true,
  colors: {
    background: '#050F21',
    surface: '#0A152A',
    'surface-variant': '#18284E',
    'surface-soft': '#0F1C36',
    primary: '#DFAA59',
    'primary-emphasis': '#F3DB9F',
    'primary-hover': '#C9963F',
    'primary-soft': '#1E2A4A',
    'on-primary': '#0A152A',
    secondary: '#F3DB9F',
    'secondary-emphasis': '#FFFFFF',
    'secondary-hover': '#DFAA59',
    'secondary-soft': '#18284E',
    'on-secondary': '#0A152A',
    accent: '#F7E29D',
    'accent-emphasis': '#F7E29D',
    'on-accent': '#0A152A',
    info: '#8FB8E8',
    success: '#2DBF85',
    warning: '#F0C040',
    error: '#E05252',
    'on-surface': '#F4F6FA',
    'on-background': '#F4F6FA',
  },
  variables: {
    'font-family': "'IBM Plex Sans Arabic', 'Tajawal', 'Inter', 'Segoe UI', sans-serif",
    'border-color': 'rgba(255,255,255,0.12)',
    'border-opacity': 1,
  },
}

const vuetify = createVuetify({
  ssr: true,
  theme: {
    defaultTheme: 'shbknyLight',
    themes: {
      shbknyLight,
      shbknyDark,
    },
  },
  locale: {
    locale: 'ar',
    fallback: 'en',
    messages: { ar, en },
    rtl: { ar: true, en: false },
  },
  defaults: {
    global: {
      rounded: 'lg',
    },
    VBtn: {
      variant: 'flat',
      rounded: 'lg',
      minHeight: 44,
      style: 'font-weight: 600; letter-spacing: 0; transition: all 0.22s cubic-bezier(0.25,0.46,0.45,0.94);',
    },
    VTextField: {
      variant: 'outlined',
      density: 'comfortable',
      color: 'primary',
    },
    VSelect: {
      variant: 'outlined',
      density: 'comfortable',
      color: 'primary',
    },
    VAutocomplete: {
      variant: 'outlined',
      density: 'comfortable',
      color: 'primary',
    },
    VCard: {
      elevation: 0,
      border: true,
      rounded: 'xl',
      style: 'transition: box-shadow 0.22s ease, transform 0.22s ease;',
    },
    VChip: {
      rounded: 'lg',
    },
    VAlert: {
      rounded: 'lg',
      elevation: 0,
      border: 'start',
    },
    VTooltip: {
      openDelay: 300,
    },
    VDialog: {
      rounded: 'xl',
      scrollStrategy: 'none',
    },
    VSheet: {
      rounded: 'lg',
    },
  },
})

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(vuetify)
})
