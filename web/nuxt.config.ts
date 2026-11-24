import { fileURLToPath } from 'node:url'
import vuetify, { transformAssetUrls } from 'vite-plugin-vuetify'

export default defineNuxtConfig({
  app: {
    head: {
      link: [
        { rel: 'icon', type: 'image/x-icon', sizes: '16x16 32x32 48x48', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/icon-192.png' },
        { rel: 'icon', type: 'image/png', sizes: '512x512', href: '/icon-512.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
    },
  },
  experimental: { viewTransition: true },

  components: [
    { path: '~/components', pathPrefix: false },
  ],
  compatibilityDate: '2026-09-14',
  modules: [
    '@pinia/nuxt',
    (_options, nuxt) => {
      nuxt.hooks.hook('vite:extendConfig', (config) => {
        if (Array.isArray(config.plugins)) {
          config.plugins.push(vuetify({ autoImport: true }))
        }
      })
    },
  ],
  alias: {
    '@shbkny/design-tokens': fileURLToPath(new URL('../packages/design-tokens/src', import.meta.url)),
  },
  css: [
    '@shbkny/design-tokens/tokens.css',
    '@mdi/font/css/materialdesignicons.css',
    'vuetify/lib/styles/main.css',
    '@fontsource/ibm-plex-sans-arabic/400.css',
    '@fontsource/ibm-plex-sans-arabic/500.css',
    '@fontsource/ibm-plex-sans-arabic/600.css',
    '@fontsource/ibm-plex-sans-arabic/700.css',
    '@fontsource/tajawal/400.css',
    '@fontsource/tajawal/500.css',
    '@fontsource/tajawal/700.css',
    '@fontsource/tajawal/800.css',
    '@fontsource/tajawal/900.css',
    '@fontsource/inter/400.css',
    '@fontsource/inter/500.css',
    '@fontsource/inter/600.css',
    '@fontsource/inter/700.css',
  ],
  build: {
    transpile: ['vuetify'],
  },
  vite: {
    server: {
      fs: {
        allow: [
          fileURLToPath(new URL('.', import.meta.url)),
          fileURLToPath(new URL('..', import.meta.url)),
        ],
      },
    },
    optimizeDeps: {
      include: ['@vue/devtools-core', '@vue/devtools-kit'],
    },
    vue: {
      template: {
        transformAssetUrls,
      },
    },
  },
  typescript: {
    strict: true,
  },
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE ?? 'http://localhost:8000',
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
      spaCookie: process.env.NUXT_PUBLIC_SPA_COOKIE === 'true',
    },
  },
  routeRules: {
    // private/guarded segments — noindex عبر X-Robots-Tag (مكتملة بـ meta في الصفحات).
    '/login': { headers: { 'X-Robots-Tag': 'noindex, nofollow' } },
    '/register': { headers: { 'X-Robots-Tag': 'noindex, nofollow' } },
    '/forgot-password': { headers: { 'X-Robots-Tag': 'noindex, nofollow' } },
    '/reset-password': { headers: { 'X-Robots-Tag': 'noindex, nofollow' } },
    '/verify-otp': { headers: { 'X-Robots-Tag': 'noindex, nofollow' } },
    '/account/**': { headers: { 'X-Robots-Tag': 'noindex, nofollow' } },
    '/admin/**': { headers: { 'X-Robots-Tag': 'noindex, nofollow' } },
    '/store/**': { headers: { 'X-Robots-Tag': 'noindex, nofollow' } },
    '/checkout/**': { headers: { 'X-Robots-Tag': 'noindex, nofollow' } },
    // صفحات نتائج البحث لا تُفهرس (تكرار/سبام):
    '/search': { headers: { 'X-Robots-Tag': 'noindex, follow' } },
    // sitemap/robots تُبني ديناميكيًا وخادمياً — تُخزَّن مؤقتًا:
    '/sitemap.xml': { cache: { maxAge: 3600, staleMaxAge: 120 } },
    '/robots.txt': { cache: { maxAge: 3600, staleMaxAge: 120 } },
  },
})
