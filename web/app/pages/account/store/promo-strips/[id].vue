<template>
  <div>
    <div class="d-flex align-center justify-space-between flex-wrap gap-4 mb-6" data-aos="fade-down" data-aos-duration="800">
      <div class="d-flex align-center ga-3 min-width-0">
        <div class="shk-section-icon">
          <VIcon size="22">mdi-message-edit-outline</VIcon>
        </div>
        <div class="min-width-0">
          <div class="text-h6 font-weight-bold text-truncate">{{ strip?.text_ar ?? 'تحرير الشريط' }}</div>
          <p class="text-body-2 text-slate-600 mb-0">عدّل نص الرسالة ونافذة ظهورها ثم احفظ التغييرات.</p>
        </div>
      </div>
      <BaseButton label="عودة للقائمة" variant="outline" color="info" size="small" prepend-icon="mdi-arrow-right" to="/account/store/promo-strips" />
    </div>

    <BaseSkeleton v-if="status === 'pending'" type="card" :lines="6" />

    <BaseErrorState
      v-else-if="status === 'error' || !strip"
      title="تعذّر تحميل الشريط"
      :description="errorMessage"
      @retry="load"
    />

    <StorePromoStripForm
      v-else
      :strip="strip"
      data-aos="fade-up"
      @saved="onSaved"
      @cancel="navigateTo('/account/store/promo-strips')"
    />
  </div>
</template>

<script setup lang="ts">
import { api, mapFetchError } from '~/utils/http'
import type { PromoStrip } from '~/types/store-content'

definePageMeta({ layout: 'merchant', middleware: 'merchant' })

const route = useRoute()
const stripId = route.params.id as string

useHead({ title: 'تحرير الشريط — شبكني' })

const strip = ref<PromoStrip | null>(null)
const status = ref<'idle' | 'pending' | 'success' | 'error'>('idle')
const errorMessage = ref('')

async function load(): Promise<void> {
  status.value = 'pending'
  errorMessage.value = ''
  try {
    const res = await api<{ data: PromoStrip }>(`/api/v1/account/store/promo-strips/${stripId}`)
    strip.value = res.data
    status.value = 'success'
  } catch (err) {
    errorMessage.value = mapFetchError(err).message
    status.value = 'error'
  }
}

function onSaved(): void {
  navigateTo('/account/store/promo-strips')
}

onMounted(() => void load())
</script>

<style scoped>
.shk-section-icon {
  width: 49px;
  height: 49px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--shk-radius-lg);
  background: var(--shk-color-primary-soft);
  color: var(--shk-color-primary);
}

.min-width-0 {
  min-width: 0;
}
</style>
