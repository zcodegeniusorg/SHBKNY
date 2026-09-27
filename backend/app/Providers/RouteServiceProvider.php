<?php

namespace App\Providers;

use App\Models\Setting;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;

class RouteServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        $this->configureRateLimiting();
    }

    protected function configureRateLimiting(): void
    {
        RateLimiter::for('auth', function (Request $request) {
            return Limit::perMinute($this->perMinute('rate_limits.auth.per_minute', config('rate_limits.auth.per_minute')))
                ->by($request->user()?->id ?: $request->ip());
        });

        RateLimiter::for('otp', function (Request $request) {
            return Limit::perMinute($this->perMinute('rate_limits.otp.per_minute', config('rate_limits.otp.per_minute')))
                ->by($request->user()?->id ?: $request->ip());
        });

        RateLimiter::for('public', function (Request $request) {
            return Limit::perMinute($this->perMinute('rate_limits.public.per_minute', config('rate_limits.public.per_minute')))
                ->by($request->user()?->id ?: $request->ip());
        });

        RateLimiter::for('search', function (Request $request) {
            return Limit::perMinute($this->perMinute('rate_limits.search.per_minute', config('rate_limits.search.per_minute')))
                ->by($request->user()?->id ?: $request->ip());
        });

        RateLimiter::for('analytics', function (Request $request) {
            return Limit::perMinute($this->perMinute('rate_limits.analytics.per_minute', config('rate_limits.analytics.per_minute')))
                ->by($request->user()?->id ?: $request->ip());
        });

        RateLimiter::for('store:low', fn (Request $request) => $this->storeLimit('low', $request));
        RateLimiter::for('store:medium', fn (Request $request) => $this->storeLimit('medium', $request));
        RateLimiter::for('store:high', fn (Request $request) => $this->storeLimit('high', $request));
    }

    protected function storeLimit(string $level, Request $request): Limit
    {
        $storeId = $request->user()?->store?->id
            ?: $request->route('store')
            ?: $request->ip();

        return Limit::perMinute($this->perMinute("rate_limits.store.$level.per_minute", config("rate_limits.store.$level.per_minute")))
            ->by('store:'.$storeId);
    }

    /**
     * حد الـ Rate Limit من `settings` (قابل للإدارة عبر لوحة الأدمن) مع الرجوع للـ config/env.
     */
    protected function perMinute(string $key, mixed $fallback): int
    {
        return max(1, (int) Setting::get($key, (int) $fallback));
    }
}
