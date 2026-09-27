<?php

namespace App\Domain\Stores\Actions;

use App\Models\Store;
use App\Support\Audit\AuditService;

/**
 * تحديث ملف المتجر (كسلة قيم موثقة). تغيير slug يُسجَّل في store_slugs_history
 * تلقائيًا عبر booted في Store.
 */
final class UpdateStoreAction
{
    /**
     * @param  array<string, mixed>  $data  بيانات قسم 12 (validated).
     * @param  array<int, int>|null  $categoryIds  null = لا تلمس؛ [] = تفريغ.
     */
    public function run(Store $store, array $data, ?array $categoryIds = null): Store
    {
        $before = [
            'name' => $store->name,
            'slug' => $store->slug,
        ];

        $store->update($data);

        if ($categoryIds !== null) {
            $store->categories()->sync($categoryIds);
        }

        $fresh = $store->refresh();

        AuditService::log('store.profile.update', $fresh, $before, $data, 'store');

        return $fresh;
    }
}
