<?php

namespace App\Domain\Influencers\Policies;

use App\Models\Store;
use App\Models\StoreInfluencer;
use App\Models\User;
use App\Support\Commerce\StoreContext;
use Illuminate\Auth\Access\HandlesAuthorization;

/**
 * صلاحيات curation المشاهير داخل متجر (نطاق 5.1/5.2 — قسم 50) [2.1].
 *
 * **هذه هي الحاجز الذي طلبته صراحةً**: التاجر يقيّم/يميّز/يخفي المشاهير —
 * لكن داخل متجره وحده. الاختبار الجوهري أن يُخف **متجرٌ** مشهورًا فلا
 * يختفي من منصة ولا من أي متجر آخر.
 *
 * دفاع على مستويين:
 * 1. `StorePolicy::manage` — هل هو عضو هذا المتجر أصلًا؟
 * 2. `StoreContext::id()` — هل السياق الحالي هو هذا المتجر نفسه؟
 *    (يمنع تداخل `runFor` في Jobs/Commands)
 */
class StoreInfluencerPolicy
{
    use HandlesAuthorization;

    public function view(User $actor, StoreInfluencer $row): bool
    {
        return $this->withinContext($actor, $row);
    }

    public function update(User $actor, StoreInfluencer $row): bool
    {
        return $this->withinContext($actor, $row);
    }

    public function delete(User $actor, StoreInfluencer $row): bool
    {
        return $this->withinContext($actor, $row);
    }

    /** إضافة مشهور إلى قائمة المتجر — المتجر هو الهدف لا الصف. */
    public function attach(User $actor, Store $store): bool
    {
        return $this->ownsContext($actor, $store);
    }

    /**
     * @param  Store  $store  متجر الهدف من المسار.
     */
    private function ownsContext(User $actor, Store $store): bool
    {
        if (! $actor->can('manage', $store)) {
            return false;
        }

        /* فحص العضوية اجتاز؛ نتحقق الآن أن السياق النشط هو هذا المتجر. */
        return ! StoreContext::has() || StoreContext::id() === $store->id;
    }

    private function withinContext(User $actor, StoreInfluencer $row): bool
    {
        return $this->ownsContext($actor, $row->store);
    }
}
