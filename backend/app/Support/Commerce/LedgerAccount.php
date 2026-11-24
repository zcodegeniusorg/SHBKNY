<?php

namespace App\Support\Commerce;

/**
 * حسابات الدفتر المالي.
 *
 * - `customer`: رصيد مشتق من قيود نوعه (محفظة العميل — S1 يهيّئ البنية،
 *   محفظة العملاء الفعلية تُفعّل مع بوابة الدفع في S3).
 * - `store`: رصيد التاجر (معلق → متاح).
 * - `platform`: حصّة المنصة (عمولات + فروقات).
 * - `influencer`: رصيد المسوّق من العمولات.
 */
enum LedgerAccount: string
{
    case Customer = 'customer';

    case Store = 'store';

    case Platform = 'platform';

    case Influencer = 'influencer';
}
