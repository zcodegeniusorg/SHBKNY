<template>
  <div class="auth-page">
    <!-- Left Panel – Brand -->
    <div class="auth-brand-panel d-none d-md-flex">
      <div class="auth-brand-inner" data-aos="fade-right" data-aos-duration="900">
        <div class="auth-brand-logo mb-8">
          <VIcon icon="mdi-hexagon-multiple" size="48" class="auth-brand-icon mb-3" />
          <div class="auth-brand-name">شبكني</div>
          <div class="auth-brand-latin">SHBKNY</div>
        </div>
        <h2 class="auth-brand-headline mb-4">تسوّق براحة بال</h2>
        <p class="auth-brand-sub mb-10">
          كل ما تحتاجه من متاجر موثوقة في مكان واحد — وصل، ادفع بأمان، قيّم تجربتك.
        </p>
        <div class="auth-trust-list">
          <div v-for="item in trustItems" :key="item.text" class="auth-trust-item">
            <div class="auth-trust-icon">
              <VIcon :icon="item.icon" size="18" />
            </div>
            <span>{{ item.text }}</span>
          </div>
        </div>
      </div>
      <!-- Decorative orbs -->
      <div class="auth-orb auth-orb-1" />
      <div class="auth-orb auth-orb-2" />
    </div>

    <!-- Right Panel – Form -->
    <div class="auth-form-panel">
      <div class="auth-form-inner" data-aos="fade-left" data-aos-duration="900">
        <!-- Mobile brand -->
        <div class="d-flex d-md-none align-center ga-2 mb-8">
          <VIcon icon="mdi-hexagon-multiple" size="28" color="primary" />
          <span class="text-h6 font-weight-bold text-primary">شبكني</span>
        </div>

        <div class="auth-form-header mb-8">
          <h1 class="auth-form-title">مرحبًا بعودتك 👋</h1>
          <p class="auth-form-subtitle">سجّل دخولك للمتابعة إلى حسابك</p>
        </div>

        <Transition name="shk-fade">
          <BaseAlert
            v-if="alert"
            :model-value="!!alert"
            type="error"
            title="تعذّر تسجيل الدخول"
            :text="alert"
            class="mb-5"
            dismissible
            @update:model-value="alert = ''"
          />
        </Transition>

        <VForm @submit.prevent="submit">
          <div class="form-field-group mb-5">
            <BaseTextField
              v-model="form.identifier"
              label="البريد الإلكتروني أو رقم الهاتف"
              type="text"
              :error-messages="fields.identifier"
              autocomplete="username"
              prepend-inner-icon="mdi-account-outline"
            />
          </div>
          <div class="form-field-group mb-2">
            <BaseTextField
              v-model="form.password"
              label="كلمة المرور"
              :type="showPassword ? 'text' : 'password'"
              :error-messages="fields.password"
              autocomplete="current-password"
              prepend-inner-icon="mdi-lock-outline"
              :append-inner-icon="showPassword ? 'mdi-eye-off-outline' : 'mdi-eye-outline'"
              @click:append-inner="showPassword = !showPassword"
            />
          </div>
          <div class="d-flex justify-end mb-6">
            <NuxtLink to="/forgot-password" class="link-muted text-body-2">
              نسيت كلمة المرور؟
            </NuxtLink>
          </div>
          <BaseButton
            label="دخول"
            type="submit"
            block
            :loading="submitting"
            :disabled="submitting"
            min-height="52"
            class="mb-4"
          />
        </VForm>

        <div class="auth-divider mb-4">
          <span>أو</span>
        </div>

        <div class="text-center text-body-2">
          <span class="text-slate-600">ليس لديك حساب؟ </span>
          <NuxtLink :to="{ path: '/register', query: route.query.redirect ? { redirect: route.query.redirect } : {} }" class="link-primary font-weight-semibold">أنشئ حسابًا مجانًا</NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { safeRedirect } from '~/utils/safe-redirect'
import { useAuthStore } from '~/stores/auth'
import { useAuth } from '~/composables/useAuth'
import { ADMIN_ROLE_NAMES } from '~/utils/admin-access'

definePageMeta({ layout: false, middleware: ['guest'] })

useHead({ title: 'تسجيل الدخول — شبكني' })

const router = useRouter()
const route = useRoute()
const auth = useAuth()
const store = useAuthStore()

const submitting = ref(false)
const showPassword = ref(false)
const alert = ref('')
const fields = reactive<Record<string, string[]>>({ identifier: [], password: [] })
const form = reactive({ identifier: '', password: '' })

const trustItems = [
  { icon: 'mdi-truck-fast-outline', text: 'شحن سريع ومضمون' },
  { icon: 'mdi-shield-lock-outline', text: 'دفع آمن 100%' },
  { icon: 'mdi-rotate-left', text: 'إرجاع سهل' },
  { icon: 'mdi-hand-coin', text: 'اكسب نقاط مع كل شراء' },
]

async function submit() {
  alert.value = ''
  Object.keys(fields).forEach((key) => (fields[key] = []))

  if (!form.identifier || !form.password) {
    if (!form.identifier) fields.identifier = ['أدخل البريد أو رقم الهاتف']
    if (!form.password) fields.password = ['أدخل كلمة المرور']
    return
  }

  submitting.value = true
  try {
    await store.login({ identifier: form.identifier, password: form.password })
    const redirectQuery = safeRedirect(route.query.redirect)
    const isAdmin = ADMIN_ROLE_NAMES.includes(store.user?.role ?? '')
    const isMerchant = store.user?.role === 'store'
    const defaultPath = isAdmin ? '/admin' : isMerchant ? '/account/store' : '/'
    await router.push(redirectQuery ?? defaultPath)
  } catch (error) {
    const mapped = auth.toError(error)
    Object.assign(fields, mapped.details)
    alert.value = mapped.message
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.auth-page {
  min-height: 100dvh;
  display: flex;
  background: var(--shk-color-background);
}

/* ─── Brand Panel ─── */
.auth-brand-panel {
  flex: 0 0 44%;
  max-width: 520px;
  background: var(--shk-gradient-hero);
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3rem;
}

.auth-brand-inner {
  position: relative;
  z-index: 2;
  max-width: 360px;
}

.auth-brand-icon {
  color: var(--shk-color-accent-vivid);
}

.auth-brand-name {
  font-size: 2rem;
  font-weight: 700;
  color: #fff;
  letter-spacing: -0.02em;
  line-height: 1;
}

.auth-brand-latin {
  font-family: var(--shk-font-family-latin);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.25em;
  color: var(--shk-color-accent-vivid);
  margin-top: 4px;
}

.auth-brand-headline {
  font-size: 1.75rem;
  font-weight: 700;
  color: #fff;
  line-height: 1.3;
}

.auth-brand-sub {
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.72);
  line-height: 1.7;
}

.auth-trust-list {
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
}

.auth-trust-item {
  display: flex;
  align-items: center;
  gap: 0.875rem;
  color: rgba(255, 255, 255, 0.85);
  font-size: 0.9rem;
}

.auth-trust-icon {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: var(--shk-glass-bg-strong);
  border: 1px solid var(--shk-glass-border);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

/* Decorative orbs */
.auth-orb {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  z-index: 1;
}

.auth-orb-1 {
  width: 480px;
  height: 480px;
  top: -160px;
  inset-inline-end: -200px;
  background: radial-gradient(circle, rgba(0, 180, 183, 0.28), transparent 60%);
}

.auth-orb-2 {
  width: 380px;
  height: 380px;
  bottom: -140px;
  inset-inline-start: -120px;
  background: radial-gradient(circle, rgba(30, 158, 110, 0.22), transparent 60%);
}

/* ─── Form Panel ─── */
.auth-form-panel {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 1.5rem;
  overflow-y: auto;
}

.auth-form-inner {
  width: 100%;
  max-width: 420px;
}

.auth-form-title {
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--shk-color-ink);
  margin-bottom: 0.5rem;
  line-height: 1.25;
}

.auth-form-subtitle {
  color: var(--shk-color-slate-600);
  font-size: 0.9375rem;
  margin: 0;
}

.form-field-group {
  position: relative;
}

/* Divider */
.auth-divider {
  position: relative;
  text-align: center;
}

.auth-divider::before {
  content: '';
  position: absolute;
  inset-block: 50%;
  inset-inline: 0;
  height: 1px;
  background: var(--shk-color-gray-300);
}

.auth-divider span {
  position: relative;
  background: var(--shk-color-background);
  padding-inline: 1rem;
  font-size: 0.8125rem;
  color: var(--shk-color-slate-600);
}

/* Links */
.link-primary {
  color: var(--shk-color-accent);
  text-decoration: none;
  transition: color var(--shk-duration-fast) ease;
}

.link-primary:hover {
  color: var(--shk-color-accent-hover);
  text-decoration: underline;
}

.link-muted {
  color: var(--shk-color-slate-600);
  text-decoration: none;
  transition: color var(--shk-duration-fast) ease;
}

.link-muted:hover {
  color: var(--shk-color-accent);
}

/* Transition */
.shk-fade-enter-active,
.shk-fade-leave-active {
  transition: opacity var(--shk-duration-base) ease, transform var(--shk-duration-base) ease;
}
.shk-fade-enter-from,
.shk-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>