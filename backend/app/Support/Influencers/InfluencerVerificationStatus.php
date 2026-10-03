<?php

namespace App\Support\Influencers;

/**
 * حالة توثيق المشهور (قسم 48).
 *
 * التوثيق **لا يُشترى**؛ يبدأ `unverified` ويُرفع بالنشاط والأداء الفعلي
 * (لاحقًا في النطاق 7) أو يدويًا من الأدمن لحساب رسمي مميز.
 *
 * **مؤجّل بقرار:** البيانات البنكية ليست جزءًا من 5.1 — تظهر أول مرة
 * عند الاستحقاق والتسوية (نطاق 5.5)، ولا تُخزَّن في هذا الجدول إطلاقًا.
 */
enum InfluencerVerificationStatus: string
{
    case Unverified = 'unverified';
    case Pending = 'pending';
    case Verified = 'verified';
    case Rejected = 'rejected';

    /** التوثيق ظاهر في الملف العام [44]. */
    public function isVerified(): bool
    {
        return $this === self::Verified;
    }

    /** @return list<string> */
    public static function values(): array
    {
        return array_map(static fn (self $case): string => $case->value, self::cases());
    }
}
