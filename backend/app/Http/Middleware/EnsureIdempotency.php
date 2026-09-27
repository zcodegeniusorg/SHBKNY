<?php

namespace App\Http\Middleware;

use App\Support\Api\ApiException;
use App\Support\Api\ErrorCode;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Symfony\Component\HttpFoundation\Response;

/**
 * Idempotency [2.5.1].
 *
 * اختياري افتراضيًا؛ معرَّض كـ `idempotency:required` للمسارات الحاسمة (إنشاء الطلب).
 * عند التكرار بنفس الـ Key يُعاد الاستجابة المخزّنة؛ وإن تغيّر المحتوى = CONFLICT (409).
 */
class EnsureIdempotency
{
    public function handle(Request $request, Closure $next, string $mode = 'optional'): Response
    {
        if (! in_array($request->method(), ['POST', 'PUT', 'PATCH', 'DELETE'], true)) {
            return $next($request);
        }

        $key = $request->header('Idempotency-Key');
        $required = $mode === 'required';

        if ($key === null || $key === '') {
            if ($required) {
                throw new ApiException(
                    ErrorCode::VALIDATION_ERROR,
                    'The Idempotency-Key header is required for this request.',
                    ['header' => ['The Idempotency-Key header must be provided.']],
                );
            }

            return $next($request);
        }

        if (! $this->isValidKey($key)) {
            throw new ApiException(
                ErrorCode::VALIDATION_ERROR,
                'The Idempotency-Key header is invalid.',
                ['header' => ['The Idempotency-Key header must be 8–128 characters of A-Z a-z 0-9 . _ ~ -']],
            );
        }

        $cacheKey = $this->makeCacheKey($request, $key);
        $bodyHash = sha1($request->getContent());
        $cached = Cache::get($cacheKey);

        if ($cached !== null) {
            if (isset($cached['hash']) && $cached['hash'] !== $bodyHash) {
                throw new ApiException(
                    ErrorCode::CONFLICT,
                    'This Idempotency-Key was already used with a different request payload.',
                    ['idempotency_key' => ['The Idempotency-Key cannot be reused with a different payload.']],
                );
            }

            return response()->json($cached['body'], $cached['status']);
        }

        $response = $next($request);

        if ($response->isSuccessful()) {
            Cache::put($cacheKey, [
                'status' => $response->getStatusCode(),
                'body' => json_decode((string) $response->getContent(), true),
                'hash' => $bodyHash,
            ], (int) config('api.idempotency.ttl_seconds', 86400));
        }

        return $response;
    }

    private function isValidKey(string $key): bool
    {
        return preg_match('/^[A-Za-z0-9._~-]{8,128}$/', $key) === 1;
    }

    private function makeCacheKey(Request $request, string $key): string
    {
        $userId = $request->user()?->getKey() ?? 'guest';

        return 'idempotency:'.sha1($request->method().'|'.$request->fullUrl().'|'.$userId.'|'.$key);
    }
}
