<template>
  <div class="merchant-dashboard-root">
    
    <!-- Top Nav Header matching Image 4 -->
    <header class="dash-top-header">
      <div class="dash-top-inner d-flex align-center justify-space-between flex-wrap">
        <!-- Brand on Left (RTL) -->
        <div class="d-flex align-center ga-3">
          <NuxtLink to="/" class="dash-brand-lockup d-flex align-center ga-2 text-decoration-none">
            <span class="dash-brand-sk">SK</span>
            <div class="dash-brand-text">
              <span class="dash-brand-title">SHBKNY</span>
              <span class="dash-brand-sub">منصة المتاجر والمسوقين والخدمات</span>
            </div>
          </NuxtLink>
        </div>

        <!-- Store Profile & Actions on Right -->
        <div class="d-flex align-center ga-3">
          <NuxtLink :to="storePreviewHref" class="btn-dash-preview">
            <VIcon icon="mdi-open-in-new" size="16" class="me-1" />
            معاينة المتجر
          </NuxtLink>
          <button class="btn-dash-link" @click="copyStoreLink">
            <VIcon icon="mdi-link-variant" size="16" class="me-1" />
            رابط متجري
          </button>

          <button class="dash-icon-btn" aria-label="إشعارات">
            <VBadge :content="notifCount" :model-value="notifCount > 0" color="error">
              <VIcon icon="mdi-bell-outline" size="20" />
            </VBadge>
          </button>
          <button class="dash-icon-btn" aria-label="مساعدة">
            <VIcon icon="mdi-help-circle-outline" size="20" />
          </button>

          <!-- Store Identity Badge -->
          <div class="dash-store-badge d-flex align-center ga-2">
            <div class="dash-store-logo">
              <VImg :src="storeLogoSrc" width="42" height="42" cover />
            </div>
            <div class="dash-store-meta">
              <div class="dash-store-name">{{ store?.name ?? 'متجري' }}</div>
              <div class="dash-store-status d-flex align-center">
                <VIcon icon="mdi-check-decagram" size="13" color="#1a73e8" class="me-1" />
                <span>متجر موثق</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Container: Sidebar (Right) + Content (Left) in RTL -->
    <div class="dash-body-layout">
      
      <!-- Right Sidebar Menu -->
      <aside class="dash-sidebar">
        <div class="sidebar-title-item">
          <VIcon icon="mdi-home-outline" size="18" class="me-2" />
          <span>لوحة تحكم المتجر</span>
        </div>

        <nav class="dash-nav-list">
          <NuxtLink to="/account/store" class="dash-nav-link dash-nav-link--active">
            <VIcon icon="mdi-chart-box-outline" size="20" class="nav-i" />
            <span>إحصائيات المتجر</span>
          </NuxtLink>
          <NuxtLink to="/account/store/products" class="dash-nav-link">
            <VIcon icon="mdi-package-variant-closed" size="20" class="nav-i" />
            <span>إدارة المنتجات</span>
          </NuxtLink>
          <NuxtLink to="/account/store/orders" class="dash-nav-link">
            <VBadge :content="stats?.open_orders_count ?? 0" :model-value="(stats?.open_orders_count ?? 0) > 0" color="error" class="me-2 order-badge">
              <VIcon icon="mdi-cart-outline" size="20" class="nav-i" />
            </VBadge>
            <span>الطلبات</span>
          </NuxtLink>
          <NuxtLink to="/account/store/campaigns" class="dash-nav-link">
            <VIcon icon="mdi-tag-outline" size="20" class="nav-i" />
            <span>إدارة العروض</span>
          </NuxtLink>
          <NuxtLink to="/account/store/campaigns" class="dash-nav-link">
            <VIcon icon="mdi-account-cash-outline" size="20" class="nav-i" />
            <span>التسويق بالعمولة</span>
          </NuxtLink>
          <NuxtLink to="/account/store/influencers" class="dash-nav-link">
            <VIcon icon="mdi-account-group-outline" size="20" class="nav-i" />
            <span>المسوقون</span>
          </NuxtLink>
          <NuxtLink to="/account/store/invoices" class="dash-nav-link">
            <VIcon icon="mdi-file-document-outline" size="20" class="nav-i" />
            <span>فواتير المتجر</span>
          </NuxtLink>
          <NuxtLink to="/account/store/banners" class="dash-nav-link">
            <VIcon icon="mdi-bullhorn-outline" size="20" class="nav-i" />
            <span>الإعلانات</span>
          </NuxtLink>
          <NuxtLink to="/account/store/finance" class="dash-nav-link">
            <VIcon icon="mdi-chart-line" size="20" class="nav-i" />
            <span>التقارير المالية</span>
          </NuxtLink>
          <NuxtLink to="/account/store/settings" class="dash-nav-link">
            <VIcon icon="mdi-cog-outline" size="20" class="nav-i" />
            <span>إعدادات المتجر</span>
          </NuxtLink>
        </nav>
      </aside>

      <!-- Center / Left Main Dashboard Content Area -->
      <main class="dash-main-area">
        
        <!-- Dashboard Header: Title & Time Filter -->
        <div class="d-flex align-center justify-space-between flex-wrap ga-3 mb-4">
          <div class="dash-filter-box d-flex align-center ga-2">
            <VIcon icon="mdi-calendar-outline" size="18" color="#C9A227" />
            <span class="text-caption text-slate-500">الفترة</span>
            <select v-model="period" class="dash-select" @change="loadStats">
              <option value="30">آخر 30 يوماً</option>
              <option value="7">آخر 7 أيام</option>
              <option value="month">هذا الشهر</option>
            </select>
          </div>

          <div class="dash-page-title text-end">
            <div class="d-flex align-center ga-2 justify-end">
              <VIcon icon="mdi-chart-timeline-variant-shimmer" size="24" color="#C9A227" />
              <h1 class="dash-heading">إحصائيات المتجر</h1>
            </div>
            <p class="dash-subheading">أداء متجرك بشكل تفصيلي في الوقت الحقيقي</p>
          </div>
        </div>

        <!-- 1. Top 6 Metric Stat Cards matching Image 4 -->
        <div class="dash-metrics-grid mb-5">
          <!-- Card 1: صافي الربح -->
          <div class="metric-card">
            <div class="metric-card-icon"><VIcon icon="mdi-trending-up" size="22" color="#C9A227" /></div>
            <div class="metric-card-label">صافي الربح</div>
            <div class="metric-card-val">{{ fmtMoney(stats?.net_profit) }} <small>{{ currency }}</small></div>
          </div>

          <!-- Card 2: العمولات للمسوقين -->
          <div class="metric-card">
            <div class="metric-card-icon"><VIcon icon="mdi-percent" size="22" color="#C9A227" /></div>
            <div class="metric-card-label">العمولات للمسوقين</div>
            <div class="metric-card-val">{{ fmtMoney(stats?.commissions) }} <small>{{ currency }}</small></div>
          </div>

          <!-- Card 3: المبيعات -->
          <div class="metric-card">
            <div class="metric-card-icon"><VIcon icon="mdi-cart-outline" size="22" color="#C9A227" /></div>
            <div class="metric-card-label">المبيعات</div>
            <div class="metric-card-val">{{ fmtMoney(stats?.sales) }} <small>{{ currency }}</small></div>
            <div class="metric-trend" :class="trendClass(stats?.trends?.sales)">
              <VIcon :icon="trendIcon(stats?.trends?.sales)" size="14" /> {{ trendText(stats?.trends?.sales) }}
            </div>
          </div>

          <!-- Card 4: الطلبات -->
          <div class="metric-card">
            <div class="metric-card-icon"><VIcon icon="mdi-package-variant-closed" size="22" color="#C9A227" /></div>
            <div class="metric-card-label">الطلبات</div>
            <div class="metric-card-val">{{ fmtNum(stats?.orders_count) }}</div>
            <div class="metric-trend" :class="trendClass(stats?.trends?.orders)">
              <VIcon :icon="trendIcon(stats?.trends?.orders)" size="14" /> {{ trendText(stats?.trends?.orders) }}
            </div>
          </div>

          <!-- Card 5: الزوار -->
          <div class="metric-card">
            <div class="metric-card-icon"><VIcon icon="mdi-account-group-outline" size="22" color="#C9A227" /></div>
            <div class="metric-card-label">الزوار</div>
            <div class="metric-card-val">{{ fmtNum(stats?.visitors) }}</div>
            <div class="metric-trend" :class="trendClass(stats?.trends?.visitors)">
              <VIcon :icon="trendIcon(stats?.trends?.visitors)" size="14" /> {{ trendText(stats?.trends?.visitors) }}
            </div>
          </div>

          <!-- Card 6: المشاهدات -->
          <div class="metric-card">
            <div class="metric-card-icon"><VIcon icon="mdi-eye-outline" size="22" color="#C9A227" /></div>
            <div class="metric-card-label">المشاهدات</div>
            <div class="metric-card-val">{{ fmtNum(stats?.views) }}</div>
            <div class="metric-trend" :class="trendClass(stats?.trends?.views)">
              <VIcon :icon="trendIcon(stats?.trends?.views)" size="14" /> {{ trendText(stats?.trends?.views) }}
            </div>
          </div>
        </div>

        <!-- 2. Charts Row: المبيعات والطلبات + مصادر الزيارات -->
        <div class="dash-charts-row mb-5">
          <!-- Line Chart -->
          <div class="dash-box chart-box-wide">
            <div class="dash-box-head d-flex align-center justify-space-between mb-2">
              <div class="chart-legend d-flex align-center ga-3">
                <span class="legend-item"><span class="dot dot-blue"></span> المبيعات</span>
                <span class="legend-item"><span class="dot dot-yellow"></span> الطلبات</span>
              </div>
              <h3 class="dash-box-title">المبيعات والطلبات</h3>
            </div>
            <div class="chart-img-wrap">
              <svg class="dash-svg-chart" viewBox="0 0 320 200" role="img" aria-label="خط المبيعات والطلبات">
                <g class="dash-grid">
                  <line x1="0" y1="50" x2="320" y2="50" />
                  <line x1="0" y1="100" x2="320" y2="100" />
                  <line x1="0" y1="150" x2="320" y2="150" />
                </g>
                <polyline
                  v-if="salesPoints.length"
                  class="dash-line sales"
                  :points="salesPoints"
                  fill="none"
                />
                <polyline
                  v-if="ordersPoints.length"
                  class="dash-line orders"
                  :points="ordersPoints"
                  fill="none"
                />
                <text v-if="!hasDailyData" x="160" y="105" text-anchor="middle" class="dash-empty-txt">لا توجد بيانات كافية للفترة المحددة</text>
              </svg>
            </div>
          </div>

          <!-- Donut Chart -->
          <div class="dash-box chart-box-narrow">
            <div class="dash-box-head mb-2 text-end">
              <h3 class="dash-box-title">مصادر الزيارات</h3>
            </div>
            <div class="chart-img-wrap">
              <div class="dash-donut-wrap d-flex flex-column align-center">
                <svg class="dash-donut" viewBox="0 0 120 120" role="img" aria-label="مصادر الزيارات">
                  <circle cx="60" cy="60" r="48" fill="none" stroke="#EEF1F6" stroke-width="16" />
                  <circle
                    v-for="seg in donutSegments"
                    :key="seg.name"
                    cx="60" cy="60" r="48"
                    fill="none"
                    :stroke="seg.color"
                    stroke-width="16"
                    :stroke-dasharray="seg.dash"
                    :stroke-dashoffset="seg.offset"
                    transform="rotate(-90 60 60)"
                  />
                  <text x="60" y="57" text-anchor="middle" class="dash-donut-center-num">{{ fmtNum(donutTotal) }}</text>
                  <text x="60" y="72" text-anchor="middle" class="dash-donut-center-lbl">زيارة</text>
                </svg>
                <div class="dash-donut-legend">
                  <span v-for="s in donutSegments" :key="s.name" class="dash-donut-legend-item">
                    <span class="dot" :style="{ background: s.color }"></span>
                    {{ s.name }} ({{ s.percent }}%)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 3. Tables Row: أداء المسوقين + أكثر المنتجات مبيعاً -->
        <div class="dash-tables-row mb-5">
          <!-- أداء المسوقين -->
          <div class="dash-box table-box">
            <div class="dash-box-head d-flex align-center justify-space-between mb-3">
              <NuxtLink to="/account/store/influencers" class="btn-box-more">عرض جميع المسوقين &lt;</NuxtLink>
              <div class="d-flex align-center ga-1">
                <VIcon icon="mdi-trophy-outline" size="18" color="#C9A227" />
                <h3 class="dash-box-title">أداء المسوقين (الأعلى مبيعاً)</h3>
              </div>
            </div>
            <div class="dash-table-wrap">
              <table class="dash-table">
                <thead>
                  <tr>
                    <th>الطلبات</th>
                    <th>العمولة</th>
                    <th>المبيعات</th>
                    <th>المسوق</th>
                    <th>#</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(p, i) in topPromoters" :key="p.influencer_id">
                    <td>{{ fmtNum(p.orders) }}</td>
                    <td>{{ fmtMoney(p.commission) }} {{ currency }}</td>
                    <td>{{ fmtMoney(p.sales) }} {{ currency }}</td>
                    <td class="font-weight-bold">{{ p.name }}</td>
                    <td><span class="rank-circle" :class="rankClass(i + 1)">{{ i + 1 }}</span></td>
                  </tr>
                  <tr v-if="!topPromoters.length">
                    <td colspan="5" class="dash-empty-cell">لا توجد مبيعات عبر المسوقين في هذه الفترة</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- أكثر المنتجات مبيعاً -->
          <div class="dash-box table-box">
            <div class="dash-box-head d-flex align-center justify-space-between mb-3">
              <NuxtLink to="/account/store/products" class="btn-box-more">عرض جميع المنتجات &lt;</NuxtLink>
              <div class="d-flex align-center ga-1">
                <VIcon icon="mdi-crown-outline" size="18" color="#C9A227" />
                <h3 class="dash-box-title">أكثر المنتجات مبيعاً</h3>
              </div>
            </div>
            <div class="dash-table-wrap">
              <table class="dash-table">
                <thead>
                  <tr>
                    <th>الطلبات</th>
                    <th>المبيعات</th>
                    <th>المنتج</th>
                    <th>#</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(p, i) in topProducts" :key="p.product_id">
                    <td>{{ fmtNum(p.quantity) }}</td>
                    <td>{{ fmtMoney(p.sales) }} {{ currency }}</td>
                    <td class="font-weight-bold">{{ p.name }}</td>
                    <td><span class="rank-circle" :class="rankClass(i + 1)">{{ i + 1 }}</span></td>
                  </tr>
                  <tr v-if="!topProducts.length">
                    <td colspan="4" class="dash-empty-cell">لا توجد مبيعات منتجات في هذه الفترة</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- 4. Lower Row: توزيع العملاء + سلوك العملاء + تقييم المتجر -->
        <div class="dash-lower-row mb-5">
          <!-- توزيع العملاء حسب الدولة -->
          <div class="dash-box">
            <div class="dash-box-head mb-3 text-end">
              <div class="d-flex align-center ga-1 justify-end">
                <VIcon icon="mdi-earth" size="18" color="#C9A227" />
                <h3 class="dash-box-title">توزيع العملاء حسب الدولة</h3>
              </div>
            </div>
            <div class="map-and-list d-flex align-center ga-3">
              <div class="country-list flex-grow-1">
                <div v-for="c in countries" :key="c.code" class="country-item d-flex justify-space-between">
                  <span>{{ countryLabel(c) }}</span> <strong>{{ c.percent }}%</strong>
                </div>
                <div v-if="!countries.length" class="country-item dash-empty-cell">لا توجد طلبات في الفترة المحددة</div>
              </div>
              <div class="map-graphic">
                <VImg :src="'/images/dash-map.jpg'" width="130" height="130" cover class="rounded-lg" />
              </div>
            </div>
          </div>

          <!-- سلوك العملاء (Funnel) -->
          <div class="dash-box">
            <div class="dash-box-head mb-3 text-end">
              <div class="d-flex align-center ga-1 justify-end">
                <VIcon icon="mdi-account-switch-outline" size="18" color="#C9A227" />
                <h3 class="dash-box-title">سلوك العملاء</h3>
              </div>
            </div>
            <div class="funnel-container">
              <div class="funnel-step f-step-1">
                <span>تصفح المنتجات {{ fmtNum(stats?.funnel?.views) }}</span>
              </div>
              <div class="funnel-step f-step-2">
                <span>إضافة إلى السلة ({{ fmtPct(stats?.funnel?.rates?.carts) }}%) {{ fmtNum(stats?.funnel?.carts) }}</span>
              </div>
              <div class="funnel-step f-step-3">
                <span>بدء الشراء ({{ fmtPct(stats?.funnel?.rates?.checkouts) }}%) {{ fmtNum(stats?.funnel?.checkouts) }}</span>
              </div>
              <div class="funnel-step f-step-4">
                <span>إتمام الطلب ({{ fmtPct(stats?.funnel?.rates?.purchases) }}%) {{ fmtNum(stats?.funnel?.purchases) }}</span>
              </div>
            </div>
          </div>

          <!-- تقييم المتجر -->
          <div class="dash-box">
            <div class="dash-box-head mb-3 text-end">
              <div class="d-flex align-center ga-1 justify-end">
                <VIcon icon="mdi-star-outline" size="18" color="#C9A227" />
                <h3 class="dash-box-title">تقييم المتجر</h3>
              </div>
            </div>
            <div class="store-rating-summary text-center mb-3">
              <div class="d-flex align-center justify-center ga-1">
                <span class="rating-large-num">{{ ratingValue != null ? ratingValue.toFixed(1) : '—' }}</span>
                <span class="text-slate-400">/ 5</span>
              </div>
              <div class="stars-gold my-1">
                <VIcon
                  v-for="i in 5"
                  :key="i"
                  :icon="i <= (ratingFloor) ? 'mdi-star' : 'mdi-star-outline'"
                  size="16"
                  color="#FFD700"
                />
              </div>
              <div class="text-caption text-slate-500">({{ fmtNum(stats?.rating?.count) }} تقييم)</div>
            </div>
            <!-- Progress bars -->
            <div class="rating-breakdown">
              <div
                v-for="bar in ratingBars"
                :key="bar.rating"
                class="rating-bar-line d-flex align-center ga-2"
                :class="{ mb: bar.rating > 1 ? 'mb-1' : '' }"
              >
                <span class="bar-lbl">{{ starLabel(bar.rating) }}</span>
                <div class="bar-track"><div class="bar-fill" :style="{ width: `${bar.percent}%` }"></div></div>
                <span class="bar-pct">{{ bar.percent }}%</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 5. Bottom Quick Actions 6 Cards matching Image 4 -->
        <div class="dash-actions-grid">
          <NuxtLink to="/account/store/products" class="action-card">
            <VIcon icon="mdi-package-variant-plus" size="24" color="#C9A227" />
            <div class="action-title">إضافة منتج جديد</div>
            <div class="action-desc">رفع المنتجات بسهولة</div>
          </NuxtLink>
          <NuxtLink to="/account/store/campaigns" class="action-card">
            <VIcon icon="mdi-tag-outline" size="24" color="#C9A227" />
            <div class="action-title">إدارة العروض</div>
            <div class="action-desc">خصومات - كوبونات - باقات</div>
          </NuxtLink>
          <NuxtLink to="/account/store/campaigns" class="action-card">
            <VIcon icon="mdi-percent" size="24" color="#C9A227" />
            <div class="action-title">التسويق بالعمولة</div>
            <div class="action-desc">تفعيل الخدمة وتحديد النسبة</div>
          </NuxtLink>
          <NuxtLink to="/account/store/influencers" class="action-card">
            <VIcon icon="mdi-account-group-outline" size="24" color="#C9A227" />
            <div class="action-title">إدارة المسوقين</div>
            <div class="action-desc">قبول الطلبات وتحديد العمولة</div>
          </NuxtLink>
          <NuxtLink to="/account/store/banners" class="action-card">
            <VIcon icon="mdi-bullhorn-outline" size="24" color="#C9A227" />
            <div class="action-title">إدارة الإعلانات</div>
            <div class="action-desc">إنشاء وإدارة الحملات</div>
          </NuxtLink>
          <NuxtLink to="/account/store/settings" class="action-card">
            <VIcon icon="mdi-cog-outline" size="24" color="#C9A227" />
            <div class="action-title">إعدادات المتجر</div>
            <div class="action-desc">الشحن - الاسترجاع - السياسات</div>
          </NuxtLink>
        </div>

      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
// Merchant dashboard — إحصائيات من نقطة النهاية الفعلية
// GET /api/v1/account/store  (هوية المتجر)
// GET /api/v1/account/store/{store}/stats?period=7|30|month
import { api, mapFetchError } from '~/utils/http'
import { useMerchantStoreState } from '~/stores/merchant'

definePageMeta({
  layout: false, // Custom full-width layout matching image 4
  middleware: 'merchant',
})

const apiBase = useRuntimeConfig().public.apiBase

// ── هوية المتجر (من مخزن التاجر — يجلبه middleware بنفس الطلب نفسه) ──
const merchant = useMerchantStoreState()
const store = computed(() => merchant.store)

const storeLogoSrc = computed(() =>
  store.value?.logo_url
  || (store.value?.logo_path ? `${apiBase}/storage/${store.value.logo_path}` : '/images/store-perfumes-logo.jpg'),
)
const storePreviewHref = computed(() => (store.value ? `/stores/${store.value.slug}` : '/stores'))

function copyStoreLink(): void {
  const url = store.value ? `${window.location.origin}/stores/${store.value.slug}` : ''
  if (url) void navigator.clipboard?.writeText(url).catch(() => {})
}

// ── الفترة والإحصائيات ──
type Period = '7' | '30' | 'month'
const period = ref<Period>('30')
const stats = ref<DashStats | null>(null)
const statsError = ref('')
const statsLoading = ref(false)

interface DashTrend { sales: number; orders: number; visitors: number; views: number }
interface DashDaily { date: string; sales: string; orders: number }
interface DashSlice { name: string; value: number; percent: number; color: string }
interface DashPromoter { influencer_id: number; name: string; avatar: string | null; commission: string; sales: string; orders: number }
interface DashProduct { product_id: number; name: string; image: string | null; quantity: number; sales: string }
interface DashCountry { code: string; name: string; count: number; percent: number }
interface DashFunnelRate { carts: number; checkouts: number; purchases: number }
interface DashFunnel { views: number; carts: number; checkouts: number; purchases: number; rates: DashFunnelRate }
interface DashRatingBar { rating: number; count: number; percent: number }
interface DashRating { rating: number | null; count: number; bars: DashRatingBar[] }
interface DashStats {
  period: string
  currency: string
  net_profit: string
  commissions: string
  sales: string
  orders_count: number
  open_orders_count?: number
  visitors: number
  views: number
  trends: DashTrend
  daily: DashDaily[]
  traffic: DashSlice[]
  top_promoters: DashPromoter[]
  top_products: DashProduct[]
  countries: DashCountry[]
  funnel: DashFunnel
  rating: DashRating
}

const notifCount = ref(0)
async function loadNotifCount(): Promise<void> {
  try {
    const res = await api<{ data: { count: number } }>('/api/v1/account/notifications/unread-count')
    notifCount.value = res.data.count ?? 0
  } catch {
    notifCount.value = 0
  }
}

async function loadStats(): Promise<void> {
  const s = store.value
  if (!s) return
  statsLoading.value = true
  statsError.value = ''
  try {
    const res = await api<{ data: DashStats }>(`/api/v1/account/store/${s.id}/stats?period=${period.value}`)
    stats.value = res.data
  } catch (err) {
    statsError.value = mapFetchError(err).message
  } finally {
    statsLoading.value = false
  }
}

onMounted(() => {
  loadNotifCount()
  void loadStats()
})

watch(period, () => loadStats())
watch(() => store.value?.id, () => loadStats())

const currency = computed(() => {
  const c = stats.value?.currency ?? 'KWD'
  // رموز العملات تظهر بالعربية كما في التصميم
  const AR_CURRENCY: Record<string, string> = { KWD: 'د.ك', SAR: 'ر.س', AED: 'د.إ', QAR: 'ر.ق', BHD: 'د.ب' }
  return AR_CURRENCY[c.toUpperCase()] ?? c
})
const topPromoters = computed(() => stats.value?.top_promoters ?? [])
const topProducts = computed(() => stats.value?.top_products ?? [])
const countries = computed(() => stats.value?.countries ?? [])
const ratingBars = computed(() => stats.value?.rating?.bars ?? [])
const ratingValue = computed(() => stats.value?.rating?.rating ?? null)
const ratingFloor = computed(() => Math.round(ratingValue.value ?? 0))

// ── أدوات تنسيق ──
function fmtNum(n?: number | null): string {
  return (n ?? 0).toLocaleString('en-US')
}
function fmtMoney(v?: string | null): string {
  if (v == null || v === '') return '0'
  return Number(v).toLocaleString('en-US', { maximumFractionDigits: 3, minimumFractionDigits: 0 })
}
function fmtPct(v?: number | null): string {
  return (v ?? 0).toString()
}
function trendIcon(t?: number): string {
  if (t === undefined || t === null || t === 0) return 'mdi-minus'
  return t > 0 ? 'mdi-arrow-top-right' : 'mdi-arrow-bottom-left'
}
function trendText(t?: number): string {
  if (t === undefined || t === null) return ''
  return `${t > 0 ? '+' : ''}${t}%`
}
function trendClass(t?: number): string {
  if (t === undefined || t === null || t === 0) return 'trend-neutral'
  return t > 0 ? 'trend-up' : 'trend-down'
}
function rankClass(n: number): string {
  return `r-${Math.min(n, 3)}`
}
function starLabel(r: number): string {
  return r >= 4 ? `${r} نجوم` : r === 2 ? 'نجمتان' : 'نجمة'
}
function countryLabel(c: DashCountry): string {
  const flag = countryFlag(c.code)
  return flag ? `${flag} ${c.name}` : `🌐 ${c.name}`
}
function countryFlag(code: string): string {
  const c = code.toUpperCase()
  if (!/^[A-Z]{2}$/.test(c)) return ''
  // رموز الدوالج الإقليمية من حروف الرمز (ISO 3166-1)
  return String.fromCodePoint(...[...c].map((ch) => 0x1F1E6 + ch.charCodeAt(0) - 65))
}

// ── الرسم الخطي (SVG محسوب) ──
const W = 320
const H = 200
const PAD = 12

function toPoints(series: number[]): string {
  if (series.length < 2) return ''
  const max = Math.max(...series, 1)
  return series
    .map((v, i) => {
      const x = PAD + (i * (W - 2 * PAD)) / (series.length - 1)
      const y = H - PAD - (v / max) * (H - 2 * PAD)
      return `${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')
}

const hasDailyData = computed(() =>
  (stats.value?.daily?.length ?? 0) > 1
  && stats.value!.daily!.some((d) => Number(d.sales) > 0 || d.orders > 0),
)
const salesPoints = computed(() => toPoints(stats.value?.daily?.map((d) => Number(d.sales)) ?? []))
const ordersPoints = computed(() => toPoints(stats.value?.daily?.map((d) => d.orders) ?? []))

// ── الدونات (SVG محسوب) ──
const CIRC = 2 * Math.PI * 48
const donutTotal = computed(() => (stats.value?.traffic ?? []).reduce((s, t) => s + t.value, 0))
const donutSegments = computed(() => {
  const slices = (stats.value?.traffic ?? []).filter((s) => s.percent > 0)
  if (donutTotal.value === 0 || slices.length === 0) return []
  let acc = 0
  return slices.map((s) => {
    const frac = s.value / donutTotal.value
    const seg = { ...s, dash: `${(frac * CIRC).toFixed(2)} ${CIRC.toFixed(2)}`, offset: -(acc * CIRC) }
    acc += frac
    return seg
  })
})
</script>

<style scoped>
.merchant-dashboard-root {
  background: #F1F5F9;
  min-height: 100vh;
  font-family: inherit;
}

/* ─── Top Header ─── */
.dash-top-header {
  background: #0D1B4B;
  border-bottom: 2px solid #C9A227;
  padding: 0.75rem 1.5rem;
  color: #fff;
}

.dash-top-inner {
  max-width: 1400px;
  margin: 0 auto;
}

.dash-brand-sk {
  background: linear-gradient(135deg, #C9A227 0%, #FFD700 100%);
  color: #0D1B4B;
  font-weight: 900;
  font-size: 1.1rem;
  width: 38px;
  height: 38px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.dash-brand-title {
  color: #fff;
  font-weight: 800;
  font-size: 1.1rem;
  display: block;
}

.dash-brand-sub {
  color: rgba(255,255,255,0.6);
  font-size: 0.65rem;
  display: block;
}

.btn-dash-preview {
  display: inline-flex;
  align-items: center;
  background: linear-gradient(135deg, #C9A227 0%, #FFD700 100%);
  color: #0D1B4B;
  font-weight: 800;
  font-size: 0.8rem;
  padding: 0.45rem 1rem;
  border-radius: 6px;
  text-decoration: none;
}

.btn-dash-link {
  display: inline-flex;
  align-items: center;
  background: rgba(255,255,255,0.1);
  border: 1px solid rgba(255,255,255,0.2);
  color: #fff;
  font-weight: 700;
  font-size: 0.8rem;
  padding: 0.45rem 0.9rem;
  border-radius: 6px;
  cursor: pointer;
}

.dash-icon-btn {
  background: transparent;
  border: none;
  color: #fff;
  cursor: pointer;
  padding: 0.4rem;
}

.dash-store-badge {
  background: rgba(0,0,0,0.25);
  border: 1px solid rgba(201,162,39,0.3);
  padding: 0.3rem 0.75rem;
  border-radius: 8px;
}

.dash-store-logo {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  overflow: hidden;
  border: 1px solid #C9A227;
}

.dash-store-name {
  font-size: 0.82rem;
  font-weight: 800;
  color: #FFD700;
}

.dash-store-status {
  font-size: 0.68rem;
  color: #E2E8F0;
}

/* ─── Body Layout: Sidebar + Main Area ─── */
.dash-body-layout {
  display: grid;
  grid-template-columns: 240px 1fr;
  max-width: 1400px;
  margin: 0 auto;
  gap: 1.5rem;
  padding: 1.5rem 1rem;
}

@media (max-width: 960px) {
  .dash-body-layout {
    grid-template-columns: 1fr;
  }
}

/* ─── Sidebar ─── */
.dash-sidebar {
  background: #0D1B4B;
  border-radius: 14px;
  padding: 1.25rem 0.75rem;
  color: #fff;
  height: fit-content;
  border: 1px solid rgba(201,162,39,0.2);
}

.sidebar-title-item {
  display: flex;
  align-items: center;
  font-size: 0.9rem;
  font-weight: 800;
  padding: 0.5rem 0.75rem 1rem;
  border-bottom: 1px solid rgba(255,255,255,0.1);
  margin-bottom: 0.5rem;
  color: #FFD700;
}

.dash-nav-list {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.dash-nav-link {
  display: flex;
  align-items: center;
  padding: 0.65rem 0.85rem;
  border-radius: 8px;
  color: rgba(255,255,255,0.75);
  font-size: 0.85rem;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.2s ease;
}

.dash-nav-link:hover {
  background: rgba(255,255,255,0.06);
  color: #FFD700;
}

.dash-nav-link--active {
  background: linear-gradient(135deg, #C9A227 0%, #FFD700 100%) !important;
  color: #0D1B4B !important;
  font-weight: 900;
}

.dash-nav-link--active .nav-i {
  color: #0D1B4B !important;
}

.nav-i {
  margin-inline-end: 0.6rem;
  color: #C9A227;
}

/* ─── Main Area ─── */
.dash-heading {
  font-size: 1.4rem;
  font-weight: 900;
  color: #0D1B4B;
  margin: 0;
}

.dash-subheading {
  font-size: 0.8rem;
  color: #64748B;
  margin: 0;
}

.dash-filter-box {
  background: #fff;
  border: 1px solid #CBD5E1;
  border-radius: 8px;
  padding: 0.4rem 0.75rem;
}

.dash-select {
  border: none;
  font-size: 0.82rem;
  font-weight: 700;
  color: #0D1B4B;
  outline: none;
  background: transparent;
}

/* Metrics Top Grid */
.dash-metrics-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 0.75rem;
}

@media (max-width: 1200px) {
  .dash-metrics-grid { grid-template-columns: repeat(3, 1fr); }
}
@media (max-width: 600px) {
  .dash-metrics-grid { grid-template-columns: repeat(2, 1fr); }
}

.metric-card {
  background: #0D1B4B;
  border-radius: 12px;
  padding: 1rem 0.75rem;
  color: #fff;
  text-align: center;
  border: 1px solid rgba(201,162,39,0.25);
  box-shadow: 0 4px 14px rgba(13,27,75,0.12);
}

.metric-card-icon {
  margin-bottom: 0.35rem;
}

.metric-card-label {
  font-size: 0.72rem;
  color: rgba(255,255,255,0.7);
  margin-bottom: 0.25rem;
}

.metric-card-val {
  font-size: 1.15rem;
  font-weight: 900;
  color: #FFD700;
}

.metric-trend {
  font-size: 0.68rem;
  font-weight: 700;
  margin-top: 0.2rem;
}

/* Charts Row */
.dash-charts-row {
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 1rem;
}

@media (max-width: 960px) {
  .dash-charts-row { grid-template-columns: 1fr; }
}

.dash-box {
  background: #fff;
  border: 1px solid #E2E8F0;
  border-radius: 14px;
  padding: 1rem 1.25rem;
  box-shadow: 0 2px 10px rgba(0,0,0,0.03);
}

.dash-box-title {
  font-size: 0.95rem;
  font-weight: 800;
  color: #0D1B4B;
  margin: 0;
}

.chart-legend {
  font-size: 0.75rem;
  color: #475569;
}

.dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-inline-end: 3px;
}
.dot-blue { background: #3B82F6; }
.dot-yellow { background: #F59E0B; }

.chart-img-wrap {
  border-radius: 8px;
  overflow: hidden;
}

.chart-img {
  width: 100%;
  object-fit: cover;
}

/* ─── الرسوم SVG ─── */
.dash-svg-chart {
  width: 100%;
  height: 210px;
  background:
    linear-gradient(180deg, #FAFBFF 0%, #F4F7FC 100%);
  border: 1px solid #EEF1F6;
}

.dash-grid line {
  stroke: #E5EAF2;
  stroke-width: 1;
}

.dash-line {
  stroke-width: 2.5;
  stroke-linejoin: round;
  stroke-linecap: round;
}

.dash-line.sales { stroke: #3B82F6; }
.dash-line.orders { stroke: #F59E0B; }

.dash-empty-txt {
  fill: #94A3B8;
  font-size: 13px;
}

/* الدونات */
.dash-donut-wrap {
  width: 100%;
  min-height: 210px;
  justify-content: center;
  gap: 0.5rem;
}

.dash-donut {
  width: 150px;
  height: 150px;
}

.dash-donut-center-num {
  fill: #0D1B4B;
  font-size: 20px;
  font-weight: 900;
}

.dash-donut-center-lbl {
  fill: #94A3B8;
  font-size: 10px;
}

.dash-donut-legend {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.25rem 0.7rem;
  font-size: 0.68rem;
  color: #475569;
}

.dash-donut-legend-item {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

/* اتجاه المؤشرات */
.trend-up { color: #34D399; }
.trend-down { color: #F87171; }
.trend-neutral { color: rgba(255, 255, 255, 0.5); }

/* خلايا الفارغة */
.dash-empty-cell {
  text-align: center;
  color: #94A3B8;
  font-size: 0.78rem;
  padding: 1rem 0.5rem;
}

/* Tables Row */
.dash-tables-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

@media (max-width: 768px) {
  .dash-tables-row { grid-template-columns: 1fr; }
}

.btn-box-more {
  font-size: 0.78rem;
  font-weight: 700;
  color: #C9A227;
  text-decoration: none;
}

.dash-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.8rem;
  text-align: right;
}

.dash-table th {
  padding: 0.5rem;
  color: #64748B;
  font-weight: 700;
  border-bottom: 1px solid #E2E8F0;
}

.dash-table td {
  padding: 0.6rem 0.5rem;
  border-bottom: 1px solid #F1F5F9;
  color: #1E293B;
}

.rank-circle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  font-weight: 800;
  font-size: 0.72rem;
  color: #fff;
}
.r-1 { background: #F59E0B; }
.r-2 { background: #94A3B8; }
.r-3 { background: #B45309; }

/* Lower Row (3 items) */
.dash-lower-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

@media (max-width: 960px) {
  .dash-lower-row { grid-template-columns: 1fr; }
}

.country-item {
  font-size: 0.8rem;
  padding: 0.35rem 0;
  border-bottom: 1px solid #F1F5F9;
  color: #334155;
}

/* Funnel */
.funnel-container {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.funnel-step {
  padding: 0.6rem 0.8rem;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 800;
  color: #fff;
  text-align: center;
}

.f-step-1 { background: #2563EB; width: 100%; }
.f-step-2 { background: #F59E0B; width: 90%; margin: 0 auto; }
.f-step-3 { background: #7C3AED; width: 80%; margin: 0 auto; }
.f-step-4 { background: #10B981; width: 70%; margin: 0 auto; }

/* Rating */
.rating-large-num {
  font-size: 2.2rem;
  font-weight: 900;
  color: #0D1B4B;
}

.rating-bar-line {
  font-size: 0.72rem;
}

.bar-lbl { width: 45px; text-align: right; color: #64748B; }
.bar-track {
  flex: 1;
  height: 7px;
  background: #E2E8F0;
  border-radius: 4px;
  overflow: hidden;
}
.bar-fill {
  height: 100%;
  background: #F59E0B;
  border-radius: 4px;
}
.bar-pct { width: 30px; text-align: left; font-weight: 700; color: #334155; }

/* Quick Actions 6 Bottom Grid */
.dash-actions-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 0.75rem;
}

@media (max-width: 1024px) {
  .dash-actions-grid { grid-template-columns: repeat(3, 1fr); }
}
@media (max-width: 600px) {
  .dash-actions-grid { grid-template-columns: repeat(2, 1fr); }
}

.action-card {
  background: #fff;
  border: 1px solid #E2E8F0;
  border-radius: 12px;
  padding: 1rem 0.75rem;
  text-align: center;
  text-decoration: none;
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}

.action-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 18px rgba(201,162,39,0.18);
  border-color: #C9A227;
}

.action-title {
  font-size: 0.82rem;
  font-weight: 800;
  color: #0D1B4B;
  margin: 0.4rem 0 0.15rem;
}

.action-desc {
  font-size: 0.68rem;
  color: #64748B;
}
</style>
