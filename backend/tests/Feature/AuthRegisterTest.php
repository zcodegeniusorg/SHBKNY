<?php

use App\Domain\Identity\Services\ContactHasher;
use App\Models\OtpCode;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\Support\ApiContract;

uses(RefreshDatabase::class);

test('registers a user and issues an OTP to the email', function () {
    $response = $this->postJson('/api/v1/auth/register', [
        'name' => 'عميل جديد',
        'email' => 'customer@example.com',
        'password' => 'secret12345',
        'password_confirmation' => 'secret12345',
    ]);

    $response->assertStatus(201)
        ->assertJson(['errors' => []])
        ->assertJsonPath('data.user.email', 'cust***@example.com')
        ->assertJsonPath('data.contact', 'cust***@example.com');

    ApiContract::assertValid($response);

    $user = User::where('email', 'customer@example.com')->first();
    expect($user)->not->toBeNull()
        ->and($user->getRoleNames()->all())->toBe([User::ROLE_CUSTOMER])
        ->and($user->is_active)->toBeTrue()
        ->and($user->email_hash)->toBe(ContactHasher::digest('customer@example.com'))
        ->and($user->email_verified_at)->toBeNull();

    expect(OtpCode::where('purpose', 'register')->count())->toBe(1);
});

test('registration requires at least one contact and rejects duplicates', function () {
    User::factory()->create(['email' => 'taken@example.com', 'phone' => '1001234567']);

    $this->postJson('/api/v1/auth/register', [
        'name' => 'بلا جهة',
        'password' => 'secret12345',
        'password_confirmation' => 'secret12345',
    ])->assertStatus(422);

    $this->postJson('/api/v1/auth/register', [
        'name' => 'مكرر',
        'email' => 'taken@example.com',
        'password' => 'secret12345',
        'password_confirmation' => 'secret12345',
    ])->assertStatus(422);

    $this->postJson('/api/v1/auth/register', [
        'name' => 'مكرر هاتف',
        'phone' => '1001234567',
        'password' => 'secret12345',
        'password_confirmation' => 'secret12345',
    ])->assertStatus(422);
});

test('registers a phone-only user and the OTP is hashed', function () {
    $response = $this->postJson('/api/v1/auth/register', [
        'name' => 'هاتف فقط',
        'phone' => '1022233445',
        'password' => 'secret12345',
        'password_confirmation' => 'secret12345',
    ]);

    $response->assertStatus(201);

    $code = $response->json('data.otp.debug_code');
    expect($code)->toBeString()->toHaveLength(6);

    $stored = OtpCode::first();
    expect($stored->code_hash)->not->toBe($code)
        ->and($stored->destination_hash)->toBe(ContactHasher::digest('1022233445'))
        ->and($stored->expires_at->isFuture())->toBeTrue();
});
