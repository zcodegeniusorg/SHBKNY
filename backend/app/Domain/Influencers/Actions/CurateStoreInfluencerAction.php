<?php

namespace App\Domain\Influencers\Actions;

use App\Models\Influencer;
use App\Models\Store;
use App\Models\StoreInfluencer;
use App\Models\User;
use App\Support\Api\ApiException;
use App\Support\Api\ErrorCode;
use App\Support\Audit\AuditService;
use Illuminate\Support\Facades\DB;

/**
 * curation المشاهير **داخل متجر واحد** (التاجر) — قسم 50/5 [2.1].
 *
 * **الفصل عن المنصة مضمون بالبناء**: هذا يعمل على `store_influencers` فقط،
 * ولا يلمس `influencers.is_hidden/is_featured/platform_rank`. فإخفاء مشهور
 * هنا يُخفيه من هذا المتجر فقط ويظل ظاهرًا للمنصة ولغيره من المتاجر.
 *
 * `attach` (إضافة) منفصل عن `curate` (تعديل) لأن الإضافة تحتاج فحص أن
 * المشهور مرئي ومTyping أصيل، بينما التعديل يخص صفًا انتمى للمتجر بالفعل.
 */
final class CurateStoreInfluencerAction
{
    /** إضافة مشهور إلى قائمة المتجر (مع إنشاء الصف إن لم يوجد). */
    public function attach(Store $store, Influencer $influencer, ?User $actor = null): StoreInfluencer
    {
        /* لا يُضاف مخفي أو غير نشط — المتجر يحتاج من يُعرض فعلًا. */
        if (! $influencer->isVisible()) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'لا يمكن إضافة مشهور غير مرئي.');
        }

        return DB::transaction(function () use ($store, $influencer, $actor): StoreInfluencer {
            $row = StoreInfluencer::query()->firstOrCreate(
                ['store_id' => $store->id, 'influencer_id' => $influencer->id],
                ['added_by_user_id' => $actor?->id],
            );

            AuditService::log('store.influencer_attached', $row, [], [
                'store_id' => $store->id,
                'influencer_id' => $influencer->id,
            ], 'influencers');

            return $row->refresh();
        });
    }

    /**
     * تعديل قرارات التاجر على مشهور داخل متجره.
     *
     * @param  array<string, mixed>  $data
     */
    public function curate(StoreInfluencer $row, array $data): StoreInfluencer
    {
        if (array_key_exists('is_featured', $data) && $data['is_featured'] === true) {
            $this->assertFeaturedWithinStoreCap($row);
        }

        $fields = ['is_hidden', 'is_featured', 'rank', 'note'];
        $update = array_intersect_key($data, array_flip($fields));

        foreach ($update as $key => $value) {
            $update[$key] = in_array($key, ['is_hidden', 'is_featured'], true) ? (bool) $value : $value;
        }

        if ($update !== []) {
            $row->update($update);
        }

        AuditService::log('store.influencer_curated', $row, [], $update, 'influencers');

        return $row->refresh();
    }

    public function detach(StoreInfluencer $row): void
    {
        $payload = ['store_id' => $row->store_id, 'influencer_id' => $row->influencer_id];

        $row->delete();

        AuditService::log('store.influencer_detached', $row, $payload, [], 'influencers');
    }

    private function assertFeaturedWithinStoreCap(StoreInfluencer $row): void
    {
        $cap = (int) config('influencers.display.max_featured_per_store', 8);

        $current = StoreInfluencer::query()
            ->where('store_id', $row->store_id)
            ->where('is_featured', true)
            ->count();

        if ($row->is_featured || $current < $cap) {
            return;
        }

        throw new ApiException(
            ErrorCode::VALIDATION_ERROR,
            "بلغ الحد الأقصى للتمييز في هذا المتجر ({$cap}). ألغِ تمييز مشهور آخر أولًا.",
        );
    }
}
