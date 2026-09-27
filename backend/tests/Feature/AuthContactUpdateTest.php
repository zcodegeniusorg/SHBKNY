<?php

use App\Domain\Identity\Services\ContactHasher;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

test('updates the phone after OTP verification', function () {
    $user = User::factory()->create();

    $code = $this->actingAs($user)->postJson('/api/v1/auth/otp/resend', [
        'purpose' => 'update_phone',
        'contact' => '1099998888',
    ])->assertOk()->json('data.otp.debug_code');

    $this->actingAs($user)->postJson('/api/v1/auth/update-phone', [
        'phone' => '1099998888',
        'otp' => $code,
    ])->assertOk()->assertJsonPath('data.phone', '******8888');

    $fresh = $user->fresh();
    expect($fresh->phone)->toBe('1099998888')
        ->and($fresh->phone_hash)->toBe(ContactHasher::digest('1099998888'))
        ->and($fresh->phone_verified_at)->not->toBeNull();
});

test('updates the email after OTP verification and blocks duplicates', function () {
    $user = User::factory()->create();
    User::factory()->create(['email' => 'occupied@example.com']);

    $code = $this->actingAs($user)->postJson('/api/v1/auth/otp/resend', [
        'purpose' => 'update_email',
        'contact' => 'fresh@example.com',
    ])->assertOk()->json('data.otp.debug_code');

    $this->actingAs($user)->postJson('/api/v1/auth/update-email', [
        'email' => 'occupied@example.com',
        'otp' => $code,
    ])->assertStatus(422);

    $this->actingAs($user)->postJson('/api/v1/auth/update-email', [
        'email' => 'fresh@example.com',
        'otp' => $code,
    ])->assertOk()->assertJsonPath('data.email', 'fr***@example.com');

    expect($user->fresh()->email)->toBe('fresh@example.com');
});
