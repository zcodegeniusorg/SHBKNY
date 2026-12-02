<?php

namespace App\Domain\Influencers\Services;

use App\Domain\Finance\Services\LedgerService;
use App\Models\Commission;
use App\Models\Influencer;
use App\Models\SubOrder;
use App\Models\User;
use App\Support\Audit\AuditService;
use App\Support\Commerce\LedgerAccount;
use App\Support\Commerce\LedgerEntryType;
use App\Support\Commerce\Money;
use App\Support\Notifications\NotificationService;
use App\Support\Notifications\NotificationType;
use Illuminate\Database\Eloquent\Model;

/**
 * دورة حياة عمولات المسوّق (Affiliate Commissions) — ربطها بالدفتر المالي.
 *
 * - عند أول دفع لطلب فرعي (تسوية): العمولات `pending` → `payable` + إيداع
 *   في حساب المسوّق (LedgerService::creditAffiliate) + إشعار.
 * - عند الإلغاء/الاسترداد: العمولات `payable`/`paid` → `reversed` + قيد سالب
 *   (AffiliateCommissionReversed)؛ والـ`pending` → `rejected` (لم تُودَع بعد).
 *
 * كل عملية idempotent (مفاتيح idempotency على مستوى Commission id).
 */
final class CommissionSettlementService
{
    public static function settleForSubOrder(SubOrder $subOrder, ?Model $actor = null): void
    {
        $commissions = Commission::query()
            ->where('sub_order_id', $subOrder->id)
            ->where('status', 'pending')
            ->get();

        if ($commissions->isEmpty()) {
            return;
        }

        // مفتاح عمولة المسوّقين مطفأ: لا تُودَع عمولة جديدة؛ المعلّقة تُرفض (الدائنة سابقًا تبقى كما هي).
        if (! LedgerService::affiliateCommissionEnabled()) {
            foreach ($commissions as $commission) {
                $commission->forceFill(['status' => 'rejected'])->save();
                AuditService::log('commission.affiliate_skipped_switch_off', $commission, ['status' => 'pending'], ['status' => 'rejected'], 'finance');
            }

            return;
        }

        foreach ($commissions as $commission) {
            $influencer = $commission->influencer;
            if (! $influencer instanceof Influencer) {
                continue;
            }

            // تحديث الحالة + قيد الدفتر داخل transaction (atomic).
            LedgerService::guarded(function () use ($commission, $influencer, $subOrder, $actor): void {
                $commission->forceFill(['status' => 'payable'])->save();

                LedgerService::record(
                    LedgerAccount::Influencer,
                    $influencer,
                    LedgerEntryType::AffiliateCommission,
                    $commission->value_minor,
                    'affiliate:commission:'.$commission->id.':credit',
                    $commission->order_id,
                    $commission->sub_order_id,
                    $actor,
                    'عمولة مسوّق — حملة «'.($commission->campaign?->name ?? '—').'» — الطلب الفرعي #'.$subOrder->id,
                );
            });

            AuditService::log(
                'affiliate.commission_payable',
                $commission,
                ['status' => 'pending'],
                ['status' => 'payable', 'value_minor' => $commission->value_minor],
                'affiliates',
                $actor,
            );

            if ($influencer->user instanceof User) {
                NotificationService::send(
                    $influencer->user,
                    NotificationType::COMMISSION_PAYABLE,
                    'عمولة مستحقة',
                    'صارت عمولتك ('.number_format($commission->value_minor / 100, 2).' '.Money::code().') قابلة للسحب — حملة «'.($commission->campaign?->name ?? '—').'».',
                    ['commission_id' => $commission->id, 'sub_order_id' => $subOrder->id, 'order_id' => $commission->order_id],
                );
            }
        }
    }

    public static function reverseForSubOrder(SubOrder $subOrder, ?Model $actor = null, ?string $note = null): void
    {
        $commissions = Commission::query()
            ->where('sub_order_id', $subOrder->id)
            ->whereIn('status', ['pending', 'payable', 'paid'])
            ->get();

        if ($commissions->isEmpty()) {
            return;
        }

        $baseNote = ($note ?? 'استرداد').' — عكس عمولة مسوّق — الطلب الفرعي #'.$subOrder->id;

        foreach ($commissions as $commission) {
            $influencer = $commission->influencer;
            $fromStatus = $commission->status;

            if (in_array($fromStatus, ['payable', 'paid'], true) && $influencer instanceof Influencer) {
                LedgerService::guarded(function () use ($commission, $influencer, $actor, $baseNote): void {
                    $commission->forceFill(['status' => 'reversed'])->save();

                    LedgerService::record(
                        LedgerAccount::Influencer,
                        $influencer,
                        LedgerEntryType::AffiliateCommissionReversed,
                        -$commission->value_minor,
                        'affiliate:commission:'.$commission->id.':reversal',
                        $commission->order_id,
                        $commission->sub_order_id,
                        $actor,
                        $baseNote,
                    );
                });

                if ($influencer->user instanceof User) {
                    NotificationService::send(
                        $influencer->user,
                        NotificationType::COMMISSION_REVERSED,
                        'عمولة ملغاة',
                        'أُلغيت عمولتك ('.number_format($commission->value_minor / 100, 2).' '.Money::code().') بسبب إلغاء/استرداد الطلب.',
                        ['commission_id' => $commission->id, 'sub_order_id' => $subOrder->id, 'order_id' => $commission->order_id],
                    );
                }
            } elseif ($fromStatus === 'pending') {
                $commission->forceFill(['status' => 'rejected'])->save();
            }

            AuditService::log(
                'affiliate.commission_reversed',
                $commission,
                ['status' => $fromStatus],
                ['status' => $commission->status],
                'affiliates',
                $actor,
            );
        }
    }

    /**
     * عند صرف سحب مسوّق: تحويل عمولات `payable` إلى `paid` بالترتيب (FIFO)
     * حتى مبلغ السحب. يُستدعى من `LedgerService::payWithdrawal`.
     */
    public static function markPaidForWithdrawal(Influencer $influencer, int $amountMinor): void
    {
        if ($amountMinor <= 0) {
            return;
        }

        $payable = Commission::query()
            ->where('influencer_id', $influencer->id)
            ->where('status', 'payable')
            ->orderBy('id')
            ->get();

        $remaining = $amountMinor;
        foreach ($payable as $commission) {
            if ($remaining <= 0) {
                break;
            }
            $commission->forceFill(['status' => 'paid'])->save();
            $remaining -= $commission->value_minor;
        }
    }
}
