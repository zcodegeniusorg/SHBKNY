<?php

namespace App\Domain\Checkout\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\LedgerEntry;
use App\Models\SubOrder;
use App\Support\Commerce\Money;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\StreamedResponse;

/**
 * تصدير CSV للتاجر: الطلبات والحركات المالية — مقصور على متاجر المستخدم، بنطاق تاريخ اختياري.
 */
class MerchantExportController extends Controller
{
    /** @return array<int, int> */
    private function storeIds(Request $request): array
    {
        $user = $request->user();

        return $user->stores()->pluck('stores.id')
            ->merge($user->storeMemberships()->pluck('store_members.store_id'))
            ->unique()->values()->all();
    }

    /** @param  array<int, mixed>  $headers */
    private function csv(string $filename, array $headers, \Closure $rows): StreamedResponse
    {
        return response()->streamDownload(function () use ($headers, $rows): void {
            $out = fopen('php://output', 'w');
            fwrite($out, "\xEF\xBB\xBF"); // UTF-8 BOM ليفتح Excel العربية صحيحة
            fputcsv($out, $headers);
            $rows(function (array $row) use ($out): void {
                // حماية من حقن الصيغ في Excel.
                fputcsv($out, array_map(
                    fn ($v) => is_string($v) && $v !== '' && in_array($v[0], ['=', '+', '-', '@', "\t", "\r"], true) ? "'".$v : $v,
                    $row,
                ));
            });
            fclose($out);
        }, $filename, ['Content-Type' => 'text/csv; charset=UTF-8']);
    }

    /**
     * @group Merchant Orders
     *
     * تصدير طلبات متاجري إلى CSV (`from` و `to` اختياريان بصيغة YYYY-MM-DD).
     *
     * @authenticated
     */
    public function orders(Request $request): StreamedResponse
    {
        $data = $request->validate(['from' => ['nullable', 'date'], 'to' => ['nullable', 'date']]);
        $ids = $this->storeIds($request);

        $query = SubOrder::query()->whereIn('store_id', $ids)->with(['store:id,name', 'order'])->orderBy('id');
        if (! empty($data['from'])) {
            $query->where('created_at', '>=', $data['from'].' 00:00:00');
        }
        if (! empty($data['to'])) {
            $query->where('created_at', '<=', $data['to'].' 23:59:59');
        }

        return $this->csv(
            'orders-'.now()->format('Ymd').'.csv',
            ['رقم الطلب', 'المتجر', 'التاريخ', 'الحالة', 'حالة الدفع', 'طريقة الدفع', 'المجموع الفرعي', 'الشحن', 'رسم COD', 'الخصم', 'الإجمالي', 'العملة'],
            function (\Closure $write) use ($query): void {
                $query->chunkById(500, function ($chunk) use ($write): void {
                    foreach ($chunk as $s) {
                        $write([
                            $s->order?->order_number, $s->store?->name, $s->created_at?->format('Y-m-d H:i'),
                            $s->status->value, $s->payment_status->value,
                            $s->order?->payment_method->value ?? '',
                            Money::toMajor((int) $s->subtotal_minor), Money::toMajor((int) $s->shipping_fee_minor),
                            Money::toMajor((int) $s->cod_fee_minor), Money::toMajor((int) $s->discount_minor),
                            Money::toMajor((int) $s->total_minor), $s->currency,
                        ]);
                    }
                });
            },
        );
    }

    /**
     * @group Finance
     *
     * تصدير الحركات المالية لمتاجري إلى CSV (`from` و `to` اختياريان).
     *
     * @authenticated
     */
    public function finance(Request $request): StreamedResponse
    {
        $data = $request->validate(['from' => ['nullable', 'date'], 'to' => ['nullable', 'date']]);
        $ids = $this->storeIds($request);

        $query = LedgerEntry::query()
            ->where('account', \App\Support\Commerce\LedgerAccount::Store)
            ->where('accountable_type', (new \App\Models\Store)->getMorphClass())
            ->whereIn('accountable_id', $ids)
            ->orderBy('id');
        if (! empty($data['from'])) {
            $query->where('created_at', '>=', $data['from'].' 00:00:00');
        }
        if (! empty($data['to'])) {
            $query->where('created_at', '<=', $data['to'].' 23:59:59');
        }

        return $this->csv(
            'finance-'.now()->format('Ymd').'.csv',
            ['التاريخ', 'النوع', 'المبلغ', 'العملة', 'رقم الطلب', 'رقم الطلب الفرعي', 'ملاحظة'],
            function (\Closure $write) use ($query): void {
                $query->chunkById(500, function ($chunk) use ($write): void {
                    foreach ($chunk as $e) {
                        $write([
                            $e->created_at?->format('Y-m-d H:i'), $e->type->value,
                            Money::toMajor((int) $e->amount_minor), $e->currency,
                            $e->order_id, $e->sub_order_id, $e->note,
                        ]);
                    }
                });
            },
        );
    }
}
