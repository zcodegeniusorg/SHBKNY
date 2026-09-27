<?php

use App\Models\AuditLog;
use App\Models\AuthSession;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\Support\ApiContract;

uses(RefreshDatabase::class);

test('logs in with email and password', function () {
    $user = User::factory()->create([
        'email' => 'login@example.com',
        'password' => 'secret12345',
    ]);

    $response = $this->postJson('/api/v1/auth/login', [
        'identifier' => 'login@example.com',
        'password' => 'secret12345',
    ]);

    $response->assertOk()
        ->assertJsonPath('data.token_type', 'Bearer')
        ->assertJsonPath('data.user.id', $user->id);

    ApiContract::assertValid($response);

    expect(AuthSession::where('user_id', $user->id)->count())->toBe(1)
        ->and($user->fresh()->last_login_at)->not->toBeNull();
});

test('logs in with phone instead of email', function () {
    $user = User::factory()->create(['phone' => '1005557777']);

    $this->postJson('/api/v1/auth/login', [
        'identifier' => '1005557777',
        'password' => 'password',
    ])->assertOk()->assertJsonPath('data.user.id', $user->id);
});

test('rejects wrong credentials with unauthenticated', function () {
    User::factory()->create(['email' => 'ok@example.com', 'password' => 'secret12345']);

    $this->postJson('/api/v1/auth/login', [
        'identifier' => 'ok@example.com',
        'password' => 'wrong-password',
    ])->assertStatus(401)->assertJsonPath('errors.0.code', 'unauthenticated');
});

test('rejects login for an inactive account with forbidden', function () {
    $user = User::factory()->inactive()->create(['email' => 'blocked@example.com', 'password' => 'secret12345']);

    $this->postJson('/api/v1/auth/login', [
        'identifier' => 'blocked@example.com',
        'password' => 'secret12345',
    ])->assertStatus(403)->assertJsonPath('errors.0.code', 'forbidden');
});

test('login audit trail is recorded', function () {
    $user = User::factory()->create(['email' => 'audit@example.com', 'password' => 'secret12345']);

    $this->postJson('/api/v1/auth/login', [
        'identifier' => 'audit@example.com',
        'password' => 'secret12345',
    ])->assertOk();

    expect(AuditLog::where('action', 'auth.login')->where('actor_type', User::class)->where('actor_id', $user->id)->exists())->toBeTrue();
});
