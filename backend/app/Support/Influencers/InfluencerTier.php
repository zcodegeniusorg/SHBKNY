<?php

namespace App\Support\Influencers;

/**
 * مستوى المشهور (قسم 49) — `new` → `active` → `pro` → `elite`.
 *
 * **لا يُشترى ولا يُعدَّل يدويًا** [48]: يُشتق من الأداء الحقيقي
 * (Influencer Score + المبيعات الصالحة + الالتزام) في النطاق 7.
 * الأدمن يستطيع الترقيع اليدوي كاستثناء موثّق فقط (حساب رسمي مميز).
 */
enum InfluencerTier: string
{
    case New = 'new';
    case Active = 'active';
    case Pro = 'pro';
    case Elite = 'elite';

    /** ترتيب تصاعدي للتسلسل — يُستخدم في الفرز والترقية. */
    public function weight(): int
    {
        return match ($this) {
            self::New => 0,
            self::Active => 1,
            self::Pro => 2,
            self::Elite => 3,
        };
    }

    public function canUpgradeTo(self $tier): bool
    {
        return $tier->weight() > $this->weight();
    }

    /** @return list<string> */
    public static function values(): array
    {
        return array_map(static fn (self $case): string => $case->value, self::cases());
    }
}
