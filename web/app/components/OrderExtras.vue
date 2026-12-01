<template>
  <VCard variant="outlined" class="pa-5 mb-4">
    <h2 class="text-subtitle-1 font-weight-bold mb-3">التتبع والملاحظات</h2>
    <div class="d-flex flex-wrap ga-3 mb-2">
      <VTextField v-model="t.carrier_name" label="شركة الشحن" variant="outlined" density="compact" hide-details style="max-width: 200px" />
      <VTextField v-model="t.tracking_number" label="رقم التتبع" dir="ltr" variant="outlined" density="compact" hide-details style="max-width: 200px" />
      <VTextField v-model="t.tracking_url" label="رابط التتبع" dir="ltr" variant="outlined" density="compact" hide-details style="max-width: 300px" />
      <VBtn color="primary" :loading="busy" @click="saveTracking">حفظ</VBtn>
    </div>
    <VAlert v-if="msg" :type="msgType" variant="tonal" density="compact" class="mb-3">{{ msg }}</VAlert>

    <h3 class="text-body-1 font-weight-bold mt-4 mb-2">ملاحظات داخلية (لا يراها العميل)</h3>
    <div class="d-flex ga-2 mb-3">
      <VTextField v-model="body" label="ملاحظة جديدة" variant="outlined" density="compact" hide-details />
      <VBtn variant="outlined" :disabled="!body" @click="addNote">إضافة</VBtn>
    </div>
    <div v-for="n in notes" :key="n.id" class="text-body-2 mb-2">
      <span class="text-medium-emphasis">{{ n.author }} · {{ n.created_at?.slice(0, 16).replace('T', ' ') }}</span><br />{{ n.body }}
    </div>
  </VCard>
</template>

<script setup lang="ts">
import { api, mapFetchError } from '~/utils/http'

const props = defineProps<{ subId: number; tracking?: { carrier_name?: string | null; tracking_number?: string | null; tracking_url?: string | null } }>()
const base = computed(() => `/api/v1/account/store/orders/${props.subId}`)
const t = reactive({ carrier_name: props.tracking?.carrier_name ?? '', tracking_number: props.tracking?.tracking_number ?? '', tracking_url: props.tracking?.tracking_url ?? '' })
const notes = ref<any[]>([])
const body = ref('')
const busy = ref(false)
const msg = ref('')
const msgType = ref<'success' | 'error'>('success')

async function loadNotes() {
  notes.value = (await api<any>(`${base.value}/notes`)).data
}

async function saveTracking() {
  busy.value = true
  msg.value = ''
  try {
    await api(`${base.value}/tracking`, { method: 'PUT', body: { carrier_name: t.carrier_name || null, tracking_number: t.tracking_number || null, tracking_url: t.tracking_url || null } })
    msgType.value = 'success'
    msg.value = 'تم حفظ بيانات التتبع.'
  } catch (e) {
    msgType.value = 'error'
    msg.value = mapFetchError(e).message
  } finally {
    busy.value = false
  }
}

async function addNote() {
  await api(`${base.value}/notes`, { method: 'POST', body: { body: body.value } })
  body.value = ''
  await loadNotes()
}

onMounted(loadNotes)
</script>
