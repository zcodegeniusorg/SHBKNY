<?php

namespace App\Domain\Identity\Actions;

use App\Models\AuthSession;
use App\Models\User;
use App\Support\Audit\AuditService;

final class LogoutAction
{
    public function run(User $user, bool $all = false): void
    {
        if ($all) {
            AuthSession::query()->where('user_id', $user->id)->delete();
            $user->tokens()->delete();

            AuditService::log('auth.logout', $user, [], ['all' => true], 'identity');

            return;
        }

        $current = $user->currentAccessToken();
        if ($current) {
            AuthSession::query()->where('token_id', $current->getKey())->delete();
            $current->delete();
        }

        AuditService::log('auth.logout', $user, [], ['all' => false], 'identity');
    }
}
