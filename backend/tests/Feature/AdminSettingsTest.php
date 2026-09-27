<?php

use App\Models\AuditLog;
use App\Models\FeatureFlag;
use App\Models\Setting;
use App\Models\User;
use App\Support\Api\Pagination;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Request;
use Tests\Support\ApiContract;

uses(RefreshDatabase::class);

function settingsAdmin(): User
{
    $admin = User::factory()->create();
    $admin->assignRole('super_admin');

    return $admin;
}

test('super_admin can list and update settings', function () {
    $admin = settingsAdmin();

    Setting::set('site.name', 'SHBKNY', 'general', true);
    Setting::set('billing.vat', 15.0, 'billing');

    $list = $this->actingAs($admin)->getJson('/api/v1/admin/settings?group=general');

    $list->assertOk()
        ->assertJsonStructure(['data', 'meta' => ['pagination'], 'errors'])
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.key', 'site.name')
        ->assertJsonPath('data.0.value', 'SHBKNY');

    ApiContract::assertValid($list);

    $this->actingAs($admin)->putJson('/api/v1/admin/settings', [
        'settings' => [
            ['key' => 'site.name', 'value' => 'SHBKNY Store'],
            ['key' => 'new.flag', 'value' => ['a' => 1], 'group' => 'custom', 'is_public' => false],
        ],
    ])->assertOk()
        ->assertJsonPath('meta.updated', 2);

    expect(Setting::get('site.name'))->toBe('SHBKNY Store')
        ->and(Setting::get('new.flag'))->toBe(['a' => 1])
        ->and(Setting::get('missing', 'fallback'))->toBe('fallback');

    expect(AuditLog::where('action', 'admin.settings.update')->count())->toBe(1);
});

test('settings endpoints are permission-guarded', function () {
    $finance = User::factory()->create();
    $finance->assignRole('finance');

    $this->actingAs($finance)->getJson('/api/v1/admin/settings')->assertOk();

    $this->actingAs($finance)->putJson('/api/v1/admin/settings', [
        'settings' => [['key' => 'site.name', 'value' => 'x']],
    ])->assertStatus(403);
});

test('settings keys must match the allowed pattern', function () {
    $admin = settingsAdmin();

    $this->actingAs($admin)->putJson('/api/v1/admin/settings', [
        'settings' => [['key' => 'Invalid Key', 'value' => 'x']],
    ])->assertStatus(422)
        ->assertJsonPath('errors.0.code', 'validation_error');
});

test('super_admin can list and toggle feature flags', function () {
    $admin = settingsAdmin();

    FeatureFlag::set('user.registration', 'التسجيل مفتوح', true, 'يسمح بإنشاء حسابات.');

    $flags = $this->actingAs($admin)->getJson('/api/v1/admin/feature-flags?is_enabled=1');

    $flags->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.key', 'user.registration')
        ->assertJsonPath('data.0.is_enabled', true);

    ApiContract::assertValid($flags);

    $this->actingAs($admin)->putJson('/api/v1/admin/feature-flags', [
        'feature_flags' => [
            ['key' => 'user.registration', 'name' => 'التسجيل مفتوح', 'is_enabled' => false],
            ['key' => 'checkout.installments', 'name' => 'الدفع بالتقسيط', 'is_enabled' => true],
        ],
    ])->assertOk()
        ->assertJsonPath('meta.updated', 2);

    expect(FeatureFlag::isEnabled('user.registration'))->toBeFalse()
        ->and(FeatureFlag::isEnabled('checkout.installments'))->toBeTrue()
        ->and(FeatureFlag::isEnabled('unknown.flag', true))->toBeTrue();
});

test('feature flag endpoints are permission-guarded', function () {
    $marketing = User::factory()->create();
    $marketing->assignRole('marketing');

    $this->actingAs($marketing)->getJson('/api/v1/admin/feature-flags')->assertOk();

    $this->actingAs($marketing)->putJson('/api/v1/admin/feature-flags', [
        'feature_flags' => [['key' => 'x', 'name' => 'X', 'is_enabled' => true]],
    ])->assertStatus(403);

    $customer = User::factory()->create();

    $this->actingAs($customer)->getJson('/api/v1/admin/settings')->assertStatus(403);
    $this->actingAs($customer)->getJson('/api/v1/admin/feature-flags')->assertStatus(403);
});

test('pagination cap and default resolve from manageable settings', function () {
    Setting::set('api.pagination.max_per_page', 25, 'api');
    Setting::set('api.pagination.default_per_page', 5, 'api');

    expect(Pagination::perPage(Request::create('/items?per_page=100')))->toBe(25)
        ->and(Pagination::perPage(Request::create('/items')))->toBe(5)
        ->and(Pagination::perPage(Request::create('/items?per_page=1')))->toBe(1);

    Setting::set('api.pagination.max_per_page', 100, 'api');
    Setting::set('api.pagination.default_per_page', 15, 'api');

    expect(Pagination::perPage(Request::create('/items?per_page=100')))->toBe(100);
});
