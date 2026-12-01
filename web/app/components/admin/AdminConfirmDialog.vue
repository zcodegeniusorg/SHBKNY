<template>
  <VDialog :model-value="modelValue" max-width="480" persistent @update:model-value="emit('update:modelValue', $event)">
    <VCard class="pa-5">
      <div class="text-h6 font-weight-bold mb-2">{{ title }}</div>
      <p v-if="text" class="text-body-2 mb-4">{{ text }}</p>

      <VTextarea
        v-if="field === 'reason'"
        v-model="value"
        label="السبب"
        rows="3"
        variant="outlined"
        hide-details="auto"
        :rules="[(v: string) => (v || '').trim().length >= 3 || 'اكتب السبب (3 أحرف على الأقل)']"
      />
      <VTextField
        v-else-if="field === 'password'"
        v-model="value"
        label="كلمة المرور الجديدة"
        type="password"
        dir="ltr"
        variant="outlined"
        hide-details="auto"
        autocomplete="new-password"
        :rules="[(v: string) => (v || '').length >= 8 || '8 أحرف على الأقل']"
      />
      <VTextField
        v-else-if="field === 'user_id'"
        v-model="value"
        label="رقم المستخدم الجديد (ID)"
        type="number"
        dir="ltr"
        variant="outlined"
        hide-details="auto"
        :rules="[(v: string) => Number(v) > 0 || 'أدخل رقم مستخدم صحيح']"
      />

      <VAlert v-if="error" type="error" variant="tonal" density="compact" class="mt-3">{{ error }}</VAlert>

      <div class="d-flex justify-end ga-3 mt-5">
        <VBtn variant="text" :disabled="loading" @click="emit('update:modelValue', false)">إلغاء</VBtn>
        <VBtn :color="color" :loading="loading" :disabled="!valid" @click="emit('confirm', value)">{{ confirmLabel }}</VBtn>
      </div>
    </VCard>
  </VDialog>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    modelValue: boolean
    title: string
    text?: string
    /** نوع الحقل المطلوب قبل التأكيد. */
    field?: 'none' | 'reason' | 'password' | 'user_id'
    confirmLabel?: string
    color?: string
    loading?: boolean
    error?: string
  }>(),
  { text: '', field: 'none', confirmLabel: 'تأكيد', color: 'primary', loading: false, error: '' },
)

const emit = defineEmits<{
  (e: 'update:modelValue', v: boolean): void
  (e: 'confirm', value: string): void
}>()

const value = ref('')

watch(
  () => props.modelValue,
  (open) => {
    if (open) value.value = ''
  },
)

const valid = computed(() => {
  if (props.field === 'reason') return value.value.trim().length >= 3
  if (props.field === 'password') return value.value.length >= 8
  if (props.field === 'user_id') return Number(value.value) > 0
  return true
})
</script>
