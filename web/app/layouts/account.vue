<template>
  <NuxtLayout name="default">
    <section class="account-hero">
      <VContainer :max-width="'var(--shk-container-max-width)'">
        <div class="account-hero-inner d-flex align-center flex-wrap ga-4">
          <div class="account-hero-icon">
            <VIcon icon="mdi-account-circle-outline" size="30" />
          </div>
          <div>
            <div class="account-hero-badge mb-2">
              <VIcon icon="mdi-shield-account-outline" size="14" class="me-1" />
              منطقة خاصة
            </div>
            <h1 class="account-hero-title mb-0">حسابي</h1>
            <p class="account-hero-sub mb-0 mt-1">
              إدارة بياناتك الشخصية وعناوينك وإعداداتك.
            </p>
          </div>
        </div>
      </VContainer>
      <div class="account-decor account-decor-1" />
      <div class="account-decor account-decor-2" />
    </section>

    <VContainer :max-width="'var(--shk-container-max-width)'" class="py-8">
      <VRow>
        <VCol cols="12" md="4" lg="2">
          <AccountNav class="mb-4" />
        </VCol>
        <VCol cols="12" md="8" lg="10">
          <slot />
        </VCol>
      </VRow>
    </VContainer>
  </NuxtLayout>
</template>

<script setup lang="ts">
useSeoMeta({ robots: 'noindex, nofollow' })
</script>

<style scoped>
.account-hero {
  position: relative;
  background: var(--shk-gradient-primary);
  color: #fff;
  padding-block: 3rem 2.5rem;
  overflow: hidden;
}

.account-hero-inner {
  position: relative;
  z-index: 2;
}

.account-hero-icon {
  width: 64px;
  height: 64px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--shk-radius-xl);
  background: var(--shk-gradient-accent);
  color: #fff;
  box-shadow: var(--shk-shadow-accent);
}

.account-hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  color: var(--shk-color-accent-vivid);
  font-size: 0.8125rem;
  font-weight: 600;
}

.account-hero-title {
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 800;
  color: #fff;
  line-height: 1.2;
  margin: 0;
}

.account-hero-sub {
  font-size: 0.9375rem;
  color: rgba(255, 255, 255, 0.78);
}

.account-decor {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  z-index: 1;
}
.account-decor-1 {
  width: 360px;
  height: 360px;
  top: -150px;
  inset-inline-end: -100px;
  background: radial-gradient(circle, rgba(0, 180, 183, 0.28), transparent 65%);
}
.account-decor-2 {
  width: 240px;
  height: 240px;
  bottom: -120px;
  inset-inline-start: -40px;
  background: radial-gradient(circle, rgba(0, 160, 187, 0.16), transparent 65%);
}
</style>