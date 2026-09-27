<?php

namespace App\Domain\Checkout\Policies;

use App\Models\Order;
use App\Models\User;
use Illuminate\Auth\Access\HandlesAuthorization;

class OrderPolicy
{
    use HandlesAuthorization;

    public function view(User $actor, Order $order): bool
    {
        return $actor->id === $order->user_id;
    }

    public function cancel(User $actor, Order $order): bool
    {
        return $actor->id === $order->user_id;
    }

    public function complete(User $actor, Order $order): bool
    {
        return $actor->id === $order->user_id;
    }

    public function dispute(User $actor, Order $order): bool
    {
        return $actor->id === $order->user_id;
    }
}
