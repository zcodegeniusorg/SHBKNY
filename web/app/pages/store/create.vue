<template>
  <div>
    <section class="store-create-hero mb-8">
      <VContainer :max-width="'var(--shk-container-max-width)'">
        <div class="store-create-hero-inner d-flex align-center flex-wrap ga-4" data-aos="fade-down" data-aos-duration="800">
          <div class="store-create-icon">
            <VIcon icon="mdi-store-plus-outline" size="30" />
          </div>
          <div>
            <div class="store-create-badge mb-2">
              <VIcon icon="mdi-rocket-launch-outline" size="14" class="me-1" />
              انضم إلى شبكني
            </div>
            <h1 class="store-create-title mb-1">تقديم طلب إنشاء متجر</h1>
            <p class="store-create-sub mb-0">
              أكمل البيانات أدناه وسيراجع فريقنا طلبك خلال 24-48 ساعة.
            </p>
          </div>
        </div>
      </VContainer>
      <div class="store-create-decor store-create-decor-1" />
      <div class="store-create-decor store-create-decor-2" />
    </section>

    <VContainer :max-width="'var(--shk-container-max-width)'">
      <VRow justify="center">
        <VCol cols="12" md="8" lg="7" data-aos="fade-up" data-aos-duration="800">
          <StoreForm
            :saving="saving"
            :server-errors="serverErrors"
            @submit="onSubmit"
          />
        </VCol>
      </VRow>
    </VContainer>
  </div>
</template>

<script setup lang="ts">
import { useMerchantStoreState } from '~/stores/merchant'
import { mapFetchError } from '~/utils/http'
import type { StoreApplicationPayload, UpdateStorePayload } from '~/types/merchant'

definePageMeta({ layout: 'default', middleware: ['auth'] })

useHead({ title: 'إنشاء متجر — شبكني' })
useSeoMeta({
  title: 'إنشاء متجر — شبكني',
  description: 'قدّم طلبك لإنشاء متجرك على منصة شبكني وابدأ البيع.',
})

const merchantState = useMerchantStoreState()
const router = useRouter()

const saving = ref(false)
const serverErrors = ref<Record<string, string[]>>({})

async function onSubmit(payload: StoreApplicationPayload & UpdateStorePayload) {
  saving.value = true
  serverErrors.value = {}
  try {
    await merchantState.applyForStore(payload)
    // Navigate to the store overview page on success
    await router.push('/account/store')
  } catch (err) {
    const mapped = mapFetchError(err)
    serverErrors.value = mapped.details
    if (!Object.keys(mapped.details).length) {
      serverErrors.value = { store: [mapped.message] }
    }
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
.store-create-hero {
  position: relative;
  background: var(--shk-gradient-primary);
  color: #fff;
  padding-block: 3rem 2.5rem;
  overflow: hidden;
}

.store-create-hero-inner {
  position: relative;
  z-index: 2;
}

.store-create-icon {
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

.store-create-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  color: var(--shk-color-accent-vivid);
  font-size: 0.8125rem;
  font-weight: 600;
}

.store-create-title {
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 800;
  color: #fff;
  line-height: 1.2;
  margin: 0;
}

.store-create-sub {
  font-size: 0.9375rem;
  color: rgba(255, 255, 255, 0.78);
}

.store-create-decor {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  z-index: 1;
}
.store-create-decor-1 {
  width: 360px;
  height: 360px;
  top: -150px;
  inset-inline-end: -100px;
  background: radial-gradient(circle, rgba(0, 180, 183, 0.28), transparent 65%);
}
.store-create-decor-2 {
  width: 240px;
  height: 240px;
  bottom: -120px;
  inset-inline-start: -40px;
  background: radial-gradient(circle, rgba(0, 160, 187, 0.18), transparent 65%);
}
</style>
