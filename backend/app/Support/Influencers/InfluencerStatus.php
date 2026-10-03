<?php

namespace App\Support\Influencers;

/**
 * حالة ملف المشهور (قسم 43/48) [2.8].
 *
 * - `draft`        — أنشأه صاحبه (أو الأدمن) ولم يكمّل بعد.
 * - `pending_review` — بانتظار مراجعة الأدمن.
 * - `active`       — ظاهر في السوق ويستقبل دعوات.
 * - `rejected`     — رُفض الطلب (يمكن إعادة التقديم).
 * - `suspended`    — أوقفه الأدمن (مخالفة/احتيال) — يختفي من كل شيء.
 *
 * الانتقالات محكومة بـ`InfluencerStateMachine` فقط.
 */
enum InfluencerStatus: string
{
    case Draft = 'draft';
    case PendingReview = 'pending_review';
    case Active = 'active';
    case Rejected = 'rejected';
    case Suspended = 'suspended';

    /** الملف ظاهر في السوق ول 페이지 العامة. */
    public function isVisible(): bool
    {
        return $this === self::Active;
    }

    /** حالة نهائية: لا قبول ولا رفض قادم — تحتاج مراجعة يدوية. */
    public function isFinal(): bool
    {
        return in_array($this, [self::Rejected, self::Suspended], true);
    }

    /** @return list<string> */
    public static function values(): array
    {
        return array_map(static fn (self $case): string => $case->value, self::cases());
    }
}
