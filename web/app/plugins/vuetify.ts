import type { ThemeDefinition } from 'vuetify'
import { createVuetify } from 'vuetify'
import { ar, en } from 'vuetify/locale'
import { colors, shadow, typography } from '@shbkny/design-tokens'

/**
 * الثيم الفاتح — يطابق الموك-أب (1.jpeg):
 * جسم أبيض/رمادي فاتح + كحلي للهيدر والفوتر + ذهبي للتأكيد.
 */
const shbknyLight: ThemeDefinition = {
  dark: false,
  colors: {
    background: colors.background,
    surface: colors.surface,
    'surface-variant': colors['surface-soft'],
    'surface-soft': colors['surface-muted'],
    'surface-cream': colors['surface-cream'],
    primary: colors.primary,
    'primary-emphasis': colors['primary-emphasis'],
    'primary-hover': colors['primary-hover'],
    'primary-soft': colors['primary-soft'],
    'on-primary': colors['on-primary'],
    secondary: colors.accent,
    'secondary-emphasis': colors['gold-200'],
    'secondary-hover': colors['accent-hover'],
    'secondary-soft': colors['accent-soft'],
    'on-secondary': colors['on-accent'],
    accent: colors.accent,
    'accent-emphasis': colors['gold-200'],
    'accent-vivid': colors['gold-300'],
    'on-accent': colors['on-accent'],
    info: colors.info,
    success: colors.success,
    warning: colors.warning,
    error: colors.error,
    'on-surface': colors['on-surface'],
    'on-background': colors['on-surface'],
  },
  variables: {
    'font-family': typography.family.arabic,
    'border-color': colors.border,
    'border-opacity': 1,
    'card-shadow': shadow.sm,
    'elevated-shadow': shadow.lg,
  },
}

/**
 * الثيم الداكن — للوحة تحكم المتجر ولوحة الأدمن (4.jpeg): كحلي عميق + ذهبي.
 */
const shbknyDark: ThemeDefinition = {
  dark: true,
  colors: {
    background: colors['navy-950'],
    surface: colors['navy-800'],
    'surface-variant': colors['navy-600'],
    'surface-soft': '#0F1C36',
    primary: colors.accent,
    'primary-emphasis': colors['gold-200'],
    'primary-hover': colors['accent-hover'],
    'primary-soft': '#1E2A4A',
    'on-primary': colors['on-accent'],
    secondary: colors['gold-200'],
    'secondary-emphasis': colors['on-primary'],
    'secondary-hover': colors.accent,
    'secondary-soft': colors['navy-600'],
    'on-secondary': colors['on-accent'],
    accent: colors['gold-100'],
    'accent-emphasis': colors['gold-100'],
    'on-accent': colors['on-accent'],
    info: '#8FB8E8',
    success: '#2DBF85',
    warning: '#F0C040',
    error: '#E05252',
    'on-surface': '#F4F6FA',
    'on-background': '#F4F6FA',
  },
  variables: {
    'font-family': typography.family.arabic,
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
