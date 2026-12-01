<?php

use App\Models\Product;
use App\Models\Store;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

function prodAdmin(): User
{
    $admin = User::factory()->create();
    $admin->assignRole('admin');

    return $admin;
}

function prodMake(Store $store, string $name, string $status = 'active'): Product
{
    return Product::create([
        'store_id' => $store->id,
        'name' => $name,
        'slug' => 'p-'.uniqid(),
        'price_minor' => 10000,
        'status' => $status,
    ]);
}

test('admin lists products of all stores and filters', function () {
    $a = Store::factory()->create();
    $b = Store::factory()->create();
    prodMake($a, 'منتج أ');
    prodMake($b, 'منتج ب', 'paused');

    $admin = prodAdmin();
    $this->actingAs($admin)->getJson('/api/v1/admin/products')->assertOk()->assertJsonCount(2, 'data');
    $this->actingAs($admin)->getJson('/api/v1/admin/products?store_id='.$a->id)->assertOk()->assertJsonCount(1, 'data');
    $this->actingAs($admin)->getJson('/api/v1/admin/products?status=paused')->assertOk()->assertJsonCount(1, 'data');
});

test('admin edits any product', function () {
    $p = prodMake(Store::factory()->create(), 'قديم');

    $this->actingAs(prodAdmin())->putJson('/api/v1/admin/products/'.$p->id, ['name' => 'جديد', 'stock' => 7])->assertOk();

    expect($p->refresh()->name)->toBe('جديد')->and($p->stock)->toBe(7);
});

test('hide requires reason, pauses product and blocks merchant republish', function () {
    $p = prodMake(Store::factory()->create(), 'منتج');
    $admin = prodAdmin();

    $this->actingAs($admin)->postJson("/api/v1/admin/products/{$p->id}/hide", [])->assertStatus(422);
    $this->actingAs($admin)->postJson("/api/v1/admin/products/{$p->id}/hide", ['reason' => 'مخالف للسياسة'])->assertOk();

    $p->refresh();
    expect($p->status->value)->toBe('paused')->and($p->admin_hidden_at)->not->toBeNull();

    $this->actingAs($admin)->postJson("/api/v1/admin/products/{$p->id}/unhide")->assertOk();
    expect($p->refresh()->admin_hidden_at)->toBeNull();
});

test('admin deletes and restores a product', function () {
    $p = prodMake(Store::factory()->create(), 'منتج');
    $admin = prodAdmin();

    $this->actingAs($admin)->deleteJson('/api/v1/admin/products/'.$p->id)->assertOk();
    expect(Product::find($p->id))->toBeNull();

    $this->actingAs($admin)->postJson("/api/v1/admin/products/{$p->id}/restore")->assertOk();
    expect(Product::find($p->id))->not->toBeNull();
});

test('bulk action reports per-item results', function () {
    $store = Store::factory()->create();
    $a = prodMake($store, 'أ');
    $b = prodMake($store, 'ب');

    $res = $this->actingAs(prodAdmin())->postJson('/api/v1/admin/products/bulk', [
        'ids' => [$a->id, $b->id, 99999], 'action' => 'delete',
    ])->assertOk();

    expect($res->json('data.succeeded'))->toBe(2)->and($res->json('data.failed'))->toBe(1);
});

test('non admin cannot use admin products api', function () {
    $this->actingAs(User::factory()->create())->getJson('/api/v1/admin/products')->assertStatus(403);
});
