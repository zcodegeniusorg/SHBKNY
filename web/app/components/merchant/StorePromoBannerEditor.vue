<template>
  <div class="shk-banner-editor">
    <div class="d-flex align-center ga-2 mb-3">
      <VIcon :icon="icon" size="20" color="accent" />
      <span class="font-weight-bold text-body-1">{{ label }}</span>
    </div>

    <VRow align="start">
      <VCol cols="12" md="7">
        <!-- معاينة الصورة -->
        <div class="shk-banner-preview position-relative rounded-lg overflow-hidden">
          <VImg v-if="effectiveImageUrl" :src="effectiveImageUrl" class="banner-preview-img" :alt="label" min-height="120" />
          <div v-else class="banner-preview-empty d-flex flex-column align-center justify-center ga-2">
            <VIcon :icon="icon" size="34" color="grey-lighten-4" />
            <span class="text-caption text-slate-400">لا توجد صورة بعد — ارفع صورة عريضة (1200×400 تقريبًا)</span>
          </div>

          <VBtn
            class="banner-preview-btn"
            size="small"
            color="surface"
            variant="flat"
            prepend-icon="mdi-image-plus-outline"
            :loading="disabled"
            :disabled="disabled"
            @click="inputRef?.click()"
          >
            {{ hasFile ? 'استبدال' : 'رفع صورة' }}
          </VBtn>

          <VBtn
            v-if="imageUrl || hasFile"
            icon
            size="small"
            color="error"
            class="banner-preview-remove"
            :title="'حذف الصورة'"
            :aria-label="'حذف صورة ' + label"
            :disabled="disabled"
            @click="onRemove"
          >
            <VIcon icon="mdi-trash-can-outline" size="18" />
          </VBtn>
        </div>

        <div v-if="fileError" class="text-caption text-error mt-1">{{ fileError }}</div>

        <input
          ref="inputRef"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          class="d-none"
          :aria-label="'اختيار صورة ' + label"
          @change="onFileChange"
        />
      </VCol>

      <VCol cols="12" md="5">
        <BaseTextField
          v-model="titleModel"
          label="العنوان"
          placeholder="مثال: عروض خاصة"
          maxlength="255"
          class="mb-3"
        />
        <BaseTextField
          v-model="subtitleModel"
          label="الوصف (اختياري)"
          placeholder="مثال: على تشكيلة مختارة من منتجات المتجر"
          maxlength="255"
        />
      </VCol>
    </VRow>
  </div>
</template>

<script setup lang="ts">
/**
 * محرر بانر واحد (عنوان + وصف + صورة) — يتشاركه التاجر والأدمن لإدارة
 * بانرات صفحة المتجر (عروض خاصة / هدية فاخرة) بعد إزالتها من الكود الثابت.
 *
 * صورة الرفع تُدار كحالة معلقة (file/removed) وتُدمج في `image_change`
 * حتى لا يُطلب رفع الصورة مع كل ضغطة نص في الحقول (نمط `AvatarUploader`).
 */
const props = withDefaults(
  defineProps<{
    label: string
    icon?: string
    title?: string | null
    subtitle?: string | null
    /** رابط الصورة الحالية من الـAPI (null إن لم يرفع أحد صورة بعد). */
    imageUrl?: string | null
    disabled?: boolean
  }>(),
  {
    icon: 'mdi-image-outline',
    title: null,
    subtitle: null,
    imageUrl: null,
    disabled: false,
  },
)

const emit = defineEmits<{
  (e: 'text', value: { title: string | null; subtitle: string | null }): void
  (e: 'image_change', value: { file: File | null; removed: boolean }): void
}>()

const inputRef = ref<HTMLInputElement | null>(null)
const previewUrl = ref<string | null>(null)
const fileError = ref('')

const titleModel = computed({
  get: () => props.title ?? '',
  set: (v: string) => emit('text', { title: v.trim() || null, subtitle: props.subtitle ?? null }),
})
const subtitleModel = computed({
  get: () => props.subtitle ?? '',
  set: (v: string) => emit('text', { title: props.title ?? null, subtitle: v.trim() || null }),
})

const hasFile = computed(() => !!previewUrl.value)
const removed = ref(false)
const effectiveImageUrl = computed(() => (removed.value ? null : previewUrl.value ?? props.imageUrl ?? null))

function onFileChange(event: Event) {
  const input = event.target as HTMLInputElement
  const selected = input.files?.[0]
  if (!selected) return
  if (previewUrl.value) URL.revokeObjectURL(previewUrl.value)
  previewUrl.value = URL.createObjectURL(selected)
  removed.value = false
  fileError.value = ''
  emit('image_change', { file: selected, removed: false })
  input.value = ''
}

function onRemove() {
  if (previewUrl.value) URL.revokeObjectURL(previewUrl.value)
  previewUrl.value = null
  removed.value = true
  fileError.value = ''
  emit('image_change', { file: null, removed: true })
}

/** إعادة تهيئة الحالة عند تغيّر المتجر المعروض. */
function resetFileState() {
  if (previewUrl.value) URL.revokeObjectURL(previewUrl.value)
  previewUrl.value = null
  removed.value = false
  fileError.value = ''
}

defineExpose({ resetFileState })
</script>

<style scoped>
.shk-banner-preview {
  min-height: 120px;
  background: linear-gradient(135deg, #f7f4ee 0%, #ece6da 100%);
}

.banner-preview-img {
  width: 100%;
  min-height: 120px;
  max-height: 220px;
}

.banner-preview-empty {
  min-height: 120px;
}

.banner-preview-btn {
  position: absolute;
  inset-inline-end: 10px;
  top: 10px;
}

.banner-preview-remove {
  position: absolute;
  inset-inline-end: 10px;
  bottom: 10px;
}
</style>
