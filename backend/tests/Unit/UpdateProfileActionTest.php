<?php

use App\Domain\Users\Actions\UpdateProfileAction;
use App\Models\AuditLog;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

test('updates the profile name, locale and currency', function () {
    $user = User::factory()->create(['locale' => 'ar', 'currency' => 'egp']);

    (app(UpdateProfileAction::class))->run($user, [
        'name' => 'اسم محدث',
        'locale' => 'en',
        'currency' => 'USD',
    ]);

    $fresh = $user->fresh();
    expect($fresh->name)->toBe('اسم محدث')
        ->and($fresh->locale)->toBe('en')
        ->and($fresh->currency)->toBe('usd');
});

test('uppercases the country and persists the region', function () {
    $user = User::factory()->create();

    (app(UpdateProfileAction::class))->run($user, [
        'country' => 'kw',
        'region' => 'حولي',
    ]);

    $fresh = $user->fresh();
    expect($fresh->country)->toBe('KW')
        ->and($fresh->region)->toBe('حولي');
});

test('filters notification preferences to the allowed keys only', function () {
    $user = User::factory()->create();

    (app(UpdateProfileAction::class))->run($user, [
        'notification_preferences' => [
            'marketing' => true,
            'order_updates' => false,
            'injected_evil_key' => true,
        ],
    ]);

    $preferences = $user->fresh()->notification_preferences;
    expect($preferences)->toHaveKeys(['marketing', 'order_updates'])
        ->and($preferences)->not->toHaveKey('injected_evil_key')
        ->and($preferences['marketing'])->toBeTrue()
        ->and($preferences['order_updates'])->toBeFalse();
});

test('logs an audit entry on profile update', function () {
    $user = User::factory()->create();

    (app(UpdateProfileAction::class))->run($user, ['name' => 'محدث']);

    expect(AuditLog::where('action', 'profile.update')->where('entity_id', (string) $user->id)->exists())->toBeTrue();
});
