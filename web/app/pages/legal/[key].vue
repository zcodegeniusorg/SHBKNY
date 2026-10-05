<template>
  <div>
    <BaseSkeleton v-if="pending" type="card" :lines="8" />

    <BaseErrorState
      v-else-if="!data"
      :code="errorCode"
      :title="'الصفحة غير متاحة'"
      :description="errorMessage"
      class="my-12"
    />

    <template v-else>
      <!-- هيدر الصفحة القانونية -->
      <section class="legal-hero mb-8">
        <VContainer :max-width="'var(--shk-container-max-width)'">
          <div class="legal-hero-inner" data-aos="fade-down" data-aos-duration="800">
            <div class="legal-hero-badge mb-3">
              <VIcon icon="mdi-file-document-outline" size="15" class="me-1" />
              الصفحات القانونية
            </div>
            <h1 class="legal-hero-title mb-3">{{ data.title }}</h1>
            <div class="d-flex flex-wrap align-center ga-3">
              <div class="legal-hero-chip">
                <VIcon icon="mdi-calendar-refresh-outline" size="16" class="me-1" />
                آخر تحديث: {{ formatDate(data.updated_at) }}
              </div>
              <BaseBadge
                :label="`النسخة ${data.version}`"
                color="info"
                variant="tonal"
              />
            </div>
          </div>
        </VContainer>
        <div class="legal-decor legal-decor-1" />
        <div class="legal-decor legal-decor-2" />
      </section>

      <VContainer :max-width="'var(--shk-container-max-width)'" class="pb-12">
        <BaseCard class="pa-6 pa-md-10 legal-card" data-aos="fade-up">
          <article class="legal-content" v-html="renderedContent" />
        </BaseCard>
      </VContainer>
    </template>
  </div>
</template>

<script setup lang="ts">
import { api, mapFetchError } from '~/utils/http'
import type { ApiEnvelope } from '~/types/auth'
import type { PublicLegalPage } from '~/types/legal'
import { absoluteUrl } from '~/utils/seo'

const route = useRoute()

const pageKey = computed(() => String(route.params.key ?? ''))

const { data, pending, error } = await useAsyncData<PublicLegalPage | null>(
  () => `legal-${pageKey.value}`,
  async () => {
    const res = await api<ApiEnvelope<PublicLegalPage>>(
      `/api/v1/legal-pages/${encodeURIComponent(pageKey.value)}`,
    )
    return res.data
  },
  { lazy: true },
)

const errorCode = computed(() => mapFetchError(error.value).code)

const errorMessage = computed(() => {
  if (error.value && mapFetchError(error.value).status === 404) {
    return 'لم يتم العثور على هذه الصفحة أو أنها غير منشورة بعد.'
  }
  return mapFetchError(error.value).message
})

const renderedContent = computed(() => {
  const text = data.value?.content ?? ''
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\n/g, '<br>')
})

useSeoMeta({
  title: () => (data.value ? `${data.value.title} — شبكني` : 'صفحة قانونية — شبكني'),
  description: () => (data.value ? `اطّلع على ${data.value.title} على منصة شبكني.` : ''),
  ogTitle: () => (data.value ? `${data.value.title} — شبكني` : 'شبكني'),
  ogType: () => 'article',
})

const siteUrl = useRuntimeConfig().public.siteUrl

useHead({
  link: () => [{ rel: 'canonical', href: absoluteUrl(`/legal/${pageKey.value}`, siteUrl) }],
})

function formatDate(value: string | null): string {
  if (!value) {
    return '—'
  }
  const date = new Date(value)
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' }).format(date)
}
</script>

<style scoped>
/* ─── Hero ─── */
.legal-hero {
  position: relative;
  background: var(--shk-gradient-primary);
  color: #fff;
  padding-block: 3rem 2.5rem;
  overflow: hidden;
}

.legal-hero-inner {
  position: relative;
  z-index: 2;
  max-width: 680px;
}

.legal-hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  background: var(--shk-glass-bg-strong);
  border: 1px solid var(--shk-glass-border-strong);
  color: var(--shk-color-accent-vivid);
  font-size: 0.8125rem;
  font-weight: 600;
  padding: 0.375rem 0.875rem;
  border-radius: var(--shk-radius-full);
  backdrop-filter: blur(8px);
  letter-spacing: 0.02em;
}

.legal-hero-title {
  font-size: clamp(1.625rem, 4vw, 2.25rem);
  font-weight: 800;
  color: #fff;
  line-height: 1.2;
  letter-spacing: -0.02em;
  margin: 0;
}

.legal-hero-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  background: var(--shk-glass-bg);
  border: 1px solid var(--shk-glass-border);
  border-radius: var(--shk-radius-full);
  padding: 0.375rem 0.875rem;
  font-size: 0.8125rem;
  color: rgba(255, 255, 255, 0.85);
}

.legal-decor {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  z-index: 1;
}
.legal-decor-1 {
  width: 360px;
  height: 360px;
  top: -150px;
  inset-inline-end: -100px;
  background: radial-gradient(circle, rgba(0, 180, 183, 0.28), transparent 65%);
}
.legal-decor-2 {
  width: 240px;
  height: 240px;
  bottom: -120px;
  inset-inline-start: -40px;
  background: radial-gradient(circle, rgba(0, 160, 187, 0.16), transparent 65%);
}

/* ─── Content ─── */
.legal-card {
  animation: shk-fade-in 0.5s var(--shk-ease-out) both;
}

.legal-content {
  color: var(--shk-color-ink);
  font-size: 0.9375rem;
  line-height: 1.9;
  max-width: 760px;
}

.text-slate-600 {
  color: var(--shk-color-slate-600);
}
</style>