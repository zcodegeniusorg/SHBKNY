<?php

namespace App\Domain\Admin\Services;

use App\Models\AuthSession;
use App\Models\Store;
use App\Models\User;
use App\Support\Api\ApiException;
use App\Support\Api\ErrorCode;
use App\Support\Audit\AuditService;
use App\Support\Notifications\NotificationService;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

/**
 * إدارة المستخدمين من لوحة الأدمن: إيقاف بسبب مع إنهاء كل الجلسات،
 * إعادة التفعيل، تعيين كلمة مرور جديدة، وإخفاء الهوية (بدل الحذف الفعلي
 * لأن الطلبات والفواتير والقيود المالية تشير للمستخدم).
 */
final class AdminUserManagementService
{
    public function suspend(User $target, User $actor, string $reason): User
    {
        $this->guardNotSelf($target, $actor);
        $this->guardNotAnonymized($target);

        $before = ['is_active' => (bool) $target->is_active];

        DB::transaction(function () use ($target, $reason): void {
            $target->forceFill([
                'is_active' => false,
                'suspension_reason' => $reason,
                'suspended_at' => now(),
            ])->save();

            $this->killSessions($target);
        });

        AuditService::log('admin.user.suspend', $target, $before, [
            'is_active' => false,
            'reason' => $reason,
        ], 'admin', $actor);

        NotificationService::send(
            $target,
            'account.suspended',
            'تم إيقاف حسابك',
            $reason,
        );

        return $target->refresh();
    }

    public function reactivate(User $target, User $actor): User
    {
        $this->guardNotAnonymized($target);

        $before = ['is_active' => (bool) $target->is_active];

        $target->forceFill([
            'is_active' => true,
            'suspension_reason' => null,
            'suspended_at' => null,
        ])->save();

        AuditService::log('admin.user.reactivate', $target, $before, ['is_active' => true], 'admin', $actor);

        return $target->refresh();
    }

    /**
     * يعيّن كلمة مرور جديدة يحددها الأدمن وينهي كل جلسات المستخدم.
     * لا تُسجَّل كلمة المرور في سجل التدقيق.
     */
    public function resetPassword(User $target, User $actor, string $newPassword): User
    {
        $this->guardNotAnonymized($target);

        DB::transaction(function () use ($target, $newPassword): void {
            $target->forceFill(['password' => Hash::make($newPassword)])->save();
            $this->killSessions($target);
        });

        AuditService::log('admin.user.password_reset', $target, [], ['sessions_revoked' => true], 'admin', $actor);

        return $target->refresh();
    }

    /**
     * إخفاء الهوية: يمسح البيانات الشخصية ويعطّل الحساب ويسحب الأدوار،
     * ويُبقي السجل (id) حتى تبقى الطلبات والفواتير سليمة.
     * مرفوض لمالك متجر غير محذوف، وللنفس.
     */
    public function anonymize(User $target, User $actor): User
    {
        $this->guardNotSelf($target, $actor);

        if ($target->anonymized_at !== null) {
            return $target;
        }

        $ownsStore = Store::query()->where('user_id', $target->id)->exists();
        if ($ownsStore) {
            throw new ApiException(
                ErrorCode::CONFLICT,
                'لا يمكن حذف مستخدم يملك متجرًا. انقل ملكية المتجر أو احذفه أولًا.',
            );
        }

        $before = ['name' => $target->name, 'is_active' => (bool) $target->is_active];

        DB::transaction(function () use ($target): void {
            $target->forceFill([
                'name' => 'مستخدم محذوف',
                'email' => 'deleted-'.$target->id.'@deleted.invalid',
                'phone' => null,
                'email_hash' => null,
                'phone_hash' => null,
                'password' => Hash::make(Str::random(40)),
                'avatar_path' => null,
                'is_active' => false,
                'anonymized_at' => now(),
            ])->save();

            $target->syncRoles([]);
            $this->killSessions($target);
        });

        AuditService::log('admin.user.anonymize', $target, $before, ['anonymized' => true], 'admin', $actor);

        return $target->refresh();
    }

    private function killSessions(User $user): void
    {
        AuthSession::query()->where('user_id', $user->id)->delete();
        $user->tokens()->delete();
    }

    private function guardNotSelf(User $target, User $actor): void
    {
        if ($target->is($actor)) {
            throw new ApiException(ErrorCode::CONFLICT, 'لا يمكنك تنفيذ هذا الإجراء على حسابك.');
        }
    }

    private function guardNotAnonymized(User $target): void
    {
        if ($target->anonymized_at !== null) {
            throw new ApiException(ErrorCode::CONFLICT, 'هذا الحساب محذوف (مخفي الهوية).');
        }
    }
}
