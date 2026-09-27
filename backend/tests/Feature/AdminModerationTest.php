<?php

use App\Models\AuditLog;
use App\Models\Report;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;

uses(RefreshDatabase::class);

function moderationAdmin(): User
{
    $admin = User::factory()->create();
    $admin->assignRole('super_admin');

    return $admin;
}

test('a user can submit and list their reports', function () {
    $user = User::factory()->create();
    $target = User::factory()->create();

    $this->actingAs($user)->postJson('/api/v1/reports', [
        'entity_type' => 'user',
        'entity_id' => $target->id,
        'category' => 'fraud',
        'description' => 'حساب وهمي',
    ])->assertStatus(201)
        ->assertJsonPath('data.entity_type', 'user')
        ->assertJsonPath('data.category', 'fraud')
        ->assertJsonPath('data.status', 'open');

    $this->actingAs($user)->getJson('/api/v1/reports')
        ->assertOk()
        ->assertJsonCount(1, 'data');

    $other = User::factory()->create();
    $this->actingAs($other)->getJson('/api/v1/reports')
        ->assertOk()
        ->assertJsonCount(0, 'data');

    expect(AuditLog::where('action', 'user.report.create')->count())->toBe(1);
});

test('reporting is validated against category and existing entity', function () {
    $user = User::factory()->create();

    $this->actingAs($user)->postJson('/api/v1/reports', [
        'entity_type' => 'user',
        'entity_id' => 999999,
        'category' => 'fraud',
    ])->assertStatus(422)
        ->assertJsonPath('errors.0.code', 'validation_error');

    $this->actingAs($user)->postJson('/api/v1/reports', [
        'entity_type' => 'product',
        'entity_id' => 1,
        'category' => 'fraud',
    ])->assertStatus(422);

    $this->actingAs($user)->postJson('/api/v1/reports', [
        'entity_type' => 'user',
        'entity_id' => 1,
        'category' => 'unknown',
    ])->assertStatus(422);
});

test('super_admin can list, filter and moderate reports', function () {
    $admin = moderationAdmin();
    $target = User::factory()->create();

    Report::create([
        'user_id' => $target->id,
        'entity_type' => 'user',
        'entity_id' => $target->id,
        'category' => 'fraud',
        'description' => 'محتوى مخالف',
        'status' => 'open',
    ]);

    Report::create([
        'user_id' => $target->id,
        'entity_type' => 'user',
        'entity_id' => $target->id,
        'category' => 'abuse',
        'description' => 'محتوى مسيء',
        'status' => 'resolved',
    ]);

    $this->actingAs($admin)->getJson('/api/v1/admin/reports?status=open&category=fraud')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.reporter.id', $target->id);

    $reportId = Report::query()->where('status', 'open')->firstOrFail()->id;

    $this->actingAs($admin)->patchJson("/api/v1/admin/reports/{$reportId}", [
        'status' => 'resolved',
        'moderation_note' => 'تمت المراجعة وحذف المحتوى.',
    ])->assertOk()
        ->assertJsonPath('data.status', 'resolved')
        ->assertJsonPath('data.moderation_note', 'تمت المراجعة وحذف المحتوى.');

    expect($reportId)->not->toBeNull();
    $report = Report::findOrFail($reportId);
    expect($report->status->value)->toBe('resolved')
        ->and($report->resolved_by)->toBe($admin->id);

    expect(AuditLog::where('action', 'moderation.report.update')->count())->toBe(1);
});

test('moderation and dashboard endpoints are permission-guarded', function () {
    $customer = User::factory()->create();

    $this->actingAs($customer)->getJson('/api/v1/admin/reports')->assertStatus(403);
    $this->actingAs($customer)->getJson('/api/v1/admin/dashboard/summary')->assertStatus(403);

    $support = User::factory()->create();
    $support->assignRole('support');

    $this->actingAs($support)->getJson('/api/v1/admin/reports')->assertStatus(403);
    $this->actingAs($support)->getJson('/api/v1/admin/dashboard/summary')->assertStatus(403);
});

test('dashboard summary aggregates live counts', function () {
    $admin = moderationAdmin();
    $admin2 = User::factory()->create();

    expect($admin->hasRole('super_admin'))->toBeTrue();

    $report = Report::create([
        'user_id' => $admin2->id,
        'entity_type' => 'user',
        'entity_id' => $admin2->id,
        'category' => 'spam',
        'status' => 'open',
    ]);

    $this->actingAs($admin)->getJson('/api/v1/admin/dashboard/summary')
        ->assertOk()
        ->assertJsonPath('data.users.total', DB::table('users')->count())
        ->assertJsonPath('data.moderation.open_reports', 1)
        ->assertJsonPath('data.feature_flags.total', 0)
        ->assertJsonStructure([
            'data' => ['users' => ['total', 'by_role'], 'audit' => ['total'], 'moderation' => ['open_reports'], 'sessions' => ['total']],
        ]);
});
