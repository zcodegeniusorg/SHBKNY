<template>
  <div>
    <div class="mb-5">
      <h1 class="text-h5 font-weight-bold text-ink mb-1">تعديل جماعي (CSV)</h1>
      <p class="text-body-2 text-slate-600 mb-0">نزّل ملف المنتجات، عدّل السعر أو المخزون، ثم ارفعه. الأعمدة: sku, price, stock. المنتجات ذات التركيبات يُعدَّل سعرها فقط وليس مخزونها.</p>
    </div>
    <BaseSkeleton v-if="!store" type="card" :lines="3" />
    <template v-else>
      <div class="d-flex flex-wrap ga-3 mb-4">
        <VBtn variant="outlined" :loading="exporting" @click="exportCsv">تنزيل المنتجات CSV</VBtn>
        <VFileInput v-model="file" accept=".csv,text/csv" label="رفع ملف CSV" variant="outlined" density="compact" hide-details style="max-width: 320px" @update:model-value="parse" />
      </div>
      <VAlert v-if="error" type="error" variant="tonal" density="compact" class="mb-3">{{ error }}</VAlert>
      <template v-if="rows.length">
        <p class="text-body-2 mb-2">{{ rows.length }} صف جاهز للتحديث.</p>
        <VBtn color="primary" :loading="busy" class="mb-4" @click="submit">تطبيق التعديلات</VBtn>
      </template>
      <VAlert v-if="result" type="success" variant="tonal" density="compact" class="mb-3">
        تم تحديث {{ result.updated }} منتج. غير موجود: {{ result.results.filter((r: any) => r.status === 'not_found').length }}.
      </VAlert>
    </template>
  </div>
</template>

<script setup lang="ts">
import { api, mapFetchError } from '~/utils/http'

definePageMeta({ layout: 'merchant', middleware: 'merchant' })
useHead({ title: 'تعديل جماعي — شبكني' })

const merchant = useMerchantStoreState()
const store = computed(() => merchant.store)
const file = ref<File | File[] | null>(null)
const rows = ref<{ sku: string; price?: string; stock?: number }[]>([])
const error = ref('')
const busy = ref(false)
const exporting = ref(false)
const result = ref<any>(null)

async function exportCsv() {
  exporting.value = true
  try {
    const lines = ['sku,price,stock,name']
    for (let page = 1; page <= 50; page++) {
      const res = await api<any>(`/api/v1/account/store/products?per_page=100&page=${page}`)
      for (const p of res.data) {
        if (!p.sku) continue
        const name = String(p.name ?? '').replace(/"/g, '""')
        lines.push(`${p.sku},${p.price ?? ''},${p.stock ?? ''},"${name}"`)
      }
      if (page >= (res.meta?.pagination?.last_page ?? 1)) break
    }
    const url = URL.createObjectURL(new Blob(['\ufeff' + lines.join('\n')], { type: 'text/csv;charset=utf-8' }))
    const a = document.createElement('a')
    a.href = url
    a.download = 'products.csv'
    a.click()
    URL.revokeObjectURL(url)
  } catch (e) {
    error.value = mapFetchError(e).message
  } finally {
    exporting.value = false
  }
}

function splitLine(line: string): string[] {
  const out: string[] = []
  let cur = ''
  let q = false
  for (let i = 0; i < line.length; i++) {
    const c = line[i]
    if (c === '"') {
      if (q && line[i + 1] === '"') { cur += '"'; i++ } else q = !q
    } else if (c === ',' && !q) { out.push(cur); cur = '' } else cur += c
  }
  out.push(cur)
  return out.map((x) => x.trim())
}

async function parse() {
  error.value = ''
  result.value = null
  rows.value = []
  const f = Array.isArray(file.value) ? file.value[0] : file.value
  if (!f) return
  const text = (await f.text()).replace(/^\ufeff/, '')
  const lines = text.split(/\r?\n/).filter((l) => l.trim())
  const head = splitLine(lines[0] ?? '').map((h) => h.toLowerCase())
  const iSku = head.indexOf('sku')
  const iPrice = head.indexOf('price')
  const iStock = head.indexOf('stock')
  if (iSku < 0 || (iPrice < 0 && iStock < 0)) {
    error.value = 'الملف يجب أن يحتوي على عمود sku وعمود price أو stock.'
    return
  }
  if (lines.length > 501) {
    error.value = 'الحد الأقصى 500 صف في المرة الواحدة.'
    return
  }
  rows.value = lines.slice(1).map((l) => {
    const c = splitLine(l)
    const r: { sku: string; price?: string; stock?: number } = { sku: c[iSku] ?? '' }
    if (iPrice >= 0 && c[iPrice]) r.price = c[iPrice]
    if (iStock >= 0 && c[iStock]) r.stock = Number(c[iStock])
    return r
  }).filter((r) => r.sku)
}

async function submit() {
  busy.value = true
  error.value = ''
  try {
    result.value = (await api<any>(`/api/v1/account/store/${store.value!.id}/products-bulk`, { method: 'POST', body: { rows: rows.value } })).data
    rows.value = []
  } catch (e) {
    error.value = mapFetchError(e).message
  } finally {
    busy.value = false
  }
}

onMounted(() => {
  if (!merchant.loaded) merchant.fetchStore().catch(() => {})
})
</script>
