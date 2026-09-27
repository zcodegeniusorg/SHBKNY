<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class SetCurrency
{
    public function handle(Request $request, Closure $next): Response
    {
        $currencies = config('api.currencies', []);
        $wanted = strtoupper(trim((string) $request->header('X-Currency')));

        $currency = in_array($wanted, $currencies, true)
            ? $wanted
            : (string) config('api.default_currency', 'EGP');

        $request->attributes->set('currency', $currency);

        return $next($request);
    }
}
