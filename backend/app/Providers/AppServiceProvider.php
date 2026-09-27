<?php

namespace App\Providers;

use App\Domain\Checkout\Policies\OrderPolicy;
use App\Domain\Checkout\Policies\SubOrderPolicy;
use App\Domain\Products\Policies\ProductPolicy;
use App\Domain\Stores\Policies\StorePolicy;
use App\Domain\Users\Models\UserAddress;
use App\Domain\Users\Policies\ProfilePolicy;
use App\Domain\Users\Policies\UserAddressPolicy;
use App\Models\Order;
use App\Models\Product;
use App\Models\Store;
use App\Models\SubOrder;
use App\Models\User;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Gate::policy(User::class, ProfilePolicy::class);
        Gate::policy(UserAddress::class, UserAddressPolicy::class);
        Gate::policy(Store::class, StorePolicy::class);
        Gate::policy(Product::class, ProductPolicy::class);
        Gate::policy(Order::class, OrderPolicy::class);
        Gate::policy(SubOrder::class, SubOrderPolicy::class);
    }
}
