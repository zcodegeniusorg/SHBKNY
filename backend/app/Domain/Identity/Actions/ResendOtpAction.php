<?php

namespace App\Domain\Identity\Actions;

use App\Domain\Identity\Services\OtpService;

final class ResendOtpAction
{
    public function __construct(private readonly OtpService $otp) {}

    /**
     * @return array<string, mixed>
     */
    public function run(string $purpose, string $contact): array
    {
        return [
            'otp' => $this->otp->issue($purpose, $contact),
        ];
    }
}
