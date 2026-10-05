<template>
  <div>
    <div class="d-flex align-center justify-space-between mb-5 flex-wrap ga-3" data-aos="fade-down" data-aos-duration="800">
      <div class="d-flex align-center ga-3">
        <div class="shk-section-icon">
          <VIcon size="22">mdi-map-marker-multiple-outline</VIcon>
        </div>
        <div>
          <div class="text-h6 font-weight-bold mb-1">دفتر العناوين</div>
          <p class="text-body-2 text-slate-600 mb-0">عناوين الشحن والتوصيل الخاصة بك.</p>
        </div>
      </div>
      <BaseButton label="إضافة عنوان" prepend-icon="mdi-plus" @click="openCreate" />
    </div>

    <BaseAlert
      v-if="alert"
      :model-value="!!alert"
      :type="alertType"
      :title="alertType === 'success' ? 'تمت العملية' : 'تعذّرت العملية'"
      :text="alert"
      class="mb-4"
      dismissible
      @update:model-value="alert = ''"
    />

    <BaseSkeleton v-if="store.addressesLoading && store.addresses.length === 0" type="card" :lines="4" />

    <BaseErrorState
      v-else-if="store.addressesError && store.addresses.length === 0"
      title="تعذّر تحميل العناوين"
      :description="store.addressesError"
      @retry="load"
    />

    <BaseEmptyState
      v-else-if="store.addresses.length === 0"
      icon="mdi-map-marker-plus-outline"
      title="لا توجد عناوين بعد"
      text="أضف عنوانًا لتتمكن من إتمام طلباتك بسرعة أثناء الشراء."
      action-text="إضافة أول عنوان"
      @action="openCreate"
    />

    <VRow v-else>
      <VCol
        v-for="(address, index) in store.addresses"
        :key="address.id"
        cols="12"
        md="6"
        data-aos="fade-up"
        :data-aos-delay="(index % 8) * 100"
      >
        <AddressCard
          :address="address"
          @edit="openEdit(address)"
          @remove="confirmDelete(address)"
          @set-default="setDefault(address)"
        />
      </VCol>
    </VRow>

    <div v-if="meta && meta.last_page > 1" class="d-flex align-center justify-center ga-4 mt-6">
      <BaseButton
        label="السابق"
        variant="outline"
        prepend-icon="mdi-chevron-right"
        :disabled="meta.current_page <= 1 || store.addressesLoading"
        @click="goTo(meta.current_page - 1)"
      />
      <span class="text-body-2 text-slate-600">صفحة {{ meta.current_page }} من {{ meta.last_page }}</span>
      <BaseButton
        label="التالي"
        variant="outline"
        append-icon="mdi-chevron-left"
        :disabled="meta.current_page >= meta.last_page || store.addressesLoading"
        @click="goTo(meta.current_page + 1)"
      />
    </div>

    <BaseDialog
      v-model="dialogOpen"
      :title="editing ? 'تعديل العنوان' : 'إضافة عنوان جديد'"
      persistent
      max-width="640"
    >
      <VForm @submit.prevent="submitForm">
        <BaseSelect
          v-model="form.label"
          label="نوع العنوان"
          :items="labelItems"
          item-title="title"
          item-value="value"
          :error-messages="fields.label"
          class="mb-4"
        />
        <div class="d-flex ga-3 flex-wrap">
          <BaseTextField
            v-model="form.name"
            label="اسم المستلم"
            :error-messages="fields.name"
            maxlength="100"
            autocomplete="name"
            class="mb-4 flex-grow-1"
          />
          <BaseTextField
            v-model="form.phone"
            label="الهاتف"
            type="tel"
            :error-messages="fields.phone"
            maxlength="20"
            autocomplete="tel"
            class="mb-4 flex-grow-1"
          />
        </div>
        <BaseTextField
          v-model="form.address_line1"
          label="العنوان الأول"
          :error-messages="fields.address_line1"
          maxlength="255"
          autocomplete="address-line1"
          class="mb-4"
        />
        <BaseTextField
          v-model="form.address_line2"
          label="العنوان الثاني (اختياري)"
          :error-messages="fields.address_line2"
          maxlength="255"
          autocomplete="address-line2"
          class="mb-4"
        />
        <div class="d-flex ga-3 flex-wrap">
          <BaseTextField
            v-model="form.city"
            label="المدينة"
            :error-messages="fields.city"
            maxlength="100"
            class="mb-4 flex-grow-1"
          />
          <BaseTextField
            v-model="form.region"
            label="المنطقة (اختياري)"
            :error-messages="fields.region"
            maxlength="100"
            class="mb-4 flex-grow-1"
          />
        </div>
        <div class="d-flex ga-3 flex-wrap">
          <BaseSelect
            v-model="form.country"
            label="الدولة (اختياري)"
            :items="countries"
            item-title="title"
            item-value="value"
            clearable
            :error-messages="fields.country"
            class="mb-4 flex-grow-1"
          />
          <BaseTextField
            v-model="form.postal_code"
            label="الرمز البريدي (اختياري)"
            :error-messages="fields.postal_code"
            maxlength="20"
            class="mb-4 flex-grow-1"
          />
        </div>

        <VSwitch v-model="form.is_default" label="تعيين كعنوان افتراضي" color="accent" class="mb-4" />
      </VForm>

      <template #actions="{ close }">
        <BaseButton label="إلغاء" variant="ghost" color="info" @click="close" />
        <BaseButton
          label="حفظ"
          :loading="saving"
          :disabled="saving"
          @click="submitForm"
        />
      </template>
    </BaseDialog>

    <BaseDialog v-model="deleteOpen" title="حذف العنوان" persistent max-width="480">
      <p class="mb-0 text-body-1">
        هل تريد حذف العنوان «{{ deleteTarget?.name }}»؟ لا يمكن التراجع عن هذا الإجراء.
      </p>
      <template #actions="{ close }">
        <BaseButton label="إلغاء" variant="ghost" color="info" @click="close" />
        <BaseButton label="حذف" color="error" :loading="deleting" :disabled="deleting" @click="doDelete" />
      </template>
    </BaseDialog>
  </div>
</template>

<script setup lang="ts">
import type { Address, AddressLabel, AddressPayload } from '~/types/account'
import { useAccount } from '~/composables/useAccount'
import { countries } from '~/utils/countries'

definePageMeta({ layout: 'account', middleware: ['auth'] })

useHead({ title: 'دفتر العناوين — شبكني' })

const { store, toError } = useAccount()

const labelItems = [
  { title: 'المنزل', value: 'home' },
  { title: 'العمل', value: 'office' },
  { title: 'أخرى', value: 'other' },
]

const dialogOpen = ref(false)
const deleteOpen = ref(false)
const editing = ref<Address | null>(null)
const deleteTarget = ref<Address | null>(null)
const saving = ref(false)
const deleting = ref(false)
const alert = ref('')
const alertType = ref<'success' | 'error'>('error')
const fields = reactive<Record<string, string[]>>({
  label: [],
  name: [],
  phone: [],
  address_line1: [],
  address_line2: [],
  city: [],
  region: [],
  country: [],
  postal_code: [],
})
const form = reactive({
  label: 'home' as AddressLabel,
  name: '',
  phone: '',
  address_line1: '',
  address_line2: '',
  city: '',
  region: '',
  country: '',
  postal_code: '',
  is_default: false,
})

const meta = computed(() => store.addressesMeta)

async function load(page = 1) {
  try {
    await store.fetchAddresses(page)
  } catch {
    /* error state reads store.addressesError */
  }
}

function goTo(page: number) {
  load(page)
}

function resetForm() {
  Object.assign(form, {
    label: 'home',
    name: '',
    phone: '',
    address_line1: '',
    address_line2: '',
    city: '',
    region: '',
    country: '',
    postal_code: '',
    is_default: false,
  })
  Object.keys(fields).forEach((key) => (fields[key] = []))
}

function openCreate() {
  resetForm()
  editing.value = null
  dialogOpen.value = true
}

function openEdit(address: Address) {
  resetForm()
  editing.value = address
  Object.assign(form, {
    label: address.label,
    name: address.name,
    phone: address.phone,
    address_line1: address.address_line1,
    address_line2: address.address_line2 ?? '',
    city: address.city,
    region: address.region ?? '',
    country: address.country ?? '',
    postal_code: address.postal_code ?? '',
    is_default: address.is_default,
  })
  dialogOpen.value = true
}

function confirmDelete(address: Address) {
  deleteTarget.value = address
  deleteOpen.value = true
}

async function doDelete() {
  if (!deleteTarget.value) {
    return
  }
  deleting.value = true
  alert.value = ''
  try {
    await store.deleteAddress(deleteTarget.value.id)
    deleteOpen.value = false
    deleteTarget.value = null
    alertType.value = 'success'
    alert.value = 'تم حذف العنوان.'
  } catch (error) {
    const mapped = toError(error)
    alertType.value = 'error'
    alert.value = mapped.message
  } finally {
    deleting.value = false
  }
}

function addressToPayload(address: Address, overrides: Partial<AddressPayload> = {}): AddressPayload {
  return {
    label: address.label,
    name: address.name,
    phone: address.phone,
    address_line1: address.address_line1,
    address_line2: address.address_line2,
    city: address.city,
    region: address.region,
    country: address.country,
    postal_code: address.postal_code,
    latitude: address.latitude,
    longitude: address.longitude,
    is_default: address.is_default,
    ...overrides,
  }
}

async function setDefault(address: Address) {
  await store.updateAddress(address.id, {
    ...addressToPayload(address),
    is_default: true,
  })
  alertType.value = 'success'
  alert.value = `تم تعيين ${address.name} كعنوان افتراضي.`
}

function validate(): boolean {
  Object.keys(fields).forEach((key) => (fields[key] = []))
  let valid = true
  if (!form.name.trim()) {
    fields.name = ['أدخل اسم المستلم']
    valid = false
  }
  if (!form.phone.trim()) {
    fields.phone = ['أدخل رقم الهاتف']
    valid = false
  }
  if (!form.address_line1.trim()) {
    fields.address_line1 = ['أدخل العنوان الأول']
    valid = false
  }
  if (!form.city.trim()) {
    fields.city = ['أدخل المدينة']
    valid = false
  }
  return valid
}

async function submitForm() {
  alert.value = ''
  if (!validate()) {
    return
  }
  saving.value = true
  const payload: AddressPayload = {
    label: form.label,
    name: form.name.trim(),
    phone: form.phone.trim(),
    address_line1: form.address_line1.trim(),
    address_line2: form.address_line2.trim() || null,
    city: form.city.trim(),
    region: form.region.trim() || null,
    country: form.country || null,
    postal_code: form.postal_code.trim() || null,
    is_default: form.is_default,
  }
  try {
    if (editing.value) {
      await store.updateAddress(editing.value.id, payload)
    } else {
      await store.createAddress(payload)
    }
    dialogOpen.value = false
    alertType.value = 'success'
    alert.value = editing.value ? 'تم تحديث العنوان.' : 'تمت إضافة العنوان.'
  } catch (error) {
    const mapped = toError(error)
    Object.assign(fields, mapped.details)
    alertType.value = 'error'
    alert.value = mapped.message
  } finally {
    saving.value = false
  }
}

onMounted(() => load(1))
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
  background: var(--shk-color-accent-soft);
  color: var(--shk-color-accent);
}
</style>