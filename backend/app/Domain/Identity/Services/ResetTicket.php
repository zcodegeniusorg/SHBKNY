<?php

namespace App\Domain\Identity\Services;

use App\Models\User;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Str;

final class ResetTicket
{
    private const string PREFIX = 'identity.reset.';

    private const int TTL = 600;

    public static function issue(User $user): string
    {
        $ticket = Str::random(64);

        Cache::put(self::PREFIX.$ticket, $user->getKey(), self::TTL);

        return $ticket;
    }

    public static function redeem(string $ticket): ?User
    {
        $id = Cache::pull(self::PREFIX.$ticket);

        return $id ? User::query()->find($id) : null;
    }
}
