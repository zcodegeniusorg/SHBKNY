<?php

namespace App\Domain\Checkout\Policies;

use App\Models\SubOrder;
use App\Models\User;
use Illuminate\Auth\Access\HandlesAuthorization;

class SubOrderPolicy
{
    use HandlesAuthorization;

    /**
     * يدير التاجر طلبات متجره فقط: المالك أو أفراد الستاف.
     */
    public function manage(User $actor, SubOrder $subOrder): bool
    {
        return $subOrder->store !== null
            && ($subOrder->store->isOwner($actor) || $subOrder->store->isStaff($actor));
    }
}
