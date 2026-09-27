<?php

namespace App\Domain\Identity\Actions;

use App\Domain\Identity\Services\OtpService;
use App\Domain\Identity\Services\TokenIssuer;
use App\Models\User;
use App\Support\Api\ApiException;
use App\Support\Api\ErrorCode;
use App\Support\Audit\AuditService;
use Illuminate\Support\Facades\Hash;

final class LoginAction
{
    public function __construct(
        private readonly OtpService $otp,
        private readonly TokenIssuer $tokens,
    ) {}

    /**
     * @return array<string, mixed>
     */
    public function run(string $identifier, string $password, ?string $otp = null): array
    {
        $user = User::query()->where('email', $identifier)->orWhere('phone', $identifier)->first();

        if (! $user || ! Hash::check($password, $user->password)) {
            throw new ApiException(ErrorCode::UNAUTHENTICATED, 'بيانات الدخول غير صحيحة.');
        }

        if ($otp !== null) {
            $this->otp->verify('login', $identifier, $otp);
        }

        if (! $user->isActiveUser()) {
            throw new ApiException(ErrorCode::FORBIDDEN, 'حسابك معطّل حاليًا.');
        }

        $user->forceFill(['last_login_at' => now()])->save();

        $issued = $this->tokens->issue($user);

        AuditService::log('auth.login', $user, [], ['via' => 'password'], 'identity');

        return [
            'user' => $user,
            'token' => $issued['token'],
            'session' => $issued['session'],
        ];
    }
}
