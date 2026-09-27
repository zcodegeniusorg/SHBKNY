<?php

namespace App\Domain\Stores\Actions;

use App\Models\Store;
use App\Support\Audit\AuditService;

/**
 * أرشيف المتجر (soft delete) — دورة حياة [2.2]. لا حذف فعلي.
 */
final class DeleteStoreAction
{
    public function run(Store $store): Store
    {
        $before = [
            'name' => $store->name,
            'slug' => $store->slug,
            'status' => $store->status->value,
        ];

        $store->delete();

        AuditService::log('store.archive', $store, $before, [], 'store');

        return $store;
    }
}
