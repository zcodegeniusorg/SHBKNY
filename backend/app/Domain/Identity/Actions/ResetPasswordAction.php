<?php

namespace App\Domain\Identity\Actions;

use App\Domain\Identity\Services\ResetTicket;
use App\Domain\Identity\Services\TokenIssuer;
use App\Models\AuthSession;
use App\Models\User;
use App\Support\Api\ApiException;
use App\Support\Api\ErrorCode;
use App\Support\Audit\AuditService;

final class ResetPasswordAction
{
    public function __construct(private readonly TokenIssuer $tokens) {}

    /**
     * @return array{user: User, token: string, session: AuthSession}
     */
    public function run(string $ticket, string $password): array
    {
        $user = ResetTicket::redeem($ticket);

        if (! $user) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'التذكرة غير صالحة أو انتهت صلاحيتها.');
        }

        $user->forceFill(['password' => $password, 'last_login_at' => now()])->save();

        // Revoke every previous session; the new password deserves a fresh token.
        $user->tokens()->delete();
        AuthSession::query()->where('user_id', $user->id)->delete();

        $issued = $this->tokens->issue($user);

        AuditService::log('auth.reset_password', $user, [], [], 'identity');

        return [
            'user' => $user,
            'token' => $issued['token'],
            'session' => $issued['session'],
        ];
    }
}
