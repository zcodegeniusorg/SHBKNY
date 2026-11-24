<?php

namespace App\Domain\Identity\Services;

use App\Models\OtpCode;
use App\Support\Api\ApiException;
use App\Support\Api\ErrorCode;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

final class OtpService
{
    public function issue(string $purpose, string $destination): array
    {
        $digest = ContactHasher::digest($destination);

        // One issuer at a time per purpose+destination, so the cooldown and the
        // daily cap cannot be raced by parallel requests (#79).
        [$code, $expiresAt] = Cache::lock('otp-issue:'.$purpose.':'.$digest, 10)
            ->block(5, function () use ($purpose, $destination, $digest) {
                $cooldown = $this->cooldownRemaining($purpose, $destination);
                if ($cooldown > 0) {
                    throw new ApiException(
                        ErrorCode::RATE_LIMITED,
                        'تم إرسال رمز تحقق حديثًا، انتظر قليلًا قبل الطلب مجددًا.',
                        ['retry_after' => $cooldown],
                    );
                }

                $issuedToday = OtpCode::query()
                    ->where('purpose', $purpose)
                    ->where('destination_hash', $digest)
                    ->where('created_at', '>=', now()->subDay())
                    ->count();

                if ($issuedToday >= (int) config('identity.otp.daily_cap')) {
                    throw new ApiException(
                        ErrorCode::RATE_LIMITED,
                        'تجاوزت الحد اليومي لرموز التحقق لهذه الجهة، حاول غدًا.',
                    );
                }

                // A new code replaces every earlier unused one (#79).
                OtpCode::query()
                    ->where('purpose', $purpose)
                    ->where('destination_hash', $digest)
                    ->whereNull('consumed_at')
                    ->update(['consumed_at' => now()]);

                $code = $this->generate();
                $expiresAt = now()->addSeconds((int) config('identity.otp.ttl'));

                OtpCode::create([
                    'purpose' => $purpose,
                    'destination_hash' => $digest,
                    'code_hash' => $this->codeHash($purpose, $digest, $code),
                    'expires_at' => $expiresAt,
                    'attempts' => 0,
                    'ip' => request()->ip(),
                ]);

                return [$code, $expiresAt];
            });

        $this->send($code, $destination);

        $payload = [
            'expires_in' => max(0, $expiresAt->getTimestamp() - now()->getTimestamp()),
        ];

        if (app()->environment(['local', 'testing'])) {
            $payload['debug_code'] = $code;
        }

        return $payload;
    }

    /**
     * @throws ApiException on wrong, expired, or exhausted code.
     */
    public function verify(string $purpose, string $destination, string $code): void
    {
        $digest = ContactHasher::digest($destination);
        $maxAttempts = (int) config('identity.otp.max_attempts');

        // Read, compare and consume under a row lock so a code is used once and
        // failed attempts cannot be raced past the cap (#79). The outcome is
        // returned, not thrown, so the attempt increment commits.
        $outcome = DB::transaction(function () use ($purpose, $digest, $code, $maxAttempts) {
            $record = OtpCode::query()
                ->where('purpose', $purpose)
                ->where('destination_hash', $digest)
                ->whereNull('consumed_at')
                ->latest('id')
                ->lockForUpdate()
                ->first();

            if (! $record) {
                return ['missing', 0];
            }
            if ($record->isExpired()) {
                return ['expired', 0];
            }
            if ($record->attempts >= $maxAttempts) {
                return ['exhausted', 0];
            }

            if (! hash_equals($record->code_hash, $this->codeHash($purpose, $digest, $code))) {
                $record->increment('attempts');

                return ['wrong', max(0, $maxAttempts - $record->attempts)];
            }

            $record->forceFill(['consumed_at' => now()])->save();

            return ['ok', 0];
        });

        match ($outcome[0]) {
            'ok' => null,
            'missing' => throw new ApiException(ErrorCode::VALIDATION_ERROR, 'رمز التحقق غير صحيح أو لم يُرسل.', ['otp' => ['التحقق فشل']]),
            'expired' => throw new ApiException(ErrorCode::VALIDATION_ERROR, 'انتهت صلاحية رمز التحقق، اطلب رمزًا جديدًا.', ['otp' => ['انتهت الصلاحية']]),
            'exhausted' => throw new ApiException(ErrorCode::VALIDATION_ERROR, 'استُهلكت محاولات التحقق، اطلب رمزًا جديدًا.', ['otp' => ['استهلكت المحاولات']]),
            'wrong' => throw new ApiException(ErrorCode::VALIDATION_ERROR, 'رمز التحقق غير صحيح.', ['otp' => ['رمز غير صحيح'], 'attempts_left' => $outcome[1]]),
        };
    }

    /**
     * Keyed hash: a leaked otp_codes table cannot be brute-forced offline
     * without the app key, and a code is bound to its purpose and contact (#79).
     */
    private function codeHash(string $purpose, string $destinationDigest, string $code): string
    {
        return hash_hmac('sha256', $purpose.'|'.$destinationDigest.'|'.$code, (string) config('app.key'));
    }

    private function generate(): string
    {
        $length = (int) config('identity.otp.length');
        $min = (int) 10 ** ($length - 1);
        $max = $min * 10 - 1;

        return (string) random_int($min, $max);
    }

    /**
     * Seconds left before another code may be issued for the same contact.
     */
    private function cooldownRemaining(string $purpose, string $destination): int
    {
        $latest = OtpCode::query()
            ->where('purpose', $purpose)
            ->where('destination_hash', ContactHasher::digest($destination))
            ->latest('id')
            ->first();

        if (! $latest) {
            return 0;
        }

        $cooldown = (int) config('identity.otp.resend_cooldown');
        $elapsed = $latest->created_at->diffInSeconds(now());

        return max(0, $cooldown - $elapsed);
    }

    private function send(string $code, string $destination): void
    {
        $this->printForDevelopment($code, $destination);

        $template = "رمز التحقق الخاص بك في شبكني هو: {$code}".PHP_EOL.'لا تشاركه مع أي شخص.';

        if (ContactHasher::isEmail($destination)) {
            Mail::raw($template, function ($message) use ($destination) {
                $message->to($destination)->subject('رمز التحقق — شبكني');
            });

            return;
        }

        Log::info('[SMS][OTP]', ['to' => ContactHasher::maskPhone($destination)]);
    }

    /**
     * Print the freshly issued OTP to the backend console during local
     * development so it can be read without inspecting the API response,
     * the mail log, or the SMS stub.
     */
    private function printForDevelopment(string $code, string $destination): void
    {
        if (! app()->environment('local')) {
            return;
        }

        $masked = ContactHasher::isEmail($destination)
            ? ContactHasher::maskEmail($destination)
            : ContactHasher::maskPhone($destination);

        Log::channel('stderr')->info('[OTP] '.$code.' → '.$masked);
    }
}
