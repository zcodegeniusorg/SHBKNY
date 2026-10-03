<?php

namespace App\Support\Analytics;

/**
 * أنواع أحداث التحليلات ([1.10] — قسم 97).
 *
 * أي إحصائية تُعرض لاحقًا في النظام يجب أن تستند إلى حدث من هذه القائمة فقط
 * (قسم 121 يمنع عرض أرقام لا توجد طريقة موثوقة لقياسها).
 */
enum AnalyticsEventType: string
{
    case ProductView = 'product_view';

    case StoreView = 'store_view';

    case InfluencerView = 'influencer_view';

    case Search = 'search';

    case BannerImpression = 'banner_impression';

    case BannerClick = 'banner_click';

    case AddToCart = 'add_to_cart';

    case RemoveFromCart = 'remove_from_cart';

    case CheckoutStarted = 'checkout_started';

    case Purchase = 'purchase';

    case Refund = 'refund';

    case AffiliateClick = 'affiliate_click';

    case Follow = 'follow';

    case Unfollow = 'unfollow';

    case Favorite = 'favorite';

    case Review = 'review';

    /**
     * @return list<string>
     */
    public static function values(): array
    {
        return array_column(self::cases(), 'value');
    }
}
