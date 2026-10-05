<template>
  <div>
    <!-- Loading -->
    <BaseSkeleton v-if="loading" type="card" :lines="5" class="mb-4" />

    <!-- Error -->
    <BaseErrorState
      v-else-if="loadError"
      title="تعذّر تحميل بيانات المتجر"
      :description="loadError"
      @retry="load"
    />

    <!-- No store yet -->
    <template v-else-if="!merchantState.store">
      <BaseCard class="pa-8 text-center">
        <VIcon size="72" color="primary" class="mb-4">mdi-store-plus-outline</VIcon>
        <div class="text-h6 font-weight-bold mb-2">ليس لديك متجر بعد</div>
        <p class="text-body-2 text-slate-600 mb-6">
          قدّم طلبك الآن وسيراجع الفريق طلبك خلال 24-48 ساعة.
        </p>
        <BaseButton
          label="إنشاء متجر"
          to="/store/create"
          prepend-icon="mdi-store-plus-outline"
          min-height="44"
        />
      </BaseCard>
    </template>

    <!-- Store overview -->
    <template v-else>
      <!-- Status banner -->
      <BaseCard class="pa-6 mb-6 shk-store-banner" :class="`shk-store-banner--${merchantState.store.status}`" data-aos="fade-down" data-aos-duration="800">
        <div class="d-flex align-center flex-wrap gap-4">
          <VAvatar size="64" rounded="lg" class="shk-store-brand" :class="`shk-store-brand--${merchantState.store.status}`">
            <VIcon :icon="statusIcon" size="30" color="white" />
          </VAvatar>

          <div class="flex-grow-1">
            <div class="text-h6 font-weight-bold">{{ merchantState.store.name }}</div>
            <div class="d-flex align-center flex-wrap gap-2 mt-1">
              <BaseBadge :label="statusLabel" :color="statusColor" size="small" />
              <span class="text-caption text-slate-600">{{ statusHint }}</span>
            </div>
          </div>

          <div class="d-flex gap-2 flex-wrap">
            <BaseButton
              v-if="merchantState.store.status === 'active'"
              label="عرض المتجر"
              variant="outline"
              color="primary"
              size="small"
              prepend-icon="mdi-open-in-new"
              :to="`/stores/${merchantState.store.slug}`"
            />
            <BaseButton
              label="إعدادات المتجر"
              variant="soft"
              color="info"
              size="small"
              prepend-icon="mdi-cog-outline"
              to="/account/store/settings"
            />
          </div>
        </div>

        <!-- Moderation note if any -->
        <div
          v-if="merchantState.store.moderation_note"
          class="shk-note-box mt-4 d-flex align-start ga-2"
        >
          <VIcon size="18" color="warning" class="mt-1">mdi-information-outline</VIcon>
          <div class="text-body-2">
            <strong>ملاحظة الفريق:</strong>
            {{ merchantState.store.moderation_note }}
          </div>
        </div>
      </BaseCard>

      <!-- Info cards -->
      <VRow>
        <VCol cols="12" sm="6" md="4" data-aos="fade-up">
          <BaseCard class="pa-5 h-100 shk-info-card">
            <div class="d-flex align-center ga-3">
              <div class="shk-info-icon shk-info-icon--accent">
                <VIcon size="18">mdi-link-variant</VIcon>
              </div>
              <div class="min-width-0">
                <div class="text-caption text-slate-600 mb-1">رابط المتجر</div>
                <div class="text-body-1 font-weight-medium text-ink" dir="ltr">{{ `/stores/${merchantState.store.slug}` }}</div>
              </div>
            </div>
          </BaseCard>
        </VCol>
        <VCol cols="12" sm="6" md="4" data-aos="fade-up" data-aos-delay="100">
          <BaseCard class="pa-5 h-100 shk-info-card">
            <div class="d-flex align-center ga-3">
              <div class="shk-info-icon shk-info-icon--primary">
                <VIcon size="18">mdi-calendar-outline</VIcon>
              </div>
              <div>
                <div class="text-caption text-slate-600 mb-1">تاريخ الإنشاء</div>
                <div class="text-body-1 font-weight-medium text-ink">
                  {{ formatDate(merchantState.store.created_at) }}
                </div>
              </div>
            </div>
          </BaseCard>
        </VCol>
        <VCol v-if="merchantState.store.contact_email" cols="12" sm="6" md="4" data-aos="fade-up" data-aos-delay="200">
          <BaseCard class="pa-5 h-100 shk-info-card">
            <div class="d-flex align-center ga-3">
              <div class="shk-info-icon shk-info-icon--info">
                <VIcon size="18">mdi-email-outline</VIcon>
              </div>
              <div class="min-width-0">
                <div class="text-caption text-slate-600 mb-1">البريد الإلكتروني</div>
                <div class="text-body-1 font-weight-medium text-ink text-truncate" dir="ltr">{{ merchantState.store.contact_email }}</div>
              </div>
            </div>
          </BaseCard>
        </VCol>
      </VRow>

      <!-- Description -->
      <BaseCard v-if="merchantState.store.description" class="pa-6 mt-4" data-aos="fade-up">
        <div class="text-caption text-slate-600 mb-2">وصف المتجر</div>
        <p class="text-body-2 mb-0">{{ merchantState.store.description }}</p>
      </BaseCard>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useMerchantStoreState } from '~/stores/merchant'

definePageMeta({ layout: 'merchant', middleware: ['merchant'] })

useHead({ title: 'متجري — شبكني' })

const merchantState = useMerchantStoreState()
const loading = ref(false)
const loadError = ref('')

async function load() {
  loading.value = true
  loadError.value = ''
  try {
    await merchantState.fetchStore()
  } catch (err) {
    loadError.value = (err as Error).message
  } finally {
    loading.value = false
  }
}

const statusColor = computed(() => {
  switch (merchantState.store?.status) {
    case 'active': return 'success'
    case 'pending': return 'warning'
    case 'suspended': return 'error'
    case 'rejected': return 'error'
    default: return 'info'
  }
})

const statusIcon = computed(() => {
  switch (merchantState.store?.status) {
    case 'active': return 'mdi-check-circle-outline'
    case 'pending': return 'mdi-clock-outline'
    case 'suspended': return 'mdi-pause-circle-outline'
    case 'rejected': return 'mdi-close-circle-outline'
    default: return 'mdi-store-outline'
  }
})

const statusLabel = computed(() => {
  switch (merchantState.store?.status) {
    case 'active': return 'متجرك نشط ويعمل'
    case 'pending': return 'طلبك قيد المراجعة'
    case 'suspended': return 'المتجر موقوف مؤقتًا'
    case 'rejected': return 'تم رفض الطلب'
    default: return ''
  }
})

const statusHint = computed(() => {
  switch (merchantState.store?.status) {
    case 'active': return 'متجرك مرئي للعملاء الآن.'
    case 'pending': return 'نراجع طلبك وسنخطرك خلال 24-48 ساعة.'
    case 'suspended': return 'أوقفنا المتجر مؤقتًا — راجع ملاحظة الفريق أدناه.'
    case 'rejected': return 'للأسف لم يُعتمد طلبك — راجع ملاحظة الفريق أدناه.'
    default: return ''
  }
})

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('ar-SA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

onMounted(load)
</script>

<style scoped>
.shk-store-banner {
  border-inline-start: 4px solid var(--shk-color-gray-300);
}
.shk-store-banner--active {
  border-inline-start-color: var(--shk-color-success);
  background: color-mix(in srgb, var(--shk-color-success) 5%, var(--shk-color-surface));
}
.shk-store-banner--pending {
  border-inline-start-color: var(--shk-color-warning);
  background: color-mix(in srgb, var(--shk-color-warning) 5%, var(--shk-color-surface));
}
.shk-store-banner--suspended,
.shk-store-banner--rejected {
  border-inline-start-color: var(--shk-color-error);
  background: color-mix(in srgb, var(--shk-color-error) 5%, var(--shk-color-surface));
}

.shk-store-brand {
  flex-shrink: 0;
  color: #fff;
}
.shk-store-brand--active {
  background: var(--shk-gradient-accent);
  box-shadow: var(--shk-shadow-accent);
}
.shk-store-brand--pending {
  background: var(--shk-color-warning);
  box-shadow: 0 4px 16px rgba(199, 122, 30, 0.30);
}
.shk-store-brand--suspended,
.shk-store-brand--rejected {
  background: var(--shk-color-error);
  box-shadow: 0 4px 16px rgba(199, 54, 46, 0.30);
}

.shk-note-box {
  padding: 0.75rem 1rem;
  border-radius: var(--shk-radius-md);
  background: color-mix(in srgb, var(--shk-color-warning) 6%, var(--shk-color-surface));
  border: 1px solid color-mix(in srgb, var(--shk-color-warning) 18%, transparent);
  color: var(--shk-color-ink-soft);
}

.shk-info-icon {
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--shk-radius-lg);
}
.shk-info-icon--accent {
  background: var(--shk-color-accent-soft);
  color: var(--shk-color-accent);
}
.shk-info-icon--primary {
  background: var(--shk-color-primary-soft);
  color: var(--shk-color-primary);
}
.shk-info-icon--info {
  background: var(--shk-color-accent-soft);
  color: var(--shk-color-info);
}

.min-width-0 {
  min-width: 0;
}
</style>
