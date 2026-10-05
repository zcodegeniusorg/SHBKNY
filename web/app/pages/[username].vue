<template>
  <div class="shk-page">
    <!-- Loading State -->
    <VContainer v-if="status === 'pending'" :max-width="'var(--shk-container-max-width)'" class="py-8">
      <BaseSkeleton type="media" class="mb-4" />
      <BaseSkeleton type="list" :lines="3" />
    </VContainer>

    <!-- Error State — اسم غير موجود، أو مخفي، أو ليس اسم مستخدم أصلاً -->
    <BaseErrorState
      v-else-if="error || !profile"
      title="الملف غير متاح"
      :description="errorMessage"
      class="my-12"
    />

    <!-- Profile -->
    <template v-else>
      <VContainer :max-width="'var(--shk-container-max-width)'" class="mt-2">
        <VBreadcrumbs class="px-0 pt-2 pb-4">
          <VBreadcrumbsItem to="/">الرئيسية</VBreadcrumbsItem>
          <VBreadcrumbsItem to="/influencers">المشاهير</VBreadcrumbsItem>
          <VBreadcrumbsItem class="font-weight-semibold">{{ profile.display_name }}</VBreadcrumbsItem>
        </VBreadcrumbs>
      </VContainer>

      <section class="profile-hero position-relative overflow-hidden">
        <!-- صورة الغلاف -->
        <div class="profile-cover-bg">
          <VImg
            v-if="coverSrc"
            :src="coverSrc"
            cover
            height="200"
            class="w-100"
          />
          <div v-else class="profile-cover-placeholder" />
        </div>

        <VContainer :max-width="'var(--shk-container-max-width)'" class="position-relative" data-aos="fade-up" data-aos-duration="800">
          <VRow align="end" class="pt-4">
            <VCol cols="12" sm="auto" class="text-center text-sm-right mb-4 mb-sm-0 d-flex justify-center justify-sm-start">
              <VAvatar size="112" class="profile-avatar elevation-6 bg-surface">
                <VImg v-if="avatarSrc" :src="avatarSrc" :alt="profile.display_name" />
                <VIcon v-else size="56" class="text-slate-600">mdi-account-circle-outline</VIcon>
              </VAvatar>
            </VCol>

            <VCol cols="12" sm="" class="pb-2 text-center text-sm-right">
              <h1 class="text-h4 font-weight-bold text-ink mb-1 d-flex align-center justify-center justify-sm-start">
                {{ profile.display_name }}
                <VIcon
                  v-if="profile.is_verified"
                  icon="mdi-check-decagram"
                  size="24"
                  color="info"
                  class="ms-2"
                  title="مشهور موثّق"
                />
              </h1>

              <div class="text-body-2 text-slate-600 mb-2">
                <span dir="ltr">@{{ profile.username }}</span>
                <template v-if="profile.niche">
                  <span class="mx-2">•</span>
                  <span>{{ nicheLabel }}</span>
                </template>
              </div>

              <div class="d-flex flex-wrap align-center justify-center justify-sm-start ga-2">
                <VChip
                  v-for="category in profile.categories ?? []"
                  :key="category.slug"
                  size="small"
                  variant="tonal"
                >
                  {{ category.name }}
                </VChip>
              </div>
            </VCol>

            <VCol cols="12" sm="auto" class="d-flex align-center justify-center justify-sm-end ga-2 pb-3">
              <VBtn v-if="profile.can_edit" to="/account/influencer" variant="tonal" prepend-icon="mdi-pencil-outline">
                تعديل ملفي
              </VBtn>
              <VBtn variant="tonal" prepend-icon="mdi-share-variant-outline" @click="share">مشاركة</VBtn>
            </VCol>
          </VRow>
        </VContainer>
      </section>

      <VContainer :max-width="'var(--shk-container-max-width)'">
        <VRow>
          <VCol cols="12" md="8" data-aos="fade-up">
            <BaseCard class="pa-6 mb-4">
              <h2 class="text-h6 font-weight-bold text-ink mb-3">نبذة</h2>
              <p v-if="profile.bio" class="text-body-1 text-slate-700" style="white-space: pre-line">
                {{ profile.bio }}
              </p>
              <p v-else class="text-body-1 text-slate-500 mb-0">
                لم يضف هذا المشهور نبذة بعد.
              </p>
            </BaseCard>

            <BaseCard v-if="hasSocialLinks" class="pa-6">
              <h2 class="text-h6 font-weight-bold text-ink mb-3">روابطه</h2>
              <div class="d-flex flex-wrap ga-2">
                <VBtn
                  v-for="[platform, href] in socialEntries"
                  :key="platform"
                  :href="href"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  variant="tonal"
                  size="small"
                  :prepend-icon="platformIcon(platform)"
                >
                  {{ platformLabel(platform) }}
                </VBtn>
              </div>
            </BaseCard>
          </VCol>

          <VCol cols="12" md="4">
            <BaseCard class="pa-6" data-aos="fade-up" data-aos-delay="100">
              <h2 class="text-h6 font-weight-bold text-ink mb-4">أرقامه</h2>

              <div class="d-flex justify-space-between align-center mb-3">
                <span class="text-body-2 text-slate-600">المتابعون</span>
                <span class="text-body-1 font-weight-bold text-ink">
                  {{ formatCount(profile.followers_count) }}
                </span>
              </div>

              <div class="d-flex justify-space-between align-center mb-3">
                <span class="text-body-2 text-slate-600">معدل التفاعل</span>
                <span class="text-body-1 font-weight-bold text-ink">
                  {{ formatRate(profile.engagement_rate) }}
                </span>
              </div>

              <VDivider class="my-3" />

              <div class="d-flex justify-space-between align-center mb-2">
                <span class="text-body-2 text-slate-600">المنصة الأساسية</span>
                <span class="text-body-2 text-ink">{{ platformLabel(profile.primary_platform) }}</span>
              </div>

              <div class="d-flex justify-space-between align-center">
                <span class="text-body-2 text-slate-600">الدولة</span>
                <span class="text-body-2 text-ink">{{ countryLabel }}</span>
              </div>

              <div v-if="profile.joined_at" class="d-flex justify-space-between align-center mt-2">
                <span class="text-body-2 text-slate-600">انضم في</span>
                <span class="text-body-2 text-ink">{{ joinedLabel }}</span>
              </div>

              <!--
                [5.1/45] ما لا يظهر هنا ولا يُطلب أصلاً: الرصيد والأرباح
                والبنك والسحب. الأدمن فقط. وكذلك `score`/`rating` [46/47]
                ونسبة التحويل والمبيعات — خارج نطاق 5.1.
              -->
            </BaseCard>
          </VCol>
        </VRow>
      </VContainer>
    </template>
  </div>
</template>

<script setup lang="ts">
import { api, canonicalRedirectFrom, mapFetchError } from '~/utils/http'
import type { InfluencerPublic } from '~/types/influencer'
import { INFLUENCER_NICHE_LABEL, USERNAME_PATTERN } from '~/utils/influencers'
import { absoluteUrl, ldBreadcrumb, ldInfluencerProfile } from '~/utils/seo'

const route = useRoute()
const username = computed(() => String(route.params.username ?? ''))

/**
 * صفحة `/{@username}` على جذر النطاق [63/13].
 *
 * ⚠️ مسار ديناميكي على الجذر: Nuxt يفاضل المسارات الساكنة أولاً، لكن أي
 * مسار ساكن مفقود — أو خطأ مطبعي في الرابط — يسقط إلى هنا. لذلك نرفض أي
 * معامل لا يطابق `USERNAME_PATTERN` **قبل** الطلب، وإلا صار `/checkuot` أو
 * `/favicon` صفحةَ مشهور.
 *
 * والأهم: أسماء مثل `login`/`cart` مطابقة للنمط، ففحص النمط وحده لا يكفي.
 * المصدر الوحيد الموثوق هو ردّ الخادم (المحجوز في
 * `config/influencers.php::reserved_usernames` ← `UsernameService::assertAvailable`)،
 * ولذلك الصفحة لا تحجز محلياً ولا تفترض: 404 حقيقي أو لا شيء.
 */
const isPlausibleUsername = computed(() => USERNAME_PATTERN.test(username.value))

const { data, status, error } = await useAsyncData(
  () => `influencer-${username.value}`,
  async () => {
    if (!isPlausibleUsername.value) {
      return null
    }

    const res = await api<{ data: InfluencerPublic }>(`/api/v1/influencers/${username.value}`)
    return res.data
  },
  { lazy: true },
)

const profile = computed(() => data.value ?? null)

/*
 * الاسم القديم (سجل `username_redirects`): الخادم يردّ 301 ومعه
 * `{"data":{"redirect_to":"<new>"}}` بلا `Location`، وofetch يرميه كخطأ.
 * نحوّل للاسم القانوني بدل عرض «غير موجود» — وللمستخدم نفسه فرق بين
 * «حسابي اختفى» و«اسمي تغيّر».
 */
const redirectTarget = computed(() => (error.value ? canonicalRedirectFrom(error.value) : null))

if (redirectTarget.value) {
  const target = redirectTarget.value
  const to = target.startsWith('/api/') ? target.split('/').pop()! : target
  await navigateTo(`/${to}`, { redirectCode: 301, replace: true })
}

const errorMessage = computed(() => {
  if (!isPlausibleUsername.value) {
    return 'هذا الرابط ليس رابط ملف مشهور.'
  }

  const mapped = mapFetchError(error.value)

  return mapped.status === 404
    ? 'لا يوجد ملف عام بهذا الاسم.'
    : mapped.message || 'تعذّر تحميل الملف.'
})

const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl

const assetUrl = useAssetUrl()

const coverSrc = computed(() => assetUrl(profile.value?.cover) || '/images/placeholders/store-cover.svg')
const avatarSrc = computed(() => assetUrl(profile.value?.avatar) || '')

const nicheLabel = computed(() => INFLUENCER_NICHE_LABEL[profile.value?.niche ?? ''] ?? '')

const socialEntries = computed(() => Object.entries(profile.value?.social_links ?? {}))

const hasSocialLinks = computed(() => socialEntries.value.length > 0)

const PLATFORM_ICONS: Record<string, string> = {
  instagram: 'mdi-instagram',
  tiktok: 'mdi-music-note',
  youtube: 'mdi-youtube',
  twitter: 'mdi-twitter',
  x: 'mdi-twitter',
  snapchat: 'mdi-snapchat',
  facebook: 'mdi-facebook',
}

const PLATFORM_LABELS: Record<string, string> = {
  instagram: 'إنستغرام',
  tiktok: 'تيك توك',
  youtube: 'يوتيوب',
  twitter: 'إكس',
  x: 'إكس',
  snapchat: 'سناب شات',
  facebook: 'فيسبوك',
}

function platformIcon(platform: string): string {
  return PLATFORM_ICONS[platform] ?? 'mdi-link-variant'
}

function platformLabel(platform: string | null | undefined): string {
  if (!platform) return '—'
  return PLATFORM_LABELS[platform] ?? platform
}

const countryLabel = computed(() => {
  const code = profile.value?.country_code
  if (!code) return '—'

  try {
    return new Intl.DisplayNames(['ar'], { type: 'region' }).of(code) ?? code
  } catch {
    return code
  }
})

const joinedLabel = computed(() => {
  const iso = profile.value?.joined_at
  if (!iso) return '—'

  try {
    return new Intl.DateTimeFormat('ar', { year: 'numeric', month: 'long' }).format(new Date(iso))
  } catch {
    return '—'
  }
})

function formatCount(value: number): string {
  return new Intl.NumberFormat('ar-EG').format(value ?? 0)
}

function formatRate(value: number): string {
  if (!value) return '—'
  return `${new Intl.NumberFormat('ar-EG', { maximumFractionDigits: 1 }).format(value)}٪`
}

async function share() {
  const url = absoluteUrl(`/${username.value}`, siteUrl)

  if (import.meta.client && navigator.share) {
    await navigator.share({ title: profile.value?.display_name ?? '', url })
    return
  }

  await navigator.clipboard?.writeText(url)
}

useSeoMeta({
  title: () => (profile.value ? `${profile.value.display_name} (@${profile.value.username}) | SHBKNY` : 'ملف مشهور | SHBKNY'),
  description: () => profile.value?.bio || `ملف المشهور ${profile.value?.display_name ?? ''} على شبكني.`,
  ogTitle: () => profile.value?.display_name,
  ogDescription: () => profile.value?.bio || '',
  ogType: 'profile',
  ogUrl: () => absoluteUrl(`/${username.value}`, siteUrl),
  ogImage: () => profile.value?.avatar || undefined,
  ogImageAlt: () => profile.value?.display_name,
  twitterCard: 'summary_large_image',
})

useHead({
  link: () => [{ rel: 'canonical', href: absoluteUrl(`/${username.value}`, siteUrl) }],
  script: () =>
    profile.value
      ? [
          {
            type: 'application/ld+json',
            innerHTML: JSON.stringify(ldInfluencerProfile(profile.value, siteUrl)),
            key: 'ld-influencer',
          },
          {
            type: 'application/ld+json',
            innerHTML: JSON.stringify(
              ldBreadcrumb(
                [
                  { name: 'الرئيسية', path: '/' },
                  { name: 'المشاهير', path: '/influencers' },
                  { name: profile.value.display_name, path: `/${profile.value.username}` },
                ],
                siteUrl,
              ),
            ),
            key: 'ld-influencer-breadcrumb',
          },
        ]
      : [],
})
</script>

<style scoped>
.profile-hero {
  margin-bottom: 24px;
}

.profile-cover-bg {
  width: 100%;
  background: linear-gradient(135deg, var(--shk-color-primary-soft) 0%, var(--shk-color-accent-soft) 100%);
}

.profile-cover-placeholder {
  height: 200px;
  background: linear-gradient(135deg, var(--shk-color-primary-soft) 0%, var(--shk-color-accent-soft) 100%);
}

.profile-avatar {
  margin-top: -56px;
  border: 4px solid white;
}
</style>
