<template>
  <footer class="shk-footer text-on-primary">
    <!-- Newsletter / Top Footer Section -->
    <div class="footer-top">
      <VContainer :max-width="'var(--shk-container-max-width)'" class="py-10">
        <VRow align="center" justify="space-between">
          <VCol cols="12" md="6" class="text-center text-md-start">
            <h3 class="text-h4 font-weight-bold mb-2">ابقى على اطلاع دائماً</h3>
            <p class="text-body-1 opacity-80">انضم إلى نشرتنا البريدية لتصلك أحدث العروض والمنتجات</p>
          </VCol>
          <VCol cols="12" md="6">
            <div class="newsletter-form d-flex ga-2">
              <BaseTextField
                placeholder="أدخل بريدك الإلكتروني"
                variant="solo"
                density="comfortable"
                hide-details
                rounded="pill"
                class="newsletter-input flex-grow-1"
              />
              <VBtn color="accent" height="48" rounded="pill" class="px-6 font-weight-bold" elevation="2">
                اشترك الآن
              </VBtn>
            </div>
          </VCol>
        </VRow>
      </VContainer>
    </div>

    <!-- Main Footer Links -->
    <VContainer :max-width="'var(--shk-container-max-width)'" class="py-12">
      <VRow class="align-start">
        <!-- Brand -->
        <VCol cols="12" md="4" lg="5">
          <div class="footer-brand mb-4">
            <span class="brand-ar">شبكني</span>
            <span class="brand-latin">SHBKNY</span>
          </div>
          <p class="text-body-1 text-grey-lighten-2 mb-6 lh-relaxed pe-md-10">
            وجهتك الأولى للتسوّق عبر الإنترنت — نصل شبكات التجارة المحلية بيننا ومعاً نحو تجربة تسوّق أذكى وأسرع.
          </p>
          <div class="d-flex align-center ga-3">
            <VBtn
              v-for="social in socials"
              :key="social.icon"
              :href="social.href"
              target="_blank"
              variant="elevated"
              color="surface"
              class="social-btn text-primary"
              :icon="social.icon"
              :aria-label="social.name"
              size="small"
              elevation="2"
            />
          </div>
        </VCol>

        <!-- Columns -->
        <VCol v-for="group in columns" :key="group.title" cols="6" md="2" lg="2">
          <h4 class="footer-col-title mb-4">{{ group.title }}</h4>
          <ul class="shk-footer-links">
            <li v-for="link in group.links" :key="link.label">
              <NuxtLink :to="link.to" class="shk-footer-link">
                <VIcon icon="mdi-chevron-left" size="14" class="me-1 opacity-50 link-icon" />
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </VCol>
      </VRow>

      <VDivider color="on-primary" opacity="0.2" class="my-8" />

      <!-- Bottom Footer -->
      <div class="footer-bottom d-flex flex-wrap align-center justify-space-between ga-4">
        <div class="d-flex align-center ga-4">
          <BaseBadge label="تسوّق آمن 100%" color="accent" text-color="white" prepend-icon="mdi-shield-check" variant="flat" />
          <BaseBadge label="KWD 🇰🇼" color="surface" text-color="primary" variant="flat" />
          <BaseBadge label="عربي" color="surface" text-color="primary" variant="flat" />
        </div>
        <span class="copyright opacity-80">© {{ year }} شبكني SHBKNY — جميع الحقوق محفوظة.</span>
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
  background: linear-gradient(180deg, var(--shk-color-primary) 0%, #001828 100%);
  color: var(--shk-color-on-primary);
  position: relative;
  overflow: hidden;
}

.footer-top {
  background: rgba(255, 255, 255, 0.03);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.newsletter-input :deep(.v-field) {
  background: rgba(255, 255, 255, 0.95) !important;
}

.footer-brand {
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
  line-height: 1;
}

.footer-brand .brand-ar {
  font-size: 2rem;
  font-weight: 800;
  color: #fff;
}

.footer-brand .brand-latin {
  font-family: var(--shk-font-family-latin);
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.25em;
  color: var(--shk-color-accent);
}

.social-btn {
  transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.social-btn:hover {
  transform: translateY(-4px) scale(1.1);
  background: var(--shk-color-accent) !important;
  color: #fff !important;
}

.footer-col-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: #fff;
  position: relative;
  padding-bottom: 0.5rem;
}

.footer-col-title::after {
  content: '';
  position: absolute;
  bottom: 0;
  right: 0;
  width: 30px;
  height: 3px;
  background: var(--shk-color-accent);
  border-radius: 2px;
}

.shk-footer-links {
  list-style: none;
  margin: 0;
  padding: 0;
}

.shk-footer-links li + li {
  margin-top: 0.75rem;
}

.shk-footer-link {
  color: rgba(255, 255, 255, 0.75);
  text-decoration: none;
  font-size: 0.95rem;
  display: inline-flex;
  align-items: center;
  transition: all 0.2s ease;
}

.shk-footer-link .link-icon {
  transition: transform 0.2s ease;
}

.shk-footer-link:hover {
  color: var(--shk-color-accent);
  transform: translateX(-4px);
}

.shk-footer-link:hover .link-icon {
  transform: translateX(-2px);
  color: var(--shk-color-accent);
  opacity: 1 !important;
}

.lh-relaxed {
  line-height: 1.8;
}

.opacity-80 {
  opacity: 0.8;
}

.copyright {
  font-size: 0.9rem;
}
</style>
