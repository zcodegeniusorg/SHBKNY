<template>
  <div class="auth-page">
    <!-- Brand Panel -->
    <div class="auth-brand-panel d-none d-md-flex">
      <div class="auth-brand-inner" data-aos="fade-right" data-aos-duration="900">
        <div class="auth-brand-logo mb-8">
          <VIcon icon="mdi-hexagon-multiple" size="48" class="auth-brand-icon mb-3" />
          <div class="auth-brand-name">شبكني</div>
          <div class="auth-brand-latin">SHBKNY</div>
        </div>
        <h2 class="auth-brand-headline mb-4">انضم إلى مجتمع التسوّق الذكي</h2>
        <p class="auth-brand-sub mb-10">
          سجّل في دقيقة واحدة، وابدأ التسوّق من آلاف المنتجات من متاجر موثوقة.
        </p>
        <div class="auth-steps">
          <div v-for="(step, i) in steps" :key="step" class="auth-step">
            <div class="auth-step-num">{{ i + 1 }}</div>
            <span>{{ step }}</span>
          </div>
        </div>
      </div>
      <div class="auth-orb auth-orb-1" />
      <div class="auth-orb auth-orb-2" />
    </div>

    <!-- Form Panel -->
    <div class="auth-form-panel">
      <div class="auth-form-inner" data-aos="fade-left" data-aos-duration="900">
        <!-- Mobile brand -->
        <div class="d-flex d-md-none align-center ga-2 mb-8">
          <VIcon icon="mdi-hexagon-multiple" size="28" color="primary" />
          <span class="text-h6 font-weight-bold text-primary">شبكني</span>
        </div>

        <div class="auth-form-header mb-7">
          <h1 class="auth-form-title">إنشاء حساب جديد ✨</h1>
          <p class="auth-form-subtitle">سجّل الآن لتتسوّق من متاجر شبكني</p>
        </div>

        <Transition name="shk-fade">
          <BaseAlert
            v-if="alert"
            :model-value="!!alert"
            type="error"
            title="تعذّر إنشاء الحساب"
            :text="alert"
            class="mb-5"
            dismissible
            @update:model-value="alert = ''"
          />
        </Transition>

        <VForm @submit.prevent="submit">
          <BaseTextField
            v-model="form.name"
            label="الاسم الكامل"
            :error-messages="fields.name"
            autocomplete="name"
            prepend-inner-icon="mdi-account-outline"
            class="mb-4"
          />
          <BaseTextField
            v-model="form.email"
            label="البريد الإلكتروني"
            type="email"
            :error-messages="fields.email"
            autocomplete="email"
            prepend-inner-icon="mdi-email-outline"
            class="mb-4"
          />
          <BaseTextField
            v-model="form.phone"
            label="رقم الهاتف (اختياري)"
            type="tel"
            inputmode="tel"
            dir="ltr"
            :error-messages="fields.phone"
            autocomplete="tel"
            prepend-inner-icon="mdi-phone-outline"
            class="mb-4"
          />
          <BaseTextField
            v-model="form.password"
            label="كلمة المرور"
            :type="showPassword ? 'text' : 'password'"
            :error-messages="fields.password"
            autocomplete="new-password"
            prepend-inner-icon="mdi-lock-outline"
            :append-inner-icon="showPassword ? 'mdi-eye-off-outline' : 'mdi-eye-outline'"
            class="mb-4"
            @click:append-inner="showPassword = !showPassword"
          />
          <BaseTextField
            v-model="form.password_confirmation"
            label="تأكيد كلمة المرور"
            :type="showPassword ? 'text' : 'password'"
            :error-messages="fields.password_confirmation"
            autocomplete="new-password"
            prepend-inner-icon="mdi-lock-check-outline"
            class="mb-5"
          />

          <!-- Mandatory policies -->
          <div v-if="mandatoryPages.length" class="policies-block mb-5">
            <VDivider class="mb-4" />
            <div class="text-body-2 text-slate-600 mb-3">
              الموافقة على السياسات الإلزامية:
            </div>
            <div
              v-for="page in mandatoryPages"
              :key="page.key"
              class="consent-row mb-2"
            >
              <VCheckbox
                :model-value="Boolean(agreements[page.key])"
                :disabled="submitting"
                color="accent"
                hide-details
                density="compact"
                @update:model-value="agreements[page.key] = !!$event"
              />
              <span class="consent-label">
                أوافق على
                <NuxtLink :to="`/legal/${page.key}`" class="link-primary font-weight-semibold" target="_blank">
                  {{ page.title }}
                </NuxtLink>
              </span>
            </div>
            <p v-if="fields.consents?.length" class="text-caption text-error mt-1 mb-0">
              {{ fields.consents[0] }}
            </p>
          </div>

          <BaseButton
            label="إنشاء الحساب"
            type="submit"
            block
            :loading="submitting"
            :disabled="submitting"
            min-height="52"
            class="mb-4"
          />
        </VForm>

        <div class="text-center text-body-2">
          <span class="text-slate-600">لديك حساب بالفعل؟ </span>
          <NuxtLink to="/login" class="link-primary font-weight-semibold">سجّل دخولك</NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { safeRedirect } from '~/utils/safe-redirect'
import { useAuthStore } from '~/stores/auth'
import { useAuth } from '~/composables/useAuth'
import { api } from '~/utils/http'
import type { ApiEnvelope } from '~/types/auth'
import type { LegalPageListItem } from '~/types/legal'

definePageMeta({ layout: false, middleware: ['guest'] })

useHead({ title: 'إنشاء حساب — شبكني' })

const router = useRouter()
const route = useRoute()
const auth = useAuth()
const store = useAuthStore()

const submitting = ref(false)
const showPassword = ref(false)
const alert = ref('')
const fields = reactive<Record<string, string[]>>({ name: [], email: [], phone: [], password: [], password_confirmation: [], consents: [] })
const form = reactive({ name: '', email: '', phone: '', password: '', password_confirmation: '' })

const steps = ['أنشئ حسابك في ثوانٍ', 'تصفّح آلاف المنتجات', 'ادفع بأمان تام', 'اكسب نقاط مع كل طلب']

const legalPages = ref<LegalPageListItem[]>([])
const agreements = reactive<Record<string, boolean>>({})
const mandatoryPages = computed(() => legalPages.value.filter((p) => p.is_mandatory))

onMounted(async () => {
  try {
    const res = await api<ApiEnvelope<LegalPageListItem[]>>('/api/v1/legal-pages')
    legalPages.value = res.data
    legalPages.value.forEach((p) => {
      if (p.is_mandatory) agreements[p.key] = true
    })
  } catch { /* تُعرض السياسات عند فشل التسجيل */ }
})

async function submit() {
  alert.value = ''
  Object.keys(fields).forEach((key) => (fields[key] = []))

  const hasContact = Boolean(form.email.trim() || form.phone.trim())
  if (!form.name.trim() || !hasContact || form.password.length < 8) {
    if (!form.name.trim()) fields.name = ['أدخل اسمك']
    if (!hasContact) fields.email = ['أدخل البريد الإلكتروني أو رقم الهاتف']
    if (form.password.length < 8) fields.password = ['كلمة المرور 8 أحرف على الأقل']
    return
  }
  if (form.password !== form.password_confirmation) {
    fields.password_confirmation = ['كلمتا المرور غير متطابقتين']
    return
  }
  const pendingMandatory = mandatoryPages.value.filter((p) => !agreements[p.key])
  if (pendingMandatory.length) {
    fields.consents = ['الموافقة على السياسات الإلزامية مطلوبة']
    return
  }

  submitting.value = true
  try {
    const otp = await store.register({
      name: form.name.trim(),
      email: form.email.trim() || undefined,
      phone: form.phone.trim() || undefined,
      password: form.password,
      password_confirmation: form.password_confirmation,
      consents: mandatoryPages.value.map((p) => ({
        policy_key: p.key,
        policy_version: String(p.version),
        consent_type: agreements[p.key] === false ? 'rejection' : 'agreement',
      })),
    })
    if (otp === null) {
      await router.push(safeRedirect(route.query.redirect) ?? '/')
      return
    }
    await router.push('/verify-otp')
  } catch (error) {
    const mapped = auth.toError(error)
    Object.assign(fields, mapped.details)
    alert.value = mapped.details.consents ? 'تعذّر حفظ الموافقات على السياسات الإلزامية.' : mapped.message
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
  flex: 0 0 42%;
  max-width: 500px;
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

.auth-brand-icon { color: var(--shk-color-accent-vivid); }
.auth-brand-name {
  font-size: 2rem; font-weight: 700; color: #fff;
  letter-spacing: -0.02em; line-height: 1;
}
.auth-brand-latin {
  font-family: var(--shk-font-family-latin);
  font-size: 0.68rem; font-weight: 600; letter-spacing: 0.25em;
  color: var(--shk-color-accent-vivid); margin-top: 4px;
}
.auth-brand-headline {
  font-size: 1.625rem; font-weight: 700; color: #fff; line-height: 1.3;
}
.auth-brand-sub {
  font-size: 0.9375rem; color: rgba(255,255,255,0.72); line-height: 1.7;
}

.auth-steps {
  display: flex; flex-direction: column; gap: 0.875rem;
}
.auth-step {
  display: flex; align-items: center; gap: 0.875rem;
  color: rgba(255,255,255,0.85); font-size: 0.9rem;
}
.auth-step-num {
  width: 32px; height: 32px;
  border-radius: 50%;
  background: var(--shk-glass-bg-strong);
  border: 1px solid var(--shk-glass-border);
  display: flex; align-items: center; justify-content: center;
  font-size: 0.8125rem; font-weight: 700; color: var(--shk-color-accent-vivid);
  flex-shrink: 0;
}

.auth-orb { position: absolute; border-radius: 50%; pointer-events: none; z-index: 1; }
.auth-orb-1 {
  width: 480px; height: 480px; top: -160px; inset-inline-end: -200px;
  background: radial-gradient(circle, rgba(0,180,183,0.28), transparent 60%);
}
.auth-orb-2 {
  width: 380px; height: 380px; bottom: -140px; inset-inline-start: -120px;
  background: radial-gradient(circle, rgba(30,158,110,0.22), transparent 60%);
}

/* ─── Form Panel ─── */
.auth-form-panel {
  flex: 1;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 2.5rem 1.5rem;
  overflow-y: auto;
}

.auth-form-inner {
  width: 100%;
  max-width: 420px;
  padding-block: 1rem;
}

.auth-form-title {
  font-size: 1.625rem; font-weight: 700;
  color: var(--shk-color-ink); margin-bottom: 0.5rem; line-height: 1.25;
}
.auth-form-subtitle {
  color: var(--shk-color-slate-600); font-size: 0.9375rem; margin: 0;
}

/* Policies */
.policies-block { }
.consent-row {
  display: flex; align-items: center; gap: 0.25rem;
}
.consent-label {
  font-size: var(--shk-font-size-sm);
  color: var(--shk-color-ink);
  line-height: 1.5;
}

/* Links */
.link-primary {
  color: var(--shk-color-accent); text-decoration: none;
  transition: color var(--shk-duration-fast) ease;
}
.link-primary:hover {
  color: var(--shk-color-accent-hover); text-decoration: underline;
}

/* Fade transition */
.shk-fade-enter-active,
.shk-fade-leave-active {
  transition: opacity var(--shk-duration-base) ease, transform var(--shk-duration-base) ease;
}
.shk-fade-enter-from,
.shk-fade-leave-to { opacity: 0; transform: translateY(-8px); }
</style>