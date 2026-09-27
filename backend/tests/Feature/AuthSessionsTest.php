<?php

use App\Models\AuthSession;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\Support\ApiContract;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->user = User::factory()->create(['password' => 'secret12345']);
});

test('me returns the authenticated profile with masked contacts', function () {
    $response = $this->actingAs($this->user)->getJson('/api/v1/auth/me');

    $response->assertOk()
        ->assertJsonPath('data.id', $this->user->id)
        ->assertJsonPath('data.role', 'customer');

    ApiContract::assertValid($response);
});

test('sessions lists the current device as current', function () {
    $login = $this->postJson('/api/v1/auth/login', [
        'identifier' => $this->user->email,
        'password' => 'secret12345',
    ])->assertOk();

    $token = $login->json('data.token');

    $response = $this->withToken($token)->getJson('/api/v1/auth/sessions')->assertOk();

    $session = AuthSession::where('user_id', $this->user->id)->first();
    expect($response->json('data.0.is_current'))->toBeTrue()
        ->and($response->json('data.0.id'))->toBe($session->id);

    ApiContract::assertValid($response);
});

test('logout revokes only the current device by default', function () {
    $first = $this->postJson('/api/v1/auth/login', [
        'identifier' => $this->user->email,
        'password' => 'secret12345',
    ])->json('data.token');

    $second = $this->postJson('/api/v1/auth/login', [
        'identifier' => $this->user->email,
        'password' => 'secret12345',
    ])->json('data.token');

    expect(AuthSession::where('user_id', $this->user->id)->count())->toBe(2);

    $this->withToken($first)->postJson('/api/v1/auth/logout')->assertOk();

    expect(AuthSession::where('user_id', $this->user->id)->count())->toBe(1);

    $this->freshAuth()->withToken($first)->getJson('/api/v1/auth/me')->assertStatus(401);
    $this->freshAuth()->withToken($second)->getJson('/api/v1/auth/me')->assertOk();
});

test('logout all revokes every session', function () {
    $first = $this->postJson('/api/v1/auth/login', [
        'identifier' => $this->user->email,
        'password' => 'secret12345',
    ])->json('data.token');

    $this->postJson('/api/v1/auth/login', [
        'identifier' => $this->user->email,
        'password' => 'secret12345',
    ])->assertOk();

    $this->withToken($first)->postJson('/api/v1/auth/logout', ['all' => true])->assertOk();

    expect(AuthSession::where('user_id', $this->user->id)->count())->toBe(0)
        ->and($this->user->tokens()->count())->toBe(0);

    $this->freshAuth()->withToken($first)->getJson('/api/v1/auth/me')->assertStatus(401);
});

test('requires authentication for protected endpoints', function () {
    $this->getJson('/api/v1/auth/me')->assertStatus(401);
    $this->getJson('/api/v1/auth/sessions')->assertStatus(401);
    $this->postJson('/api/v1/auth/change-password')->assertStatus(401);
});
