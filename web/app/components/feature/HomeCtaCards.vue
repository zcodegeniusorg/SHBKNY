<template>
  <section class="home-cta-section">
    <VContainer :max-width="'var(--shk-container-max-width)'">
      <div class="cta-grid">

        <!-- أنشئ متجرك (يمين في RTL - كحلي) -->
        <div class="cta-card cta-card--store">
          <div class="cta-card-content">
            <h3 class="cta-card-title">أنشئ متجرك الآن</h3>
            <p class="cta-card-desc">
              أطلق متجرك في دقائق وحقق مبيعات أكبر
            </p>
            <NuxtLink to="/stores/create" class="cta-card-btn">
              افتح متجرك مجانًا
            </NuxtLink>
          </div>
          <div class="cta-card-media">
            <img :src="'/images/cta-store.jpg'" alt="متجر إلكتروني" class="cta-card-img" />
          </div>
        </div>

        <!-- انضم كمسوّق (يسار في RTL - بنفسجي) -->
        <div class="cta-card cta-card--marketer">
          <div class="cta-card-content">
            <h3 class="cta-card-title cta-card-title--gold">انضم كمسوّق</h3>
            <p class="cta-card-desc">
              سوّق منتجات المتاجر واربح عمولة مجزية
            </p>
            <NuxtLink to="/influencers/join" class="cta-card-btn">
              ابدأ التسويق الآن
            </NuxtLink>
          </div>
          <div class="cta-card-media cta-card-media--marketer">
            <img :src="'/images/cta-marketer.jpg'" alt="تسويق بالعمولة" class="cta-card-img" />
          </div>
        </div>

      </div>
    </VContainer>
  </section>
</template>

<script setup lang="ts">
defineOptions({ name: 'HomeCtaCards' })
</script>

<style scoped>
.home-cta-section {
  padding: 1rem 0 0.5rem;
}

.cta-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.85rem;
}

@media (max-width: 860px) {
  .cta-grid { grid-template-columns: 1fr; }
}

/* ═══ البطاقة الأساسية ═══ */
.cta-card {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0;
  min-height: 150px;
  border-radius: var(--shk-radius-xl);
  overflow: hidden;
  box-shadow: 0 8px 28px rgba(10, 21, 42, 0.35);
}

.cta-card--store {
  background: linear-gradient(135deg, #071a3e 0%, #0d2a5a 50%, #163672 100%);
}

.cta-card--marketer {
  background: linear-gradient(135deg, #1e1245 0%, #2e1a68 50%, #3d2080 100%);
}

.cta-card-content {
  position: relative;
  z-index: 2;
  flex: 1 1 auto;
  min-width: 0;
  padding: 1.2rem 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: right;
  gap: 0.4rem;
}

.cta-card-title {
  font-family: var(--shk-font-family-display);
  font-size: 1.3rem;
  font-weight: 900;
  margin: 0;
  color: #fff;
  line-height: 1.25;
}

.cta-card-title--gold {
  background: var(--shk-gradient-gold);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.cta-card-desc {
  font-size: 0.84rem;
  color: rgba(255, 255, 255, 0.78);
  margin: 0;
  line-height: 1.5;
  max-width: 28ch;
}

.cta-card-btn {
  display: inline-flex;
  align-items: center;
  margin-top: 0.4rem;
  padding: 0.5rem 1.2rem;
  background: var(--shk-gradient-gold);
  color: var(--shk-color-navy-800);
  font-family: var(--shk-font-family-display);
  font-size: 0.88rem;
  font-weight: 800;
  text-decoration: none;
  border-radius: var(--shk-radius-lg);
  box-shadow: 0 3px 12px rgba(223, 170, 89, 0.4);
  transition: box-shadow 0.2s ease, transform 0.15s ease;
  white-space: nowrap;
}

.cta-card-btn:hover {
  box-shadow: var(--shk-shadow-accent-strong);
  transform: translateY(-1px);
  color: var(--shk-color-navy-800);
}

/* الصورة */
.cta-card-media {
  flex: 0 0 auto;
  width: 44%;
  max-width: 300px;
  align-self: stretch;
  overflow: hidden;
}

.cta-card-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

@media (max-width: 599px) {
  .cta-card {
    flex-direction: column-reverse;
    align-items: stretch;
  }
  .cta-card-content {
    align-items: center;
    text-align: center;
  }
  .cta-card-desc { max-width: none; }
  .cta-card-media {
    width: 100%;
    max-width: none;
    height: 110px;
  }
}
</style>
