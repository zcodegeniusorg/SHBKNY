<template>
<footer class="shk-footer text-on-primary">
  <VContainer :max-width="'var(--shk-container-max-width)'" class="py-6">
      <VRow class="align-start">
        <!-- Brand -->
        <VCol cols="12" md="4" lg="5">
          <div class="text-h5 font-weight-bold mb-2">SHBKNY · شبكني</div>
          <p class="text-body-2 text-grey-lighten-2 mb-4 lh-relaxed">
            وجهتك الأولى للتسوّق عبر الإنترنت — تصل شبكات التجارة المحلية بيننا ومعاً
            نحو تجربة تسوّق أذكى وأسرع.
          </p>
          <div class="d-flex align-center ga-3">
            <VBtn
              v-for="social in socials"
              :key="social.icon"
              :href="social.href"
              target="_blank"
              variant="tonal"
              color="primary-emphasis"
              :icon="social.icon"
              :aria-label="social.name"
            />
          </div>
          <BaseBadge
            label="تسوّق آمن 100%"
            color="primary-emphasis"
            text-color="on-primary"
            class="mt-4"
            prepend-icon="mdi-shield-check-outline"
            variant="tonal"
          />
        </VCol>

        <!-- Columns -->
        <VCol v-for="group in columns" :key="group.title" cols="6" md="2" lg="2">
          <div class="text-subtitle-2 font-weight-semibold mb-3">{{ group.title }}</div>
          <ul class="shk-footer-links">
            <li v-for="link in group.links" :key="link.label">
              <NuxtLink :to="link.to" class="shk-footer-link">{{ link.label }}</NuxtLink>
            </li>
          </ul>
        </VCol>
      </VRow>

      <VDivider color="on-primary" opacity="0.15" class="my-4" />

      <div class="text-body-2 d-flex flex-wrap align-center justify-space-between ga-2">
        <span>© {{ year }} شبكني SHBKNY — جميع الحقوق محفوظة.</span>
        <div class="d-flex align-center ga-4">
          <BaseBadge label="KWD 🇰🇼" color="primary-emphasis" text-color="on-primary" variant="tonal" />
          <BaseBadge label="عربي" color="primary-emphasis" text-color="on-primary" variant="tonal" />
        </div>
      </div>
    </VContainer>
  </footer>
</template>

<script setup lang="ts">
const year = new Date().getFullYear()

const socials = [
  { name: 'Facebook', icon: 'mdi-facebook', href: '#' },
  { name: 'Instagram', icon: 'mdi-instagram', href: '#' },
  { name: 'TikTok', icon: 'mdi-music-note', href: '#' },
  { name: 'X', icon: 'mdi-twitter', href: '#' },
  { name: 'WhatsApp', icon: 'mdi-whatsapp', href: '#' },
] as const

const columns = [
  {
    title: 'تسوّق',
    links: [
      { label: 'الرئيسية', to: '/' },
      { label: 'التصنيفات', to: '/categories' },
      { label: 'المتاجر', to: '/stores' },
      { label: 'الأكثر توفيرًا', to: '/deals' },
    ],
  },
  {
    title: 'الشركة',
    links: [
      { label: 'من نحن', to: '/' },
      { label: 'انضم كمتجر', to: '/stores/join' },
      { label: 'التسويق بالعمولة', to: '/affiliate' },
      { label: 'اتصل بنا', to: '/contact' },
    ],
  },
  {
    title: 'الدعم',
    links: [
      { label: 'مركز المساعدة', to: '/help' },
      { label: 'الشحن والتوصيل', to: '/shipping' },
      { label: 'الإرجاع والاستبدال', to: '/returns' },
      { label: 'الأسئلة الشائعة', to: '/faq' },
    ],
  },
  {
    title: 'قانوني',
    links: [
      { label: 'سياسة الخصوصية', to: '/legal/privacy-policy' },
      { label: 'شروط الاستخدام', to: '/legal/terms' },
      { label: 'سياسة الإرجاع', to: '/legal/returns' },
      { label: 'سياسة الملفات الرقمية', to: '/legal/cookies' },
    ],
  },
] as const
</script>

<style scoped>
.shk-footer {
  background: var(--shk-color-primary);
  color: var(--shk-color-on-primary);
}

.shk-footer-links {
  list-style: none;
  margin: 0;
  padding: 0;
}

.shk-footer-links li + li {
  margin-top: 0.5rem;
}

.shk-footer-link {
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  font-size: var(--shk-font-size-sm);
}

.shk-footer-link:hover {
  color: var(--shk-color-on-primary);
  text-decoration: underline;
}

.lh-relaxed {
  line-height: var(--shk-line-height-relaxed);
}
</style>
