<template>
  <footer class="shk-footer">

    <!-- ══ الفوتر الرئيسي ══ -->
    <div class="footer-main">
      <VContainer :max-width="'var(--shk-container-max-width)'" fluid class="px-4">
        <div class="footer-grid">

          <!-- عمود: الشعار + التواصل -->
          <div class="footer-col footer-col--brand">
            <NuxtLink to="/" class="footer-brand">
              <img :src="logoSrc" alt="SHBKNY" class="footer-logo-mark" width="58" height="42" />
              <span class="footer-brand-text">
                <span class="footer-logo-name">SHBKNY</span>
                <span class="footer-logo-sub">منصة المتاجر والمسوقين والخدمات</span>
              </span>
            </NuxtLink>

            <!-- وسائل التواصل -->
            <div class="footer-socials-label">تابعنا على منصات التواصل</div>
            <div class="footer-socials">
              <a href="#" class="footer-social-btn footer-social-yt" aria-label="YouTube">
                <VIcon icon="mdi-youtube" size="18" />
              </a>
              <a href="#" class="footer-social-btn footer-social-tt" aria-label="TikTok">
                <VIcon icon="mdi-music-note" size="18" />
              </a>
              <a href="#" class="footer-social-btn footer-social-snap" aria-label="Snapchat">
                <VIcon icon="mdi-ghost" size="18" />
              </a>
              <a href="#" class="footer-social-btn footer-social-ig" aria-label="Instagram">
                <VIcon icon="mdi-instagram" size="18" />
              </a>
              <a href="#" class="footer-social-btn footer-social-x" aria-label="X">
                <VIcon icon="mdi-twitter" size="18" />
              </a>
              <a href="#" class="footer-social-btn footer-social-tg" aria-label="Telegram">
                <VIcon icon="mdi-send" size="18" />
              </a>
            </div>
          </div>

          <!-- عمود: من نحن -->
          <div class="footer-col">
            <h4 class="footer-col-title">من نحن</h4>
            <ul class="footer-links-list">
              <li><NuxtLink to="/about" class="footer-link">عن SHBKNY</NuxtLink></li>
              <li><NuxtLink to="/about#vision" class="footer-link">رؤيتنا ورسالتنا</NuxtLink></li>
              <li><NuxtLink to="/about#features" class="footer-link">مزايا المنصة</NuxtLink></li>
              <li><NuxtLink to="/partner" class="footer-link">فرص الشراكة</NuxtLink></li>
            </ul>
          </div>

          <!-- عمود: الدعم والمساعدة -->
          <div class="footer-col">
            <h4 class="footer-col-title">الدعم والمساعدة</h4>
            <ul class="footer-links-list">
              <li><NuxtLink to="/help" class="footer-link">مركز المساعدة</NuxtLink></li>
              <li><NuxtLink to="/faq" class="footer-link">الأسئلة الشائعة</NuxtLink></li>
              <li><NuxtLink to="/contact" class="footer-link">تواصل معنا</NuxtLink></li>
              <li><NuxtLink to="/report" class="footer-link">الإبلاغ عن مشكلة</NuxtLink></li>
            </ul>
          </div>

          <!-- عمود: سياسة الموقع -->
          <div class="footer-col">
            <h4 class="footer-col-title">سياسة الموقع</h4>
            <ul class="footer-links-list">
              <li><NuxtLink to="/legal/terms" class="footer-link">الشروط والأحكام</NuxtLink></li>
              <li><NuxtLink to="/legal/privacy-policy" class="footer-link">سياسة الخصوصية</NuxtLink></li>
              <li><NuxtLink to="/legal/returns" class="footer-link">سياسة الاسترجاع والاستبدال</NuxtLink></li>
              <li><NuxtLink to="/legal/shipping" class="footer-link">حقوق الملكية</NuxtLink></li>
            </ul>
          </div>

        </div>
      </VContainer>
    </div>

    <!-- ══ الشريط السفلي ══ -->
    <div class="footer-bottom">
      <VContainer :max-width="'var(--shk-container-max-width)'" fluid class="px-4">
        <div class="footer-bottom-inner">

          <!-- يسار: تطبيقات الجوال -->
          <div class="footer-apps">
            <span class="footer-app-label">حمّل التطبيق الآن</span>
            <a href="#" class="app-badge">
              <VIcon icon="mdi-google-play" size="20" class="me-1" />
              <span class="app-badge-text"><small>GET IT ON</small>Google Play</span>
            </a>
            <a href="#" class="app-badge">
              <VIcon icon="mdi-apple" size="20" class="me-1" />
              <span class="app-badge-text"><small>Download on the</small>App Store</span>
            </a>
          </div>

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

const year = new Date().getFullYear()

// شعارات من الإعدادات العامة (المخزن يُجلب مرة واحدة لكل جلسة).
const site = usePublicSettings()
const assetUrl = useAssetUrl()
const logoSrc = computed(
  () => site.str('site.logo_url') ? assetUrl(site.str('site.logo_url')) : '/images/logo-sk.png',
)
</script>

<style scoped>
/* ═══ الفوتر الرئيسي ═══ */
.shk-footer {
  background: linear-gradient(180deg, #091830 0%, #050F21 100%);
  color: #fff;
}

.footer-main {
  padding: 2.5rem 0 1.75rem;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.3fr 1fr 1fr 1fr;
  gap: 2rem;
}

@media (max-width: 1024px) {
  .footer-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 600px) {
  .footer-grid { grid-template-columns: 1fr; }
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
  font-family: var(--shk-font-family-brand);
  font-size: 1.3rem;
  font-weight: 900;
  letter-spacing: 0.08em;
  color: #fff;
  line-height: 1.1;
}

.footer-logo-sub {
  font-size: 0.65rem;
  color: var(--shk-color-gold-200);
  line-height: 1.4;
  opacity: 0.9;
}

/* السوشيال */
.footer-socials-label {
  font-size: 0.82rem;
  font-weight: 600;
  color: rgba(255,255,255,0.7);
  margin-top: 0.3rem;
}

.footer-socials {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.footer-social-btn {
  width: 36px;
  height: 36px;
  border-radius: var(--shk-radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  text-decoration: none;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.footer-social-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 14px rgba(0,0,0,0.5);
}

.footer-social-yt   { background: #E50914; }
.footer-social-tt   { background: #010101; border: 1px solid rgba(255,255,255,0.18); }
.footer-social-snap { background: #FFFC00; color: #000 !important; }
.footer-social-snap :deep(.v-icon) { color: #000 !important; }
.footer-social-ig   { background: linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888); }
.footer-social-x    { background: #0A0A0A; border: 1px solid rgba(255,255,255,0.22); }
.footer-social-tg   { background: #0A7CFF; }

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

/* تطبيقات */
.footer-apps {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.footer-app-label {
  display: inline-flex;
  align-items: center;
  height: 30px;
  padding: 0 0.8rem;
  border: 1px solid var(--shk-color-gold-300);
  border-radius: var(--shk-radius-full);
  color: var(--shk-color-gold-200);
  font-size: 0.75rem;
  font-weight: 700;
  white-space: nowrap;
}

.app-badge {
  display: inline-flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: var(--shk-radius-md);
  color: #fff;
  padding: 0.22rem 0.55rem;
  text-decoration: none;
  transition: background 0.2s ease, border-color 0.2s ease;
}

.app-badge:hover {
  background: rgba(255, 255, 255, 0.12);
  border-color: var(--shk-color-gold-300);
}

.app-badge-text {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
  font-size: 0.7rem;
  font-weight: 700;
}

.app-badge-text small {
  font-size: 0.5rem;
  font-weight: 500;
  opacity: 0.75;
  letter-spacing: 0.04em;
}
</style>
