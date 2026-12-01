<?php

namespace App\Domain\Stores\Services;

use App\Domain\Finance\Services\LedgerService;
use App\Domain\Stores\Actions\DeleteStoreAction;
use App\Models\Store;
use App\Models\SubOrder;
use App\Models\User;
use App\Support\Api\ApiException;
use App\Support\Api\ErrorCode;
use App\Support\Audit\AuditService;
use App\Support\Commerce\LedgerAccount;
use App\Support\Commerce\OrderStatus;
use App\Support\Commerce\StoreStatus;
use App\Support\Notifications\NotificationService;
use Illuminate\Support\Facades\DB;

/**
 * إجراءات الأدمن الكاملة على المتجر: رفض بسبب، حذف (أرشفة) بحماية،
 * ونقل الملكية. تعديل بيانات المتجر نفسها يمرّ بـ UpdateStoreAction.
 */
final class AdminStoreManagementService
{
    public function reject(Store $store, User $actor, string $reason): Store
    {
        $before = ['status' => $store->status->value, 'moderation_note' => $store->moderation_note];

        $store->status = StoreStatus::Rejected;
        $store->moderation_note = $reason;
        $store->save();

        AuditService::log('admin.store.reject', $store, $before, [
            'status' => StoreStatus::Rejected->value,
            'moderation_note' => $reason,
        ], 'admin', $actor);

        if ($store->owner !== null) {
            NotificationService::send(
                $store->owner,
                'store.rejected',
                'تم رفض طلب متجرك',
                $reason,
                ['store_id' => $store->id],
            );
        }

        return $store->refresh();
    }

    /**
     * أرشفة المتجر (soft delete). مرفوضة إن كان فيه طلبات غير منتهية
     * أو رصيد غير صفري، حتى لا تضيع أموال أو طلبات معلّقة.
     */
    public function delete(Store $store, User $actor): void
    {
        $finalStatuses = [
            OrderStatus::Completed->value,
            OrderStatus::Cancelled->value,
            OrderStatus::Refunded->value,
        ];

        $openOrders = SubOrder::query()
            ->where('store_id', $store->id)
            ->whereNotIn('status', $finalStatuses)
            ->count();

        if ($openOrders > 0) {
            throw new ApiException(
                ErrorCode::CONFLICT,
                "لا يمكن حذف المتجر: يوجد {$openOrders} طلب غير منتهٍ.",
                ['open_orders' => $openOrders],
            );
        }

        $balance = LedgerService::balance(LedgerAccount::Store, $store);
        if ($balance !== 0) {
            throw new ApiException(
                ErrorCode::CONFLICT,
                'لا يمكن حذف المتجر: رصيده المالي غير صفري. سوِّ الرصيد أو اسحبه أولًا.',
                ['balance_minor' => $balance],
            );
        }

        app(DeleteStoreAction::class)->run($store);

        AuditService::log('admin.store.delete', $store, [], ['deleted' => true], 'admin', $actor);
    }

    /**
     * نقل ملكية المتجر لمستخدم آخر. المالك الجديد يجب ألا يملك متجرًا
     * (user_id فريد في جدول المتاجر).
     */
    public function changeOwner(Store $store, User $actor, User $newOwner): Store
    {
        if ($newOwner->id === $store->user_id) {
            return $store;
        }

        if (! $newOwner->is_active || $newOwner->anonymized_at !== null) {
            throw new ApiException(ErrorCode::CONFLICT, 'المستخدم الجديد غير نشط.');
        }

        $alreadyOwns = Store::withTrashed()->where('user_id', $newOwner->id)->exists();
        if ($alreadyOwns) {
            throw new ApiException(ErrorCode::CONFLICT, 'المستخدم الجديد يملك متجرًا بالفعل.');
        }

        $oldOwner = $store->owner;
        $before = ['user_id' => $store->user_id];

        DB::transaction(function () use ($store, $newOwner, $oldOwner): void {
            $store->user_id = $newOwner->id;
            $store->save();

            if ($oldOwner !== null) {
                $store->members()->where('user_id', $oldOwner->id)->where('role', 'owner')->delete();
            }

            $store->members()->firstOrCreate(['user_id' => $newOwner->id], ['role' => 'owner']);

            if (! $newOwner->hasRole(User::ROLE_STORE)) {
                $newOwner->assignRole(User::ROLE_STORE);
            }

            if ($oldOwner !== null && ! Store::query()->where('user_id', $oldOwner->id)->exists()
                && $oldOwner->hasRole(User::ROLE_STORE)) {
                $oldOwner->removeRole(User::ROLE_STORE);
            }
        });

        AuditService::log('admin.store.change_owner', $store, $before, ['user_id' => $newOwner->id], 'admin', $actor);

        return $store->refresh();
    }
}
