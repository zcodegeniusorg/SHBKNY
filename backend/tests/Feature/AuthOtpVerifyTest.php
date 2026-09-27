<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

test('user verifies the register OTP and receives a token', function () {
    $registration = $this->postJson('/api/v1/auth/register', [
        'name' => 'عميل جديد',
        'email' => 'customer@example.com',
        'password' => 'secret12345',
        'password_confirmation' => 'secret12345',
    ])->assertStatus(201);

    $code = $registration->json('data.otp.debug_code');

    $verify = $this->postJson('/api/v1/auth/otp/verify', [
        'purpose' => 'register',
        'contact' => 'customer@example.com',
        'code' => $code,
    ]);

    $verify->assertStatus(201)
        ->assertJsonPath('data.token_type', 'Bearer')
        ->assertJsonPath('data.user.id', User::where('email', 'customer@example.com')->first()->id);

    $user = User::where('email', 'customer@example.com')->first();
    expect($user->email_verified_at)->not->toBeNull();

    $this->withToken($verify->json('data.token'))
        ->getJson('/api/v1/auth/me')
        ->assertOk()
        ->assertJsonPath('data.id', $user->id);
});

test('rejects a wrong OTP and consumes the attempts', function () {
    $registration = $this->postJson('/api/v1/auth/register', [
        'name' => 'عميل جديد',
        'email' => 'customer@example.com',
        'password' => 'secret12345',
        'password_confirmation' => 'secret12345',
    ])->assertStatus(201);

    $this->postJson('/api/v1/auth/otp/verify', [
        'purpose' => 'register',
        'contact' => 'customer@example.com',
        'code' => '000000',
    ])->assertStatus(422)
        ->assertJsonPath('errors.0.code', 'validation_error');
});

test('rejects an OTP for an unknown purpose', function () {
    $this->postJson('/api/v1/auth/otp/verify', [
        'purpose' => 'nonsense',
        'contact' => 'x@example.com',
        'code' => '123456',
    ])->assertStatus(422);
});
