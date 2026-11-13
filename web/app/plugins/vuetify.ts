import type { ThemeDefinition } from 'vuetify'
import { createVuetify } from 'vuetify'
import { ar, en } from 'vuetify/locale'

const shbknyLight: ThemeDefinition = {
  dark: false,
  colors: {
    background: '#F7F9FA',
    surface: '#FFFFFF',
    'surface-variant': '#F7F9FA',
    'surface-soft': '#F7F9FA',
    primary: '#00243C',
    'primary-emphasis': '#0C3048',
    'primary-hover': '#003054',
    'primary-soft': '#D8E4F0',
    'on-primary': '#FFFFFF',
    secondary: '#007F91',
    'secondary-emphasis': '#00A0BB',
    'secondary-hover': '#006A79',
    'secondary-soft': '#EAF7F9',
    'on-secondary': '#FFFFFF',
    accent: '#007F91',
    'accent-emphasis': '#00A0BB',
    'on-accent': '#FFFFFF',
    info: '#007F91',
    sale: '#C7362E',
    success: '#1E9E6E',
    warning: '#C77A1E',
    error: '#C7362E',
    'on-surface': '#00243C',
    'on-background': '#00243C',
  },
  variables: {
    'font-family': "'IBM Plex Sans Arabic', 'Inter', 'Segoe UI', sans-serif",
    'border-color': '#E7ECEF',
    'border-opacity': 1,
    'card-shadow': '0 1px 4px rgba(0,36,60,0.06), 0 2px 8px rgba(0,36,60,0.04)',
    'elevated-shadow': '0 4px 12px rgba(0,36,60,0.08), 0 8px 24px rgba(0,36,60,0.05)',
  },
}

const shbknyDark: ThemeDefinition = {
  dark: true,
  colors: {
    background: '#00101C',
    surface: '#0C2030',
    'surface-variant': '#00243C',
    'surface-soft': '#0C243C',
    primary: '#00A0BB',
    'primary-emphasis': '#00B4B7',
    'primary-hover': '#0097B7',
    'primary-soft': '#003054',
    'on-primary': '#00101C',
    secondary: '#D8E4F0',
    'secondary-emphasis': '#FFFFFF',
    'secondary-hover': '#CCD8E4',
    'secondary-soft': '#003054',
    'on-secondary': '#00101C',
    accent: '#1E9E6E',
    info: '#B4C0CC',
    success: '#1E9E6E',
    warning: '#C77A1E',
    error: '#C7362E',
    'on-surface': '#EEF4FA',
    'on-background': '#EEF4FA',
  },
  variables: {
    'font-family': "'IBM Plex Sans Arabic', 'Inter', 'Segoe UI', sans-serif",
    'border-color': '#1E3A50',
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
