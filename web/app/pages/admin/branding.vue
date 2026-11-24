<template>
  <div>
    <AdminPageHeader
      title="الصور والهوية"
      subtitle="شعار المنصة، خلفية الصفحة الرئيسية، وبانر العروض وبطاقتا الدعوة — تظهر للعملاء فور الحفظ."
      icon="mdi-palette-swatch-outline"
      color="secondary"
    />

    <BaseAlert
      v-if="!canView"
      type="warning"
      title="وصول محدود"
      text="صلاحياتك لا تسمح بعرض هوية المنصة. تواصل مع مدير النظام."
      class="mb-4"
    />

    <template v-else>
      <BaseAlert
        v-if="alert"
        :model-value="!!alert"
        :type="alertType"
        :title="alertType === 'success' ? 'تم الحفظ' : 'تعذّر الحفظ'"
        :text="alert"
        class="mb-4"
        dismissible
        @update:model-value="alert = ''"
      />

      <BaseSkeleton v-if="loading && !store.branding" type="card" :lines="6" />
      <BaseErrorState
        v-else-if="store.brandingError && !store.branding"
        title="تعذّر تحميل هوية المنصة"
        :description="store.brandingError"
        @retry="load"
      />

      <template v-else-if="store.branding">
        <div v-if="!canManage" class="text-body-2 text-slate-600 bg-slate-50 rounded-lg pa-4 mb-4">
          صلاحياتك لا تسمح بتعديل الهوية — العرض فقط.
        </div>

        <!-- ─── هوية عامة ─── -->
        <BaseCard class="pa-6 mb-4">
          <div class="d-flex align-center justify-space-between mb-4">
            <div>
              <div class="text-h6 font-weight-bold">هوية عامة</div>
              <p class="text-body-2 text-slate-600 mb-0">الشعار وخلفية الصفحة الرئيسية. الحذف يُرجع للقيمة الافتراضية.</p>
            </div>
            <VIcon size="26" color="accent">mdi-account-voice-outline</VIcon>
          </div>

          <BrandingImageField
            ref="logoRef"
            label="شعار المنصة"
            icon="mdi-crown-outline"
            accept="image/png,image/jpeg,image/webp,image/gif"
            :image-url="store.branding?.logo_url ?? null"
            :disabled="!canManage || saving"
            @image_change="images.logo = $event"
          />

          <VDivider class="my-4" />

          <BrandingImageField
            ref="heroRef"
            label="خلفية الصفحة الرئيسية (Hero)"
            icon="mdi-format-image-align-left"
            :image-url="store.branding?.hero_background_url"
            :disabled="!canManage || saving"
            @image_change="images.hero_background_image = $event"
          />
        </BaseCard>

        <!-- ─── بانر عروض اليوم ─── -->
        <BaseCard class="pa-6 mb-4">
          <div class="d-flex align-center justify-space-between mb-4">
            <div>
              <div class="text-h6 font-weight-bold">بانر «عروض اليوم»</div>
              <p class="text-body-2 text-slate-600 mb-0">العنوان والوصف وصورة البانر في الصفحة الرئيسية.</p>
            </div>
            <VIcon size="26" color="accent">mdi-sale-outline</VIcon>
          </div>

          <StorePromoBannerEditor
            ref="dealsRef"
            label="بانر «عروض اليوم»"
            icon="mdi-sale-outline"
            :title="texts.deals_title"
            :subtitle="texts.deals_subtitle"
            :image-url="store.branding?.deals_banner_url"
            :disabled="!canManage || saving"
            @text="texts = { ...texts, deals_title: $event.title, deals_subtitle: $event.subtitle }"
            @image_change="images.deals_banner_image = $event"
          />
        </BaseCard>

        <!-- ─── بطاقة «أنشئ متجرك» ─── -->
        <BaseCard class="pa-6 mb-4">
          <div class="d-flex align-center justify-space-between mb-4">
            <div>
              <div class="text-h6 font-weight-bold">بطاقة «أنشئ متجرك»</div>
              <p class="text-body-2 text-slate-600 mb-0">العنوان والوصف ونص الزر وصورة البطاقة في الصفحة الرئيسية.</p>
            </div>
            <VIcon size="26" color="accent">mdi-store-plus-outline</VIcon>
          </div>

          <BrandingImageField
            ref="ctaStoreRef"
            label="صورة بطاقة المتجر"
            icon="mdi-store-outline"
            :image-url="store.branding?.cta_store_image_url"
            :disabled="!canManage || saving"
            @image_change="images.cta_store_image = $event"
          />

          <VDivider class="my-4" />

          <VRow dense>
            <VCol cols="12" md="4">
              <BaseTextField
                :model-value="texts.cta_store_title ?? ''"
                label="العنوان"
                maxlength="255"
                persistent-hint
                :disabled="!canManage || saving"
                @update:model-value="onText('cta_store_title', $event)"
              />
            </VCol>
            <VCol cols="12" md="4">
              <BaseTextField
                :model-value="texts.cta_store_subtitle ?? ''"
                label="الوصف (اختياري)"
                maxlength="255"
                persistent-hint
                :disabled="!canManage || saving"
                @update:model-value="onText('cta_store_subtitle', $event)"
              />
            </VCol>
            <VCol cols="12" md="4">
              <BaseTextField
                :model-value="texts.cta_store_action ?? ''"
                label="نص الزر (اختياري)"
                maxlength="255"
                persistent-hint
                :disabled="!canManage || saving"
                @update:model-value="onText('cta_store_action', $event)"
              />
            </VCol>
          </VRow>
        </BaseCard>

        <!-- ─── بطاقة «انضم كمسوّق» ─── -->
        <BaseCard class="pa-6 mb-6">
          <div class="d-flex align-center justify-space-between mb-4">
            <div>
              <div class="text-h6 font-weight-bold">بطاقة «انضم كمسوّق»</div>
              <p class="text-body-2 text-slate-600 mb-0">العنوان والوصف ونص الزر وصورة البطاقة في الصفحة الرئيسية.</p>
            </div>
            <VIcon size="26" color="accent">mdi-bullhorn-outline</VIcon>
          </div>

          <BrandingImageField
            ref="ctaMarketerRef"
            label="صورة بطاقة المسوّق"
            icon="mdi-bullhorn-outline"
            :image-url="store.branding?.cta_marketer_image_url"
            :disabled="!canManage || saving"
            @image_change="images.cta_marketer_image = $event"
          />

          <VDivider class="my-4" />

          <VRow dense>
            <VCol cols="12" md="4">
              <BaseTextField
                :model-value="texts.cta_marketer_title ?? ''"
                label="العنوان"
                maxlength="255"
                persistent-hint
                :disabled="!canManage || saving"
                @update:model-value="onText('cta_marketer_title', $event)"
              />
            </VCol>
            <VCol cols="12" md="4">
              <BaseTextField
                :model-value="texts.cta_marketer_subtitle ?? ''"
                label="الوصف (اختياري)"
                maxlength="255"
                persistent-hint
                :disabled="!canManage || saving"
                @update:model-value="onText('cta_marketer_subtitle', $event)"
              />
            </VCol>
            <VCol cols="12" md="4">
              <BaseTextField
                :model-value="texts.cta_marketer_action ?? ''"
                label="نص الزر (اختياري)"
                maxlength="255"
                persistent-hint
                :disabled="!canManage || saving"
                @update:model-value="onText('cta_marketer_action', $event)"
              />
            </VCol>
          </VRow>
        </BaseCard>

        <div v-if="canManage" class="d-flex justify-end">
          <BaseButton label="حفظ الهوية" :loading="saving" @click="save" />
        </div>
      </template>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useAdmin } from '~/composables/useAdmin'
import type { SiteBranding } from '~/types/admin'

definePageMeta({ layout: 'admin', middleware: ['admin'] })

useHead({ title: 'الصور والهوية — لوحة الإدارة' })

const { store, can, toError } = useAdmin()
const canView = can('settings.view')
const canManage = can('settings.manage')

const loading = ref(false)
const saving = ref(false)
const alert = ref('')
const alertType = ref<'success' | 'error'>('error')

// حالة الرفع المعلّقة لكل صورة (file/removed) — تنظيفها بعد كل حفظ.
interface ImageChange {
  file: File | null
  removed: boolean
}

const blankImage = (): ImageChange => ({ file: null, removed: false })

const images = ref<Record<string, ImageChange>>({
  logo: blankImage(),
  hero_background_image: blankImage(),
  deals_banner_image: blankImage(),
  cta_store_image: blankImage(),
  cta_marketer_image: blankImage(),
})

const texts = ref<{ [K in keyof Pick<
  SiteBranding,
  'deals_title' | 'deals_subtitle' | 'cta_store_title' | 'cta_store_subtitle' | 'cta_store_action' |
  'cta_marketer_title' | 'cta_marketer_subtitle' | 'cta_marketer_action'
>]: string | null }>({
  deals_title: null,
  deals_subtitle: null,
  cta_store_title: null,
  cta_store_subtitle: null,
  cta_store_action: null,
  cta_marketer_title: null,
  cta_marketer_subtitle: null,
  cta_marketer_action: null,
})

function onText(key: keyof typeof texts.value, value: string | number | null | undefined) {
  texts.value[key] = String(value ?? '').trim() || null
}

type EditorRef = { resetFileState: () => void } | null
const logoRef = ref<EditorRef>(null)
const heroRef = ref<EditorRef>(null)
const dealsRef = ref<EditorRef>(null)
const ctaStoreRef = ref<EditorRef>(null)
const ctaMarketerRef = ref<EditorRef>(null)

function resetAll() {
  Object.assign(images.value, {
    logo: blankImage(),
    hero_background_image: blankImage(),
    deals_banner_image: blankImage(),
    cta_store_image: blankImage(),
    cta_marketer_image: blankImage(),
  })
  logoRef.value?.resetFileState()
  heroRef.value?.resetFileState()
  dealsRef.value?.resetFileState()
  ctaStoreRef.value?.resetFileState()
  ctaMarketerRef.value?.resetFileState()
}

async function load() {
  loading.value = true
  try {
    const data = await store.fetchBranding()
    Object.assign(texts.value, {
      deals_title: data.deals_title,
      deals_subtitle: data.deals_subtitle,
      cta_store_title: data.cta_store_title,
      cta_store_subtitle: data.cta_store_subtitle,
      cta_store_action: data.cta_store_action,
      cta_marketer_title: data.cta_marketer_title,
      cta_marketer_subtitle: data.cta_marketer_subtitle,
      cta_marketer_action: data.cta_marketer_action,
    })
  } catch {
    /* حالة الخطأ في store.brandingError */
  } finally {
    loading.value = false
  }
}

async function save() {
  alert.value = ''
  saving.value = true
  try {
    const payload: Record<string, unknown> = {}

    for (const [field, change] of Object.entries(images.value)) {
      if (change.file) payload[field] = change.file
      if (change.removed) payload[`${field}_remove`] = true
    }

    // النصوص فارغة → null (الخادم يحذف المفتاح والواجهة تستخدم الافتراضي).
    for (const [key, value] of Object.entries(texts.value)) {
      payload[key] = value ?? null
    }

    await store.updateSiteBranding(payload)

    resetAll()
    alertType.value = 'success'
    alert.value = 'تم حفظ هوية المنصة — تظهر للعملاء فورًا.'
  } catch (error) {
    alertType.value = 'error'
    alert.value = toError(error).message
  } finally {
    saving.value = false
  }
}

onMounted(load)
</script>
