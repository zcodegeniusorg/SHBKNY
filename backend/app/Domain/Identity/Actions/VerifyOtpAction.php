<?php

namespace App\Domain\Identity\Actions;

use App\Domain\Identity\Services\ContactHasher;
use App\Domain\Identity\Services\OtpService;
use App\Domain\Identity\Services\ResetTicket;
use App\Domain\Identity\Services\TokenIssuer;
use App\Models\User;
use App\Support\Api\ApiException;
use App\Support\Api\ErrorCode;
use App\Support\Audit\AuditService;

final class VerifyOtpAction
{
    public function __construct(
        private readonly OtpService $otp,
        private readonly TokenIssuer $tokens,
    ) {}

    /**
     * @return array<string, mixed>
     */
    public function run(string $purpose, string $contact, string $code): array
    {
        $this->otp->verify($purpose, $contact, $code);

        if ($purpose === 'forgot_password') {
            $user = $this->findUser($contact);

            return [
                'mode' => 'forgot_password',
                'ticket' => $user ? ResetTicket::issue($user) : null,
            ];
        }

        $user = $this->findUser($contact);

        if (! $user) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'جهة التحقق غير مرتبطة بحساب مسجّل.', ['contact' => ['غير مسجّل']]);
        }

        if (! $user->isActiveUser()) {
            throw new ApiException(ErrorCode::FORBIDDEN, 'حسابك معطّل حاليًا.');
        }

        if ($purpose === 'register') {
            if (ContactHasher::isEmail($contact)) {
                $user->forceFill(['email_verified_at' => now()]);
            } else {
                $user->forceFill(['phone_verified_at' => now()]);
            }

            AuditService::log('user.verified', $user, [], ['via' => 'otp', 'purpose' => 'register'], 'identity');
        }

        $user->forceFill(['last_login_at' => now()])->save();

        $issued = $this->tokens->issue($user);

        AuditService::log('auth.login', $user, [], ['via' => 'otp', 'purpose' => $purpose], 'identity');

        return [
            'mode' => 'authenticated',
            'user' => $user,
            'token' => $issued['token'],
            'session' => $issued['session'],
        ];
    }

    private function findUser(string $contact): ?User
    {
        return User::query()->where('email', $contact)->orWhere('phone', $contact)->first();
    }
}
