<?php

namespace App\Providers;

use App\Domain\Checkout\Policies\OrderPolicy;
use App\Domain\Checkout\Policies\SubOrderPolicy;
use App\Domain\Influencers\Policies\InfluencerPolicy;
use App\Domain\Influencers\Policies\StoreInfluencerPolicy;
use App\Domain\Payments\Gateways\SimulatedGateway;
use App\Domain\Products\Policies\ProductPolicy;
use App\Domain\Stores\Policies\StorePolicy;
use App\Domain\Users\Models\UserAddress;
use App\Domain\Users\Policies\ProfilePolicy;
use App\Domain\Users\Policies\UserAddressPolicy;
use App\Models\Influencer;
use App\Models\Order;
use App\Models\Product;
use App\Models\Store;
use App\Models\StoreInfluencer;
use App\Models\SubOrder;
use App\Models\User;
use App\Support\Commerce\PaymentGateway;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        /*
         * S3 — ربط بوابة الدفع الافتراضية. لاحقًا: مصنع يقرِى على
         * `config(payments.default)` (simulated | stripe | ...).
         */
        $this->app->bind(PaymentGateway::class, function ($app) {
            return match ($app['config']->get('payments.default')) {
                default => new SimulatedGateway,
            };
        });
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

        /*
         * نطاق 5.1: لا بديل عن التسجيل اليدوي — لا يوجد auto-discovery في
         * Laravel 13، ف.policy غير مُسجَّلة تُسقط كل `authorize()` بخطأ 500
         * لا 403 [2.1].
         */
        Gate::policy(Influencer::class, InfluencerPolicy::class);
        Gate::policy(StoreInfluencer::class, StoreInfluencerPolicy::class);
    }
}
