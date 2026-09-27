<?php

namespace App\Domain\Identity\Actions;

use App\Domain\Identity\Services\OtpService;
use App\Models\User;

final class ForgotPasswordAction
{
    public function __construct(private readonly OtpService $otp) {}

    /**
     * @return array<string, mixed>
     */
    public function run(string $email): array
    {
        $user = User::query()->where('email', $email)->first();

        if (! $user) {
            return [];
        }

        return [
            'otp' => $this->otp->issue('forgot_password', $email),
        ];
    }
}
