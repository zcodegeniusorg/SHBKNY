<?php

namespace App\Support\Api;

use RuntimeException;
use Throwable;

class ApiException extends RuntimeException
{
    public function __construct(
        public readonly ErrorCode $error,
        string $message,
        public readonly array $details = [],
        ?int $status = null,
        ?Throwable $previous = null,
    ) {
        parent::__construct($message, $status ?? $error->status(), $previous);
    }

    /**
     * @return array<string, mixed> تفاصيل إضافية تظهر داخل كائن الخطأ (مثل أخطاء الحقول).
     */
    public function details(): array
    {
        return $this->details;
    }
}
