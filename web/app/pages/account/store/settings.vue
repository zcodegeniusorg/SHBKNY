<template>
  <div>
    <!-- Loading initial data -->
    <BaseSkeleton v-if="loading && !merchantState.store" type="card" :lines="6" class="mb-4" />

    <!-- Error loading -->
    <BaseErrorState
      v-else-if="loadError && !merchantState.store"
      title="تعذّر تحميل بيانات المتجر"
      :description="loadError"
      @retry="load"
    />

    <!-- No store -->
    <template v-else-if="!merchantState.store">
      <BaseCard class="pa-8 text-center">
        <VIcon size="64" color="primary" class="mb-4">mdi-store-outline</VIcon>
        <div class="text-h6 font-weight-bold mb-2">ليس لديك متجر بعد</div>
        <p class="text-body-2 text-slate-600 mb-6">يجب أن يكون لديك متجر لتتمكن من الوصول إلى الإعدادات.</p>
        <BaseButton label="إنشاء متجر" to="/store/create" prepend-icon="mdi-store-plus-outline" min-height="44" />
      </BaseCard>
    </template>

    <!-- Settings form -->
    <template v-else>
      <div class="d-flex align-center justify-space-between flex-wrap gap-4 mb-6" data-aos="fade-down" data-aos-duration="800">
        <div class="d-flex align-center ga-3">
          <div class="shk-section-icon">
            <VIcon size="22">mdi-store-cog-outline</VIcon>
          </div>
          <div>
            <div class="text-h6 font-weight-bold">إعدادات المتجر</div>
            <p class="text-body-2 text-slate-600 mb-0">عدّل بيانات متجرك وسياساته.</p>
          </div>
        </div>
        <BaseButton
          label="عودة لمتجري"
          variant="outline"
          color="info"
          size="small"
          prepend-icon="mdi-arrow-right"
          to="/account/store"
        />
      </div>

      <BaseAlert
        v-if="saveAlert"
        :model-value="!!saveAlert"
        :type="saveAlertType"
        :title="saveAlertType === 'success' ? 'تم الحفظ' : 'تعذّر الحفظ'"
        :text="saveAlert"
        class="mb-6"
        dismissible
        @update:model-value="saveAlert = ''"
      />

      <StoreForm
        :initial="merchantState.store"
        :saving="saving"
        :server-errors="serverErrors"
        @submit="onSubmit"
      />

      <!-- ─── بانرات صفحة المتجر (عروض خاصة + هدية فاخرة) ─── -->
      <BaseCard class="pa-6 mt-6" data-aos="fade-up">
        <div class="d-flex align-center justify-space-between mb-2">
          <div>
            <div class="text-h6 font-weight-bold">بانرات صفحة المتجر</div>
            <p class="text-body-2 text-slate-600 mb-0">غيّر العنوان والوصف والصورة لكل بانر في صفحة متجرك.</p>
          </div>
          <VIcon size="26" color="accent">mdi-image-multiple-outline</VIcon>
        </div>

        <VDivider class="my-4" />

        <StorePromoBannerEditor
          ref="offersEditorRef"
          label="بانر «عروض خاصة»"
          icon="mdi-sale-outline"
          :title="offersText.title"
          :subtitle="offersText.subtitle"
          :image-url="merchantState.store?.offers_banner?.image_url ?? null"
          :disabled="bannersSaving"
          @text="offersText = $event"
          @image_change="offersImage = $event"
        />

        <VDivider class="my-4" />

        <StorePromoBannerEditor
          ref="giftEditorRef"
          label="بانر «هدية فاخرة»"
          icon="mdi-gift-outline"
          :title="giftText.title"
          :subtitle="giftText.subtitle"
          :image-url="merchantState.store?.gift_banner?.image_url ?? null"
          :disabled="bannersSaving"
          @text="giftText = $event"
          @image_change="giftImage = $event"
        />

        <VDivider class="my-4" />

        <div class="d-flex justify-end">
          <BaseButton
            label="حفظ البانرات"
            :loading="bannersSaving"
            @click="saveBanners"
          />
        </div>
      </BaseCard>

      <BaseCard class="pa-6 mt-6" data-aos="fade-up">
        <div class="d-flex align-center justify-space-between mb-2">
          <div>
            <div class="text-h6 font-weight-bold">أقسام صفحة المتجر</div>
            <p class="text-body-2 text-slate-600 mb-0">تحكم في إظهار الأقسام وترتيبها فوق منتجاتك.</p>
          </div>
          <VIcon size="26" color="accent">mdi-view-grid-outline</VIcon>
        </div>

        <VDivider class="my-4" />

        <div v-for="section in sectionSettings" :key="section.type" class="d-flex align-center justify-space-between py-3">
          <div>
            <div class="font-weight-bold text-body-1">{{ section.title }}</div>
            <div class="text-caption text-slate-600">{{ section.description }}</div>
          </div>
          <div class="d-flex align-center ga-3">
            <VTextField
              v-model.number="section.order"
              type="number"
              min="0"
              max="100"
              density="compact"
              variant="outlined"
              hide-details
              style="width: 80px"
              label="الترتيب"
              :error-messages="section.order === null || section.order === '' || Number.isNaN(section.order) ? 'الترتيب مطلوب' : ''"
              :error="section.order === null || section.order === '' || Number.isNaN(section.order)"
            />
            <VSwitch
              v-model="section.is_visible"
              color="accent"
              density="compact"
              hide-details
              :label="section.is_visible ? 'ظاهر' : 'مخفي'"
            />
          </div>
        </div>

        <VDivider class="my-4" />

        <div class="d-flex justify-end">
          <BaseButton
            label="حفظ الأقسام"
            :loading="sectionsSaving"
            @click="saveSections"
          />
        </div>
      </BaseCard>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useMerchantStoreState } from '~/stores/merchant'
import { api } from '~/utils/http'
import { mapFetchError } from '~/utils/http'
import type { UpdateStorePayload } from '~/types/merchant'

definePageMeta({ layout: 'merchant', middleware: ['merchant'] })

useHead({ title: 'إعدادات المتجر — شبكني' })

const merchantState = useMerchantStoreState()

const loading = ref(false)
const loadError = ref('')
const saving = ref(false)
const saveAlert = ref('')
const saveAlertType = ref<'success' | 'error'>('error')
const serverErrors = ref<Record<string, string[]>>({})

const sectionsSaving = ref(false)
const bannersSaving = ref(false)

// ── حالة محرري بانرات صفحة المتجر (عروض + هدية) ──
const offersText = ref<{ title: string | null; subtitle: string | null }>({ title: null, subtitle: null })
const giftText = ref<{ title: string | null; subtitle: string | null }>({ title: null, subtitle: null })
const offersImage = ref<{ file: File | null; removed: boolean }>({ file: null, removed: false })
const giftImage = ref<{ file: File | null; removed: boolean }>({ file: null, removed: false })
const offersEditorRef = ref<{ resetFileState: () => void } | null>(null)
const giftEditorRef = ref<{ resetFileState: () => void } | null>(null)

// مزامنة نصوص البانرات مع بيانات المتجر عند التحديث (بعد `load` وبعد كل حفظ).
watch(
  () => merchantState.store,
  () => syncBannerTexts(),
  { immediate: true },
)

function syncBannerTexts() {
  const store = merchantState.store
  offersText.value = { title: store?.offers_banner?.title ?? null, subtitle: store?.offers_banner?.subtitle ?? null }
  giftText.value = { title: store?.gift_banner?.title ?? null, subtitle: store?.gift_banner?.subtitle ?? null }
  offersImage.value = { file: null, removed: false }
  giftImage.value = { file: null, removed: false }
}

async function saveBanners() {
  if (!merchantState.store) return
  bannersSaving.value = true
  saveAlert.value = ''
  try {
    const payload: UpdateStorePayload = {
      offers_banner_title: offersText.value.title,
      offers_banner_subtitle: offersText.value.subtitle,
      gift_banner_title: giftText.value.title,
      gift_banner_subtitle: giftText.value.subtitle,
    }
    if (offersImage.value.file) payload.offers_banner_image = offersImage.value.file
    if (offersImage.value.removed) payload.offers_banner_image_remove = true
    if (giftImage.value.file) payload.gift_banner_image = giftImage.value.file
    if (giftImage.value.removed) payload.gift_banner_image_remove = true

    await merchantState.updateStore(merchantState.store.id, payload)
    offersEditorRef.value?.resetFileState()
    giftEditorRef.value?.resetFileState()
    saveAlertType.value = 'success'
    saveAlert.value = 'تم حفظ بانرات المتجر بنجاح.'
  } catch (err) {
    const mapped = mapFetchError(err)
    serverErrors.value = { ...mapped.details }
    saveAlertType.value = 'error'
    saveAlert.value = mapped.message
  } finally {
    bannersSaving.value = false
  }
}

const SECTION_TYPES = [
  { type: 'best_sellers', title: 'الأكثر مبيعًا', description: 'المنتجات الأكثر مبيعًا خلال آخر 30 يومًا.' },
  { type: 'offers', title: 'العروض', description: 'المنتجات المخفّضة السعر.' },
  { type: 'new_arrivals', title: 'وصل حديثًا', description: 'أحدث منتجات المتجر.' },
] as const

// order يصبح '' حين يُمسح الحقل (v-model.number) — لذلك النوع يشمله.
const sectionSettings = ref<Array<{ type: string; title: string; description: string; is_visible: boolean; order: number | '' }>>(
  SECTION_TYPES.map((section, index) => ({
    type: section.type,
    title: section.title,
    description: section.description,
    is_visible: true,
    order: index,
  })),
)

async function loadSections() {
  if (!merchantState.store) return
  try {
    const res = await api<{ data: Array<{ section_type: string; is_visible: boolean; order: number }> }>(
      `/api/v1/account/store/${merchantState.store.id}/sections`,
    )
    const serverSections = res.data ?? []
    sectionSettings.value = sectionSettings.value.map((section) => {
      const match = serverSections.find((s) => s.section_type === section.type)
      return match ? { ...section, is_visible: match.is_visible, order: match.order } : section
    })
  } catch {
    /* الافتراضي: الكل ظاهر بالترتيب الافتراضي */
  }
}

async function saveSections() {
  if (!merchantState.store) return
  sectionsSaving.value = true
  try {
    await api(`/api/v1/account/store/${merchantState.store.id}/sections`, {
      method: 'PUT',
      body: {
        sections: sectionSettings.value.map((section) => ({
          section_type: section.type,
          is_visible: section.is_visible,
          order: section.order,
        })),
      },
    })
    saveAlertType.value = 'success'
    saveAlert.value = 'تم حفظ إعدادات الأقسام بنجاح.'
  } catch (err) {
    const mapped = mapFetchError(err)
    saveAlertType.value = 'error'
    saveAlert.value = mapped.message
  } finally {
    sectionsSaving.value = false
  }
}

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

async function onSubmit(payload: UpdateStorePayload) {
  if (!merchantState.store) return
  saving.value = true
  serverErrors.value = {}
  saveAlert.value = ''
  try {
    await merchantState.updateStore(merchantState.store.id, payload)
    saveAlertType.value = 'success'
    saveAlert.value = 'تم حفظ إعدادات المتجر بنجاح.'
  } catch (err) {
    const mapped = mapFetchError(err)
    serverErrors.value = mapped.details
    saveAlertType.value = 'error'
    saveAlert.value = mapped.message
  } finally {
    saving.value = false
  }
}

onMounted(() => {
  load()
  loadSections()
})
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
</style>
