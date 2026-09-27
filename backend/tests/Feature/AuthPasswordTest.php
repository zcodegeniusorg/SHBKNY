<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

test('forgot password issues an OTP without leaking existence', function () {
    User::factory()->create(['email' => 'forgot@example.com']);

    $this->postJson('/api/v1/auth/forgot-password', ['email' => 'forgot@example.com'])
        ->assertStatus(202);

    $this->postJson('/api/v1/auth/forgot-password', ['email' => 'ghost@example.com'])
        ->assertStatus(202);
});

test('full forgot → verify → reset flow', function () {
    $user = User::factory()->create([
        'email' => 'reset@example.com',
        'password' => 'old-password-1',
    ]);

    $code = $this->postJson('/api/v1/auth/forgot-password', ['email' => 'reset@example.com'])
        ->json('data.otp.debug_code');

    $ticket = $this->postJson('/api/v1/auth/otp/verify', [
        'purpose' => 'forgot_password',
        'contact' => 'reset@example.com',
        'code' => $code,
    ])->assertOk()->json('data.ticket');

    expect($ticket)->toBeString()->toHaveLength(64);

    $reset = $this->postJson('/api/v1/auth/reset-password', [
        'ticket' => $ticket,
        'password' => 'new-password-2',
        'password_confirmation' => 'new-password-2',
    ])->assertOk()->json('data');

    expect($reset['token_type'])->toBe('Bearer');

    $this->postJson('/api/v1/auth/login', [
        'identifier' => 'reset@example.com',
        'password' => 'new-password-2',
    ])->assertOk();

    $this->postJson('/api/v1/auth/login', [
        'identifier' => 'reset@example.com',
        'password' => 'old-password-1',
    ])->assertStatus(401);
});

test('reset password rejects an unknown ticket', function () {
    $this->postJson('/api/v1/auth/reset-password', [
        'ticket' => str_repeat('a', 64),
        'password' => 'new-password-2',
        'password_confirmation' => 'new-password-2',
    ])->assertStatus(422);
});

test('change password requires the current password and revokes other devices', function () {
    $user = User::factory()->create(['password' => 'current-password']);

    $tokenA = $this->postJson('/api/v1/auth/login', [
        'identifier' => $user->email, 'password' => 'current-password',
    ])->json('data.token');

    $this->postJson('/api/v1/auth/login', [
        'identifier' => $user->email, 'password' => 'current-password',
    ])->assertOk();

    $this->withToken($tokenA)->postJson('/api/v1/auth/change-password', [
        'current_password' => 'wrong',
        'password' => 'new-password-2',
        'password_confirmation' => 'new-password-2',
    ])->assertStatus(422);

    $this->withToken($tokenA)->postJson('/api/v1/auth/change-password', [
        'current_password' => 'current-password',
        'password' => 'new-password-2',
        'password_confirmation' => 'new-password-2',
    ])->assertOk();

    expect($user->fresh()->tokens()->count())->toBe(1);
});
