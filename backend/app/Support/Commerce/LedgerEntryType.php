<?php

namespace App\Support\Commerce;

/**
 * أنواع قيود الدفتر المالي (S1 — Financial Ledger).
 *
 * كل قيد يوصِّف *لماذا* تحرَّك رصيد حساب، والعلامة (موجب/سالب) يقررها
 * `LedgerService` حسب نوع الحساب — لا تخزَّن علامة منفصلة.
 */
enum LedgerEntryType: string
{
    /** دفع عميل مقابل طلب (يُودَع في حساب المنصة/التاجر حسب التسوية). */
    case OrderPaid = 'order_paid';

    /** استرداد مبلغ لعميل (سالب في حساب العميل إن كان محفظة، موجب عودة إلى المنصة). */
    case Refund = 'refund';

    /** خصم عمولة المنصة من حصّة التاجر. */
    case PlatformCommission = 'platform_commission';

    /** حصّة التاجر الصافية (بعد العمولة) المحوّلة إلى محفظته المتاحة. */
    case MerchantPayout = 'merchant_payout';

    /** عمولة المسوّق المعتمدة بعد انتهاء مهلة الاسترجاع. */
    case AffiliateCommission = 'affiliate_commission';

    /** عكس عمولة مسوّق (استرجاع كلي/جزئي). */
    case AffiliateCommissionReversed = 'affiliate_commission_reversed';

    /** سحب معتمد (خرج من رصيد المحفظة). */
    case Withdrawal = 'withdrawal';

    /** رفض أو إلغاء سحب: إعادة المبلغ إلى المحفظة (عكس withdrawal). */
    case WithdrawalReversed = 'withdrawal_reversed';

    /** تسوية يدوية من الأدمن (مع سبب إلزامي في note). */
    case Adjustment = 'adjustment';

    /** إيداع تجريبي/تصحيحي على محفظة عميل. */
    case TopUp = 'top_up';
}
