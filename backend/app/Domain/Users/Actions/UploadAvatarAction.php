<?php

namespace App\Domain\Users\Actions;

use App\Domain\Users\Services\AvatarStorage;
use App\Models\User;
use App\Support\Audit\AuditService;
use Illuminate\Http\UploadedFile;

final class UploadAvatarAction
{
    public function __construct(private readonly AvatarStorage $storage) {}

    public function run(User $user, UploadedFile $file): User
    {
        $before = ['avatar_path' => $user->avatar_path];

        $newPath = $this->storage->store($file);
        $this->storage->delete($user->avatar_path);

        $user->forceFill(['avatar_path' => $newPath])->save();

        AuditService::log('user.avatar.upload', $user, $before, ['avatar_path' => $newPath], 'users');

        return $user->refresh();
    }
}
