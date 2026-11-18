import { api, mapFetchError } from '~/utils/http'
import { useAuthStore } from '~/stores/auth'

interface FollowResult {
  followers_count: number
}

export function useFollowStore(slug: string | (() => string) | { value: string }, initialFollowed: boolean = false, initialCount: number = 0) {
  const authStore = useAuthStore()
  const router = useRouter()

  const resolveSlug = () => (typeof slug === 'function' ? slug() : (slug && typeof slug === 'object' && 'value' in slug ? (slug as { value: string }).value : String(slug)))

  const isFollowed = ref(initialFollowed)
  const followersCount = ref(initialCount)
  const loading = ref(false)
  const error = ref('')

  async function toggle() {
    if (!authStore.isAuthenticated) {
      router.push(`/login?redirect=/stores/${resolveSlug()}`)
      return
    }

    loading.value = true
    error.value = ''

    try {
      const method = isFollowed.value ? 'DELETE' : 'POST'
      const res = await api<{ data: FollowResult }>(`/api/v1/stores/${resolveSlug()}/follow`, {
        method,
        headers: { Authorization: `Bearer ${authStore.token}` },
      })

      isFollowed.value = !isFollowed.value
      followersCount.value = res.data.followers_count
    } catch (err) {
      error.value = mapFetchError(err).message
    } finally {
      loading.value = false
    }
  }

  function follow() {
    if (!isFollowed.value) toggle()
  }

  function unfollow() {
    if (isFollowed.value) toggle()
  }

  return {
    isFollowed,
    followersCount,
    loading,
    error,
    toggle,
    follow,
    unfollow,
  }
}
