<?php

use App\Models\OtpCode;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

$payload = [
    'name' => 'عميل تجريبي',
    'phone' => '96551234567',
    'password' => 'secret12345',
    'password_confirmation' => 'secret12345',
];

test('testing phase: registration signs the user in without sending an OTP', function () use ($payload) {
    config(['identity.verification_required' => false]);

    $response = $this->postJson('/api/v1/auth/register', $payload)
        ->assertStatus(201)
        ->assertJsonPath('data.token_type', 'Bearer')
        ->assertJsonPath('data.otp', null);

    expect(OtpCode::count())->toBe(0);

    $this->withToken($response->json('data.token'))
        ->getJson('/api/v1/auth/me')
        ->assertOk()
        ->assertJsonPath('data.phone', '*******4567');
});

test('default: registration sends an OTP and returns no token', function () use ($payload) {
    $this->postJson('/api/v1/auth/register', $payload)
        ->assertStatus(201)
        ->assertJsonMissingPath('data.token');

    expect(OtpCode::count())->toBe(1);
});
