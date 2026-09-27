<?php

namespace App\Domain\Identity\Actions;

use App\Models\User;
use App\Support\Api\ApiException;
use App\Support\Api\ErrorCode;
use App\Support\Audit\AuditService;
use Illuminate\Support\Facades\Hash;

final class ChangePasswordAction
{
    public function run(User $user, string $currentPassword, string $newPassword): User
    {
        if (! Hash::check($currentPassword, $user->password)) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'كلمة المرور الحالية غير صحيحة.', ['current_password' => ['غير صحيحة']]);
        }

        $user->forceFill(['password' => $newPassword])->save();

        // Keep the current session, revoke the rest.
        $currentTokenId = $user->currentAccessToken()?->getKey();
        $query = $user->tokens();
        if ($currentTokenId !== null) {
            $query->where('id', '!=', $currentTokenId);
        }
        $query->delete();

        AuditService::log('auth.change_password', $user, [], [], 'identity');

        return $user;
    }
}
