<template>
  <div class="shk-page">
    <!-- ══ هيدر الخدمات ══ -->
    <section class="services-hero shk-hero">
      <div class="services-hero-inner shk-hero-inner">
          <div class="services-hero-content" data-aos="fade-down" data-aos-duration="800">
            <div class="services-hero-badge mb-4">
              <VIcon icon="mdi-cog-outline" size="15" class="me-1" />
              خدماتنا
            </div>
            <h1 class="services-hero-title mb-3">خدمات منصة شبكني</h1>
            <p class="services-hero-sub mb-0">
              كل ما تحتاجه لتبيع، لتسوّق، ولتروّج في مكان واحد — خدمات موثوقة مبنية على الثقة والتتبّع والشفافية.
            </p>
          </div>
          <div class="services-hero-stats d-none d-md-flex" data-aos="fade-down" data-aos-delay="150" data-aos-duration="800">
            <div class="services-hero-stat">
              <div class="stat-value">{{ sections.length }}</div>
              <div class="stat-label">أقسام الخدمات</div>
            </div>
            <div class="services-hero-stat">
              <div class="stat-value">{{ servicesCount }}</div>
              <div class="stat-label">خدمة متاحة</div>
            </div>
          </div>
        </div>
    </section>

    <VContainer :max-width="'var(--shk-container-max-width)'" class="py-8">
      <BaseSkeleton v-if="pending" type="article" :lines="6" />

      <BaseErrorState
        v-else-if="error"
        :code="errorCode"
        :title="'تعذّر تحميل الخدمات'"
        :description="errorMessage"
        @retry="refresh"
      />

      <BaseEmptyState
        v-else-if="!sections.length"
        icon="mdi-cog-outline"
        title="لا توجد خدمات بعد"
        text="ستظهر خدمات المنصة هنا بمجرد إعدادها من لوحة الإدارة."
      />

      <template v-else>
        <section
          v-for="(group, groupIndex) in sections"
          :key="group.slug"
          class="mb-10"
          data-aos="fade-up"
          :data-aos-delay="(groupIndex % 4) * 100"
        >
          <h2 v-if="group.title.trim()" class="services-section-title mb-5">{{ group.title }}</h2>

          <VRow class="gy-4 gx-3">
            <VCol
              v-for="(service, index) in groupItems(group)"
              :key="index"
              cols="12"
              md="6"
              lg="4"
              data-aos="fade-up"
              :data-aos-delay="(index % 6) * 80"
            >
              <BaseCard border class="service-card h-100 pa-6">
                <div class="service-icon-wrap mb-4">
                  <VIcon :icon="service.icon ?? 'mdi-cog-outline'" size="30" />
                </div>
                <h3 class="service-title text-h6 font-weight-bold text-ink mb-2">
                  {{ service.title }}
                </h3>
                <p v-if="service.text" class="service-text text-body-2 text-slate-600 mb-0">
                  {{ service.text }}
                </p>
                <NuxtLink
                  v-if="service.link"
                  :to="service.link"
                  class="service-link text-decoration-none mt-4 d-inline-flex align-center ga-2"
                >
                  {{ service.ctaLabel ?? 'معرفة المزيد' }}
                  <VIcon icon="mdi-chevron-left" size="18" />
                </NuxtLink>
              </BaseCard>
            </VCol>
          </VRow>
        </section>
      </template>
    </VContainer>
  </div>
</template>

<script setup lang="ts">
import type { HomeSection } from '~/types/home'
import { api, mapFetchError } from '~/utils/http'
import { absoluteUrl } from '~/utils/seo'

interface ServiceItem {
  icon?: string
  title?: string
  text?: string
  ctaLabel?: string
  link?: string
}

const { data, pending, error, refresh } = await useAsyncData(
  'services-page',
  async (): Promise<HomeSection[]> => {
    const res = await api<{ data: HomeSection[] }>('/api/v1/services')
    return res.data ?? []
  },
  { lazy: true },
)

const sections = computed<HomeSection[]>(() => (data.value ?? []).filter((s) => s.is_visible))

const servicesCount = computed(() => sections.value.reduce((acc, s) => acc + groupItems(s).length, 0))

/** يستخرج العناصر المخصصة (custom) من قسم الخدمات. */
function groupItems(section: HomeSection): ServiceItem[] {
  return (section.items ?? [])
    .filter((item) => item.type === 'custom' && item.custom)
    .map((item, index): ServiceItem => ({
      icon: item.custom?.icon,
      title: item.custom?.title?.trim() || `خدمة ${index + 1}`,
      text: item.custom?.text?.trim() || undefined,
      ctaLabel: item.custom?.cta_label?.trim() || undefined,
      link: item.custom?.link?.trim() || undefined,
    }))
    .filter((service) => Boolean(service.title))
}

const errorCode = computed(() => mapFetchError(error.value).code)
const errorMessage = computed(() => mapFetchError(error.value).message)

const siteUrl = useRuntimeConfig().public.siteUrl

useSeoMeta({
  title: 'خدماتنا — شبكني',
  description: 'خدمات منصة شبكني: افتح متجرك، سوّق واربح، ودفع محمي وتوصيل تتبّعه لحظيًا واسترجاع مرن وتقييمات موثوقة.',
  ogTitle: 'خدماتنا — شبكني',
  ogDescription: 'خدمات منصة شبكني: البيع، التسوّق، والتسويق في مكان واحد.',
  ogType: 'website',
})

useHead({
  link: () => [{ rel: 'canonical', href: absoluteUrl('/services', siteUrl) }],
})
</script>

<style scoped>
/* ─── Hero ─── */
.services-hero {
  position: relative;
  background: var(--shk-gradient-primary);
  color: #fff;
  padding-block: 3.5rem 3rem;
  overflow: hidden;
}

.services-hero-inner {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
}

.services-hero-content { max-width: 620px; }

.services-hero-badge {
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

.services-hero-title {
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: 800;
  color: #fff;
  line-height: 1.2;
  letter-spacing: -0.02em;
  margin: 0;
}

.services-hero-sub {
  font-size: 0.9375rem;
  color: rgba(255, 255, 255, 0.78);
  line-height: 1.7;
}

.services-hero-stats {
  flex-direction: column;
  gap: 0.875rem;
  flex-shrink: 0;
}

.services-hero-stat {
  background: var(--shk-glass-bg-strong);
  border: 1px solid var(--shk-glass-border);
  backdrop-filter: blur(12px);
  border-radius: var(--shk-radius-xl);
  padding: 1rem 1.5rem;
  text-align: center;
  min-width: 140px;
}

.services-hero-stat .stat-value {
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--shk-color-accent-vivid);
  line-height: 1;
  margin-bottom: 0.25rem;
}

.services-hero-stat .stat-label {
  font-size: 0.8125rem;
  color: rgba(255, 255, 255, 0.65);
}



/* ─── Section head ─── */
.services-section-head {
  margin-inline: 0.25rem;
  border-inline-start: 3px solid var(--shk-color-gold-400);
  padding-inline-start: 0.9rem;
}

.services-section-title {
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--shk-color-navy-800);
  margin-inline: 0.25rem;
  border-inline-start: 3px solid var(--shk-color-gold-400);
  padding-inline-start: 0.9rem;
}

/* ─── Card ─── */
.service-icon-wrap {
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--shk-radius-lg);
  background: var(--shk-gradient-accent);
  color: #fff;
  box-shadow: var(--shk-shadow-sm);
}

.service-title { line-height: 1.3; }

.service-link {
  color: var(--shk-color-accent);
  font-weight: 700;
  font-size: 0.9375rem;
  transition: gap 0.2s ease;
  gap: 0.35rem;
}
.service-link:hover { gap: 0.6rem; }
</style>
