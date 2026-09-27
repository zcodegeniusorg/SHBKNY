<?php

namespace App\Support\Content;

/**
 * أنواع عناصر قسم الصفحة الرئيسية ([1.9]).
 *
 * - product: منتج محدد يرتبط بجدول products عبر entity_id.
 * - store: متجر محدد يرتبط بجدول stores عبر entity_id.
 * - category: تصنيف محدد يرتبط بجدول categories عبر entity_id.
 * - custom: محتوى حر (content) يُستخدم لأقسام المزايا قبل نضوج إدارة البنرات (6.x).
 */
enum HomeSectionItemType: string
{
    case Product = 'product';

    case Store = 'store';

    case Category = 'category';

    case Custom = 'custom';

    /**
     * @return list<string>
     */
    public static function values(): array
    {
        return array_column(self::cases(), 'value');
    }
}
