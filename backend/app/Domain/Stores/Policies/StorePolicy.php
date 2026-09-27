<?php

namespace App\Domain\Stores\Policies;

use App\Models\Store;
use App\Models\User;
use Illuminate\Auth\Access\HandlesAuthorization;

class StorePolicy
{
    use HandlesAuthorization;

    public function view(User $actor, Store $store): bool
    {
        return $store->isMember($actor);
    }

    public function update(User $actor, Store $store): bool
    {
        return $store->isOwner($actor) || $store->isStaff($actor);
    }

    /** صلاحية كاملة (crud منشئ/محدّث/أرشيف) — owner أو staff. */
    public function manage(User $actor, Store $store): bool
    {
        return $store->isMember($actor);
    }

    /** أرشيف (soft delete) — owner فقط. */
    public function delete(User $actor, Store $store): bool
    {
        return $store->isOwner($actor);
    }
}
