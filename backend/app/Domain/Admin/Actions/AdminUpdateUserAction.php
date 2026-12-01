<?php

namespace App\Domain\Admin\Actions;

use App\Models\AuthSession;
use App\Models\User;
use App\Support\Audit\AuditService;

final class AdminUpdateUserAction
{
    /**
     * @param  array<string, mixed>  $data
     */
    public function run(User $user, array $data): User
    {
        $roles = $data['roles'] ?? null;

        $before = [
            'is_active' => $user->is_active,
            'roles' => $user->getRoleNames()->values()->all(),
        ];

        if (array_key_exists('is_active', $data)) {
            $user->is_active = (bool) $data['is_active'];

            if (! $user->is_active) {
                AuthSession::query()->where('user_id', $user->id)->delete();
                $user->tokens()->delete();
            }
        }

        $user->save();

        if ($roles !== null) {
            $user->syncRoles(array_values($roles));
        }

        $fresh = $user->refresh();

        AuditService::log('admin.user.update', $user, $before, [
            'is_active' => $fresh->is_active,
            'roles' => $fresh->getRoleNames()->values()->all(),
        ], 'admin');

        return $fresh;
    }
}
