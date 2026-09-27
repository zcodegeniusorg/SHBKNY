<?php

use App\Models\AuditLog;
use App\Models\LegalPage;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\Support\ApiContract;

uses(RefreshDatabase::class);

function legalAdmin(): User
{
    $admin = User::factory()->create();
    $admin->assignRole('super_admin');

    return $admin;
}

test('public legal pages endpoint returns only published pages', function () {
    LegalPage::set('terms', 'الشروط والأحكام', 'نص الشروط.', true);
    LegalPage::set('privacy-policy', 'سياسة الخصوصية', 'نص السياسة.', true);
    LegalPage::set('draft', 'مسودة', 'غير منشورة.', false);

    $response = $this->getJson('/api/v1/legal-pages/terms');

    $response->assertOk()
        ->assertJsonPath('data.title', 'الشروط والأحكام')
        ->assertJsonPath('data.content', 'نص الشروط.')
        ->assertJsonMissingPath('data.is_active');

    ApiContract::assertValid($response);

    $this->getJson('/api/v1/legal-pages/draft')->assertStatus(404);
    $this->getJson('/api/v1/legal-pages/unknown')->assertStatus(404)
        ->assertJsonPath('errors.0.code', 'not_found');
});

test('legal page cache reflects published toggles', function () {
    LegalPage::set('terms', 'الشروط والأحكام', 'نص الشروط.', true);

    expect(LegalPage::content('terms'))->toBe('نص الشروط.')
        ->and(LegalPage::content('privacy-policy', 'fallback'))->toBe('fallback');

    LegalPage::set('terms', 'الشروط والأحكام', 'نص محدّث.', true);

    expect(LegalPage::content('terms'))->toBe('نص محدّث.');

    LegalPage::set('terms', 'الشروط والأحكام', 'نص.', false);

    expect(LegalPage::content('terms'))->toBeNull();
});

test('super_admin can list and update legal pages', function () {
    $admin = legalAdmin();
    LegalPage::set('terms', 'الشروط والأحكام', 'نص الشروط.', true);

    $list = $this->actingAs($admin)->getJson('/api/v1/admin/legal-pages?is_active=1');

    $list->assertOk()
        ->assertJsonStructure(['data', 'meta' => ['pagination'], 'errors'])
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.key', 'terms');

    ApiContract::assertValid($list);

    $this->actingAs($admin)->putJson('/api/v1/admin/legal-pages', [
        'legal_pages' => [
            ['key' => 'terms', 'title' => 'الشروط المحدثة', 'content' => 'نص جديد.', 'is_active' => true],
            ['key' => 'refund-policy', 'title' => 'سياسة الاسترجاع', 'content' => 'نص الاسترجاع.', 'is_active' => false],
        ],
    ])->assertOk()
        ->assertJsonPath('meta.updated', 2);

    expect(LegalPage::query()->where('key', 'refund-policy')->exists())->toBeTrue()
        ->and(LegalPage::content('terms'))->toBe('نص جديد.')   // terms still active
        ->and(LegalPage::content('refund-policy'))->toBeNull(); // inactive

    expect(AuditLog::where('action', 'admin.legal_pages.update')->count())->toBe(1);
});

test('legal page admin endpoints are permission-guarded', function () {
    $finance = User::factory()->create();
    $finance->assignRole('finance');

    $this->actingAs($finance)->getJson('/api/v1/admin/legal-pages')->assertOk();

    $this->actingAs($finance)->putJson('/api/v1/admin/legal-pages', [
        'legal_pages' => [['key' => 'terms', 'title' => 'x', 'content' => 'y', 'is_active' => true]],
    ])->assertStatus(403);

    $customer = User::factory()->create();

    $this->actingAs($customer)->getJson('/api/v1/admin/legal-pages')->assertStatus(403);
});
