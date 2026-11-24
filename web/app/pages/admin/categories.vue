<template>
  <div>
    <AdminPageHeader
      title="التصنيفات"
      subtitle="شجرة تصنيفات المنصة — رئيسي وفرعي حتى 3 مستويات، تظهر في الرئيسية والتصفح وصفحات التاجر."
      icon="mdi-shape-outline"
      color="primary"
    />

    <BaseAlert
      v-if="!canView"
      type="warning"
      title="وصول محدود"
      text="صلاحياتك لا تسمح بعرض التصنيفات. تواصل مع مدير النظام."
      class="mb-4"
    />

    <template v-else>
      <BaseAlert
        v-if="alert"
        :model-value="!!alert"
        :type="alertType"
        :title="alertType === 'success' ? 'تمت العملية' : 'حدث خطأ'"
        :text="alert"
        class="mb-4"
        dismissible
        @update:model-value="alert = ''"
      />

      <div class="results-toolbar d-flex flex-wrap gap-4 align-center pa-3 mb-6">
        <BaseTextField
          v-model="filter"
          placeholder="تصفية بالاسم أو الرابط..."
          clearable
          prepend-inner-icon="mdi-magnify"
          hide-details
          class="flex-grow-1"
          style="max-width: 360px;"
        />
        <BaseButton v-if="canManage" label="إضافة تصنيف" color="primary" prepend-icon="mdi-plus" @click="openCreate" />
      </div>

      <BaseSkeleton v-if="loading && !rows.length" type="card" :lines="5" />
      <BaseErrorState
        v-else-if="error && !rows.length"
        title="تعذّر تحميل التصنيفات"
        :description="error"
        @retry="load"
      />

      <BaseEmptyState
        v-else-if="!rows.length"
        :icon="'mdi-shape-outline'"
        :title="filter ? 'لا نتائج مطابقة' : 'لا توجد تصنيفات بعد'"
        :text="filter ? 'جرّب كلمة أخرى.' : 'أضف أول تصنيف رئيسي ثم ابنِ تحته الفرعية.'"
      />

      <div v-else>
        <BaseCard class="mb-6 overflow-hidden">
          <VTable class="shk-categories-table">
            <thead>
              <tr>
                <th class="text-right">الاسم</th>
                <th class="text-right">الأب</th>
                <th class="text-right">الرابط (slug)</th>
                <th class="text-right">الأيقونة</th>
                <th class="text-right">الترتيب</th>
                <th class="text-right">الحالة</th>
                <th class="text-left text-nowrap" style="width: 1%;">إجراءات</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in rows" :key="row.node.category.id">
                <td>
                  <div
                    class="d-flex align-center gap-2"
                    :style="{ paddingInlineStart: `${row.depth * 24}px` }"
                  >
                    <VIcon
                      v-if="row.depth > 0"
                      size="16"
                      class="text-slate-600 flex-shrink-0"
                    >
                      mdi-subdirectory-arrow-right
                    </VIcon>
                    <span class="font-weight-bold text-ink">{{ row.node.category.name }}</span>
                    <BaseBadge
                      v-if="row.node.children.length"
                      :label="`${row.node.children.length} فرعي`"
                      color="primary"
                      text-color="on-primary"
                      size="small"
                    />
                  </div>
                </td>
                <td class="text-body-2">{{ parentLabel(row) }}</td>
                <td class="text-caption text-slate-600" dir="ltr">{{ row.node.category.slug }}</td>
                <td>
                  <VIcon v-if="row.node.category.icon" size="18" class="text-slate-600">
                    {{ row.node.category.icon }}
                  </VIcon>
                  <span v-else class="text-caption text-slate-600">—</span>
                </td>
                <td class="text-body-2">{{ row.node.category.sort_order }}</td>
                <td>
                  <BaseBadge
                    :label="row.node.category.is_active ? 'نشط' : 'معطّل'"
                    :color="row.node.category.is_active ? 'success' : 'info'"
                    text-color="on-primary"
                    size="small"
                  />
                </td>
                <td class="text-left">
                  <div class="d-flex align-center justify-end gx-1 text-nowrap">
                    <VBtn
                      v-if="canManage"
                      variant="tonal"
                      size="small"
                      prepend-icon="mdi-pencil-outline"
                      @click="openEdit(row)"
                    >
                      تحرير
                    </VBtn>
                    <VBtn
                      v-if="canManage"
                      color="error"
                      variant="tonal"
                      size="small"
                      :loading="acting(row.node.category.id)"
                      @click="remove(row.node.category)"
                    >
                      حذف
                    </VBtn>
                  </div>
                </td>
              </tr>
            </tbody>
          </VTable>
        </BaseCard>
      </div>

      <!-- Create / Edit Dialog -->
      <BaseDialog v-model="dialog" :max-width="520" :title="editing ? 'تحرير التصنيف' : 'إضافة تصنيف جديد'">
        <template #default>
          <div class="pa-2">
            <BaseTextField v-model="form.name" label="الاسم *" required class="mb-4" :error-messages="fieldErrors('name')" />
            <BaseTextField
              v-model="form.slug"
              label="الرابط (slug) *"
              placeholder="electronics"
              dir="ltr"
              required
              class="mb-4"
              :error-messages="fieldErrors('slug')"
            />
            <BaseSelect
              v-model="form.parent_id"
              label="التصنيف الأب"
              :items="parentOptions"
              item-title="label"
              item-value="id"
              class="mb-4"
              :error-messages="fieldErrors('parent_id')"
            />
            <div class="d-flex gap-4">
              <BaseTextField
                v-model="form.icon"
                label="الأيقونة (mdi-...)"
                placeholder="mdi-tshirt-outline"
                dir="ltr"
                class="flex-grow-1 mb-4"
                :error-messages="fieldErrors('icon')"
              />
              <BaseTextField
                v-model="form.sort_order"
                label="الترتيب"
                type="number"
                min="0"
                style="max-width: 140px;"
                class="mb-4"
                :error-messages="fieldErrors('sort_order')"
              />
            </div>
            <VTextarea
              v-model="form.description"
              label="الوصف (اختياري)"
              rows="2"
              counter="5000"
              variant="outlined"
              density="comfortable"
              class="mb-4"
              :error-messages="fieldErrors('description')"
            />
            <VSwitch v-model="form.is_active" color="success" label="نشط ويظهر للمستخدمين" hide-details />
            <p v-if="submitError" class="text-error text-body-2 mt-3 mb-0">{{ submitError }}</p>
          </div>
        </template>
        <template #actions="{ close }">
          <BaseButton :label="editing ? 'حفظ التعديلات' : 'إضافة التصنيف'" color="primary" :loading="saving" @click="submit" />
          <BaseButton label="إلغاء" variant="outline" color="info" @click="close" />
        </template>
      </BaseDialog>
    </template>
  </div>
</template>

<script setup lang="ts">
import { api, mapFetchError } from '~/utils/http'
import { useAdmin } from '~/composables/useAdmin'
import type { AdminCategoryNode, CategoryNode } from '~/types/catalog'

definePageMeta({ layout: 'admin', middleware: ['admin'] })

useHead({ title: 'التصنيفات — الإدارة' })

const { can } = useAdmin()

const canView = computed(() => can('catalog.view'))
const canManage = computed(() => can('catalog.manage'))

const tree = ref<AdminCategoryNode[]>([])
const loading = ref(false)
const error = ref('')
const alert = ref('')
const alertType = ref<'success' | 'error'>('success')
const actingKey = ref('')
const filter = ref('')

const dialog = ref(false)
const saving = ref(false)
const submitError = ref('')
const fieldErrorsRaw = ref<Record<string, string[]>>({})
const editing = ref<AdminCategoryNode | null>(null)

const form = reactive({
  name: '',
  slug: '',
  parent_id: null as number | null,
  icon: '',
  sort_order: 0,
  description: '',
  is_active: true,
})

interface CategoryRow {
  node: AdminCategoryNode
  depth: number
}

const rows = computed<CategoryRow[]>(() => {
  const q = filter.value.trim().toLowerCase()
  const out: CategoryRow[] = []

  const walk = (nodes: AdminCategoryNode[] | null | undefined, depth: number): void => {
    if (!Array.isArray(nodes)) return
    for (const node of nodes) {
      if (!q || node.category.name.toLowerCase().includes(q) || node.category.slug.toLowerCase().includes(q)) {
        out.push({ node, depth })
      }
      walk(node.children, depth + 1)
    }
  }

  walk(tree.value, 0)
  return out
})

function parentLabel(row: CategoryRow): string {
  if (!row.node.category.parent_id) return '—'
return findName(tree.value, row.node.category.parent_id) ?? '—'
  }

function findName(nodes: AdminCategoryNode[] | null | undefined, id: number): string | null {
  if (!Array.isArray(nodes)) return null
  for (const node of nodes) {
    if (node.category.id === id) return node.category.name
    const hit = findName(node.children, id)
    if (hit) return hit
  }
  return null
}

function subtreeIds(node: AdminCategoryNode): Set<number> {
  const ids = new Set<number>([node.category.id])
  for (const child of node.children) {
    for (const id of subtreeIds(child)) ids.add(id)
  }
  return ids
}

const parentOptions = computed<Array<{ id: number | null; label: string }>>(() => {
  const exclude = editing.value ? subtreeIds(editing.value) : new Set<number>()
  const options: Array<{ id: number | null; label: string }> = [
    { id: null, label: 'لا يوجد (تصنيف رئيسي)' },
  ]

  const walk = (nodes: AdminCategoryNode[], prefix: string): void => {
    for (const node of nodes) {
      if (!exclude.has(node.category.id)) {
        options.push({ id: node.category.id, label: `${prefix}${node.category.name}` })
      }
      walk(node.children, exclude.has(node.category.id) ? prefix : `${prefix}${node.category.name} / `)
    }
  }

  walk(tree.value, '')
  return options
})

function acting(id: number): boolean {
  return actingKey.value === String(id)
}

function setAlert(message: string, type: 'success' | 'error'): void {
  alert.value = message
  alertType.value = type
}

function fieldErrors(key: string): string[] | undefined {
  return fieldErrorsRaw.value[key]
}

async function load(): Promise<void> {
  loading.value = true
  error.value = ''
  try {
    const res = await api<{ data: AdminCategoryNode[] }>('/api/v1/admin/categories')
    tree.value = res.data ?? []
  } catch (err) {
    error.value = mapFetchError(err).message
  } finally {
    loading.value = false
  }
}

function openCreate(): void {
  editing.value = null
  form.name = ''
  form.slug = ''
  form.parent_id = null
  form.icon = ''
  form.sort_order = 0
  form.description = ''
  form.is_active = true
  fieldErrorsRaw.value = {}
  submitError.value = ''
  dialog.value = true
}

function openEdit(row: CategoryRow): void {
  editing.value = row.node
  form.name = row.node.category.name
  form.slug = row.node.category.slug
  form.parent_id = row.node.category.parent_id
  form.icon = row.node.category.icon ?? ''
  form.sort_order = row.node.category.sort_order
  form.description = row.node.category.description ?? ''
  form.is_active = row.node.category.is_active
  fieldErrorsRaw.value = {}
  submitError.value = ''
  dialog.value = true
}

async function submit(): Promise<void> {
  submitError.value = ''
  fieldErrorsRaw.value = {}

  if (!form.name.trim()) {
    submitError.value = 'الاسم مطلوب.'
    return
  }
  if (!form.slug.trim()) {
    submitError.value = 'الرابط (slug) مطلوب.'
    return
  }
  if (!/^[a-z0-9-]+$/i.test(form.slug.trim())) {
    submitError.value = 'الرابط يجب أن يحتوي حروف لاتينية وأرقام وشرطة فقط.'
    return
  }

  saving.value = true
  try {
    const body = {
      name: form.name.trim(),
      slug: form.slug.trim(),
      parent_id: form.parent_id,
      icon: form.icon.trim() || null,
      sort_order: Number(form.sort_order) || 0,
      description: form.description.trim() || null,
      is_active: form.is_active,
    }

    if (editing.value) {
      await api(`/api/v1/admin/categories/${editing.value.category.id}`, { method: 'PUT', body })
      setAlert(`تم تحديث التصنيف «${body.name}».`, 'success')
    } else {
      await api('/api/v1/admin/categories', { method: 'POST', body })
      setAlert(`تمت إضافة التصنيف «${body.name}».`, 'success')
    }

    dialog.value = false
    void load()
  } catch (err) {
    const mapped = mapFetchError(err)
    fieldErrorsRaw.value = mapped.details
    const keys = Object.keys(mapped.details)
    submitError.value = keys.length
      ? `تحقق من الحقول المميزة بالأحمر (${keys.join('، ')}).`
      : mapped.message
  } finally {
    saving.value = false
  }
}

async function remove(category: CategoryNode): Promise<void> {
  actingKey.value = String(category.id)
  try {
    await api(`/api/v1/admin/categories/${category.id}`, { method: 'DELETE' })
    setAlert(`تم حذف التصنيف «${category.name}».`, 'success')
    void load()
  } catch (err) {
    setAlert(mapFetchError(err).message, 'error')
  } finally {
    actingKey.value = ''
  }
}

onMounted(() => {
  void load()
})
</script>

<style scoped>
.shk-categories-table td {
  vertical-align: middle;
}
</style>
