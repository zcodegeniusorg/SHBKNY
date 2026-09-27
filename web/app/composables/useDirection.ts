import { computed, ref, watch } from 'vue'

export type ShkDirection = 'rtl' | 'ltr'
export type ShkLanguage = 'ar' | 'en'

/**
 * Single source of truth for language + direction.
 * Defaults to Arabic (RTL); `setLanguage('en')` switches to LTR.
 *
 * The app wraps its tree in `<VLocaleProvider :locale="language" />`
 * so every Vuetify widget reacts to this state via `useLocale()`.
 */
const language = ref<ShkLanguage>('ar')
const dir = computed<ShkDirection>(() => (language.value === 'en' ? 'ltr' : 'rtl'))
const isRtl = computed(() => dir.value === 'rtl')

watch(dir, syncDocument, { immediate: true })

function syncDocument() {
  if (typeof document !== 'undefined') {
    document.documentElement.dir = dir.value
    document.documentElement.lang = language.value
  }
}

export function useDirection() {
  function setLanguage(value: ShkLanguage) {
    language.value = value
  }

  function toggleDirection() {
    language.value = isRtl.value ? 'en' : 'ar'
  }

  return {
    language: computed(() => language.value),
    dir,
    isRtl,
    setLanguage,
    toggleDirection,
  }
}

/** Test-only helper to reset singleton state between tests. */
export function resetDirection() {
  language.value = 'ar'
  syncDocument()
}