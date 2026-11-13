<?php

use App\Domain\Identity\Services\OtpService;
use App\Models\OtpCode;
use App\Models\User;
use App\Support\Api\ApiException;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;

uses(RefreshDatabase::class);

/** Issue a code for a purpose/contact, skipping the resend cooldown. */
function issueOtp(string $purpose, string $contact): string
{
    Carbon::setTestNow(now()->addMinutes(2));

    return app(OtpService::class)->issue($purpose, $contact)['debug_code'];
}

test('a new code invalidates the earlier unused one (#79)', function () {
    $first = issueOtp('login', '96512345678');
    $second = issueOtp('login', '96512345678');

    expect(fn () => app(OtpService::class)->verify('login', '96512345678', $first))
        ->toThrow(ApiException::class);

    app(OtpService::class)->verify('login', '96512345678', $second);
    expect(OtpCode::whereNull('consumed_at')->count())->toBe(0);
});

test('a code is single use (#79)', function () {
    $code = issueOtp('login', '96512345678');
    $service = app(OtpService::class);

    $service->verify('login', '96512345678', $code);

    expect(fn () => $service->verify('login', '96512345678', $code))->toThrow(ApiException::class);
});

test('a code is bound to its purpose (#79)', function () {
    $code = issueOtp('update_phone', '96512345678');

    expect(fn () => app(OtpService::class)->verify('login', '96512345678', $code))
        ->toThrow(ApiException::class);
});

test('codes are stored as keyed hashes, never as plain sha256 (#79)', function () {
    $code = issueOtp('login', '96512345678');

    expect(OtpCode::first()->code_hash)->not->toBe(hash('sha256', $code));
});

test('wrong attempts are counted and exhaust the code (#79)', function () {
    config(['identity.otp.max_attempts' => 2]);
    $code = issueOtp('login', '96512345678');
    $wrong = $code === '111111' ? '222222' : '111111';
    $service = app(OtpService::class);

    expect(fn () => $service->verify('login', '96512345678', $wrong))->toThrow(ApiException::class);
    expect(fn () => $service->verify('login', '96512345678', $wrong))->toThrow(ApiException::class);
    expect(OtpCode::first()->attempts)->toBe(2);
    expect(fn () => $service->verify('login', '96512345678', $code))->toThrow(ApiException::class);
});

test('the daily cap per contact stops further codes (#79)', function () {
    config(['identity.otp.daily_cap' => 2]);

    issueOtp('login', '96512345678');
    issueOtp('login', '96512345678');

    expect(fn () => issueOtp('login', '96512345678'))->toThrow(ApiException::class);
    expect(OtpCode::count())->toBe(2);
});

test('the public verify endpoint refuses contact-change purposes (#79)', function () {
    $user = User::factory()->create(['phone' => '96512345678']);
    $code = issueOtp('update_phone', '96512345678');

    $this->postJson('/api/v1/auth/otp/verify', [
        'purpose' => 'update_phone',
        'contact' => '96512345678',
        'code' => $code,
    ])->assertStatus(422)->assertJsonMissingPath('data.token');

    expect(OtpCode::first()->consumed_at)->toBeNull();
    expect($user->fresh()->tokens()->count())->toBe(0);
});
