<?php

namespace App\Domain\Stores\Actions;

use App\Models\Store;
use App\Models\User;
use App\Support\Audit\AuditService;
use App\Support\Commerce\StoreStatus;

final class UpdateStoreStatusAction
{
    public function run(Store $store, StoreStatus $status, ?string $note = null): Store
    {
        $before = [
            'status' => $store->status->value,
            'moderation_note' => $store->moderation_note,
        ];

        $store->status = $status;

        if ($note !== null) {
            $store->moderation_note = $note;
        }

        $store->save();

        if ($status === StoreStatus::Active) {
            $store->members()->firstOrCreate(
                ['user_id' => $store->user_id],
                ['role' => 'owner'],
            );

            if (! $store->owner->hasRole(User::ROLE_STORE)) {
                $store->owner->assignRole(User::ROLE_STORE);
            }
        }

        $fresh = $store->refresh();

        AuditService::log('admin.store.status.update', $store, $before, [
            'status' => $fresh->status->value,
            'moderation_note' => $fresh->moderation_note,
        ], 'admin');

        return $fresh;
    }
}
