<?php

namespace App\Support\Influencers;

use App\Models\Influencer;
use App\Support\Api\ApiException;
use App\Support\Api\ErrorCode;
use App\Support\Audit\AuditService;
use Illuminate\Database\Eloquent\Model;

/**
 * آلة حالات ملف المشهور (قسم 43/48) [2.8].
 *
 * كل انتقال يُسجَّل في `influencer_status_history` (append-only) + Audit،
 * بنفس نمط `OrderStatusMachine`.
 *
 * **فصل مقصود بين الحالتين:**
 * - `status`         → دورة حياة الطلب/التوثيق (يملكها صاحب الملف + الأدمن).
 * - `is_hidden`      → curation العرض: يخفيه الأدمن من المنصة، أو التاجر داخل
 *                      متجره فقط (عبر `store_influencers`). لا علاقة له بالدورة.
 *
 * لأن الإخفاء **ليس** حالة في `status`:-profile مخفي ما زال `active`، فيعود
 * للظهور بضغطة واحدة دون إعادة مراجعة. تعليق المخالفة فقط هو `suspended`.
 */
final class InfluencerStateMachine
{
    /** @var array<string, list<string>> */
    private const array TRANSITIONS = [
        InfluencerStatus::Draft->value => [
            InfluencerStatus::PendingReview->value,
            InfluencerStatus::Active->value,
        ],
        InfluencerStatus::PendingReview->value => [
            InfluencerStatus::Active->value,
            InfluencerStatus::Rejected->value,
        ],
        InfluencerStatus::Active->value => [
            InfluencerStatus::Suspended->value,
            InfluencerStatus::PendingReview->value,
        ],
        InfluencerStatus::Rejected->value => [
            InfluencerStatus::PendingReview->value,
            InfluencerStatus::Suspended->value,
        ],
        InfluencerStatus::Suspended->value => [
            InfluencerStatus::PendingReview->value,
        ],
    ];

    public static function canTransition(InfluencerStatus $to, Model $entity): bool
    {
        $from = $entity->status;

        if (! $from instanceof InfluencerStatus) {
            return false;
        }

        return in_array($to->value, self::TRANSITIONS[$from->value] ?? [], true);
    }

    public static function assertCanTransition(InfluencerStatus $to, Model $entity): void
    {
        if (! self::canTransition($to, $entity)) {
            $from = $entity->status instanceof InfluencerStatus ? $entity->status->value : 'unknown';

            throw new ApiException(
                ErrorCode::CONFLICT,
                "Cannot transition this influencer from \"{$from}\" to \"{$to->value}\".",
            );
        }
    }

    /**
     * تنفيذ الانتقال + سجل الحالات + Audit [2.8].
     */
    public static function transition(
        Influencer $influencer,
        InfluencerStatus $to,
        ?string $note = null,
        ?Model $actor = null,
    ): void {
        self::assertCanTransition($to, $influencer);

        $from = $influencer->status;

        $updates = ['status' => $to];

        /*
         * الاعتماد يثبّت تاريخ الانضمام مرّة واحدة — لا يُعاد ضبطه عند إعادة التفعيل.
         */
        if ($to === InfluencerStatus::Active && $influencer->joined_at === null) {
            $updates['joined_at'] = now();
        }

        /* الإيقاف يخفي الملف من كل الظهور حتى لو كان مميّزًا [5]. */
        if ($to === InfluencerStatus::Suspended) {
            $updates['is_hidden'] = true;
        }

        $influencer->update($updates);

        $actor ??= auth()->user();

        $influencer->statusHistory()->create([
            'from_status' => $from->value,
            'to_status' => $to->value,
            'actor_type' => $actor?->getMorphClass(),
            'actor_id' => $actor?->getKey(),
            'note' => $note,
        ]);

        AuditService::log(
            'influencer.status_changed',
            $influencer,
            ['status' => $from->value],
            ['status' => $to->value],
            'influencers',
        );
    }
}
