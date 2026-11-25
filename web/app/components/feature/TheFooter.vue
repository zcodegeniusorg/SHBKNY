<template>
  <footer class="shk-footer">

    <!-- ══ الفوتر الرئيسي ══ -->
    <div class="footer-main">
      <VContainer :max-width="'var(--shk-container-max-width)'" fluid class="px-4">
        <div class="footer-grid">

          <!-- عمود الهوية -->
          <div class="footer-col footer-col--brand">
            <NuxtLink to="/" class="footer-brand">
              <img :src="logoSrc" alt="" class="footer-logo-mark" width="58" height="42" />
              <span class="footer-brand-text">
                <span class="footer-logo-name">SHBKNY</span>
                <span class="footer-logo-sub">منصة المتاجر والمشاهير والخدمات</span>
              </span>
            </NuxtLink>

          </div>

          <div class="footer-col">
            <h2 class="footer-col-title">استكشف شبكني</h2>
            <ul class="footer-links-list">
              <li><NuxtLink to="/stores" class="footer-link">المتاجر</NuxtLink></li>
              <li><NuxtLink to="/influencers" class="footer-link">المشاهير</NuxtLink></li>
              <li><NuxtLink to="/services" class="footer-link">الخدمات</NuxtLink></li>
            </ul>
          </div>

          <!-- عمود: الدعم والمساعدة -->
          <div class="footer-col">
            <h2 class="footer-col-title">الدعم والمساعدة</h2>
            <ul class="footer-links-list">
              <li><NuxtLink to="/guide" class="footer-link">دليل الاستخدام</NuxtLink></li>
              <li><NuxtLink to="/account/orders" class="footer-link">تتبع الطلب</NuxtLink></li>
            </ul>
          </div>

          <!-- عمود: سياسة الموقع -->
          <div v-if="legalPages.length" class="footer-col">
            <h2 class="footer-col-title">سياسة الموقع</h2>
            <ul class="footer-links-list">
              <li v-for="page in legalPages" :key="page.key">
                <NuxtLink :to="`/legal/${encodeURIComponent(page.key)}`" class="footer-link">{{ page.title }}</NuxtLink>
              </li>
            </ul>
          </div>

        </div>
      </VContainer>
    </div>

    <!-- ══ الشريط السفلي ══ -->
    <div class="footer-bottom">
      <VContainer :max-width="'var(--shk-container-max-width)'" fluid class="px-4">
        <div class="footer-bottom-inner">

          <!-- وسط: وسائل الدفع -->
          <div class="footer-payment-icons">
            <span class="payment-icon payment-knet">K-Net</span>
            <span class="payment-icon payment-visa">VISA</span>
            <span class="payment-icon payment-mc">
              <span class="mc-circle mc-circle-1" /><span class="mc-circle mc-circle-2" />
            </span>
            <span class="payment-icon payment-apple"><VIcon icon="mdi-apple" size="14" />Pay</span>
            <span class="payment-icon payment-gpay"><b>G</b> Pay</span>
          </div>

          <!-- يمين: حقوق النشر -->
          <div class="footer-shield">
            <VIcon icon="mdi-shield-check-outline" size="16" class="me-1" />
            <span>جميع الحقوق محفوظة © {{ year }} SHBKNY</span>
          </div>

        </div>
      </VContainer>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { useAssetUrl } from '~/composables/useAssetUrl'
import { usePublicSettings } from '~/composables/usePublicSettings'
import { api } from '~/utils/http'
import type { ApiEnvelope } from '~/types/auth'
import type { LegalPageListItem } from '~/types/legal'

const year = new Date().getFullYear()

// شعارات من الإعدادات العامة (المخزن يُجلب مرة واحدة لكل جلسة).
const site = usePublicSettings()
const assetUrl = useAssetUrl()
const logoSrc = computed(
  () => site.str('site.logo_url') ? assetUrl(site.str('site.logo_url')) : '/images/logo-sk.png',
)

const { data: legalPages } = useAsyncData('footer-legal-pages', async () => {
  const response = await api<ApiEnvelope<LegalPageListItem[]>>('/api/v1/legal-pages')
  return response.data ?? []
}, { lazy: true, default: () => [] })
</script>

<style scoped>
/* ═══ الفوتر الرئيسي ═══ */
.shk-footer {
  background: linear-gradient(180deg, #091830 0%, #050F21 100%);
  color: #fff;
}

.footer-main {
  padding: 1rem 0;
}

.footer-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(155px, 1fr));
  gap: 1rem;
}

@media (max-width: 600px) {
  .footer-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .footer-col--brand { grid-column: 1 / -1; }
}

.footer-col {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.footer-col-title {
  font-family: var(--shk-font-family-display);
  font-size: 1rem;
  font-weight: 700;
  color: #fff;
  margin: 0;
}

/* الشعار */
.footer-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  text-decoration: none;
}

.footer-logo-mark {
  height: 42px;
  width: auto;
  object-fit: contain;
  filter: drop-shadow(0 2px 8px rgba(0,0,0,0.5));
}

.footer-brand-text {
  display: flex;
  flex-direction: column;
  text-align: right;
}

.footer-logo-name {
  font-family: var(--shk-font-family-latin);
  font-size: 1.3rem;
  font-weight: var(--shk-font-weight-bold);
  letter-spacing: 0.02em;
  color: #fff;
  line-height: 1.1;
}

.footer-logo-sub {
  font-size: 0.65rem;
  color: var(--shk-color-gold-200);
  line-height: 1.4;
  opacity: 0.9;
}

/* روابط */
.footer-links-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.footer-link {
  color: rgba(255, 255, 255, 0.58);
  text-decoration: none;
  font-size: 0.84rem;
  font-weight: 500;
  transition: color 0.2s ease;
}

.footer-link:hover { color: var(--shk-color-gold-200); }

/* ═══ الشريط السفلي ═══ */
.footer-bottom {
  background: #050F21;
  border-top: 1px solid rgba(255, 255, 255, 0.07);
  padding: 0.9rem 0;
}

.footer-bottom-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.footer-shield {
  display: flex;
  align-items: center;
  font-size: 0.78rem;
  color: rgba(255, 255, 255, 0.5);
}

/* وسائل الدفع */
.footer-payment-icons {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  flex-wrap: wrap;
}

.payment-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 2px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 5px;
  padding: 0.25rem 0.5rem;
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.02em;
  color: #1A1A2E;
  min-width: 44px;
  height: 26px;
}

.payment-knet { background: #14307A; color: #fff; font-style: italic; }
.payment-visa { color: #1A1F71; letter-spacing: 0.06em; }

.payment-mc { position: relative; min-width: 44px; }
.mc-circle { width: 14px; height: 14px; border-radius: 50%; display: inline-block; }
.mc-circle-1 { background: #EB001B; margin-inline-end: -5px; }
.mc-circle-2 { background: rgba(247, 158, 27, 0.9); }

.payment-apple { color: #1A1A2E; }
.payment-gpay { color: #3C4043; }
.payment-gpay b { color: #4285F4; }

</style>
