<template>
  <div class="shk-branding-image-field">
    <div class="d-flex align-center ga-2 mb-2">
      <VIcon :icon="icon" size="20" color="accent" />
      <span class="font-weight-bold text-body-1">{{ label }}</span>
    </div>

    <div class="d-flex align-center ga-4">
      <!-- معاينة -->
      <div class="shk-branding-preview">
        <VImg v-if="effectiveImageUrl" :src="effectiveImageUrl" :alt="label" class="preview-img" max-height="72" />
        <div v-else class="preview-empty d-flex flex-column align-center justify-center ga-1">
          <VIcon :icon="icon" size="26" color="grey-lighten-3" />
          <span class="text-caption text-slate-400">لا توجد صورة</span>
        </div>
      </div>

      <div class="d-flex column ga-2">
        <BaseButton
          size="small"
          variant="soft"
          prepend-icon="mdi-image-plus-outline"
          :disabled="disabled"
          @click="inputRef?.click()"
        >
          {{ hasFile ? 'استبدال الصورة' : 'رفع صورة' }}
        </BaseButton>

        <BaseButton
          v-if="imageUrl || hasFile"
          size="small"
          variant="ghost"
          color="error"
          prepend-icon="mdi-trash-can-outline"
          :disabled="disabled"
          @click="onRemove"
        >
          إزالة (عودة للصورة الافتراضية)
        </BaseButton>
      </div>
    </div>

    <input
      ref="inputRef"
      type="file"
      :accept="accept"
      class="d-none"
      :aria-label="'اختيار صورة ' + label"
      @change="onFileChange"
    />
  </div>
</template>

<script setup lang="ts">
/**
 * حقل رفع صورة واحد لهوية المنصة (شعار/خلفية/بطاقات) — نفس نمط
 * `StorePromoBannerEditor` لكن بدون حقول نصية، ويصدر حالة معلقة
 * (file/removed) تُدمج في الـpayload عند الحفظ.
 */
const props = withDefaults(
  defineProps<{
    label: string
    icon?: string
    /** رابط الصورة الحالي من الـAPI (null إن لم ترفع بعد). */
    imageUrl?: string | null
    accept?: string
    disabled?: boolean
  }>(),
  {
    icon: 'mdi-image-outline',
    imageUrl: null,
    accept: 'image/jpeg,image/png,image/webp',
    disabled: false,
  },
)

const emit = defineEmits<{
  (e: 'image_change', value: { file: File | null; removed: boolean }): void
}>()

const inputRef = ref<HTMLInputElement | null>(null)
const previewUrl = ref<string | null>(null)
const removed = ref(false)

const hasFile = computed(() => !!previewUrl.value)
const effectiveImageUrl = computed(() => (removed.value ? null : previewUrl.value ?? props.imageUrl ?? null))

function onFileChange(event: Event) {
  const input = event.target as HTMLInputElement
  const selected = input.files?.[0]
  if (!selected) return
  if (previewUrl.value) URL.revokeObjectURL(previewUrl.value)
  previewUrl.value = URL.createObjectURL(selected)
  removed.value = false
  emit('image_change', { file: selected, removed: false })
  input.value = ''
}

function onRemove() {
  if (previewUrl.value) URL.revokeObjectURL(previewUrl.value)
  previewUrl.value = null
  removed.value = true
  emit('image_change', { file: null, removed: true })
}

/** إعادة تهيئة الحالة بعد الحفظ. */
function resetFileState() {
  if (previewUrl.value) URL.revokeObjectURL(previewUrl.value)
  previewUrl.value = null
  removed.value = false
}

defineExpose({ resetFileState })
</script>

<style scoped>
.shk-branding-preview {
  width: 132px;
  height: 72px;
  flex-shrink: 0;
  border-radius: var(--shk-radius-md, 10px);
  background: linear-gradient(135deg, #f7f4ee 0%, #ece6da 100%);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.preview-img {
  max-width: 100%;
}

.preview-empty {
  width: 100%;
  height: 100%;
}
</style>
