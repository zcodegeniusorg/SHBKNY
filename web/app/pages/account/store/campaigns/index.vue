<template>
  <div>
    <div class="d-flex align-center justify-space-between mb-6" data-aos="fade-down" data-aos-duration="800">
      <h1 class="text-h5 font-weight-bold">الحملات التسويقية للمشاهير</h1>
      <VBtn color="primary" prepend-icon="mdi-plus" @click="openCreateModal">
        حملة جديدة
      </VBtn>
    </div>

    <!-- Campaigns List -->
    <VCard class="mb-6" data-aos="fade-up">
      <VCardText v-if="pending" class="text-center py-8">
        <VProgressCircular indeterminate color="primary" />
      </VCardText>
      
      <div v-else-if="campaigns.length === 0" class="text-center py-12">
        <VIcon icon="mdi-bullhorn-outline" size="48" color="grey-lighten-1" class="mb-4" />
        <h3 class="text-h6 font-weight-medium mb-2">لا توجد حملات</h3>
        <p class="text-body-2 text-medium-emphasis">لم تقم بإنشاء أي حملات تسويقية للمشاهير بعد.</p>
      </div>

      <VList v-else lines="two">
        <VListItem
          v-for="(campaign, index) in campaigns"
          :key="campaign.id"
          class="border-b"
          data-aos="fade-up"
          :data-aos-delay="(index % 10) * 100"
        >
          <template #title>
            <div class="font-weight-medium">{{ campaign.name }}</div>
          </template>
          <template #subtitle>
            <div class="mt-1 d-flex align-center ga-2">
              <span>العمولة: {{ campaign.commission_type === 'percentage' ? (campaign.commission_value_minor / 100) + '%' : displayPrice(campaign.commission_amount ?? '0', campaign.currency) }}</span>
              <span>&bull;</span>
              <VChip :color="campaign.status === 'active' ? 'success' : 'grey'" size="small">
                {{ campaign.status === 'active' ? 'نشطة' : 'مسودة' }}
              </VChip>
            </div>
          </template>
          <template #append>
            <div class="d-flex ga-2">
              <VBtn icon="mdi-pencil" variant="text" size="small" color="primary" @click="editCampaign(campaign)" />
              <VBtn v-if="campaign.status === 'draft'" variant="flat" size="small" color="success" @click="publishCampaign(campaign.id)">
                نشر
              </VBtn>
            </div>
          </template>
        </VListItem>
      </VList>
    </VCard>

    <!-- Create/Edit Modal -->
    <VDialog v-model="isCreateModalOpen" max-width="600px">
      <VCard>
        <VCardTitle class="text-h6 pt-4 px-6">
          {{ editingCampaign ? 'تعديل حملة' : 'إنشاء حملة جديدة' }}
        </VCardTitle>
        <VCardText class="px-6 pt-4 pb-2">
          <VForm @submit.prevent="saveCampaign" ref="formRef">
            <VTextField
              v-model="form.name"
              label="اسم الحملة"
              placeholder="مثال: حملة العودة للمدارس"
              variant="outlined"
              class="mb-4"
              required
            />
            
            <VRow>
              <VCol cols="12" sm="6">
                <VSelect
                  v-model="form.commission_type"
                  :items="[{title: 'نسبة مئوية', value: 'percentage'}, {title: 'مبلغ ثابت', value: 'fixed'}]"
                  label="نوع العمولة"
                  variant="outlined"
                />
              </VCol>
              <VCol cols="12" sm="6">
                <VTextField
                  v-model="form.commission_value_minor"
                  type="number"
                  min="1"
                  label="القيمة (المبلغ بأصغر وحدة للعملة، أو النسبة×100)"
                  variant="outlined"
                  required
                />
              </VCol>
            </VRow>

            <VRow>
              <VCol cols="12" sm="6">
                <VTextField
                  v-model="form.starts_at"
                  type="date"
                  label="تاريخ البدء"
                  variant="outlined"
                  required
                />
              </VCol>
              <VCol cols="12" sm="6">
                <VTextField
                  v-model="form.ends_at"
                  type="date"
                  label="تاريخ الانتهاء"
                  variant="outlined"
                />
              </VCol>
            </VRow>

            <VSwitch
              v-model="form.is_public_to_influencers"
              label="متاحة لجميع المشاهير؟"
              color="primary"
              inset
            />

            <VSwitch
              v-model="form.applies_to_all_products"
              label="تطبق على جميع المنتجات؟"
              color="primary"
              inset
            />
            
            <div class="d-flex justify-end ga-3 mt-4">
              <VBtn variant="text" color="grey" @click="isCreateModalOpen = false">إلغاء</VBtn>
              <VBtn type="submit" color="primary" :loading="saving">حفظ</VBtn>
            </div>
          </VForm>
        </VCardText>
      </VCard>
    </VDialog>

    <VSnackbar v-model="snackbar.show" :color="snackbar.color" location="top">
      {{ snackbar.text }}
      <template #actions>
        <VBtn variant="text" icon="mdi-close" @click="snackbar.show = false" />
      </template>
    </VSnackbar>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useMerchantStoreState } from '~/stores/merchant'
import { api, mapFetchError } from '~/utils/http'
import { displayPrice } from '~/utils/money'

definePageMeta({
  layout: 'merchant',
  middleware: 'merchant'
})

// We need the store ID
const merchantState = useMerchantStoreState()
const storeId = computed(() => merchantState.store?.id)

const snackbar = ref({ show: false, text: '', color: 'success' })
const campaigns = ref<any[]>([])
const pending = ref(false)

async function loadCampaigns() {
  if (!storeId.value) return
  pending.value = true
  try {
    const res = await api<{ data?: any[] }>(`/api/v1/account/store/${storeId.value}/campaigns`)
    campaigns.value = res.data ?? []
  } catch (error: unknown) {
    snackbar.value = {
      show: true,
      text: `تعذّر تحميل الحملات: ${mapFetchError(error).message}`,
      color: 'error',
    }
  } finally {
    pending.value = false
  }
}

// Watch for storeId to load campaigns once it's available
watch(storeId, (newId) => {
  if (newId) loadCampaigns()
}, { immediate: true })

const isCreateModalOpen = ref(false)
const saving = ref(false)
const editingCampaign = ref<any>(null)

const form = ref({
  name: '',
  commission_type: 'percentage',
  commission_value_minor: 1000,
  starts_at: new Date().toISOString().split('T')[0],
  ends_at: '',
  is_public_to_influencers: true,
  applies_to_all_products: true
})

function openCreateModal() {
  editingCampaign.value = null
  form.value = {
    name: '',
    commission_type: 'percentage',
    commission_value_minor: 1000,
    starts_at: new Date().toISOString().split('T')[0],
    ends_at: '',
    is_public_to_influencers: true,
    applies_to_all_products: true
  }
  isCreateModalOpen.value = true
}

function editCampaign(campaign: any) {
  editingCampaign.value = campaign
  form.value = {
    ...campaign,
    starts_at: campaign.starts_at?.split('T')[0] || '',
    ends_at: campaign.ends_at?.split('T')[0] || '',
  }
  isCreateModalOpen.value = true
}

async function saveCampaign() {
  try {
    saving.value = true
    if (editingCampaign.value) {
      await api(`/api/v1/account/store/${storeId.value}/campaigns/${editingCampaign.value.id}`, { method: 'PUT', body: form.value })
      snackbar.value = { show: true, text: 'تم التعديل بنجاح', color: 'success' }
    } else {
      await api(`/api/v1/account/store/${storeId.value}/campaigns`, { method: 'POST', body: form.value })
      snackbar.value = { show: true, text: 'تمت الإضافة بنجاح', color: 'success' }
    }
    isCreateModalOpen.value = false
    loadCampaigns()
  } catch (error: any) {
    snackbar.value = { show: true, text: error.message || 'حدث خطأ', color: 'error' }
  } finally {
    saving.value = false
  }
}

async function publishCampaign(id: string) {
  try {
    await api(`/api/v1/account/store/${storeId.value}/campaigns/${id}/publish`, { method: 'POST' })
    snackbar.value = { show: true, text: 'تم النشر بنجاح', color: 'success' }
    loadCampaigns()
  } catch (error: any) {
    snackbar.value = { show: true, text: error.message || 'حدث خطأ', color: 'error' }
  }
}

</script>
