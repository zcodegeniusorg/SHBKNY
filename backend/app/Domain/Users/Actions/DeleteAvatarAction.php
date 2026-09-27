<?php

namespace App\Domain\Users\Actions;

use App\Domain\Users\Services\AvatarStorage;
use App\Models\User;
use App\Support\Audit\AuditService;

final class DeleteAvatarAction
{
    public function __construct(private readonly AvatarStorage $storage) {}

    public function run(User $user): User
    {
        if ($user->avatar_path === null) {
            return $user;
        }

        $before = ['avatar_path' => $user->avatar_path];

        $this->storage->delete($user->avatar_path);
        $user->forceFill(['avatar_path' => null])->save();

        AuditService::log('user.avatar.delete', $user, $before, ['avatar_path' => null], 'users');

        return $user->refresh();
    }
}
