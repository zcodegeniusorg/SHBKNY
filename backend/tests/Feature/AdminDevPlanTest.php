<?php

use App\Models\DevPlanIssue;
use App\Models\DevPlanItem;
use App\Models\DevPlanScope;
use App\Models\User;
use App\Support\Developer\DevPlanStatus;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Artisan;

/*
 * خطة التطوير —本页 للـdeveloper فقط.
 *
 * التغطية: حماية المسارات بالصلاحيات،形状 الـresponse وفلاتره، انعكاس حالة
 * النطاق بعد تغيير بند، وإضافة issue محلي بلا أي كتابة على GitHub.
 */

uses(RefreshDatabase::class);

/* بنية الاستيراد الفعلية من PLAN.md: 43 نطاقًا + 1.9.1 = 44، و388 بندًا، و49 issue. */
function devPlanDeveloper(): User
{
    $user = User::factory()->create();
    $user->assignRole('developer');

    return $user;
}

function devPlanSeedImport(): void
{
    Artisan::call('dev-plans:import');
}

test('developer can read the whole plan tree', function () {
    $developer = devPlanDeveloper();
    devPlanSeedImport();

    $response = $this->actingAs($developer)->getJson('/api/v1/admin/dev-plans');

    $response->assertOk()
        ->assertJsonPath('meta.counts.scopes', 44)
        ->assertJsonPath('meta.counts.items', 388)
        ->assertJsonPath('meta.counts.issues', 49)
        ->assertJsonPath('meta.counts.done', 208);

    $scopes = $response->json('data');
    expect($scopes)->toHaveCount(44);

    /* الترتيب كما في PLAN.md، وأول نطاق هو 1.1. */
    expect($scopes[0]['code'])->toBe('1.1')
        ->and($scopes[0]['phase'])->toBe(1);

    /* النطاق الفرعي 1.9.1 يُستورد كنطاق مستقل لا كبنود داخل 1.9. */
    expect(collect($scopes)->pluck('code')->all())->toContain('1.9.1');
});

test('every phase is derived from the scope code prefix', function () {
    $developer = devPlanDeveloper();
    devPlanSeedImport();

    $scopes = $this->actingAs($developer)->getJson('/api/v1/admin/dev-plans')->json('data');

    foreach ($scopes as $scope) {
        expect($scope['phase'])->toBe((int) explode('.', $scope['code'])[0]);
    }
});

test('an issue whose title starts with a scope code is attached to that scope', function () {
    $developer = devPlanDeveloper();
    devPlanSeedImport();

    $response = $this->actingAs($developer)->getJson('/api/v1/admin/dev-plans');
    $scopes = $response->json('data');

    /* issues النطاق تُحمَّل على النطاق نفسه (`issues`) لا على البنود. */
    $scope33 = collect($scopes)->firstWhere('code', '3.3');
    expect($scope33)->not->toBeNull();

    /* issue #14 عنوانه "3.3 — …" فيُربط بالنطاق 3.3 ولا يتكرر في standalone. */
    expect(collect($scope33['issues'])->pluck('source_number')->all())->toContain(14);

    $standalone = collect($response->json('meta.standalone_issues'))->pluck('source_number');
    expect($standalone->all())->not->toContain(14)
        ->and($standalone->all())->toContain(47);

    /* النص لا يتكرر: issue النطاق موجود مرة واحدة في الشجرة كلها. */
    $everywhere = collect($scopes)->pluck('issues')->collapse()
        ->merge(collect($scopes)->pluck('items')->pluck('issues')->collapse())
        ->merge($standalone)
        ->filter(fn ($issue): bool => is_array($issue))
        ->pluck('source_number');

    expect($everywhere->duplicates()->all())->toBe([]);
});

test('the phase filter narrows the tree', function () {
    $developer = devPlanDeveloper();
    devPlanSeedImport();

    $scopes = $this->actingAs($developer)->getJson('/api/v1/admin/dev-plans?phase=3')->json('data');

    expect($scopes)->not->toBeEmpty();
    foreach ($scopes as $scope) {
        expect($scope['phase'])->toBe(3);
    }
});

test('the issue_type filter keeps only scopes holding that type', function () {
    $developer = devPlanDeveloper();
    devPlanSeedImport();

    $scopes = $this->actingAs($developer)->getJson('/api/v1/admin/dev-plans?issue_type=bug')->json('data');

    /* #44 و#47 و#48 من نوع bug، وكلها مستقلة ⇒ لا يبقى أي نطاق يحمل هذا النوع. */
    expect($scopes)->toBe([]);

    $bugIssues = collect($this->actingAs($developer)->getJson('/api/v1/admin/dev-plans?issue_type=bug')->json('meta.standalone_issues'))
        ->pluck('source_number');
    expect($bugIssues->all())->toContain(47, 48);
});

test('the text search matches scope and item titles', function () {
    $developer = devPlanDeveloper();
    devPlanSeedImport();

    $scopes = $this->actingAs($developer)->getJson('/api/v1/admin/dev-plans?q=Meilisearch')->json('data');

    expect(collect($scopes)->pluck('code')->all())->toContain('1.1');
});

test('a role without dev_plans.view is forbidden', function () {
    foreach (['super_admin', 'customer', 'store', 'marketing'] as $role) {
        $user = User::factory()->create();
        $user->assignRole($role);

        $this->actingAs($user)
            ->getJson('/api/v1/admin/dev-plans')
            ->assertStatus($role === 'super_admin' ? 200 : 403);
    }
});

test('the plan endpoints require authentication', function () {
    $this->getJson('/api/v1/admin/dev-plans')->assertStatus(401);
    $this->postJson('/api/v1/admin/dev-plans/issues', [])->assertStatus(401);
});

test('changing an item status re-derives its scope status and mirrors is_done', function () {
    $developer = devPlanDeveloper();

    $scope = DevPlanScope::factory()->create(['status' => 'in_progress']);
    $item = DevPlanItem::factory()->for($scope, 'scope')->create([
        'status' => DevPlanStatus::Todo,
        'is_done' => false,
    ]);

    $this->actingAs($developer)
        ->patchJson("/api/v1/admin/dev-plans/items/{$item->getKey()}", ['status' => 'done'])
        ->assertOk()
        ->assertJsonPath('data.status', 'done')
        ->assertJsonPath('data.is_done', true);

    /* آخر بند في النطاق صار done ⇐ النطاق كله done. */
    $this->assertDatabaseHas('dev_plan_scopes', [
        'id' => $scope->getKey(),
        'status' => 'done',
    ]);
});

test('a scope moves to in_progress when only one of its items is done', function () {
    $developer = devPlanDeveloper();

    $scope = DevPlanScope::factory()->create(['status' => 'todo']);
    DevPlanItem::factory()->for($scope, 'scope')->create([
        'status' => DevPlanStatus::Todo,
    ]);
    $second = DevPlanItem::factory()->for($scope, 'scope')->create([
        'status' => DevPlanStatus::Todo,
    ]);

    $this->actingAs($developer)
        ->patchJson("/api/v1/admin/dev-plans/items/{$second->getKey()}", ['status' => 'done'])
        ->assertOk();

    $this->assertDatabaseHas('dev_plan_scopes', [
        'id' => $scope->getKey(),
        'status' => 'in_progress',
    ]);
});

test('an unknown status is rejected with 422', function () {
    $developer = devPlanDeveloper();
    $item = DevPlanItem::factory()->create();

    $this->actingAs($developer)
        ->patchJson("/api/v1/admin/dev-plans/items/{$item->getKey()}", ['status' => 'archived'])
        ->assertStatus(422)
        ->assertJsonPath('errors.0.code', 'validation_error')
        ->assertJsonStructure(['errors' => [['details' => ['status']]]]);

    /* الرفض لا يكتب شيئًا. */
    $this->assertDatabaseMissing('audit_logs', ['action' => 'developer.dev_plan.item_status']);
});

test('a developer can create a local issue that never touches GitHub', function () {
    $developer = devPlanDeveloper();
    $scope = DevPlanScope::factory()->create();

    $this->actingAs($developer)
        ->postJson('/api/v1/admin/dev-plans/issues', [
            'title' => 'بند محلي جديد',
            'body' => 'وصف البند',
            'local_status' => 'in_progress',
            'issue_type' => 'bug',
            'dev_plan_scope_id' => $scope->getKey(),
        ])
        ->assertCreated()
        ->assertJsonPath('data.source', 'local')
        ->assertJsonPath('data.source_number', null)
        ->assertJsonPath('data.source_url', null)
        ->assertJsonPath('data.status', 'open')
        ->assertJsonPath('data.local_status', 'in_progress')
        ->assertJsonPath('data.issue_type', 'bug');

    $this->assertDatabaseHas('dev_plan_issues', [
        'title' => 'بند محلي جديد',
        'source' => 'local',
        'dev_plan_scope_id' => $scope->getKey(),
    ]);
});

test('a local issue created without a scope stays standalone', function () {
    $developer = devPlanDeveloper();

    $this->actingAs($developer)
        ->postJson('/api/v1/admin/dev-plans/issues', [
            'title' => 'issue مستقل',
            'local_status' => 'todo',
        ])
        ->assertCreated()
        ->assertJsonPath('data.dev_plan_scope_id', null);

    $standalone = $this->actingAs($developer)
        ->getJson('/api/v1/admin/dev-plans')
        ->json('meta.standalone_issues');

    expect(collect($standalone)->pluck('title')->all())->toContain('issue مستقل');
});

test('a local issue attached to an item inherits the item scope', function () {
    $developer = devPlanDeveloper();
    $item = DevPlanItem::factory()->create();

    $this->actingAs($developer)
        ->postJson('/api/v1/admin/dev-plans/issues', [
            'title' => 'issue مرتبط ببند',
            'local_status' => 'todo',
            'dev_plan_item_id' => $item->getKey(),
        ])
        ->assertCreated()
        ->assertJsonPath('data.dev_plan_scope_id', $item->dev_plan_scope_id);
});

test('an item from another scope is rejected with 422', function () {
    $developer = devPlanDeveloper();
    $scopeA = DevPlanScope::factory()->create();
    $itemB = DevPlanItem::factory()->for(DevPlanScope::factory(), 'scope')->create();

    $this->actingAs($developer)
        ->postJson('/api/v1/admin/dev-plans/issues', [
            'title' => 'ارتباط غير متسق',
            'local_status' => 'todo',
            'dev_plan_scope_id' => $scopeA->getKey(),
            'dev_plan_item_id' => $itemB->getKey(),
        ])
        ->assertStatus(422);

    $this->assertDatabaseMissing('dev_plan_issues', ['title' => 'ارتباط غير متسق']);
});

test('issue creation requires a title and a valid status', function () {
    $developer = devPlanDeveloper();

    $this->actingAs($developer)
        ->postJson('/api/v1/admin/dev-plans/issues', ['title' => '', 'local_status' => 'nope'])
        ->assertStatus(422)
        ->assertJsonPath('errors.0.code', 'validation_error')
        ->assertJsonStructure(['errors' => [['details' => ['title', 'local_status']]]]);
});

test('every write is audited', function () {
    $developer = devPlanDeveloper();
    $scope = DevPlanScope::factory()->create();
    $item = DevPlanItem::factory()->for($scope, 'scope')->create();

    $this->actingAs($developer)
        ->patchJson("/api/v1/admin/dev-plans/items/{$item->getKey()}", ['status' => 'done'])
        ->assertOk();

    $this->assertDatabaseHas('audit_logs', [
        'action' => 'developer.dev_plan.item_status',
        'entity_type' => DevPlanItem::class,
        'entity_id' => (string) $item->getKey(),
    ]);

    /* إعادة اشتقاق حالة النطاق تُسجَّل هي الأخرى. */
    $this->assertDatabaseHas('audit_logs', [
        'action' => 'developer.dev_plan.scope_status',
        'entity_type' => DevPlanScope::class,
        'entity_id' => (string) $scope->getKey(),
    ]);

    $this->actingAs($developer)
        ->postJson('/api/v1/admin/dev-plans/issues', ['title' => 'issue مُدقَّق', 'local_status' => 'todo'])
        ->assertCreated();

    $this->assertDatabaseHas('audit_logs', ['action' => 'developer.dev_plan.issue_create']);
});

test('a read-only developer cannot change statuses or add issues', function () {
    $readOnly = User::factory()->create();
    $readOnly->givePermissionTo('dev_plans.view');

    $item = DevPlanItem::factory()->create();

    $this->actingAs($readOnly)
        ->getJson('/api/v1/admin/dev-plans')
        ->assertOk();

    $this->actingAs($readOnly)
        ->patchJson("/api/v1/admin/dev-plans/items/{$item->getKey()}", ['status' => 'done'])
        ->assertStatus(403);

    $this->actingAs($readOnly)
        ->postJson('/api/v1/admin/dev-plans/issues', ['title' => 'ممنوع', 'local_status' => 'todo'])
        ->assertStatus(403);

    $this->assertDatabaseMissing('dev_plan_issues', ['title' => 'ممنوع']);
    $this->assertDatabaseHas('dev_plan_items', [
        'id' => $item->getKey(),
        'status' => 'todo',
    ]);
});

test('unknown scope and item ids return 404', function () {
    $developer = devPlanDeveloper();

    $this->actingAs($developer)
        ->patchJson('/api/v1/admin/dev-plans/scopes/999999', ['status' => 'done'])
        ->assertStatus(404);

    $this->actingAs($developer)
        ->patchJson('/api/v1/admin/dev-plans/items/999999', ['status' => 'done'])
        ->assertStatus(404);
});

test('a developer can finish an issue and reopen it again', function () {
    $developer = devPlanDeveloper();
    $issue = DevPlanIssue::factory()->create(['local_status' => 'in_progress']);

    $this->actingAs($developer)
        ->patchJson("/api/v1/admin/dev-plans/issues/{$issue->getKey()}", ['local_status' => 'done'])
        ->assertOk()
        ->assertJsonPath('data.local_status', 'done');

    $this->assertDatabaseHas('dev_plan_issues', [
        'id' => $issue->getKey(),
        'local_status' => 'done',
    ]);

    $this->assertDatabaseHas('audit_logs', [
        'action' => 'developer.dev_plan.issue_status',
        'entity_type' => DevPlanIssue::class,
        'entity_id' => (string) $issue->getKey(),
    ]);

    /* إعادة الفتح تعمل بنفس المسار — لا حاجة لزر ثانٍ في الواجهة. */
    $this->actingAs($developer)
        ->patchJson("/api/v1/admin/dev-plans/issues/{$issue->getKey()}", ['local_status' => 'todo'])
        ->assertOk()
        ->assertJsonPath('data.local_status', 'todo');
});

test('finishing an issue never rewrites its imported GitHub status', function () {
    $developer = devPlanDeveloper();
    $issue = DevPlanIssue::factory()->fromGithub(14)->create([
        'status' => 'open',
        'local_status' => 'todo',
    ]);

    $this->actingAs($developer)
        ->patchJson("/api/v1/admin/dev-plans/issues/{$issue->getKey()}", ['local_status' => 'done'])
        ->assertOk()
        /* الحالة التاريخية تبقى open: لم نكتب شيئًا على GitHub. */
        ->assertJsonPath('data.status', 'open')
        ->assertJsonPath('data.local_status', 'done');
});

test('finishing an issue requires a known status', function () {
    $developer = devPlanDeveloper();
    $issue = DevPlanIssue::factory()->create(['local_status' => 'todo']);

    $this->actingAs($developer)
        ->patchJson("/api/v1/admin/dev-plans/issues/{$issue->getKey()}", ['local_status' => 'closed'])
        ->assertStatus(422)
        ->assertJsonPath('errors.0.code', 'validation_error');

    $this->assertDatabaseHas('dev_plan_issues', [
        'id' => $issue->getKey(),
        'local_status' => 'todo',
    ]);
});

test('a read-only developer cannot finish an issue', function () {
    $readOnly = User::factory()->create();
    $readOnly->givePermissionTo('dev_plans.view');

    $issue = DevPlanIssue::factory()->create(['local_status' => 'todo']);

    $this->actingAs($readOnly)
        ->patchJson("/api/v1/admin/dev-plans/issues/{$issue->getKey()}", ['local_status' => 'done'])
        ->assertStatus(403);

    $this->assertDatabaseHas('dev_plan_issues', [
        'id' => $issue->getKey(),
        'local_status' => 'todo',
    ]);
});

test('an unknown issue id returns 404', function () {
    $developer = devPlanDeveloper();

    $this->actingAs($developer)
        ->patchJson('/api/v1/admin/dev-plans/issues/999999', ['local_status' => 'done'])
        ->assertStatus(404);
});
