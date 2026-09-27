<?php

namespace App\Domain\Stores\Actions;

use App\Models\Store;
use App\Models\User;
use App\Support\Audit\AuditService;
use App\Support\Commerce\StoreStatus;

/**
 * إنشاء متجر (طلب يعتمد عليه الأدمن) — تاجر واحد = متجر واحد (فرضه Form Request).
 */
final class CreateStoreAction
{
    /**
     * @param  array<string, mixed>  $data  بيانات قسم 12 (validated).
     * @param  array<int, int>  $categoryIds
     */
    public function run(User $user, array $data, array $categoryIds = []): Store
    {
        $store = Store::create([
            ...$data,
            'user_id' => $user->id,
            'status' => StoreStatus::Pending,
        ]);

        if ($categoryIds !== []) {
            $store->categories()->sync($categoryIds);
        }

        AuditService::log('store.application.submit', $store, [], [
            'name' => $store->name,
            'slug' => $store->slug,
        ], 'store');

        return $store;
    }
}
