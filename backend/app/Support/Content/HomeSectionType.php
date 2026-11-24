<?php

namespace App\Support\Content;

/**
 * أنواع أقسام الصفحة الرئيسية الديناميكية ([1.9] — قسم 6).
 *
 * كل قيمة تُترجم في الواجهة إلى قالب عرض خاص بها؛ أقسام البنرات تُضاف لاحقًا
 * في نطاقات إدارة الإعلانات (6.x).
 */
enum HomeSectionType: string
{
    case Categories = 'categories';

    case FeaturedStores = 'featured_stores';

    case PopularProducts = 'popular_products';

    case NewProducts = 'new_products';

    case BestSellers = 'best_sellers';

    case Recommended = 'recommended';

    case Offers = 'offers';

    case Features = 'features';

    /**
     * صفحة الخدمات العامة: عناصر مخصصة (custom) يعرضها `/services`.
     */
    case Services = 'services';

    /**
     * الأقسام التلقائية بالكامل: تُملأ من الخوارزمية وتتجاهل أي عناصر يدوية.
     *
     * القرار: العروض والأحدث والرائج والأكثر مبيعًا تلقائية، فاختيار الأدمن
     * لمنتج واحد لا يقفل القسم كله على محتوى يدوي. «مختاراتك» تبقى يدوية حتى
     * وجود نظام تقييم (Ratings).
     *
     * @var list<HomeSectionType>
     */
    private const array AUTOMATIC = [
        self::Offers,
        self::NewProducts,
        self::PopularProducts,
        self::BestSellers,
    ];

    public static function isAutomatic(string $value): bool
    {
        return in_array($value, array_map(fn (self $type): string => $type->value, self::AUTOMATIC), true);
    }

    /**
     * @return list<string>
     */
    public static function values(): array
    {
        return array_column(self::cases(), 'value');
    }
}
