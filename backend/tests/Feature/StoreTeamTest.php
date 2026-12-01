<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

test('owner adds an accountant who reads the books but cannot manage the store', function () {
    $sub = acctSub('card');
    \App\Support\Commerce\OrderStatusMachine::transition($sub, \App\Support\Commerce\OrderStatus::Paid);
    $store = $sub->store;
    $owner = $store->owner;
    $acc = User::factory()->create();

    $this->actingAs($owner)->postJson("/api/v1/account/store/{$store->id}/team", ['email' => 'nobody@example.com', 'role' => 'accountant'])->assertStatus(422);
    $this->actingAs($owner)->postJson("/api/v1/account/store/{$store->id}/team", ['email' => $acc->email, 'role' => 'owner'])->assertStatus(422);
    $this->actingAs($owner)->postJson("/api/v1/account/store/{$store->id}/team", ['email' => $acc->email, 'role' => 'accountant'])->assertStatus(201);

    $this->actingAs($acc)->getJson('/api/v1/account/store')->assertOk()->assertJsonPath('data.id', $store->id);
    $this->actingAs($acc)->getJson("/api/v1/account/store/{$store->id}/accounting/trial-balance")->assertOk();
    $this->actingAs($acc)->getJson("/api/v1/account/store/{$store->id}/profit-report")->assertOk();
    $this->actingAs($acc)->postJson("/api/v1/account/store/orders/{$sub->id}/notes", ['body' => 'x'])->assertStatus(403);
    $this->actingAs($acc)->postJson("/api/v1/account/store/{$store->id}/coupons", ['code' => 'abcd', 'type' => 'fixed', 'value' => 5])->assertStatus(403);
    $this->actingAs($acc)->getJson("/api/v1/account/store/{$store->id}/team")->assertStatus(403);

    $id = $this->actingAs($owner)->getJson("/api/v1/account/store/{$store->id}/team")->assertOk()->json('data.0.id');
    $this->actingAs($owner)->deleteJson("/api/v1/account/store/{$store->id}/team/{$id}")->assertOk();
    $this->actingAs($acc)->getJson("/api/v1/account/store/{$store->id}/accounting/trial-balance")->assertStatus(403);
});
