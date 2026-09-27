<?php

namespace App\Domain\Users\Policies;

use App\Models\User;
use Illuminate\Auth\Access\HandlesAuthorization;

class ProfilePolicy
{
    use HandlesAuthorization;

    public function view(User $actor, User $profile): bool
    {
        return $actor->id === $profile->id;
    }

    public function update(User $actor, User $profile): bool
    {
        return $actor->id === $profile->id;
    }

    public function delete(User $actor, User $profile): bool
    {
        return $actor->id === $profile->id;
    }
}
