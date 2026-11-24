<template>
  <div>
    <div class="d-flex align-center justify-space-between flex-wrap gap-3 mb-5" data-aos="fade-down">
      <div>
        <h1 class="text-h5 font-weight-bold text-ink mb-1">نقاط الولاء</h1>
        <p class="text-body-2 text-slate-600 mb-0">رصيدك وسجل حركاتك.</p>
      </div>
    </div>

    <BaseSkeleton v-if="loading" type="card" :lines="5" />
    <BaseErrorState v-else-if="error" title="تعذّر التحميل" :description="error" @retry="load()" />

    <div v-else>
      <BaseCard class="pa-5 mb-4">
        <div class="d-flex align-center justify-space-between">
          <div class="font-weight-bold text-ink">الرصيد</div>
          <div class="text-h4 font-weight-bold text-primary">{{ balance }}</div>
        </div>
        <div class="text-caption text-slate-500 mt-2">
          {{ minorPerPoint }} minor = 1 نقطة عند الاسترداد. الحد الأدنى: {{ minRedeem }} نقطة.
        </div>
      </BaseCard>

      <h2 class="text-subtitle-1 font-weight-bold text-ink mb-3">الحركات</h2>
      <BaseCard v-for="t in transactions" :key="t.id" class="pa-4 mb-2">
        <div class="d-flex align-center justify-space-between">
          <div>
            <div class="font-weight-bold text-ink">{{ t.reason || t.type }}</div>
            <div class="text-caption text-slate-500">{{ formatOrderDate(t.created_at) }}</div>
          </div>
          <div class="font-weight-bold" :class="t.points >= 0 ? 'text-success' : 'text-error'">
            {{ t.points >= 0 ? '+' : '' }}{{ t.points }}
          </div>
        </div>
      </BaseCard>
    </div>
  </div>
</template>

<script setup lang="ts">
import { api } from '~/utils/http'
import { formatOrderDate } from '~/utils/orders'

definePageMeta({ layout: 'account', middleware: 'auth' })
useHead({ title: 'نقاط الولاء — شبكني' })

interface Tx {
  id: number
  type: string
  points: number
  reason: string | null
  created_at: string | null
}

const balance = ref(0)
const minorPerPoint = ref(10)
const minRedeem = ref(100)
const transactions = ref<Tx[]>([])
const loading = ref(false)
const error = ref('')

async function load() {
  loading.value = true
  error.value = ''
  try {
    const res = await api<{ data: { balance: number; minor_per_point: number; min_redeem_points: number; transactions: Tx[] } }>('/api/v1/account/loyalty')
    balance.value = res.data.balance
    minorPerPoint.value = res.data.minor_per_point
    minRedeem.value = res.data.min_redeem_points
    transactions.value = res.data.transactions
  } catch (e) {
    error.value = (e as Error).message
  } finally {
    loading.value = false
  }
}

onMounted(() => load())
</script>
