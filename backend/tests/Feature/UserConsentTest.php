<?php

use App\Domain\Users\Models\UserConsent;
use App\Models\AuditLog;
use App\Models\LegalPage;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\Support\ApiContract;

uses(RefreshDatabase::class);

function legalPage(string $key = 'privacy-policy', int $version = 1, bool $mandatory = true): LegalPage
{
    return LegalPage::set($key, 'سياسة', 'نص السياسة.', true, $version, $mandatory);
}

test('consent store creates a consent entry and logs an audit entry', function () {
    $user = User::factory()->create();
    legalPage('privacy-policy', 2);

    $this->actingAs($user)->postJson('/api/v1/profile/consents', [
        'policy_key' => 'privacy-policy',
        'policy_version' => '2',
    ])->assertStatus(201)
        ->assertJsonPath('data.policy_key', 'privacy-policy')
        ->assertJsonPath('data.policy_version', '2')
        ->assertJsonPath('data.consent_type', 'agreement');

    expect(UserConsent::where('user_id', $user->id)->count())->toBe(1)
        ->and(AuditLog::where('action', 'user.consent')->count())->toBe(1);
});

test('consent store is idempotent for the same policy version', function () {
    $user = User::factory()->create();
    legalPage('privacy-policy', 1);

    $this->actingAs($user)->postJson('/api/v1/profile/consents', [
        'policy_key' => 'privacy-policy',
        'policy_version' => '1',
    ])->assertStatus(201);

    $this->actingAs($user)->postJson('/api/v1/profile/consents', [
        'policy_key' => 'privacy-policy',
        'policy_version' => '1',
    ])->assertStatus(200);

    expect(UserConsent::where('user_id', $user->id)->count())->toBe(1);
});

test('consent store records a rejection type explicitly for an optional policy', function () {
    $user = User::factory()->create();
    legalPage('marketing-emails', 1, false);

    $this->actingAs($user)->postJson('/api/v1/profile/consents', [
        'policy_key' => 'marketing-emails',
        'policy_version' => '1',
        'consent_type' => 'rejection',
    ])->assertStatus(201)
        ->assertJsonPath('data.consent_type', 'rejection');
});

test('consent store rejects an unknown or inactive policy', function () {
    $user = User::factory()->create();

    $this->actingAs($user)->postJson('/api/v1/profile/consents', [
        'policy_key' => 'unknown-policy',
        'policy_version' => '1',
    ])->assertStatus(422)
        ->assertJsonPath('errors.0.code', 'validation_error')
        ->assertJsonPath('errors.0.details.policy_key', ['السياسة غير متاحة حاليًا.']);
});

test('consent store rejects rejecting a mandatory policy', function () {
    $user = User::factory()->create();
    legalPage('terms', 1, true);

    $this->actingAs($user)->postJson('/api/v1/profile/consents', [
        'policy_key' => 'terms',
        'policy_version' => '1',
        'consent_type' => 'rejection',
    ])->assertStatus(422)
        ->assertJsonPath('errors.0.details.terms', ['الموافقة على هذه السياسة إلزامية للمتابعة.']);
});

test('consent required lists mandatory policies without agreement and clears after consent', function () {
    $user = User::factory()->create();
    legalPage('terms', 1, true);
    legalPage('privacy-policy', 1, true);

    $this->actingAs($user)->getJson('/api/v1/profile/consents/required')
        ->assertOk()
        ->assertJsonCount(2, 'data')
        ->assertJsonPath('data.0.key', 'privacy-policy');

    ApiContract::assertValid(
        $this->actingAs($user)->getJson('/api/v1/profile/consents/required'),
    );

    $this->actingAs($user)->postJson('/api/v1/profile/consents', [
        'policy_key' => 'privacy-policy',
        'policy_version' => '1',
    ])->assertStatus(201);

    $this->actingAs($user)->getJson('/api/v1/profile/consents/required')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.key', 'terms');
});

test('consent required excludes optional policies', function () {
    $user = User::factory()->create();
    legalPage('terms', 1, true);
    legalPage('marketing-emails', 1, false);

    $this->actingAs($user)->getJson('/api/v1/profile/consents/required')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.key', 'terms');
});

test('consent store rejects the old version after a mandatory policy update', function () {
    $user = User::factory()->create();
    $page = legalPage('terms', 1, true);

    $this->actingAs($user)->postJson('/api/v1/profile/consents', [
        'policy_key' => 'terms',
        'policy_version' => '1',
    ])->assertStatus(201);

    // admin bumps the version — old consent no longer satisfies the gate
    $page->update(['version' => 2]);

    $this->actingAs($user)->getJson('/api/v1/profile/consents/required')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.version', 2);

    // storing against the stale version is rejected
    $this->actingAs($user)->postJson('/api/v1/profile/consents', [
        'policy_key' => 'terms',
        'policy_version' => '1',
    ])->assertStatus(422)
        ->assertJsonPath('errors.0.details.policy_version', ['إصدار السياسة غير متطابق مع النسخة المنشورة.']);

    // agreeing to the current version clears the requirement
    $this->actingAs($user)->postJson('/api/v1/profile/consents', [
        'policy_key' => 'terms',
        'policy_version' => '2',
    ])->assertStatus(201);

    $this->actingAs($user)->getJson('/api/v1/profile/consents/required')
        ->assertOk()
        ->assertJsonCount(0, 'data');
});

test('consent index lists only the current user consents', function () {
    $user = User::factory()->create();
    $other = User::factory()->create();

    UserConsent::factory()->for($user)->create(['policy_key' => 'privacy-policy']);
    UserConsent::factory()->for($other)->create(['policy_key' => 'terms']);

    $this->actingAs($user)->getJson('/api/v1/profile/consents')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.policy_key', 'privacy-policy');
});
