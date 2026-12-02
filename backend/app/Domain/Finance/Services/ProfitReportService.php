<?php

namespace App\Domain\Finance\Services;

use App\Models\OrderItem;
use App\Support\Commerce\Money;
use Illuminate\Support\Carbon;

/**
 * تقرير الربح الإجمالي = إيراد البنود المدفوعة - تكلفتها (unit_cost_minor المحفوظ وقت الطلب).
 *
 * - يُحتسب فقط الطلبات الفرعية المدفوعة وغير الملغاة/المستردة كليًا.
 * - بنود بلا تكلفة مسجلة لا تدخل في الربح (تُعدّ في items_without_cost) حتى لا يتضخم الربح بالخطأ.
 * - لا يخصم الشحن ولا عمولة المنصة ولا الاستردادات الجزئية (تبقى في دفتر الحسابات).
 */
final class ProfitReportService
{
    /**
     * @return array<string, mixed>
     */
    public function report(?int $storeId, ?string $from, ?string $to): array
    {
        $ttl = (int) config('scale.stats_cache_ttl');

        if ($ttl <= 0) {
            return $this->computeReport($storeId, $from, $to);
        }

        return \Illuminate\Support\Facades\Cache::remember(
            'finance.profit.'.md5(json_encode([$storeId, $from, $to])),
            $ttl,
            fn (): array => $this->computeReport($storeId, $from, $to),
        );
    }

    private function computeReport(?int $storeId, ?string $from, ?string $to): array
    {
        $query = OrderItem::query()
            ->join('sub_orders', 'sub_orders.id', '=', 'order_items.sub_order_id')
            ->where('sub_orders.payment_status', 'paid')
            ->whereNotIn('sub_orders.status', ['cancelled', 'refunded'])
            ->when($storeId, fn ($q) => $q->where('order_items.store_id', $storeId))
            ->when($from, fn ($q) => $q->where('sub_orders.created_at', '>=', Carbon::parse($from)->startOfDay()))
            ->when($to, fn ($q) => $q->where('sub_orders.created_at', '<=', Carbon::parse($to)->endOfDay()));

        $rows = $query
            ->selectRaw('order_items.product_id, order_items.product_name, SUM(order_items.quantity) as qty, SUM(order_items.line_total_minor) as revenue, SUM(CASE WHEN order_items.unit_cost_minor IS NULL THEN 0 ELSE order_items.unit_cost_minor * order_items.quantity END) as cost, SUM(CASE WHEN order_items.unit_cost_minor IS NULL THEN 0 ELSE order_items.line_total_minor END) as costed_revenue, SUM(CASE WHEN order_items.unit_cost_minor IS NULL THEN 1 ELSE 0 END) as missing')
            ->groupBy('order_items.product_id', 'order_items.product_name')
            ->orderByDesc('revenue')
            ->get();

        $totals = ['revenue' => 0, 'cost' => 0, 'profit' => 0, 'items_without_cost' => 0, 'units' => 0];
        $products = [];

        foreach ($rows as $r) {
            $revenue = (int) $r->revenue;
            $cost = (int) $r->cost;
            $profit = (int) $r->costed_revenue - $cost;

            $totals['revenue'] += $revenue;
            $totals['cost'] += $cost;
            $totals['profit'] += $profit;
            $totals['items_without_cost'] += (int) $r->missing;
            $totals['units'] += (int) $r->qty;

            $products[] = [
                'product_id' => $r->product_id,
                'name' => $r->product_name,
                'units' => (int) $r->qty,
                'revenue' => Money::toMajor($revenue),
                'cost' => Money::toMajor($cost),
                'profit' => Money::toMajor($profit),
                'margin_percent' => (int) $r->costed_revenue > 0 ? round($profit / (int) $r->costed_revenue * 100, 1) : null,
                'lines_without_cost' => (int) $r->missing,
            ];
        }

        return [
            'currency' => Money::code(),
            'from' => $from,
            'to' => $to,
            'totals' => [
                'revenue' => Money::toMajor($totals['revenue']),
                'cost' => Money::toMajor($totals['cost']),
                'profit' => Money::toMajor($totals['profit']),
                'units' => $totals['units'],
                'items_without_cost' => $totals['items_without_cost'],
            ],
            'products' => $products,
        ];
    }
}
