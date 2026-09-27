<?php

namespace App\Domain\Identity\Services;

use App\Models\AuthSession;
use App\Models\User;

final class TokenIssuer
{
    public function issue(User $user, string $name = 'api'): array
    {
        $token = $user->createToken($name);

        $session = AuthSession::query()->create([
            'user_id' => $user->id,
            'token_id' => $token->accessToken->id,
            'user_agent' => request()->userAgent(),
            'ip' => request()->ip(),
            'device' => $this->detectDevice((string) request()->userAgent()),
            'last_active_at' => now(),
        ]);

        return [
            'token' => $token->plainTextToken,
            'session' => $session,
        ];
    }

    private function detectDevice(string $userAgent): string
    {
        $lower = strtolower($userAgent);

        if (str_contains($lower, 'ipad') || (str_contains($lower, 'android') && ! str_contains($lower, 'mobile'))) {
            return 'tablet';
        }

        if (str_contains($lower, 'mobile') || str_contains($lower, 'iphone') || str_contains($lower, 'android')) {
            return 'mobile';
        }

        return 'desktop';
    }
}
