<?php

namespace App\Domain\Identity\Services;

use App\Models\OtpCode;
use App\Support\Api\ApiException;
use App\Support\Api\ErrorCode;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

final class OtpService
{
    public function issue(string $purpose, string $destination): array
    {
        $cooldown = $this->cooldownRemaining($purpose, $destination);
        if ($cooldown > 0) {
            throw new ApiException(
                ErrorCode::RATE_LIMITED,
                'تم إرسال رمز تحقق حديثًا، انتظر قليلًا قبل الطلب مجددًا.',
                ['retry_after' => $cooldown],
            );
        }

        $code = $this->generate();
        $expiresAt = now()->addSeconds((int) config('identity.otp.ttl'));

        OtpCode::create([
            'purpose' => $purpose,
            'destination_hash' => ContactHasher::digest($destination),
            'code_hash' => hash((string) config('identity.otp.digest'), $code),
            'expires_at' => $expiresAt,
            'attempts' => 0,
            'ip' => request()->ip(),
        ]);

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
        $record = OtpCode::query()
            ->where('purpose', $purpose)
            ->where('destination_hash', ContactHasher::digest($destination))
            ->whereNull('consumed_at')
            ->latest('id')
            ->first();

        if (! $record) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'رمز التحقق غير صحيح أو لم يُرسل.', ['otp' => ['التحقق فشل']]);
        }

        if ($record->isExpired()) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'انتهت صلاحية رمز التحقق، اطلب رمزًا جديدًا.', ['otp' => ['انتهت الصلاحية']]);
        }

        $maxAttempts = (int) config('identity.otp.max_attempts');
        if ($record->attempts >= $maxAttempts) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'استُهلكت محاولات التحقق، اطلب رمزًا جديدًا.', ['otp' => ['استهلكت المحاولات']]);
        }

        $matches = hash_equals($record->code_hash, hash((string) config('identity.otp.digest'), $code));

        if (! $matches) {
            $record->increment('attempts');

            throw new ApiException(
                ErrorCode::VALIDATION_ERROR,
                'رمز التحقق غير صحيح.',
                ['otp' => ['رمز غير صحيح'], 'attempts_left' => max(0, $maxAttempts - $record->attempts)],
            );
        }

        $record->forceFill(['consumed_at' => now()])->save();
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
