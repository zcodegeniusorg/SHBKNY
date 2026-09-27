<?php

namespace App\Domain\Identity\Services;

final class ContactHasher
{
    public static function digest(string $value): string
    {
        return hash(config('identity.otp.digest'), config('identity.hash_salt').'|'.$value);
    }

    public static function maskEmail(string $email): string
    {
        $parts = explode('@', $email, 2);

        if (count($parts) !== 2) {
            return self::maskPhone($email);
        }

        $name = $parts[0];
        $head = mb_substr($name, 0, max(1, (int) floor(mb_strlen($name) / 2)));

        return $head.'***@'.$parts[1];
    }

    public static function maskPhone(string $phone): string
    {
        if (mb_strlen($phone) <= 4) {
            return str_repeat('*', mb_strlen($phone));
        }

        return str_repeat('*', mb_strlen($phone) - 4).mb_substr($phone, -4);
    }

    public static function isEmail(string $value): bool
    {
        return filter_var($value, FILTER_VALIDATE_EMAIL) !== false;
    }
}
