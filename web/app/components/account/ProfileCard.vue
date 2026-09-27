<template>
  <BaseCard class="pa-5 pa-md-7">
    <div class="d-flex flex-column flex-sm-row align-center ga-6">
      <AvatarUploader
        :src="profile?.avatar_url ?? null"
        :name="profile?.name ?? ''"
        :uploading="uploading"
        :error-text="avatarError"
        @upload="emit('upload', $event)"
        @remove="emit('removeAvatar')"
      />

      <div class="text-center text-sm-start flex-grow-1">
        <div class="d-flex align-center justify-center text-sm-start justify-sm-start ga-2 flex-wrap">
          <span class="text-h5 font-weight-bold">{{ profile?.name ?? '—' }}</span>
          <BaseBadge v-if="roleLabel" :label="roleLabel" color="accent" variant="tonal" />
        </div>

        <div class="d-flex flex-column flex-sm-row justify-center justify-sm-start ga-sm-6 mt-2 flex-wrap">
          <div v-if="profile?.phone" class="d-flex align-center ga-1 text-body-2 text-slate-600">
            <VIcon icon="mdi-phone-outline" size="16" />
            <span dir="ltr">{{ profile.phone }}</span>
          </div>
          <div v-if="profile?.email" class="d-flex align-center ga-1 text-body-2 text-slate-600">
            <VIcon icon="mdi-email-outline" size="16" />
            <span dir="ltr">{{ profile.email }}</span>
          </div>
          <div v-if="locationLabel" class="d-flex align-center ga-1 text-body-2 text-slate-600">
            <VIcon icon="mdi-map-marker-outline" size="16" />
            <span>{{ locationLabel }}</span>
          </div>
        </div>

        <p v-if="profile?.created_at" class="text-caption text-slate-600 mt-3 mb-0">
          عضو منذ {{ joinedAt }}
        </p>
      </div>
    </div>
  </BaseCard>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Profile } from '~/types/account'
import { countryTitle } from '~/utils/countries'

const props = withDefaults(
  defineProps<{
    profile?: Profile | null
    uploading?: boolean
    avatarError?: string
  }>(),
  {
    profile: null,
    uploading: false,
    avatarError: '',
  },
)

const emit = defineEmits<{ upload: [file: File]; removeAvatar: [] }>()

const roleLabel = computed(() => {
  const role = props.profile?.role
  if (!role) {
    return ''
  }
  const labels: Record<string, string> = {
    customer: 'عميل',
    store: 'تاجر',
    super_admin: 'مدير',
    admin: 'مدير',
  }
  return labels[role] ?? role
})

const locationLabel = computed(() => {
  const country = countryTitle(props.profile?.country ?? null)
  const region = props.profile?.region
  return [region, country].filter(Boolean).join(' • ')
})

const joinedAt = computed(() => {
  const at = props.profile?.created_at
  if (!at) {
    return ''
  }
  return new Intl.DateTimeFormat('ar', { year: 'numeric', month: 'long' }).format(new Date(at))
})
</script>