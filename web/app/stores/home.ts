import { defineStore } from 'pinia'
import type { HomeBanner, HomeBrand, HomeEnvelope, HomePromoStrip, HomeSection } from '~/types/home'
import { api } from '~/utils/http'

export const useHomeStore = defineStore('home', () => {
  const sections = ref<HomeSection[]>([])
  const banners = ref<HomeBanner[]>([])
  const brands = ref<HomeBrand[]>([])
  const promoStrips = ref<HomePromoStrip[]>([])
  const loading = ref(false)
  const error = ref('')

  const hasSections = computed(() => sections.value.length > 0)
  const hasPromoStrips = computed(() => promoStrips.value.length > 0)

  async function fetchHome(): Promise<HomeSection[]> {
    loading.value = true
    error.value = ''
    try {
      const res = await api<HomeEnvelope>('/api/v1/home')
      sections.value = res.data
      banners.value = res.meta.banners ?? []
      brands.value = res.meta.brands ?? []
      promoStrips.value = res.meta.promo_strips ?? []
      return res.data
    } catch (err) {
      error.value = (err as Error).message
      throw err
    } finally {
      loading.value = false
    }
  }

  function reset() {
    sections.value = []
    banners.value = []
    brands.value = []
    promoStrips.value = []
    loading.value = false
    error.value = ''
  }

  return {
    sections,
    banners,
    brands,
    promoStrips,
    loading,
    error,
    hasSections,
    hasPromoStrips,
    fetchHome,
    reset,
  }
})