<template>
  <div>
    <AdminPageHeader
      title="إدارة المشاهير"
      subtitle="مراجعة طلبات الانضمام، وإدارة ظهور ملفات المشاهير على المنصة."
      icon="mdi-account-star-outline"
      color="primary"
    />

    <BaseAlert
      v-if="!canView"
      type="warning"
      title="وصول محدود"
      text="صلاحياتك لا تسمح بعرض المشاهير. تواصل مع مدير النظام."
      class="mb-4"
    />

    <template v-else>
      <BaseAlert
        v-if="alert"
        :type="alertType"
        :title="alertType === 'success' ? 'تمت العملية' : 'حدث خطأ'"
        :text="alert"
        class="mb-4"
        dismissible
        @update:model-value="alert = ''"
      />

      <!-- الطلبات المعلّقة أولاً: هي عمل الأدمن الحقيقي -->
      <VCard
        v-if="pendingCount > 0"
        class="mb-6"
        color="warning"
        variant="tonal"
      >
        <VCardText class="d-flex align-center ga-3">
          <VIcon icon="mdi-alert-circle-outline" size="24" />
          <span class="font-weight-medium">
            {{ pendingCount }} طلب انضمام بانتظار مراجعتك
          </span>
        </VCardText>
      </VCard>

      <div class="d-flex flex-wrap gap-4 align-center mb-6">
        <BaseTextField
          v-model="filters.search"
          placeholder="بحث بالاسم أو اسم المستخدم..."
          prepend-inner-icon="mdi-magnify"
          hide-details
          class="flex-grow-1"
          style="max-width: 400px;"
          @keyup.enter="load(1)"
        />

        <VSelect
          v-model="filters.status"
          :items="statusOptions"
          label="تصفية بالحالة"
          hide-details
          variant="outlined"
          style="max-width: 220px;"
          @update:model-value="load(1)"
        />

        <BaseButton label="بحث" prepend-icon="mdi-magnify" @click="load(1)" />
        <VSpacer />
        <BaseButton
          v-if="canManage"
          label="إضافة مشهور"
          prepend-icon="mdi-plus"
          color="primary"
          @click="openAdd"
        />
      </div>

      <BaseSkeleton v-if="loading && !influencers.length" type="card" :lines="6" />

      <BaseErrorState
        v-else-if="error && !influencers.length"
        title="تعذّر تحميل المشاهير"
        :description="error"
        @retry="load(1)"
      />

      <BaseEmptyState
        v-else-if="!influencers.length"
        icon="mdi-account-star-outline"
        title="لا يوجد مشاهير"
        text="لم يتم العثور على أي مشهور يطابق معايير البحث."
      />

      <div v-else>
        <VTable class="border rounded-lg mb-6">
          <thead>
            <tr>
              <th class="text-right">المشهور</th>
              <th class="text-right">الحالة</th>
              <th class="text-right">المتابعون</th>
              <th class="text-right">تاريخ الانضمام</th>
              <th class="text-left">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in influencers" :key="row.public_id">
              <td>
                <div class="font-weight-bold">{{ row.display_name }}</div>
                <div class="text-caption text-slate-500 text-ltr text-right">
                  @{{ row.username }}
                </div>
              </td>
              <td>
                <div class="d-flex ga-2 flex-wrap">
                  <VChip :color="statusColor(row.status)" size="small">
                    {{ INFLUENCER_STATUS_LABEL[row.status] }}
                  </VChip>
                  <VChip
                    v-if="row.is_hidden"
                    color="grey"
                    size="small"
                    variant="tonal"
                  >
                    مخفي
                  </VChip>
                  <VChip
                    v-if="row.platform_curation?.is_featured"
                    color="accent"
                    size="small"
                    variant="tonal"
                  >
                    مميّز
                  </VChip>
                  <VChip
                    v-if="row.is_unclaimed"
                    color="info"
                    size="small"
                    variant="tonal"
                  >
                    لم يُستلم
                  </VChip>
                </div>
              </td>
              <td>{{ formatNumber(row.followers_count) }}</td>
              <td class="text-caption text-slate-600">{{ formatDate(row.joined_at) }}</td>
              <td class="text-left">
                <div class="d-flex gap-2 justify-end">
                  <VBtn
                    v-if="row.status === 'pending_review'"
                    variant="tonal"
                    size="small"
                    prepend-icon="mdi-eye-outline"
                    @click="openReview(row)"
                  >
                    مراجعة
                  </VBtn>
                  <VBtn
                    v-else
                    variant="tonal"
                    size="small"
                    prepend-icon="mdi-pencil-outline"
                    @click="openReview(row)"
                  >
                    إدارة
                  </VBtn>
                  <VBtn
                    v-if="canManage"
                    icon
                    variant="text"
                    size="small"
                    title="تعديل بيانات الملف"
                    @click="openEdit(row)"
                  >
                    <VIcon size="18">mdi-account-edit-outline</VIcon>
                  </VBtn>
                </div>
              </td>
            </tr>
          </tbody>
        </VTable>

        <VPagination
          v-if="meta && meta.last_page > 1"
          v-model="page"
          :length="meta.last_page"
          :total-visible="7"
          active-color="primary"
          @update:model-value="load"
        />
      </div>
    </template>

    <!-- نافذة المراجعة: اعتماد/رفض + قرارات curation -->
    <VDialog v-model="reviewDialog" max-width="720px">
      <VCard v-if="selected">
        <VCardTitle class="pt-4 px-6 d-flex align-center ga-3">
          <span>مراجعة: {{ selected.display_name }}</span>
          <VChip :color="statusColor(selected.status)" size="small">
            {{ INFLUENCER_STATUS_LABEL[selected.status] }}
          </VChip>
        </VCardTitle>

        <VCardText class="px-6">
          <VAlert v-if="errorMessage" type="error" variant="tonal" class="mb-4" density="comfortable">
            {{ errorMessage }}
          </VAlert>

          <!-- بيانات الملف للمراجعة -->
          <div class="mb-6 pa-4 rounded-lg" style="background: rgba(0,0,0,0.03);">
            <div class="text-ltr text-right text-caption mb-1">
              @{{ selected.username }}
            </div>
            <div v-if="selected.bio" class="text-body-2 mb-3">{{ selected.bio }}</div>
            <VRow dense>
              <VCol cols="6" md="3">
                <div class="text-caption text-medium-emphasis">التخصص</div>
                <div class="text-body-2">{{ nicheTitle(selected.niche) }}</div>
              </VCol>
              <VCol cols="6" md="3">
                <div class="text-caption text-medium-emphasis">الدولة</div>
                <div class="text-body-2 text-ltr text-right">
                  {{ selected.country_code ?? '—' }}
                </div>
              </VCol>
              <VCol cols="6" md="3">
                <div class="text-caption text-medium-emphasis">المتابعون</div>
                <div class="text-body-2">{{ formatNumber(selected.followers_count) }}</div>
              </VCol>
              <VCol cols="6" md="3">
                <div class="text-caption text-medium-emphasis">التفاعل</div>
                <div class="text-body-2">{{ selected.engagement_rate }}%</div>
              </VCol>
            </VRow>
            <div v-if="selected.categories?.length" class="d-flex ga-2 flex-wrap mt-3">
              <VChip
                v-for="category in selected.categories"
                :key="category.slug"
                size="x-small"
                variant="tonal"
              >
                {{ category.name }}
              </VChip>
            </div>
            <div v-if="selected.platform_curation?.hidden_reason" class="text-caption mt-3">
              سبب الإخفاء الحالي: {{ selected.platform_curation.hidden_reason }}
            </div>
          </div>

          <!-- قرار المراجعة أو الحالة -->
          <div class="mb-2">
            <div class="text-subtitle-2 font-weight-bold mb-3">حالة الحساب</div>
            <VRadioGroup v-model="decision" inline hide-details class="mb-3">
              <template v-if="selected.status === 'pending_review'">
                <VRadio label="اعتماد" value="active" />
                <VRadio label="رفض" value="rejected" />
              </template>
              <template v-else>
                <VRadio label="تنشيط (Active)" value="active" />
                <VRadio label="إيقاف (Suspended)" value="suspended" />
              </template>
            </VRadioGroup>
            <BaseTextField
              v-model="note"
              :label="decision === 'rejected' || decision === 'suspended' ? 'السبب (مطلوب)' : 'ملاحظة (اختياري)'"
              :required="decision === 'rejected' || decision === 'suspended'"
              type="text"
              multiline
              rows="2"
            />
          </div>

          <VDivider class="my-5" />

          <!-- قرارات curation — الإخفاء يشترط سبباً في الخادم -->
          <div class="text-subtitle-2 font-weight-bold mb-3">إدارة الظهور</div>

          <VSwitch
            v-model="curation.is_hidden"
            color="error"
            label="إخفاء الملف من المنصة"
            hide-details
            density="comfortable"
            class="mb-3"
          />
          <BaseTextField
            v-if="curation.is_hidden"
            v-model="curation.hidden_reason"            label="سبب الإخفاء (مطلوب)"
            type="text"
            class="mb-3"
          />

          <VSwitch
            v-model="curation.is_featured"
            color="accent"
            label="تمييز الملف"
            hide-details
            density="comfortable"
            class="mb-3"
          />

          <BaseTextField
            v-model.number="curation.platform_rank"
            label="ترتيب يدوي في المنصة"
            type="number"
            hint="0 = الترتيب الافتراضي حسب المتابعين"
            persistent-hint
          />
        </VCardText>

        <VCardActions class="px-6 pb-4">
          <VSpacer />
          <VBtn variant="text" @click="reviewDialog = false">إلغاء</VBtn>
          <VBtn
            color="primary"
            :loading="submitting"
            @click="submitReview"
          >
            حفظ
          </VBtn>
        </VCardActions>
      </VCard>
    </VDialog>

    <!-- نافذة الإضافة -->
    <VDialog v-model="addDialog" max-width="580px">
      <VCard>
        <VCardTitle class="pt-4 px-6">إضافة مشهور</VCardTitle>
        <VCardText class="px-6">
          <VAlert v-if="addError" type="error" variant="tonal" class="mb-4">{{ addError }}</VAlert>

          <!-- Step 1: اختيار مستخدم -->
          <div class="mb-4">
            <div class="text-subtitle-2 font-weight-bold mb-2">اختر مستخدماً حالياً</div>
            <div class="d-flex ga-2 align-start">
              <VAutocomplete
                v-model="selectedUser"
                v-model:search="userSearch"
                :items="userResults"
                item-title="label"
                item-value="id"
                label="بحث عن مستخدم بالاسم أو البريد..."
                variant="outlined"
                clearable
                :loading="searchingUsers"
                return-object
                density="comfortable"
                class="flex-grow-1"
                no-filter
                @update:search="searchUsers"
                @update:menu="onUsersMenu"
                @update:model-value="onUserSelected"
              >
                <template #item="{ item, props: itemProps }">
                  <!--
                    `item` هنا هو العنصر الخام نفسه: Vuetify 4 يمرّر
`slots.item({ item: item.raw, props })`، فكتابة `item.raw` (كما كان)
                    تُنتج `undefined` — أي أسماء فارغة في القائمة.
                    الحقل المحجوز للاختيار الداخلي هو `props: itemProps`.
                  -->
                  <VListItem
                    v-bind="itemProps"
                    :disabled="item.has_influencer"
                    :subtitle="item.has_influencer
                      ? `${item.email} — لديه ملف مشهور بالفعل`
                      : `${item.email} · ID: ${item.id}`"
                  >
                    <template #prepend>
                      <VAvatar size="32" :color="item.has_influencer ? 'warning' : 'grey-lighten-3'" class="me-2">
                        <VIcon size="18">{{ item.has_influencer ? 'mdi-check-circle' : 'mdi-account' }}</VIcon>
                      </VAvatar>
                    </template>
                    <VListItemTitle>{{ item.name }}</VListItemTitle>
                  </VListItem>
                </template>

                <template #no-data>
                  <VListItem disabled>
                    <VListItemTitle class="text-body-2">
                      {{ searchingUsers ? 'جارٍ البحث…' : 'لا يوجد مستخدم مطابق' }}
                    </VListItemTitle>
                    <VListItemSubtitle>
                      إن كان الحساب جديداً، أنشئه من زر الإضافة بجوار الحقل ثم عد إليه.
                    </VListItemSubtitle>
                  </VListItem>
                </template>
              </VAutocomplete>
              <VBtn
                icon
                variant="tonal"
                color="primary"
                title="إضافة مستخدم جديد"
                :loading="creatingUser"
                @click="openCreateUser"
              >
                <VIcon>mdi-account-plus</VIcon>
              </VBtn>
            </div>
            <div v-if="selectedUser" class="mt-2 pa-3 rounded-lg d-flex align-center ga-2" style="background: rgba(var(--v-theme-success), 0.08);">
              <VIcon color="success" size="20">mdi-check-circle</VIcon>
              <span class="text-body-2">{{ selectedUser.name }} &mdash; <span class="text-caption text-slate-500">{{ selectedUser.email }}</span></span>
            </div>
          </div>

          <VDivider class="mb-4" />

          <!-- Step 2: بيانات المشهور -->
          <div class="text-subtitle-2 font-weight-bold mb-2">بيانات المشهور</div>
          <BaseTextField v-model="addForm.username" label="اسم المستخدم (Username)" class="mb-3" />
          <BaseTextField v-model="addForm.display_name" label="اسم العرض (الاسم الظاهر)" class="mb-3" />
          <VSelect v-model="addForm.niche" :items="INFLUENCER_NICHES" label="التخصص" variant="outlined" />
        </VCardText>
        <VCardActions class="px-6 pb-4">
          <VSpacer />
          <VBtn variant="text" @click="addDialog = false">إلغاء</VBtn>
          <VBtn
            color="primary"
            :loading="adding"
            :disabled="!selectedUser || !addForm.username || !addForm.display_name"
            @click="submitAdd"
          >
            إضافة
          </VBtn>
        </VCardActions>
      </VCard>
    </VDialog>

    <!-- نافذة تعديل بيانات الملف (PUT — بيانات عرض، لا قرار curation) -->
    <VDialog v-model="editDialog" max-width="580px">
      <VCard v-if="editing">
        <VCardTitle class="pt-4 px-6">تعديل ملف {{ editing.display_name }}</VCardTitle>
        <VCardText class="px-6">
          <VAlert v-if="editError" type="error" variant="tonal" class="mb-4">{{ editError }}</VAlert>

          <BaseTextField v-model="editForm.username" label="اسم المستخدم (Username)" class="mb-3" />
          <BaseTextField v-model="editForm.display_name" label="اسم العرض" class="mb-3" />
          <BaseTextField v-model="editForm.bio" label="النبذة" multiline rows="3" class="mb-3" />
          <BaseTextField v-model="editForm.country_code" label="رمز الدولة (مثال: SA)" maxlength="2" class="mb-3" />

          <div class="text-subtitle-2 font-weight-bold mb-2">روابطه</div>
          <div v-for="platform in SOCIAL_PLATFORMS" :key="platform.key" class="d-flex ga-2 align-center mb-2">
            <span class="text-body-2 text-slate-600" style="width: 96px">{{ platform.label }}</span>
            <BaseTextField
              v-model="editForm.social_links[platform.key]"
              :label="platform.label"
              :placeholder="platform.placeholder"
              hide-details
              class="flex-grow-1"
            />
          </div>

          <VAlert type="info" variant="tonal" density="compact" class="mt-3">
            الأرقام والتخصص وأرقام المتابعين لا تُعدّل من هنا — تمرّ بقرار
            «إدارة» (curation) أو بالمراجعة، حتى لا يجرّد تعديلٌ إداري معطيات
            الأداء من مسار اعتمادها.
          </VAlert>
        </VCardText>
        <VCardActions class="px-6 pb-4">
          <VSpacer />
          <VBtn variant="text" @click="editDialog = false">إلغاء</VBtn>
          <VBtn color="primary" :loading="editing_" @click="submitEdit">حفظ</VBtn>
        </VCardActions>
      </VCard>
    </VDialog>

<!-- نافذة إنشاء مستخدم جديد -->
    <VDialog v-model="createUserDialog" max-width="440px">
      <VCard>
        <VCardTitle class="pt-4 px-6">إضافة مستخدم جديد</VCardTitle>
        <VCardText class="px-6">
          <VAlert v-if="createUserError" type="error" variant="tonal" class="mb-4">{{ createUserError }}</VAlert>
          <BaseTextField v-model="newUserForm.name" label="الاسم" class="mb-3" />
          <BaseTextField v-model="newUserForm.email" label="البريد الإلكتروني" type="email" class="mb-3" />
          <BaseTextField v-model="newUserForm.password" label="كلمة المرور" type="password" />
        </VCardText>
        <VCardActions class="px-6 pb-4">
          <VSpacer />
          <VBtn variant="text" @click="createUserDialog = false">إلغاء</VBtn>
          <VBtn color="primary" :loading="creatingUser" @click="submitCreateUser">إنشاء</VBtn>
        </VCardActions>
      </VCard>
    </VDialog>
  </div>
</template>

<script setup lang="ts">
import { formatNumber as formatWesternNumber } from '~/utils/numbers'
import { ref, reactive, onMounted } from 'vue'
import { useAdmin } from '~/composables/useAdmin'
import { api, mapFetchError } from '~/utils/http'
import type { AdminInfluencer } from '~/types/influencer'
import type { PaginatedEnvelope } from '~/types/admin'
import type { PaginationMeta } from '~/types/account'
import { INFLUENCER_NICHES, INFLUENCER_STATUS_LABEL } from '~/utils/influencers'

definePageMeta({ layout: 'admin', middleware: ['admin'] })
useHead({ title: 'إدارة المشاهير — لوحة الإدارة' })

const { can } = useAdmin()

const canView = can('influencers.view')
const canManage = can('influencers.manage')

const loading = ref(false)
const error = ref('')
const influencers = ref<AdminInfluencer[]>([])
const meta = ref<PaginationMeta | null>(null)
const page = ref(1)
const pendingCount = ref(0)

const filters = ref({ search: '', status: '' })

const statusOptions = [
  { title: 'الكل', value: '' },
  { title: 'قيد المراجعة', value: 'pending_review' },
  { title: 'نشط', value: 'active' },
  { title: 'مرفوض', value: 'rejected' },
  { title: 'موقوف', value: 'suspended' },
]

const alert = ref('')
const alertType = ref<'success' | 'error'>('error')

/* نافذة المراجعة */
const reviewDialog = ref(false)
const selected = ref<AdminInfluencer | null>(null)
const decision = ref<string>('active')
const note = ref('')
const curation = reactive({
  is_hidden: false,
  hidden_reason: '',
  is_featured: false,
  platform_rank: 0,
})
const submitting = ref(false)
const errorMessage = ref('')

/* نافذة الإضافة */
const addDialog = ref(false)
const addError = ref('')
const adding = ref(false)
const addForm = reactive({ username: '', display_name: '', niche: 'lifestyle' })

/* بحث المستخدمين */
const userSearch = ref('')
const selectedUser = ref<InfluencerUserOption | null>(null)
const userResults = ref<InfluencerUserOption[]>([])
const searchingUsers = ref(false)
const usersLoaded = ref(false)
let searchTimer: ReturnType<typeof setTimeout> | null = null

interface InfluencerUserOption {
  id: number
  name: string
  email: string
  label: string
  /** له ملف مشهور بالفعل — يُخفي من القائمة ويمنع الإضافة المكرّرة. */
  has_influencer?: boolean
}

function toUserOption(u: { id: number; name: string; email: string; has_influencer?: boolean }): InfluencerUserOption {
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    has_influencer: u.has_influencer ?? false,
    label: `${u.name} (${u.email})`,
  }
}

/**
 * كان السطر `if (!q || q.length < 2) { userResults = []; return }` —
 * أي أن فتح النافذة ثم الضغط على الحقل كانا يُفرغان القائمة، و`hide-no-data`
 * يُخفي القائمة الخالية ⇒ **الدروب داون لا تفتح أصلاً**. الآن البحث الفارغ
 * يطلب أحدث 10 (الخادم يتعامل مع `search` اختياري أصلاً)، فلا تُفتح نافذة
 * فارغة أبداً، ومن لا يجد ما يبحث عنه عنده زر `+` بجانب الحقل.
 */
async function searchUsers(q: string) {
  if (searchTimer) clearTimeout(searchTimer)

  searchTimer = setTimeout(async () => {
    searchingUsers.value = true
    try {
      const res = await api<{ data: Array<{ id: number; name: string; email: string; has_influencer?: boolean }> }>(
        `/api/v1/admin/influencers/users/search?search=${encodeURIComponent((q ?? '').trim())}`,
      )
      userResults.value = (res.data ?? []).map(toUserOption)
      usersLoaded.value = true
    } catch {
      /* الإبقاء على القائمة السابقة أفضل من إظهار «لا نتائج» كأن البحث فشل. */
    } finally {
      searchingUsers.value = false
    }
  }, 350)
}

/** فتح القائمة يجلب صفحة أولى — أول ما يضغط الأدمن لا يرى قائمة بيضاء. */
function onUsersMenu(open: boolean) {
  if (open && !usersLoaded.value && !searchingUsers.value) {
    void searchUsers('')
  }
}

/** اختيار مستخدم يملأ الاسم تلقائياً؛ الأدمن يعدّل إن شاء. */
function onUserSelected(user: InfluencerUserOption | null) {
  if (!user) return

  if (!addForm.display_name) addForm.display_name = user.name

  if (!addForm.username) {
    const fromEmail = user.email.split('@')[0] ?? ''
    addForm.username = fromEmail.replace(/[^a-z0-9_.]/gi, '').toLowerCase().slice(0, 40)
  }
}

/* إنشاء مستخدم جديد */
const createUserDialog = ref(false)
const createUserError = ref('')
const creatingUser = ref(false)
const newUserForm = reactive({ name: '', email: '', password: '' })

function openCreateUser() {
  createUserError.value = ''
  createUserDialog.value = true
}

async function submitCreateUser() {
  if (!newUserForm.name || !newUserForm.email || !newUserForm.password) {
    createUserError.value = 'جميع الحقول مطلوبة'
    return
  }
  creatingUser.value = true
  createUserError.value = ''
  try {
    const res = await api<{ data: { id: number; name: string; email: string } }>('/api/v1/admin/influencers/users', {
      method: 'POST',
      body: { ...newUserForm },
    })
    const user = toUserOption(res.data)

    /*
     * الاختيار والاسم المقترح يُضبطان معاً: لو حدّد الأدمن اسماً لمستخدم آخر
     * ثم ضغط «+» وأضاف حساباً، يبقى الملف الجديد بلا `username` (والحقل
     * المطلوب في `CreateInfluencerAccountRequest`) ⇒ 422 بلا تفسير.
     */
    selectedUser.value = user
    onUserSelected(user)
    userResults.value = [user, ...userResults.value]
    userSearch.value = user.label
    createUserDialog.value = false
    newUserForm.name = ''
    newUserForm.email = ''
    newUserForm.password = ''
  } catch (err) {
    createUserError.value = mapFetchError(err).message
  } finally {
    creatingUser.value = false
  }
}

/* ---------------------------------------------------------------
 * تعديل بيانات الملف — PUT /admin/influencers/{public_id}
 * ------------------------------------------------------------- */
const SOCIAL_PLATFORMS = [
  { key: 'instagram', label: 'إنستغرام', placeholder: '@handle' },
  { key: 'tiktok', label: 'تيك توك', placeholder: '@handle' },
  { key: 'youtube', label: 'يوتيوب', placeholder: '@handle' },
  { key: 'snapchat', label: 'سناب شات', placeholder: '@handle' },
  { key: 'twitter', label: 'إكس', placeholder: '@handle' },
] as const

const editDialog = ref(false)
const editError = ref('')
const editing = ref<AdminInfluencer | null>(null)
const editing_ = ref(false)
const editForm = reactive({
  username: '',
  display_name: '',
  bio: '',
  country_code: '',
  social_links: {} as Record<string, string>,
})

function openEdit(row: AdminInfluencer) {
  editError.value = ''
  editing.value = row
  editForm.username = row.username
  editForm.display_name = row.display_name
  editForm.bio = row.bio ?? ''
  editForm.country_code = row.country_code ?? ''
  editForm.social_links = { ...(row.social_links ?? {}) }
  editDialog.value = true
}

async function submitEdit() {
  const row = editing.value
  if (!row || !canManage) return

  if (!editForm.username || editForm.display_name.length < 2) {
    editError.value = 'اسم المستخدم واسم العرض مطلوبان'
    return
  }

  editing_.value = true
  editError.value = ''
  try {
    const links = Object.fromEntries(
      Object.entries(editForm.social_links).filter(([, value]) => value?.trim()),
    )

    await api(`/api/v1/admin/influencers/${row.public_id}`, {
      method: 'PUT',
      body: {
        username: editForm.username,
        display_name: editForm.display_name,
        bio: editForm.bio.trim() || null,
        country_code: editForm.country_code.trim() || null,
        social_links: links,
      },
    })

    editDialog.value = false
    alert.value = 'تم حفظ التعديلات'
    alertType.value = 'success'
    load(page.value)
  } catch (err) {
    editError.value = mapFetchError(err).message
  } finally {
    editing_.value = false
  }
}

function statusColor(status: string) {
  switch (status) {
    case 'active': return 'success'
    case 'pending_review': return 'warning'
    case 'rejected': return 'error'
    case 'suspended': return 'grey'
    default: return 'info'
  }
}

function nicheTitle(niche: string) {
  return INFLUENCER_NICHES.find((n) => n.value === niche)?.title ?? niche
}

function formatNumber(value: number) {
  return formatWesternNumber(value ?? 0)
}

function formatDate(dateStr?: string | null) {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('ar-SA')
}

async function load(p = page.value) {
  if (!canView) return

  page.value = p
  loading.value = true
  error.value = ''

  try {
    const params = new URLSearchParams({ page: String(p), per_page: '15' })
    if (filters.value.search) params.set('search', filters.value.search)
    if (filters.value.status) params.set('status', filters.value.status)

    const res = await api<PaginatedEnvelope<AdminInfluencer>>(
      `/api/v1/admin/influencers?${params.toString()}`,
    )

    influencers.value = res.data
    meta.value = res.meta.pagination
  } catch (err) {
    error.value = mapFetchError(err).message
  } finally {
    loading.value = false
  }
}

/** عدّاد الطلبات المعلّقة — استعلام مستقل عن الفلاتر الجارية. */
async function loadPendingCount() {
  if (!canView) return

  try {
    const res = await api<PaginatedEnvelope<AdminInfluencer>>(
      '/api/v1/admin/influencers?status=pending_review&per_page=1',
    )
    pendingCount.value = res.meta?.pagination?.total ?? 0
  } catch {
    /* العدّاد تجميلي — فشله لا يوقف الجدول. */
  }
}

function openAdd() {
  addForm.username = ''
  addForm.display_name = ''
  addForm.niche = 'lifestyle'
  addError.value = ''
  selectedUser.value = null
  userSearch.value = ''
  userResults.value = []
  usersLoaded.value = false
  addDialog.value = true
}

async function submitAdd() {
  if (!canManage) return
  if (!selectedUser.value) {
    addError.value = 'يرجى اختيار مستخدم أولاً'
    return
  }
  if (!addForm.username || !addForm.display_name) {
    addError.value = 'يرجى إدخال اسم المستخدم واسم العرض'
    return
  }
  adding.value = true
  addError.value = ''
  try {
    await api('/api/v1/admin/influencers', {
      method: 'POST',
      body: { user_id: selectedUser.value.id, ...addForm },
    })
    addDialog.value = false
    alert.value = 'تمت إضافة المشهور بنجاح'
    alertType.value = 'success'
    load(1)
  } catch (err) {
    addError.value = mapFetchError(err).message
  } finally {
    adding.value = false
  }
}

function openReview(row: AdminInfluencer) {
  selected.value = row
  decision.value = row.status === 'pending_review' ? 'active' : row.status
  note.value = ''
  errorMessage.value = ''
  curation.is_hidden = row.platform_curation?.is_hidden ?? row.is_hidden
  curation.hidden_reason = row.platform_curation?.hidden_reason ?? ''
  curation.is_featured = row.platform_curation?.is_featured ?? false
  curation.platform_rank = row.platform_curation?.platform_rank ?? 0
  reviewDialog.value = true
}

async function submitReview() {
  if (!selected.value || !canManage) return

  submitting.value = true
  errorMessage.value = ''

  /*
   * `CurateInfluencerRequest` يرفض الإخفاء بلا سبب (`withValidator`)،
   * فالسبب إجباري في الخادم لا اختياري هنا. نلتقط سبب الإخفاء الحالي قبل
   * أي تعديل على `curation` حتى لا نمسحه بإرسال حقل فارغ.
   */
  const existingHiddenReason = selected.value.platform_curation?.hidden_reason ?? null

  try {
    if (selected.value.status === 'pending_review') {
      await api(`/api/v1/admin/influencers/${selected.value.public_id}/review`, {
        method: 'POST',
        body: { decision: decision.value, note: note.value || null },
      })
    }

    await api(`/api/v1/admin/influencers/${selected.value.public_id}`, {
      method: 'PATCH',
      body: {
        is_hidden: curation.is_hidden,
        ...(curation.is_hidden
          ? { hidden_reason: curation.hidden_reason.trim() || existingHiddenReason || 'سبب إداري' }
          : {}),
        is_featured: curation.is_featured,
        platform_rank: curation.platform_rank,
        ...(selected.value.status !== 'pending_review' && selected.value.status !== decision.value
          ? { status: decision.value, status_note: note.value || 'تم التغيير من الإدارة' }
          : {})
      },
    })

    alertType.value = 'success'
    alert.value = 'تم حفظ قرارات المراجعة بنجاح.'
    reviewDialog.value = false

    await Promise.all([load(page.value), loadPendingCount()])
  } catch (err) {
    errorMessage.value = mapFetchError(err).message
  } finally {
    submitting.value = false
  }
}

onMounted(() => {
  void load(1)
  void loadPendingCount()
})
</script>
