<?php

namespace App\Domain\Returns\Services;

use App\Domain\Accounting\Services\AccountingService;
use App\Domain\Billing\Services\InvoiceService;
use App\Domain\Finance\Services\LedgerService;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\ReturnRequest;
use App\Models\SubOrder;
use App\Models\User;
use App\Support\Api\ApiException;
use App\Support\Api\ErrorCode;
use App\Support\Audit\AuditService;
use App\Support\Commerce\LedgerAccount;
use App\Support\Commerce\LedgerEntryType;
use App\Support\Commerce\Money;
use App\Support\Commerce\OrderStatus;
use App\Support\Commerce\OrderStatusMachine;
use App\Support\Commerce\StoreScope;
use App\Support\Notifications\NotificationService;
use App\Support\Notifications\NotificationType;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;

/**
 * S5 — معالجة المرتجعات/الاستبدال (كامل + جزئي).
 */
final class ReturnService
{
    /**
     * إنشاء طلب مرتجع/استبدال (عميل).
     */
    public static function create(User $customer, SubOrder $sub, array $data): ReturnRequest
    {
        if ((int) $sub->order->user_id !== (int) $customer->id) {
            throw new ApiException(ErrorCode::FORBIDDEN, 'لا يمكنك إرجاع طلب غيرك.');
        }

        if (! in_array($sub->status->value, [OrderStatus::Delivered->value, OrderStatus::Completed->value], true)) {
            throw new ApiException(ErrorCode::CONFLICT, 'الإرجاع متاح فقط للطلبات المُسلَّمة/المكتملة.');
        }

        $type = in_array($data['type'] ?? 'return', ['return', 'exchange'], true) ? $data['type'] : 'return';
        $items = $data['items'] ?? [];
        if (! is_array($items) || $items === []) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'حدد أصنافًا للإرجاع.');
        }

        $refundAmount = 0;
        $normalized = [];
        foreach ($items as $line) {
            $orderItem = $sub->items()->find($line['order_item_id'] ?? 0);
            if ($orderItem === null) {
                continue;
            }
            $qty = max(1, (int) ($line['quantity'] ?? 1));
            $qty = min($qty, (int) $orderItem->quantity);
            $lineTotal = (int) round($orderItem->unit_price_minor * $qty);
            $normalized[] = [
                'order_item_id' => (int) $orderItem->id,
                'product_id' => $orderItem->product_id,
                'quantity' => $qty,
                'unit_price_minor' => (int) $orderItem->unit_price_minor,
                'line_total_minor' => $lineTotal,
            ];
            $refundAmount += $lineTotal;
        }

        if ($normalized === []) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'الأصناف المحددة غير صالحة.');
        }

        $maxRefundable = (int) $sub->total_minor - (int) $sub->refunded_minor;
        if ($refundAmount > $maxRefundable) {
            $refundAmount = $maxRefundable;
        }

        $rr = ReturnRequest::create([
            'order_id' => (int) $sub->order_id,
            'sub_order_id' => (int) $sub->id,
            'user_id' => (int) $customer->id,
            'type' => $type,
            'status' => 'requested',
            'reason' => $data['reason'] ?? null,
            'items' => $normalized,
            'exchange_items' => $data['exchange_items'] ?? null,
            'refund_amount_minor' => $refundAmount,
            'currency' => $sub->currency,
        ]);

        $owner = $sub->store?->owner;
        if ($owner instanceof User) {
            NotificationService::send(
                $owner,
                NotificationType::RETURN_REQUESTED,
                'طلب مرتجع جديد',
                'طلب مرتجع #'.$rr->id.' على الطلب #'.$sub->order->order_number,
                ['return_request_id' => $rr->id, 'sub_order_id' => $sub->id],
            );
        }

        return $rr;
    }

    /**
     * موافقة + إكمال (تاجر/أدمن).
     */
    public static function approve(ReturnRequest $rr, int $refundAmount, ?Model $actor = null, ?string $note = null): ReturnRequest
    {
        $sub = $rr->subOrder;
        $maxRefundable = (int) $sub->total_minor - (int) $sub->refunded_minor;
        if ($refundAmount <= 0 || $refundAmount > $maxRefundable) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'مبلغ الاسترداد غير صالح.');
        }

        $isFull = ($rr->refund_amount_minor >= $maxRefundable && (int) $sub->refunded_minor === 0 && $refundAmount === (int) $sub->total_minor);

        DB::transaction(function () use ($rr, $sub, $refundAmount, $actor, $note, $isFull): void {
            // استعادة المخزون للأصناف المرتجعة.
            foreach ($rr->items as $line) {
                $orderItem = $sub->items()->find($line['order_item_id'] ?? 0);
                if ($orderItem === null || ! $orderItem->product_id) {
                    continue;
                }
                $qty = (int) ($line['quantity'] ?? 0);
                if ($qty <= 0) {
                    continue;
                }
                Product::withoutGlobalScope(StoreScope::class)
                    ->whereKey($orderItem->product_id)
                    ->increment('stock', $qty);
                Product::withoutGlobalScope(StoreScope::class)
                    ->whereKey($orderItem->product_id)
                    ->decrement('sold_count', $qty);
                if ($orderItem->product_variant_id) {
                    ProductVariant::query()
                        ->whereKey($orderItem->product_variant_id)
                        ->increment('stock', $qty);
                }
            }

            if ($isFull) {
                // استرداد كامل → آلة الحالات (عكس تسوية + credit note كامل + مزج الأب).
                OrderStatusMachine::transition($sub, OrderStatus::Refunded, 'استرداد كامل (مرتجع)', $actor);
            } else {
                // استرداد جزئي → عكس تناسبي + credit note جزئي + رصيد عميل.
                $store = $sub->store;
                $bps = LedgerService::commissionBps($store);
                $platform = (int) round($refundAmount * $bps / 10000);
                $merchant = $refundAmount - $platform;

                LedgerService::record(
                    LedgerAccount::Platform,
                    null,
                    LedgerEntryType::PlatformCommission,
                    -$platform,
                    'return:platform:'.$rr->id,
                    (int) $sub->order_id,
                    (int) $sub->id,
                    $actor,
                    'عكس عمولة — مرتجع #'.$rr->id,
                );
                LedgerService::record(
                    LedgerAccount::Store,
                    $store,
                    LedgerEntryType::MerchantPayout,
                    -$merchant,
                    'return:merchant:'.$rr->id,
                    (int) $sub->order_id,
                    (int) $sub->id,
                    $actor,
                    'عكس حصة المتجر — مرتجع #'.$rr->id,
                );
                LedgerService::record(
                    LedgerAccount::Customer,
                    $rr->user,
                    LedgerEntryType::Refund,
                    $refundAmount,
                    'return:customer:'.$rr->id,
                    (int) $sub->order_id,
                    (int) $sub->id,
                    $actor,
                    'استرداد — مرتجع #'.$rr->id,
                );

                // credit note جزئي
                InvoiceService::issueCreditNoteForReturn($rr, $refundAmount);

                $sub->refunded_minor = (int) $sub->refunded_minor + $refundAmount;
                $sub->save();
            }

            // exchange → رصيد متجر (top-up) بدل استرداد نقدي
            if ($rr->type === 'exchange') {
                LedgerService::record(
                    LedgerAccount::Customer,
                    $rr->user,
                    LedgerEntryType::TopUp,
                    $refundAmount,
                    'exchange:credit:'.$rr->id,
                    (int) $sub->order_id,
                    (int) $sub->id,
                    $actor,
                    'رصيد استبدال — مرتجع #'.$rr->id,
                );
            }

            AccountingService::onReturnApproved($rr, $refundAmount, $actor);

            $rr->status = 'completed';
            $rr->refund_amount_minor = $refundAmount;
            $rr->resolved_at = now();
            $rr->resolved_by = $actor?->getKey();
            $rr->resolution_note = $note;
            $rr->save();

            AuditService::log('return.approved', $rr, [], [
                'refund_amount_minor' => $refundAmount,
                'type' => $rr->type,
            ], 'returns');
        });

        $rr = $rr->fresh();
        $customer = $rr->user;
        if ($customer instanceof User) {
            NotificationService::send(
                $customer,
                $rr->type === 'exchange'
                    ? NotificationType::RETURN_COMPLETED
                    : NotificationType::RETURN_APPROVED,
                'تمت معالجة مرتجعك',
                'مرتجع #'.$rr->id.' — '.($rr->type === 'exchange' ? 'استبدال' : 'استرداد').' '.Money::toMajor($refundAmount).' '.$rr->currency,
                ['return_request_id' => $rr->id],
            );
        }

        return $rr;
    }

    public static function reject(ReturnRequest $rr, ?Model $actor = null, ?string $note = null): ReturnRequest
    {
        $rr->status = 'rejected';
        $rr->resolved_at = now();
        $rr->resolved_by = $actor?->getKey();
        $rr->resolution_note = $note;
        $rr->save();

        AuditService::log('return.rejected', $rr, [], ['note' => $note], 'returns');

        $customer = $rr->user;
        if ($customer instanceof User) {
            NotificationService::send(
                $customer,
                NotificationType::RETURN_REJECTED,
                'تم رفض مرتجعك',
                'مرتجع #'.$rr->id.($note ? ' — '.$note : ''),
                ['return_request_id' => $rr->id],
            );
        }

        return $rr->fresh();
    }

    public static function cancel(ReturnRequest $rr, User $customer): ReturnRequest
    {
        if ((int) $rr->user_id !== (int) $customer->id) {
            throw new ApiException(ErrorCode::FORBIDDEN, 'لا يمكنك إلغاء طلب غيرك.');
        }
        if ($rr->status !== 'requested') {
            throw new ApiException(ErrorCode::CONFLICT, 'لا يمكن إلغاء طلب تمت معالجته.');
        }
        $rr->status = 'cancelled';
        $rr->save();

        return $rr->fresh();
    }
}
