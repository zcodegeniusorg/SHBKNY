<?php

namespace App\Domain\Products\Actions;

use App\Models\Product;
use App\Models\ProductVariant;
use App\Support\Audit\AuditService;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

/**
 * تعديل مخزون منتج/تركيبة بقيمة مطلقة لا سالبة [2.2.3] داخل transaction [2.2.5].
 *
 * ملاحظة بنية إلزامية [2.2.4]: عند إنقاص المخزون وقت تأكيد الطلب (نطاق 3.2) يجب
 * استخدام `lockForUpdate` على الصف — هذا الـ Action هو تعديل تاجر مباشر فقط،
 * ويُشغَّل داخل transaction لكنه لا يملك تحديثات توسعية قابلة للتطابق.
 */
final class ChangeStockAction
{
    public function run(Product|ProductVariant $subject, int $newStock, ?string $ref = null): Product|ProductVariant
    {
        if ($newStock < 0) {
            throw ValidationException::withMessages(['stock' => 'لا يمكن أن يكون المخزون سالبًا.']);
        }

        $before = ['stock' => (int) $subject->stock];

        return DB::transaction(function () use ($subject, $newStock, $ref, $before): Product|ProductVariant {
            $subject->update(['stock' => $newStock]);

            AuditService::log(
                $subject instanceof ProductVariant
                    ? 'store.product.variant.stock.update'
                    : 'store.product.stock.update',
                $subject,
                $before,
                ['stock' => $newStock],
                $ref,
            );

            return $subject->refresh();
        });
    }
}
