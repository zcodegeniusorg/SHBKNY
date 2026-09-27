<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class SetLocale
{
    public function handle(Request $request, Closure $next): Response
    {
        $locales = config('api.locales', []);
        $default = (string) config('api.default_locale', config('app.locale', 'en'));

        $wanted = $request->header('X-Locale');

        if (! is_string($wanted) || ! in_array($wanted, $locales, true)) {
            $wanted = $this->preferredLanguage($request, $locales);
        }

        $locale = is_string($wanted) && in_array($wanted, $locales, true) ? $wanted : $default;

        app()->setLocale($locale);
        $request->attributes->set('locale', $locale);

        return $next($request);
    }

    /**
     * اللغة المطلوبة من Accept-Language (المقطع الأول فقط، بلا Q-weights أو مناطق).
     * بدون هيدر -> null -> الافتراضي.
     */
    private function preferredLanguage(Request $request, array $locales): ?string
    {
        $header = $request->header('Accept-Language');

        if (! is_string($header) || $header === '') {
            return null;
        }

        $first = explode(',', $header)[0];

        return strtolower(trim(explode(';', $first)[0]));
    }
}
