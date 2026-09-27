<?php

namespace App\Support\Commerce;

/**
 * سياق المتجر الفعلي لطلب/مهمة معيّنة — يُستخدم من StoreScope للعزل التلقائي.
 *
 * وسيطة مسار `{store}` تحددها (middleware) لكل طلب تاجر؛ وCommand/Job يلفها بـ runFor.
 * لا تُطبق أي فلترة عندما يكون السياق null (العلن/الأدمن مسارات بلا متجر).
 */
final class StoreContext
{
    private static ?int $storeId = null;

    public static function set(?int $storeId): void
    {
        self::$storeId = $storeId;
    }

    public static function id(): ?int
    {
        return self::$storeId;
    }

    public static function has(): bool
    {
        return self::$storeId !== null;
    }

    public static function clear(): void
    {
        self::$storeId = null;
    }

    /**
     * تنفيذ callback داخل سياق متجر ثم إعادة السياق السابق (للــ Jobs/Commands/اختبارات).
     */
    public static function runFor(?int $storeId, callable $callback): mixed
    {
        $previous = self::$storeId;
        self::$storeId = $storeId;

        try {
            return $callback();
        } finally {
            self::$storeId = $previous;
        }
    }
}
