<template>
  <VDialog
    :model-value="modelValue"
    max-width="480"
    rounded="xl"
    @update:model-value="update"
  >
    <VCard rounded="xl" elevation="0" border>
      <VCardTitle class="pa-5 pb-2 d-flex align-center ga-2">
        <VIcon icon="mdi-check-circle" color="success" size="24" />
        <span>تم إنشاء رابط التتبع!</span>
      </VCardTitle>

      <VCardText class="pa-5 pt-2">
        <p class="text-body-2 text-slate-500 mb-4">
          انسخ الرابط وشاركه مع جمهورك. ستُسجَّل كل نقرة تلقائياً.
        </p>
        <div class="link-box d-flex align-center ga-2 pa-3 rounded-lg">
          <code class="text-caption flex-grow-1 text-truncate">{{ url }}</code>
          <VBtn
            icon
            size="small"
            variant="tonal"
            color="primary"
            :title="'نسخ'"
            @click="copy"
          >
            <VIcon size="18">{{ copied ? 'mdi-check' : 'mdi-content-copy' }}</VIcon>
          </VBtn>
        </div>
      </VCardText>

      <VCardActions class="pa-5 pt-0">
        <VSpacer />
        <VBtn variant="flat" color="primary" @click="update(false)">تم</VBtn>
      </VCardActions>
    </VCard>
  </VDialog>
</template>

<script setup lang="ts">
/**
 * حوار نتيجة إنشاء رابط التتبع، مشترك بين قسم الفرص بالصفحة الرئيسية وصفحة الحملات.
 *
 * النسخ إلى الحافظة يحدث هنا لا عند الإنشاء، فينسخ مرتين بنفس النتيجة: تلقائياً
 * عند فتح الحوار، وبالزر اليدوي. وقد يمنع المتصفح النداء ( Permissions ) فنُبتلع
 * الأخطاء ويبقى الرابط ظاهرًا ليُنسخ يدويًا.
 */
const props = withDefaults(
  defineProps<{
    modelValue?: boolean
    url?: string | null
  }>(),
  {
    modelValue: false,
    url: null,
  },
)

const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>()

const copied = ref(false)
let copyTimer: ReturnType<typeof setTimeout> | undefined

watch(() => props.modelValue, (open) => {
  if (open) copy()
})

function update(value: boolean) {
  emit('update:modelValue', value)
}

async function copy(): Promise<void> {
  if (!props.url) return

  await navigator.clipboard.writeText(props.url).catch(() => {})
  copied.value = true

  if (copyTimer) clearTimeout(copyTimer)
  copyTimer = setTimeout(() => { copied.value = false }, 2000)
}

onUnmounted(() => {
  if (copyTimer) clearTimeout(copyTimer)
})
</script>

<style scoped>
.link-box {
  background: var(--shk-color-surface-soft, #f4f6f8);
  border: 1px solid var(--shk-color-gray-200, #e2e8f0);
  font-family: monospace;
  word-break: break-all;
}

/* الرابط لاتيني: يُعرض من اليسار داخل صندوق عربي */
.link-box code {
  direction: ltr;
  text-align: left;
}
</style>
