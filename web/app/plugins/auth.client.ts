import { useAuthStore } from '~/stores/auth'

export default defineNuxtPlugin({
  name: 'auth-restore',
  dependsOn: ['pinia'],
  setup() {
    return useAuthStore().restore()
  },
})
