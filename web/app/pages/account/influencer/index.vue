<template>
  <div>
    <!--
      أربع حالات متبادلة الحصر [3.4]، مبنية على `GET /account/influencer`
      الذي يرجّع `null` (لا 404) عمداً (`InfluencerAccountController.php:21`):

      1. `loading`   → جارٍ الجلب
      2. `apply`     → لا ملف: فورم التقديم (كن مشهورًا)
      3. `pending`   → الطلب طائر / مرفوض / موقوف: الداشبورد مستحيل هنا،
                       لأن كل endpoint بيرجّع 404 بـ`firstOrFail`
      4. `dashboard` → الملف `active`: الحملات والروابط والعمولات
    -->
    <div v-if="phase === 'loading'" class="text-center py-16">
      <VProgressCircular indeterminate color="primary" />
    </div>

    <template v-else>
      <div class="mb-6" data-aos="fade-down" data-aos-duration="800">
        <h1 class="text-h5 font-weight-bold">
          {{ phase === 'apply' ? 'انضم كمشهور' : 'لوحة المشهور' }}
        </h1>
      </div>

      <InfluencerApplyForm v-if="phase === 'apply'" @applied="loadProfile" />

      <div v-else-if="phase === 'pending'" class="text-center py-12">
        <VIcon
          :icon="pendingIcon"
          size="48"
          :color="pendingColor"
          class="mb-4"
        />
        <h3 class="text-h6 font-weight-medium mb-2">
          {{ INFLUENCER_STATUS_LABEL[profile.status] }}
        </h3>
        <p class="text-body-2 text-medium-emphasis">{{ pendingMessage }}</p>
      </div>

      <template v-else>

    <!-- Tabs -->
    <VTabs v-model="activeTab" color="primary" class="mb-6">
      <VTab value="overview">نظرة عامة</VTab>
      <VTab value="campaigns">الحملات المتاحة</VTab>
      <VTab value="links">روابط التتبع</VTab>
      <VTab value="commissions">العمولات</VTab>
    </VTabs>

    <VWindow v-model="activeTab">
      <!--
        الإحصاءات في تبويب مستقل: كان الـnavbar يحتاج رابطاً مستقلاً لـ
        «لوحة المشهور» وآخر لـ«الحملات الإعلانية»، والتبويب الافتراضي
        كان الحملات ⇒.route الاثنان يعرضان نفس الشاشة.
      -->
      <VWindowItem value="overview">
        <VRow>
          <VCol cols="12" md="4" data-aos="fade-up">
            <VCard>
              <VCardText>
                <div class="text-caption text-medium-emphasis mb-1">العمولات المعلقة</div>
                <div class="text-h5 font-weight-bold">{{ formatMoney(commissionSummary.pending) }}</div>
              </VCardText>
            </VCard>
          </VCol>
          <VCol cols="12" md="4" data-aos="fade-up" data-aos-delay="100">
            <VCard>
              <VCardText>
                <div class="text-caption text-medium-emphasis mb-1">العمولات القابلة للسحب</div>
                <div class="text-h5 font-weight-bold text-success">{{ formatMoney(commissionSummary.payable) }}</div>
              </VCardText>
            </VCard>
          </VCol>
          <VCol cols="12" md="4" data-aos="fade-up" data-aos-delay="200">
            <VCard>
              <VCardText>
                <div class="text-caption text-medium-emphasis mb-1">إجمالي النقرات</div>
                <div class="text-h5 font-weight-bold text-primary">{{ totalClicks }}</div>
              </VCardText>
            </VCard>
          </VCol>
        </VRow>
      </VWindowItem>
      <!-- Campaigns Tab -->
      <VWindowItem value="campaigns">
        <VCard>
          <VCardText v-if="loadingCampaigns" class="text-center py-8">
            <VProgressCircular indeterminate color="primary" />
          </VCardText>
          <div v-else-if="campaigns.length === 0" class="text-center py-12">
            <VIcon icon="mdi-bullhorn-outline" size="48" color="grey-lighten-1" class="mb-4" />
            <h3 class="text-h6 font-weight-medium mb-2">لا توجد حملات متاحة لك حالياً</h3>
            <p class="text-body-2 text-medium-emphasis">سيظهر هنا أي حملة ينشرها تاجر ويُتيحها لك.</p>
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
                <div class="mt-1">
                  <span class="me-4">متجر: {{ campaign.store?.name }}</span>
                  <span>العمولة: <strong class="text-primary">{{ formatCommission(campaign) }}</strong></span>
                </div>
              </template>
              <template #append>
                <VBtn variant="flat" color="primary" size="small" @click="openCreateLinkDialog(campaign)">
                  إنشاء رابط تتبع
                </VBtn>
              </template>
            </VListItem>
          </VList>
        </VCard>
      </VWindowItem>

      <!-- Tracking Links Tab -->
      <VWindowItem value="links">
        <VCard>
          <VCardText v-if="loadingLinks" class="text-center py-8">
            <VProgressCircular indeterminate color="primary" />
          </VCardText>
          <div v-else-if="trackingLinks.length === 0" class="text-center py-12">
            <VIcon icon="mdi-link-variant" size="48" color="grey-lighten-1" class="mb-4" />
            <h3 class="text-h6 font-weight-medium mb-2">لا توجد روابط تتبع</h3>
            <p class="text-body-2 text-medium-emphasis">انتقل لتبويب الحملات وأنشئ رابط تتبع.</p>
          </div>
          <VList v-else lines="two">
            <VListItem
              v-for="(link, index) in trackingLinks"
              :key="link.id"
              class="border-b"
              data-aos="fade-up"
              :data-aos-delay="(index % 10) * 100"
            >
              <template #title>
                <div class="font-weight-medium text-truncate">{{ link.url }}</div>
              </template>
              <template #subtitle>
                <div class="mt-1 d-flex ga-4">
                  <span><VIcon icon="mdi-cursor-pointer" size="14" /> {{ link.clicks }} نقرة</span>
                  <span v-if="link.campaign">{{ link.campaign.name }}</span>
                </div>
              </template>
              <template #append>
                <VBtn icon="mdi-content-copy" variant="text" size="small" @click="copyLink(link.url)" />
              </template>
            </VListItem>
          </VList>
        </VCard>
      </VWindowItem>

      <!-- Commissions Tab -->
      <VWindowItem value="commissions">
        <VCard>
          <VCardText v-if="loadingCommissions" class="text-center py-8">
            <VProgressCircular indeterminate color="primary" />
          </VCardText>
          <div v-else-if="commissions.length === 0" class="text-center py-12">
            <VIcon icon="mdi-cash-multiple" size="48" color="grey-lighten-1" class="mb-4" />
            <h3 class="text-h6 font-weight-medium mb-2">لا توجد عمولات بعد</h3>
            <p class="text-body-2 text-medium-emphasis">ستظهر هنا عمولاتك عند اكتمال طلبات من خلال روابطك.</p>
          </div>
          <VList v-else lines="two">
            <VListItem v-for="c in commissions" :key="c.id" class="border-b">
              <template #title>
                <div class="font-weight-medium">{{ formatMoney(c.value) }}</div>
              </template>
              <template #subtitle>
                <div class="mt-1 d-flex ga-3 align-center">
                  <VChip size="x-small" :color="statusColor(c.status)">{{ statusLabel(c.status) }}</VChip>
                  <span v-if="c.order_number">طلب: {{ c.order_number }}</span>
                  <span v-if="c.campaign">{{ c.campaign.name }}</span>
                </div>
              </template>
            </VListItem>
          </VList>
        </VCard>
      </VWindowItem>
    </VWindow>

    <!-- Create Tracking Link Dialog -->
    <VDialog v-model="createLinkDialog" max-width="500px" eager>
      <VCard>
        <VCardTitle class="pt-4 px-6">إنشاء رابط تتبع</VCardTitle>
        <VCardText class="px-6 pt-2">
          <p class="text-body-2 mb-4">
            ستنشئ رابطاً تتبعياً لحملة <strong>{{ selectedCampaign?.name }}</strong>. 
            عند اكتمال أي طلب من خلال هذا الرابط ستحصل على عمولة بقيمة <strong class="text-primary">{{ selectedCampaign ? formatCommission(selectedCampaign) : '' }}</strong>.
          </p>

          <div v-if="loadingProducts" class="d-flex justify-center my-4">
            <VProgressCircular indeterminate size="24" color="primary" />
          </div>

          <div v-else-if="campaignProducts.length > 0" class="mb-4">
            <label class="text-body-2 text-medium-emphasis d-block mb-2">اختر منتجاً للتسويق له (اختياري)</label>
            <div class="product-select-list">
              <!-- حقل البحث -->
              <div class="product-search-wrap">
                <VIcon size="16" class="product-search-icon">mdi-magnify</VIcon>
                <input
                  v-model="productSearch"
                  type="text"
                  placeholder="ابحث عن منتج..."
                  class="product-search-input"
                />
              </div>

              <button
                v-if="!productSearch"
                class="product-select-item"
                :class="{ 'product-select-item--active': selectedProduct === null }"
                type="button"
                @click="selectedProduct = null"
              >
                <VIcon size="18" class="me-2">mdi-storefront-outline</VIcon>
                رابط للمتجر كامل
              </button>
              <button
                v-for="prod in filteredProducts"
                :key="prod.id"
                class="product-select-item"
                :class="{ 'product-select-item--active': selectedProduct === prod.id }"
                type="button"
                @click="selectedProduct = prod.id"
              >
                <VAvatar v-if="prod.image" :image="prod.image" size="24" rounded class="me-2" />
                <VIcon v-else size="18" class="me-2">mdi-package-variant</VIcon>
                {{ prod.name }}
              </button>
              <div v-if="filteredProducts.length === 0" class="text-center text-caption text-medium-emphasis py-3">
                لا توجد نتائج
              </div>
            </div>
          </div>

          <div class="d-flex justify-end ga-3 mt-4">
            <VBtn variant="text" color="grey" @click="createLinkDialog = false">إلغاء</VBtn>
            <VBtn color="primary" :loading="creatingLink" @click="createLink">إنشاء الرابط</VBtn>
          </div>
        </VCardText>
      </VCard>
    </VDialog>
      </template>
    </template>

    <VSnackbar v-model="snackbar.show" :color="snackbar.color" location="top">
      {{ snackbar.text }}
      <template #actions>
        <VBtn variant="text" icon="mdi-close" @click="snackbar.show = false" />
      </template>
    </VSnackbar>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { api, mapFetchError } from '~/utils/http'
import { displayPrice } from '~/utils/money'
import { INFLUENCER_STATUS_LABEL, type InfluencerStatus } from '~/utils/influencers'

definePageMeta({
  layout: 'account',
  middleware: ['auth']
})

interface InfluencerProfile {
  status: InfluencerStatus
  status_note?: string | null
}

const snackbar = ref({ show: false, text: '', color: 'success' })

/*
 * التبويب عنواني: `?tab=campaigns` … لروابط الـnavbar تشيرeach صفحة على
 * حدة. الافتراضي `overview` ⇒ «لوحة المشهور» لا تطابق «الحملات الإعلانية».
 */
const WORKSPACE_TABS = ['overview', 'campaigns', 'links', 'commissions'] as const
type WorkspaceTab = (typeof WORKSPACE_TABS)[number]

const route = useRoute()
const router = useRouter()

function tabFromQuery(value: unknown): WorkspaceTab {
  return WORKSPACE_TABS.includes(value as WorkspaceTab) ? (value as WorkspaceTab) : 'overview'
}

const activeTab = ref<WorkspaceTab>(tabFromQuery(route.query.tab))

watch(activeTab, (tab) => {
  /* `replace` حتى لا يتكدّس المتصفح بمadata كل تبديل تبويب. */
  void router.replace({ query: { ...route.query, tab } })
})

/**
 * حالة العرض مشتقة من استجابة `GET /account/influencer` — phase واحدة
 * بدل `profile: X | null | undefined`. السبب أن `undefined` (لم يُحمّل بعد)
 * لا ينحكم عليه `vue-tsc` داخل القالب، فكانت كل قراءة لـ`profile.status`
 * تُبلّغ «possibly undefined».
 */
type ProfilePhase = 'loading' | 'apply' | 'pending' | 'dashboard'

const phase = ref<ProfilePhase>('loading')
const profile = ref<InfluencerProfile>({ status: 'draft' })

async function loadProfile() {
  phase.value = 'loading'
  try {
    const res = await api<{ data: { status: InfluencerStatus; status_note?: string | null } | null }>(
      '/api/v1/account/influencer',
    )
    const data = res.data

    /* 
     * `ApiResponse::success(null)` في الباك-إند تعيد `{}` (كائن فارغ) وليس `null`.
     * لذا نتحقق إذا كان الكائن فارغاً أو لا يملك `status`.
     */
    if (!data || Object.keys(data).length === 0 || !data.status) {
      phase.value = 'apply'
      return
    }

    profile.value = data

    if (data.status === 'active') {
      phase.value = 'dashboard'
      await loadAll()
    } else {
      phase.value = 'pending'
    }
  } catch (e) {
    snackbar.value = { show: true, text: mapFetchError(e).message, color: 'error' }
    phase.value = 'apply'
  }
}

// Campaigns
const campaigns = ref<any[]>([])
const loadingCampaigns = ref(false)

// Tracking Links
const trackingLinks = ref<any[]>([])
const loadingLinks = ref(false)

// Commissions
const commissions = ref<any[]>([])
const commissionSummary = ref({ pending: '0', payable: '0', paid: '0' })
/* عملة المنصة من الـAPI — المبالغ تصل بالوحدة الرئيسية ولا تُحوَّل هنا [2.2.6]. */
const commissionCurrency = ref('KWD')
const loadingCommissions = ref(false)

const totalClicks = computed(() => trackingLinks.value.reduce((sum, l) => sum + (l.clicks || 0), 0))

/* `pending` حالة واحدة في الواجهة وثلاث حالات مختلفة في الدومين. */
const pendingIcon = computed(() => {
  if (profile.value.status === 'rejected') return 'mdi-close-circle-outline'
  if (profile.value.status === 'suspended') return 'mdi-pause-circle-outline'
  return 'mdi-clock-outline'
})

const pendingColor = computed(() => {
  if (profile.value.status === 'rejected') return 'error'
  if (profile.value.status === 'suspended') return 'warning'
  return 'info'
})

const pendingMessage = computed(() => {
  if (profile.value.status_note) return profile.value.status_note

  if (profile.value.status === 'rejected') return 'تم رفض الطلب — تواصل مع الإدارة.'
  if (profile.value.status === 'suspended') return 'حسابك موقوف — تواصل مع الإدارة.'

  return 'استلمنا طلبك. الموافقة من الإدارة، وستظهر الحملات فور الاعتماد.'
})

// Create link dialog
const createLinkDialog = ref(false)
const selectedCampaign = ref<any>(null)
const selectedProduct = ref<string | null>(null)
const campaignProducts = ref<any[]>([])
const loadingProducts = ref(false)
const creatingLink = ref(false)
const productSearch = ref('')

const filteredProducts = computed(() => {
  if (!productSearch.value.trim()) return campaignProducts.value
  const q = productSearch.value.trim().toLowerCase()
  return campaignProducts.value.filter((p: any) => p.name?.toLowerCase().includes(q))
})

async function loadAll() {
  loadingCampaigns.value = true
  loadingLinks.value = true
  loadingCommissions.value = true

  try {
    const [camRes, linksRes, commRes] = await Promise.allSettled([
      api<any>('/api/v1/account/influencer/campaigns'),
      api<any>('/api/v1/account/influencer/tracking-links'),
      api<any>('/api/v1/account/influencer/commissions'),
    ])

    /*
     * كل تبويب مستقل: فشل واحد ما يسقطش الباقي، والرسالة بت naming القسم
     * عشان المستخدم يعرف أنهي واحد وقع بالظبط. قبل كده أي رفض كان بيترمي
     * و`Promise.allSettled` بيبلعه — فالمستخدم بيشوف "لا توجد حملات"
     * والسبب كان 500/403 في الباك-إند.
     */
    const failures: string[] = []

    if (camRes.status === 'fulfilled') {
      campaigns.value = camRes.value.data || []
    } else {
      failures.push(`الحملات: ${mapFetchError(camRes.reason).message}`)
    }

    if (linksRes.status === 'fulfilled') {
      trackingLinks.value = linksRes.value.data || []
    } else {
      failures.push(`روابط التتبع: ${mapFetchError(linksRes.reason).message}`)
    }

    if (commRes.status === 'fulfilled') {
      commissions.value = commRes.value.data || []
      /*
       * الملخص في `meta` والقائمة في `data` (نمط `ApiResponse::paginate`).
       * كان `commRes.value.summary` — أي من أصل `data`، فكان الحقل دايماً
       * undefined والبطاقات التلاتة بتعرض صفر.
       */
      commissionSummary.value = commRes.value.meta?.summary ?? { pending: '0', payable: '0', paid: '0' }
      commissionCurrency.value = commRes.value.meta?.currency ?? commissionCurrency.value
    } else {
      failures.push(`العمولات: ${mapFetchError(commRes.reason).message}`)
    }

    if (failures.length > 0) {
      snackbar.value = { show: true, text: `تعذّر تحميل: ${failures.join(' · ')}`, color: 'error' }
    }
  } finally {
    loadingCampaigns.value = false
    loadingLinks.value = false
    loadingCommissions.value = false
  }
}

onMounted(() => loadProfile())

async function openCreateLinkDialog(campaign: any) {
  selectedCampaign.value = campaign
  selectedProduct.value = null
  campaignProducts.value = []
  productSearch.value = ''
  createLinkDialog.value = true

  loadingProducts.value = true
  try {
    const res = await api<any>(`/api/v1/account/influencer/campaigns/${campaign.id}/products`)
    campaignProducts.value = res.data ?? []
  } catch (e) {
    // تجاهل الخطأ، سيتم إظهار رابط المتجر فقط
    console.error(e)
  } finally {
    loadingProducts.value = false
  }
}

async function createLink() {
  if (!selectedCampaign.value) return
  try {
    creatingLink.value = true
    const res = await api<any>('/api/v1/account/influencer/tracking-links', {
      method: 'POST',
      body: { 
        campaign_id: selectedCampaign.value.id,
        product_id: selectedProduct.value
      }
    })
    const link = res.data
    trackingLinks.value.unshift(link)
    await navigator.clipboard.writeText(link.url)
    snackbar.value = { show: true, text: 'تم إنشاء ونسخ الرابط! ' + link.url, color: 'success' }
    createLinkDialog.value = false
    activeTab.value = 'links'
  } catch (e: any) {
    snackbar.value = { show: true, text: e.message || 'حدث خطأ', color: 'error' }
  } finally {
    creatingLink.value = false
  }
}

async function copyLink(url: string) {
  await navigator.clipboard.writeText(url)
  snackbar.value = { show: true, text: 'تم نسخ الرابط!', color: 'success' }
}

function formatMoney(amount: string | number | null | undefined, currency = commissionCurrency.value) {
  return displayPrice(amount ?? '0', currency)
}

function formatCommission(campaign: any) {
  return campaign.commission_type === 'percentage'
    ? (campaign.commission_value_minor / 100) + '%'
    : formatMoney(campaign.commission_amount, campaign.currency)
}

function statusColor(status: string) {
  const map: Record<string, string> = {
    pending: 'warning', approved: 'info',
    payable: 'success', paid: 'grey',
    rejected: 'error', reversed: 'error'
  }
  return map[status] || 'grey'
}

function statusLabel(status: string) {
  const map: Record<string, string> = {
    pending: 'معلقة', approved: 'مقبولة',
    payable: 'قابلة للسحب', paid: 'مدفوعة',
    rejected: 'مرفوضة', reversed: 'ملغاة'
  }
  return map[status] || status
}
</script>

<style scoped>
.product-select-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 220px;
  overflow-y: auto;
  border: 1px solid rgba(0,0,0,0.12);
  border-radius: 8px;
  padding: 6px;
}

.product-select-item {
  display: flex;
  align-items: center;
  width: 100%;
  padding: 8px 12px;
  border: 1px solid transparent;
  border-radius: 6px;
  background: transparent;
  cursor: pointer;
  text-align: start;
  font-size: 0.875rem;
  color: inherit;
  transition: background 0.15s, border-color 0.15s;
}

.product-select-item:hover {
  background: rgba(0, 0, 0, 0.04);
}

.product-select-item--active {
  background: rgba(var(--v-theme-primary), 0.1);
  border-color: rgb(var(--v-theme-primary));
  color: rgb(var(--v-theme-primary));
  font-weight: 600;
}

/* ─── Search ─── */
.product-search-wrap {
  position: relative;
  display: flex;
  align-items: center;
  padding: 0 10px;
  border-bottom: 1px solid rgba(0,0,0,0.08);
  margin-bottom: 4px;
}

.product-search-icon {
  color: rgba(0,0,0,0.4);
  flex-shrink: 0;
}

.product-search-input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  padding: 8px 8px;
  font-size: 0.875rem;
  color: inherit;
  direction: rtl;
}

.product-search-input::placeholder {
  color: rgba(0,0,0,0.35);
}
</style>
