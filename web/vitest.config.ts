import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'
import vuetify, { transformAssetUrls } from 'vite-plugin-vuetify'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [
    vue({ template: { transformAssetUrls } }),
    vuetify({ autoImport: true }),
    AutoImport({
      // Nuxt auto-imports these in the app, so tests must resolve them the same way.
      imports: ['vue', 'vue-router'],
      dirs: ['app/composables/*'],
      dts: false,
    }),
  ],
  resolve: {
    alias: {
      '@shbkny/design-tokens': fileURLToPath(new URL('../packages/design-tokens/src', import.meta.url)),
      '~': fileURLToPath(new URL('app', import.meta.url)),
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    css: true,
    server: {
      deps: {
        inline: ['vuetify', 'vite-plugin-vuetify'],
      },
    },
    setupFiles: ['tests/setup.ts'],
    include: ['tests/**/*.spec.ts'],
  },
})