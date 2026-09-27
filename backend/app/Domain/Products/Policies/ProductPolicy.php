<?php

namespace App\Domain\Products\Policies;

use App\Models\Product;
use App\Models\User;
use Illuminate\Auth\Access\HandlesAuthorization;

class ProductPolicy
{
    use HandlesAuthorization;

    public function create(User $actor): bool
    {
        return $actor->store()->exists();
    }

    public function view(User $actor, Product $product): bool
    {
        return $product->store->user_id === $actor->id;
    }

    public function update(User $actor, Product $product): bool
    {
        return $product->store->user_id === $actor->id;
    }

    public function delete(User $actor, Product $product): bool
    {
        return $product->store->user_id === $actor->id;
    }
}
