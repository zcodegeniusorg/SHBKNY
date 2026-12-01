<template>
  <div>
    <div class="mb-5">
      <h1 class="text-h5 font-weight-bold text-ink mb-1">فريق المتجر</h1>
      <p class="text-body-2 text-slate-600 mb-0">أضف موظفًا (طلبات ومنتجات) أو محاسبًا (دفاتر وتقرير ربح بالقراءة فقط). يجب أن يكون لديه حساب بنفس البريد.</p>
    </div>
    <BaseSkeleton v-if="!store" type="card" :lines="4" />
    <template v-else>
      <VCard variant="outlined" class="pa-4 mb-4">
        <div class="d-flex flex-wrap ga-3">
          <VTextField v-model="email" label="البريد الإلكتروني" dir="ltr" variant="outlined" density="compact" hide-details style="max-width: 280px" />
          <VSelect v-model="role" :items="roles" label="الدور" variant="outlined" density="compact" hide-details style="max-width: 180px" />
          <VBtn color="primary" :loading="busy" @click="add">إضافة</VBtn>
        </div>
        <VAlert v-if="error" type="error" variant="tonal" density="compact" class="mt-3">{{ error }}</VAlert>
      </VCard>
      <VTable class="border rounded-lg" density="compact">
        <thead><tr><th class="text-right">الاسم</th><th class="text-right">البريد</th><th class="text-right">الدور</th><th /></tr></thead>
        <tbody>
          <tr v-for="m in members" :key="m.id">
            <td>{{ m.name }}</td><td dir="ltr">{{ m.email }}</td><td>{{ roles.find((r) => r.value === m.role)?.title ?? m.role }}</td>
            <td><VBtn size="small" variant="text" color="error" @click="remove(m)">إزالة</VBtn></td>
          </tr>
          <tr v-if="!members.length"><td colspan="4" class="text-center text-medium-emphasis">لا أعضاء بعد.</td></tr>
        </tbody>
      </VTable>
    </template>
  </div>
</template>

<script setup lang="ts">
import { api, mapFetchError } from '~/utils/http'

definePageMeta({ layout: 'merchant', middleware: 'merchant' })
useHead({ title: 'فريق المتجر — شبكني' })

const merchant = useMerchantStoreState()
const store = computed(() => merchant.store)
const base = computed(() => `/api/v1/account/store/${store.value?.id}/team`)
const roles = [
  { title: 'موظف', value: 'staff' },
  { title: 'محاسب', value: 'accountant' },
]
const members = ref<any[]>([])
const email = ref('')
const role = ref('accountant')
const busy = ref(false)
const error = ref('')

async function load() {
  if (!store.value) return
  members.value = (await api<any>(base.value)).data
}

async function add() {
  busy.value = true
  error.value = ''
  try {
    await api(base.value, { method: 'POST', body: { email: email.value, role: role.value } })
    email.value = ''
    await load()
  } catch (e) {
    error.value = mapFetchError(e).message
  } finally {
    busy.value = false
  }
}

async function remove(m: any) {
  await api(`${base.value}/${m.id}`, { method: 'DELETE' })
  await load()
}

onMounted(async () => {
  if (!merchant.loaded) await merchant.fetchStore().catch(() => {})
  await load()
})
</script>
