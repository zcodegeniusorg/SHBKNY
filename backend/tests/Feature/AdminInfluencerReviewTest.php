<?php

use App\Models\Influencer;
use App\Models\User;
use App\Support\Influencers\InfluencerStatus;
use Illuminate\Foundation\Testing\RefreshDatabase;

/**
 * تغطية تفويض لوحة الأدمن على المشاهير (نطاق 5.1 — قسم 48).
 *
 * كل اختبار هنا كان يرجع **500** قبل التصحيح: `abort(403, ...)` يرمي
 * `HttpException` عاديًا لا `AccessDeniedHttpException` فيقع في معالج
 * `Throwable` العام (`bootstrap/app.php:118`). المعالج الصحيح هو
 * `AuthorizationException` في `bootstrap/app.php:83`.
 */
uses(RefreshDatabase::class);

function adminInfluencer(): Influencer
{
    return Influencer::factory()->create([
        'status' => InfluencerStatus::PendingReview,
        'username' => 'pending_admin_case',
    ]);
}

test('a role with influencers.view only cannot review an application', function () {
    $influencer = adminInfluencer();
    /*
     * `moderation` له `influencers.view` فقط (`RolePermissionSeeder:61`) —
     * فدوره يصل إلى اللوحة ولا يصل إلى قرار الاعتماد. `marketing` ليس بديلاً:
     * عنده `manage` أيضاً (`RolePermissionSeeder:66`).
     */
    $moderation = User::factory()->create();
    $moderation->assignRole('moderation');

    $this->actingAs($moderation)
        ->postJson("/api/v1/admin/influencers/{$influencer->public_id}/review", [
            'decision' => 'active',
        ])
        ->assertForbidden()
        ->assertJsonPath('errors.0.code', 'forbidden');
});

test('a review attempt without permission leaves the status untouched', function () {
    $influencer = adminInfluencer();
    $moderation = User::factory()->create();
    $moderation->assignRole('moderation');

    $this->actingAs($moderation)
        ->postJson("/api/v1/admin/influencers/{$influencer->public_id}/review", [
            'decision' => 'active',
        ])
        ->assertForbidden();

    expect($influencer->refresh()->status)->toBe(InfluencerStatus::PendingReview);
});

test('a permitted admin can approve an application', function () {
    $influencer = adminInfluencer();
    $admin = User::factory()->create();
    $admin->assignRole('super_admin');

    $this->actingAs($admin)
        ->postJson("/api/v1/admin/influencers/{$influencer->public_id}/review", [
            'decision' => 'active',
        ])
        ->assertOk()
        ->assertJsonPath('data.status', 'active');
});

test('a rejection requires a reason', function () {
    $influencer = adminInfluencer();
    $admin = User::factory()->create();
    $admin->assignRole('super_admin');

    $this->actingAs($admin)
        ->postJson("/api/v1/admin/influencers/{$influencer->public_id}/review", [
            'decision' => 'rejected',
        ])
        ->assertStatus(422)
        ->assertJsonPath('errors.0.code', 'validation_error');

    expect($influencer->refresh()->status)->toBe(InfluencerStatus::PendingReview);
});

test('an unknown decision is refused without permission checks leaking', function () {
    $influencer = adminInfluencer();
    $admin = User::factory()->create();
    $admin->assignRole('super_admin');

    $this->actingAs($admin)
        ->postJson("/api/v1/admin/influencers/{$influencer->public_id}/review", [
            'decision' => 'suspended',
        ])
        ->assertStatus(422);
});

test('a guest cannot review', function () {
    $influencer = adminInfluencer();

    $this->postJson("/api/v1/admin/influencers/{$influencer->public_id}/review", [
        'decision' => 'active',
    ])->assertUnauthorized();
});

test('reviewing an unknown influencer returns 404 not 500', function () {
    $admin = User::factory()->create();
    $admin->assignRole('super_admin');

    $this->actingAs($admin)
        ->postJson('/api/v1/admin/influencers/01ARZ3NDEKTSV4RRFFQ69G5FAV/review', [
            'decision' => 'active',
        ])
        ->assertNotFound();
});

test('a role with view only cannot hide a profile either', function () {
    $influencer = adminInfluencer();
    $moderation = User::factory()->create();
    $moderation->assignRole('moderation');

    $this->actingAs($moderation)
        ->patchJson("/api/v1/admin/influencers/{$influencer->public_id}", [
            'is_hidden' => true,
            'hidden_reason' => 'سبب',
        ])
        ->assertForbidden()
        ->assertJsonPath('errors.0.code', 'forbidden');
});

test('hiding a profile without a reason is refused by validation', function () {
    $influencer = adminInfluencer();
    $admin = User::factory()->create();
    $admin->assignRole('super_admin');

    $this->actingAs($admin)
        ->patchJson("/api/v1/admin/influencers/{$influencer->public_id}", [
            'is_hidden' => true,
        ])
        ->assertStatus(422);
});

test('the admin list includes hidden profiles', function () {
    $hidden = Influencer::factory()->create([
        'is_hidden' => true,
        'username' => 'hidden_admin_case',
    ]);

    $admin = User::factory()->create();
    $admin->assignRole('super_admin');

    $this->actingAs($admin)
        ->getJson('/api/v1/admin/influencers')
        ->assertOk()
        ->assertJsonFragment(['username' => $hidden->username]);
});

test('the admin list denies a role without influencers.view', function () {
    $support = User::factory()->create();
    $support->assignRole('support');

    $this->actingAs($support)
        ->getJson('/api/v1/admin/influencers')
        ->assertForbidden()
        ->assertJsonPath('errors.0.code', 'forbidden');
});

test('the admin list allows a role with influencers.view only', function () {
    $storeManagement = User::factory()->create();
    $storeManagement->assignRole('store_management');

    $this->actingAs($storeManagement)
        ->getJson('/api/v1/admin/influencers')
        ->assertOk();
});
