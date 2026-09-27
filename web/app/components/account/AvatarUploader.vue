<template>
  <div class="d-flex flex-column align-center">
    <div class="position-relative">
      <VAvatar size="112" class="border-thin elevation-1">
        <VImg v-if="effectiveSrc" :src="effectiveSrc" :alt="`صورة ${name}`" cover />
        <template v-else>
          <VIcon :icon="icon" size="56" />
        </template>
      </VAvatar>

      <VBtn
        icon
        size="x-small"
        color="primary"
        class="avatar-action"
        :title="'تغيير الصورة'"
        :aria-label="'تغيير الصورة'"
        :loading="uploading"
        :disabled="disabled || uploading"
        @click="inputRef?.click()"
      >
        <VIcon icon="mdi-camera" size="16" />
      </VBtn>

      <VBtn
        v-if="src"
        icon
        size="x-small"
        color="error"
        class="avatar-action avatar-action-remove"
        :title="'حذف الصورة'"
        :aria-label="'حذف الصورة'"
        :disabled="disabled || uploading"
        @click="emit('remove')"
      >
        <VIcon icon="mdi-trash-can-outline" size="16" />
      </VBtn>
    </div>

    <input
      ref="inputRef"
      type="file"
      accept="image/jpeg,image/png,image/webp"
      class="d-none"
      :aria-label="'اختيار صورة الملف الشخصي'"
      @change="onFileChange"
    />

    <p v-if="errorText" class="text-caption text-error mt-2 mb-0">{{ errorText }}</p>
    <p v-else class="text-caption text-slate-600 mt-2 mb-0">JPG أو PNG أو WebP — حتى 2MB</p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const props = withDefaults(
  defineProps<{
    src?: string | null
    name?: string
    uploading?: boolean
    disabled?: boolean
    errorText?: string
    icon?: string
  }>(),
  {
    src: null,
    name: '',
    uploading: false,
    disabled: false,
    errorText: '',
    icon: 'mdi-account',
  },
)

const emit = defineEmits<{ upload: [file: File]; remove: [] }>()

const inputRef = ref<HTMLInputElement | null>(null)
const previewUrl = ref<string | null>(null)

const effectiveSrc = computed(() => previewUrl.value ?? props.src)

watch(
  () => props.errorText,
  (value) => {
    if (value) {
      resetPreview()
    }
  },
)

function resetPreview() {
  if (previewUrl.value) {
    URL.revokeObjectURL(previewUrl.value)
  }
  previewUrl.value = null
}

function onFileChange(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) {
    return
  }
  resetPreview()
  previewUrl.value = URL.createObjectURL(file)
  emit('upload', file)
  input.value = ''
}
</script>

<style scoped>
.avatar-action {
  position: absolute;
  inset-inline-end: -4px;
  bottom: -4px;
}

.avatar-action-remove {
  inset-inline-end: auto;
  inset-inline-start: -4px;
}
</style>