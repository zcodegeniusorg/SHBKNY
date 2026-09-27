<?php

namespace App\Domain\Identity\Actions;

use App\Domain\Identity\Services\ContactHasher;
use App\Domain\Identity\Services\OtpService;
use App\Models\User;
use App\Support\Api\ApiException;
use App\Support\Api\ErrorCode;
use App\Support\Audit\AuditService;

final class UpdateEmailAction
{
    public function __construct(private readonly OtpService $otp) {}

    public function run(User $user, string $email, string $code): User
    {
        $taken = User::query()->where('email', $email)->exists();
        if ($taken) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'البريد الإلكتروني مسجّل لمستخدم آخر.', ['email' => ['مسجّل مسبقًا']]);
        }

        $this->otp->verify('update_email', $email, $code);

        $before = ['email' => $user->email];

        $user->forceFill([
            'email' => $email,
            'email_hash' => ContactHasher::digest($email),
            'email_verified_at' => now(),
        ])->save();

        AuditService::log('user.update_email', $user, $before, ['email' => $user->email], 'identity');

        return $user;
    }
}
