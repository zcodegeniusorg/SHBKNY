import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useLoadingStore = defineStore('loading', () => {
  const activeRequests = ref(0)

  const isLoading = computed(() => activeRequests.value > 0)

  const appReady = ref(false)

  const showOverlay = computed(() => !appReady.value || activeRequests.value > 0)

  function startRequest() {
    activeRequests.value++
  }

  function stopRequest() {
    if (activeRequests.value > 0) {
      activeRequests.value--
    }
  }

  function clearRequests() {
    activeRequests.value = 0
  }

  function setAppReady() {
    appReady.value = true
  }

  return {
    activeRequests,
    isLoading,
    appReady,
    showOverlay,
    startRequest,
    stopRequest,
    clearRequests,
    setAppReady,
  }
})
