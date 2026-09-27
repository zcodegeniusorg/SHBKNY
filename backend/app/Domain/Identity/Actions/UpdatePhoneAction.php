<?php

namespace App\Domain\Identity\Actions;

use App\Domain\Identity\Services\ContactHasher;
use App\Domain\Identity\Services\OtpService;
use App\Models\User;
use App\Support\Audit\AuditService;

final class UpdatePhoneAction
{
    public function __construct(private readonly OtpService $otp) {}

    public function run(User $user, string $phone, string $code): User
    {
        $this->otp->verify('update_phone', $phone, $code);

        $before = ['phone' => $user->phone];

        $user->forceFill([
            'phone' => $phone,
            'phone_hash' => ContactHasher::digest($phone),
            'phone_verified_at' => now(),
        ])->save();

        AuditService::log('user.update_phone', $user, $before, ['phone' => $user->phone], 'identity');

        return $user;
    }
}
