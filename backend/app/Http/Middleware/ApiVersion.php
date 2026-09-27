<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class ApiVersion
{
    public function handle(Request $request, Closure $next): Response
    {
        $requested = $request->header('X-Api-Version', (string) config('api.version', 'v1'));

        $request->attributes->set('api_version', $requested);

        return $next($request);
    }
}
