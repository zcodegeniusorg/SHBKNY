<?php

namespace App\Support\Api;

enum ErrorCode: string
{
    case VALIDATION_ERROR = 'validation_error';

    case UNAUTHENTICATED = 'unauthenticated';

    case FORBIDDEN = 'forbidden';

    case NOT_FOUND = 'not_found';

    case METHOD_NOT_ALLOWED = 'method_not_allowed';

    case RATE_LIMITED = 'rate_limited';

    case INSUFFICIENT_STOCK = 'insufficient_stock';

    case PAYMENT_FAILED = 'payment_failed';

    case CONFLICT = 'conflict';

    case INTERNAL_ERROR = 'internal_error';

    case SERVICE_UNAVAILABLE = 'service_unavailable';

    public function status(): int
    {
        return match ($this) {
            self::VALIDATION_ERROR => 422,
            self::UNAUTHENTICATED => 401,
            self::FORBIDDEN => 403,
            self::NOT_FOUND => 404,
            self::METHOD_NOT_ALLOWED => 405,
            self::RATE_LIMITED => 429,
            self::INSUFFICIENT_STOCK => 409,
            self::PAYMENT_FAILED => 402,
            self::CONFLICT => 409,
            self::INTERNAL_ERROR => 500,
            self::SERVICE_UNAVAILABLE => 503,
        };
    }
}
