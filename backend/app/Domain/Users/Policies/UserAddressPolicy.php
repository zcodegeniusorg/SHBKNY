<?php

namespace App\Domain\Users\Policies;

use App\Domain\Users\Models\UserAddress;
use App\Models\User;
use Illuminate\Auth\Access\HandlesAuthorization;

class UserAddressPolicy
{
    use HandlesAuthorization;

    public function view(User $actor, UserAddress $address): bool
    {
        return $actor->id === $address->user_id;
    }

    public function create(User $actor): bool
    {
        return true;
    }

    public function update(User $actor, UserAddress $address): bool
    {
        return $actor->id === $address->user_id;
    }

    public function delete(User $actor, UserAddress $address): bool
    {
        return $actor->id === $address->user_id;
    }
}
