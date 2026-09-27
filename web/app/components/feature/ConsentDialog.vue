<template>
  <BaseDialog
    :model-value="modelValue"
    :persistent="true"
    :hide-close="true"
    :title="'تحديث الموافقات'"
    :max-width="'560'"
  >
    <p class="text-body-1 mb-4">
      تم تحديث بعض السياسات على منصة شبكني. للمتابعة، يرجى مراجعة النسخ الجديدة والموافقة عليها.
    </p>

    <div class="d-flex flex-column ga-2 mb-2">
      <VCard
        v-for="entry in store.required"
        :key="entry.key"
        variant="tonal"
        color="surface-variant"
        :rounded="'lg'"
        class="pa-3"
      >
        <div class="d-flex align-center justify-space-between ga-2 flex-wrap">
          <NuxtLink :to="`/legal/${entry.key}`" target="_blank" rel="noopener" class="link-legal">
            {{ entry.title }}
            <span class="text-caption text-slate-600">(الإصدار {{ entry.version }})</span>
          </NuxtLink>
          <NuxtLink :to="`/legal/${entry.key}`" target="_blank" rel="noopener" class="link-read">
            قراءة
          </NuxtLink>
        </div>
      </VCard>
    </div>

    <BaseAlert
      v-if="store.error"
      :model-value="!!store.error"
      type="error"
      title="تعذّر حفظ الموافقات"
      :text="store.error"
      class="my-2"
    />

    <template #actions>
      <BaseButton
        label="الموافقة على الجميع"
        block
        :loading="store.saving"
        :disabled="store.saving"
        min-height="48"
        @click="accept"
      />
    </template>
  </BaseDialog>
</template>

<script setup lang="ts">
import { useConsent } from '~/composables/useConsent'

defineProps<{ modelValue?: boolean }>()
const emit = defineEmits<{ 'update:modelValue': [value: boolean]; accepted: [] }>()

const { store } = useConsent()

async function accept() {
  try {
    await store.sign(
      store.required.map((entry) => ({
        policy_key: entry.key,
        policy_version: String(entry.version),
        consent_type: 'agreement',
      })),
    )
    if (!store.hasRequired) {
      emit('accepted')
      emit('update:modelValue', false)
    }
  } catch {
    /* الخطأ يظهر عبر store.error */
  }
}
</script>

<style scoped>
.link-legal {
  color: var(--shk-color-ink);
  font-weight: var(--shk-font-weight-semibold);
  text-decoration: none;
}

.link-legal:hover {
  color: var(--shk-color-accent);
  text-decoration: underline;
}

.link-read {
  color: var(--shk-color-accent);
  font-size: var(--shk-font-size-sm);
  font-weight: var(--shk-font-weight-semibold);
  text-decoration: none;
  white-space: nowrap;
}

.link-read:hover {
  text-decoration: underline;
}

.text-slate-600 {
  color: var(--shk-color-slate-600);
}
</style>