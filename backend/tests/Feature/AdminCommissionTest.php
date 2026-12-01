<?php

use App\Domain\Finance\Services\LedgerService;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

test('admin sets default and per-store commission and ledger uses it', function () {
    $admin = User::factory()->create();
    $admin->assignRole('admin');
    $store = makeTestStore();

    $this->actingAs($admin)->putJson('/api/v1/admin/commission/default', ['percent' => 12.5])->assertOk();
    expect(LedgerService::commissionBps($store))->toBe(1250);

    $this->actingAs($admin)->putJson("/api/v1/admin/commission/stores/{$store->id}", ['percent' => 5])->assertOk();
    expect(LedgerService::commissionBps($store))->toBe(500);
    $idx = $this->actingAs($admin)->getJson('/api/v1/admin/commission')->assertOk();
    expect($idx->json('data.default_bps'))->toBe(1250)->and($idx->json('data.overrides'))->toHaveCount(1);

    $this->actingAs($admin)->putJson("/api/v1/admin/commission/stores/{$store->id}", ['percent' => null])->assertOk();
    expect(LedgerService::commissionBps($store))->toBe(1250);
    $this->actingAs($admin)->putJson('/api/v1/admin/commission/default', ['percent' => 80])->assertStatus(422);
    $this->actingAs(User::factory()->create())->putJson('/api/v1/admin/commission/default', ['percent' => 10])->assertStatus(403);
});
