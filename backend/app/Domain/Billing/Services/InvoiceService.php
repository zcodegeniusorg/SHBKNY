<?php

namespace App\Domain\Billing\Services;

use App\Models\CreditNote;
use App\Models\Invoice;
use App\Models\ReturnRequest;
use App\Models\SubOrder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;

/**
 * S4 — إصدار الفواتير وإشعارات الدائن (idempotent).
 *
 * الفاتورة تُصدر مرة واحدة لكل طلب فرعي مدفوع (idempotent عبر sub_order_id
 * unique). إشعار الدائن يُصدر عند استرداد/إلغاء طلب فرعي مدفوع، بمفتاح
 * idempotency `refund_full_<subId>` (لا يتكرر أبدًا).
 */
final class InvoiceService
{
    public static function issueForSubOrder(SubOrder $sub): ?Invoice
    {
        $existing = Invoice::query()->where('sub_order_id', $sub->id)->first();
        if ($existing !== null) {
            return $existing;
        }

        /* طلبات/اختبارات صناعية بلا أسطر أو عملة — لا فاتورة. */
        if (trim((string) $sub->currency) === '' || $sub->items()->count() === 0) {
            return null;
        }

        $order = $sub->order;
        $store = $sub->store;

        $items = $sub->items()->get()->map(function ($item) {
            return [
                'product_id' => $item->product_id,
                'product_name' => $item->product_name,
                'variant_attributes' => $item->variant_attributes ?? null,
                'quantity' => (int) $item->quantity,
                'unit_price_minor' => (int) $item->unit_price_minor,
                'line_total_minor' => (int) $item->line_total_minor,
                'currency' => $item->currency,
            ];
        })->all();

        return DB::transaction(function () use ($sub, $order, $store, $items): Invoice {
            $existing = Invoice::query()->where('sub_order_id', $sub->id)->lockForUpdate()->first();
            if ($existing !== null) {
                return $existing;
            }

            $year = (int) now()->format('Y');
            $seq = DocumentNumberService::next(DocumentNumberService::TYPE_INVOICE, $year);

            $paid = in_array($sub->payment_status instanceof \BackedEnum ? $sub->payment_status->value : (string) $sub->payment_status, ['paid', 'partially_refunded'], true);

            return Invoice::create([
                ...TaxService::forTotal((int) $sub->total_minor),
                'payment_status' => $paid ? 'paid' : 'unpaid',
                'paid_at' => $paid ? now() : null,
                'number' => DocumentNumberService::format(DocumentNumberService::TYPE_INVOICE, $seq, $year),
                'order_id' => (int) $order->id,
                'sub_order_id' => (int) $sub->id,
                'store_id' => (int) $store->id,
                'seller_name' => (string) $store->name,
                'seller_slug' => $store->slug,
                'seller_commercial_registration' => $store->commercial_registration,
                'buyer_name' => $order->user?->name,
                'buyer_phone' => data_get($order->shipping_address, 'phone') ?? data_get($order->shipping_address, 'phone_number'),
                'buyer_address' => $order->shipping_address,
                'items' => $items,
                'subtotal_minor' => (int) $sub->subtotal_minor,
                'shipping_fee_minor' => (int) $sub->shipping_fee_minor,
                'discount_minor' => (int) $sub->discount_minor,
                'coupon_code' => $order->coupon_code,
                'total_minor' => (int) $sub->total_minor,
                'currency' => $sub->currency,
                'payment_method' => $order->payment_method->value ?? (string) $order->payment_method,
                'issued_at' => now(),
            ]);
        });
    }

    /** عند تحصيل الدفع (بطاقة أو استلام كاش COD) تتحول الفاتورة المصدرة مسبقًا إلى مدفوعة. */
    public static function markPaid(SubOrder $sub): void
    {
        Invoice::query()
            ->where('sub_order_id', $sub->id)
            ->where('payment_status', '!=', 'paid')
            ->update(['payment_status' => 'paid', 'paid_at' => now()]);
    }

    public static function issueCreditNoteForReturn(ReturnRequest $rr, int $amountMinor): ?CreditNote
    {
        $invoice = Invoice::query()->where('sub_order_id', $rr->sub_order_id)->first();
        if ($invoice === null) {
            return null;
        }

        $key = 'return_'.$rr->id;

        $existing = CreditNote::query()->where('idempotency_key', $key)->first();
        if ($existing !== null) {
            return $existing;
        }

        return DB::transaction(function () use ($invoice, $rr, $amountMinor, $key): ?CreditNote {
            $existing = CreditNote::query()->where('idempotency_key', $key)->lockForUpdate()->first();
            if ($existing !== null) {
                return $existing;
            }

            $year = (int) now()->format('Y');
            $seq = DocumentNumberService::next(DocumentNumberService::TYPE_CREDIT_NOTE, $year);

            return CreditNote::create([
                'number' => DocumentNumberService::format(DocumentNumberService::TYPE_CREDIT_NOTE, $seq, $year),
                'invoice_id' => (int) $invoice->id,
                'sub_order_id' => (int) $rr->sub_order_id,
                'idempotency_key' => $key,
                'amount_minor' => $amountMinor,
                'currency' => $rr->currency,
                'reason' => 'مرتجع #'.$rr->id.' ('.$rr->type.')',
                'issued_at' => now(),
                'created_by' => $rr->resolved_by,
            ]);
        });
    }

    public static function issueCreditNoteForRefund(SubOrder $sub, ?Model $actor = null): ?CreditNote
    {
        $invoice = Invoice::query()->where('sub_order_id', $sub->id)->first();
        if ($invoice === null) {
            return null;
        }

        $key = 'refund_full_'.$sub->id;

        $existing = CreditNote::query()->where('idempotency_key', $key)->first();
        if ($existing !== null) {
            return $existing;
        }

        return DB::transaction(function () use ($invoice, $sub, $actor, $key): ?CreditNote {
            $existing = CreditNote::query()->where('idempotency_key', $key)->lockForUpdate()->first();
            if ($existing !== null) {
                return $existing;
            }

            $year = (int) now()->format('Y');
            $seq = DocumentNumberService::next(DocumentNumberService::TYPE_CREDIT_NOTE, $year);

            return CreditNote::create([
                'number' => DocumentNumberService::format(DocumentNumberService::TYPE_CREDIT_NOTE, $seq, $year),
                'invoice_id' => (int) $invoice->id,
                'sub_order_id' => (int) $sub->id,
                'idempotency_key' => $key,
                'amount_minor' => (int) $sub->total_minor,
                'currency' => $sub->currency,
                'reason' => 'استرداد كامل للطلب الفرعي #'.$sub->id,
                'issued_at' => now(),
                'created_by' => $actor?->getKey(),
            ]);
        });
    }
}
