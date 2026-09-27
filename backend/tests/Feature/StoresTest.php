<?php

use App\Models\AuditLog;
use App\Models\Store;
use App\Models\StoreSlugHistory;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

function storeOwner(): User
{
    return User::factory()->create();
}

test('public store list returns only active stores and supports search', function () {
    Store::create([
        'user_id' => storeOwner()->id,
        'name' => 'متجر النسخ',
        'slug' => 'al-nasikh',
        'status' => 'active',
    ]);

    Store::create([
        'user_id' => storeOwner()->id,
        'name' => 'متجر معلق',
        'slug' => 'pending-store',
        'status' => 'pending',
    ]);

    $this->getJson('/api/v1/stores')
        ->assertOk()
        ->assertJsonStructure(['data', 'meta' => ['pagination'], 'errors'])
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.slug', 'al-nasikh');

    $this->getJson('/api/v1/stores?search=النسخ')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.slug', 'al-nasikh');
});

test('store list filters by country and supports newest/oldest ordering', function () {
    Store::create([
        'user_id' => storeOwner()->id,
        'name' => 'متجر كويتي',
        'slug' => 'kw-store',
        'status' => 'active',
        'country' => 'KW',
    ]);

    Store::create([
        'user_id' => storeOwner()->id,
        'name' => 'متجر سعودي',
        'slug' => 'sa-store',
        'status' => 'active',
        'country' => 'SA',
    ]);

    Store::create([
        'user_id' => storeOwner()->id,
        'name' => 'متجر آخر',
        'slug' => 'other-store',
        'status' => 'active',
    ]);

    $this->getJson('/api/v1/stores?country=KW')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.slug', 'kw-store');

    $this->getJson('/api/v1/stores?sort=oldest')
        ->assertOk()
        ->assertJsonPath('data.0.slug', 'kw-store')
        ->assertJsonPath('data.2.slug', 'other-store');
});

test('store list paginates and orders by product count', function () {
    for ($i = 1; $i <= 4; $i++) {
        Store::create([
            'user_id' => storeOwner()->id,
            'name' => "متجر {$i}",
            'slug' => "store-{$i}",
            'status' => 'active',
        ]);
    }

    $store2 = Store::where('slug', 'store-2')->first();

    foreach (['x', 'y', 'z'] as $suffix) {
        $store2->products()->create([
            'name' => "سلعة {$suffix}",
            'slug' => "store-2-goods-{$suffix}",
            'price_minor' => 100,
            'stock' => 5,
            'status' => 'active',
        ]);
    }

    $this->getJson('/api/v1/stores?per_page=2&page=1')
        ->assertOk()
        ->assertJsonPath('meta.pagination.total', 4)
        ->assertJsonPath('meta.pagination.last_page', 2)
        ->assertJsonPath('meta.pagination.per_page', 2)
        ->assertJsonPath('meta.pagination.current_page', 1)
        ->assertJsonCount(2, 'data');

    $this->getJson('/api/v1/stores?per_page=2&page=2')
        ->assertOk()
        ->assertJsonPath('meta.pagination.current_page', 2);

    $this->getJson('/api/v1/stores?sort=most_products')
        ->assertOk()
        ->assertJsonPath('data.0.slug', 'store-2');
});

test('store list is served from cache on repeat requests', function () {
    Store::create([
        'user_id' => storeOwner()->id,
        'name' => 'متجر مُخزَّن',
        'slug' => 'cached-store',
        'status' => 'active',
    ]);

    $this->getJson('/api/v1/stores')
        ->assertOk()
        ->assertJsonPath('data.0.slug', 'cached-store');

    $queries = 0;
    DB::listen(function () use (&$queries): void {
        $queries++;
    });

    $this->getJson('/api/v1/stores')
        ->assertOk()
        ->assertJsonPath('data.0.slug', 'cached-store');

    expect($queries)->toBe(0);
});

test('creating a store invalidates the cached store list', function () {
    Store::create([
        'user_id' => storeOwner()->id,
        'name' => 'متجر أول',
        'slug' => 'first-store',
        'status' => 'active',
    ]);

    $this->getJson('/api/v1/stores')
        ->assertOk()
        ->assertJsonCount(1, 'data');

    Store::create([
        'user_id' => storeOwner()->id,
        'name' => 'متجر ثانٍ',
        'slug' => 'second-store',
        'status' => 'active',
    ]);

    $this->getJson('/api/v1/stores')
        ->assertOk()
        ->assertJsonCount(2, 'data');
});

test('adding a product refreshes products_count in the cached store list', function () {
    $store = Store::create([
        'user_id' => storeOwner()->id,
        'name' => 'متجر العدّاد',
        'slug' => 'counter-store',
        'status' => 'active',
    ]);

    $store->products()->create([
        'name' => 'سلعة أولى',
        'slug' => 'good-two',
        'price_minor' => 100,
        'stock' => 5,
        'status' => 'active',
    ]);

    $this->getJson('/api/v1/stores')
        ->assertOk()
        ->assertJsonPath('data.0.slug', 'counter-store')
        ->assertJsonPath('data.0.products_count', 1);

    $store->products()->create([
        'name' => 'سلعة ثانية',
        'slug' => 'good-three',
        'price_minor' => 200,
        'stock' => 3,
        'status' => 'active',
    ]);

    $this->getJson('/api/v1/stores')
        ->assertOk()
        ->assertJsonPath('data.0.products_count', 2);
});

test('public store show exposes only active stores', function () {
    $active = Store::create([
        'user_id' => storeOwner()->id,
        'name' => 'متجر نشط',
        'slug' => 'active-store',
        'status' => 'active',
    ]);

    Store::create([
        'user_id' => storeOwner()->id,
        'name' => 'متجر معلق',
        'slug' => 'pending-store',
        'status' => 'pending',
    ]);

    $this->getJson('/api/v1/stores/active-store')
        ->assertOk()
        ->assertJsonPath('data.slug', 'active-store');

    $this->getJson('/api/v1/stores/pending-store')->assertStatus(404);
});

test('user can submit a store application exactly once', function () {
    $user = storeOwner();

    $this->actingAs($user)->postJson('/api/v1/account/store', [
        'name' => 'متجر شريك',
        'slug' => 'sharik',
        'description' => 'وصف المتجر',
    ])->assertStatus(201)
        ->assertJsonPath('data.status', 'pending')
        ->assertJsonMissingPath('data.owner');

    expect(Store::where('user_id', $user->id)->count())->toBe(1);

    $this->actingAs($user)->postJson('/api/v1/account/store', [
        'name' => 'محاولة ثانية',
        'slug' => 'second',
    ])->assertStatus(422)
        ->assertJsonPath('errors.0.code', 'validation_error');

    expect(AuditLog::where('action', 'store.application.submit')->count())->toBe(1);
});

test('store application validates slug pattern and uniqueness', function () {
    $user = storeOwner();

    $this->actingAs($user)->postJson('/api/v1/account/store', [
        'name' => 'رابط خاطئ',
        'slug' => 'Invalid Slug',
    ])->assertStatus(422);

    Store::create([
        'user_id' => storeOwner()->id,
        'name' => 'متجر آخر',
        'slug' => 'taken',
        'status' => 'active',
    ]);

    $this->actingAs($user)->postJson('/api/v1/account/store', [
        'name' => 'رابط مأخوذ',
        'slug' => 'taken',
    ])->assertStatus(422);
});

test('owner can view and update their store only', function () {
    $owner = storeOwner();
    $other = storeOwner();

    $store = Store::create([
        'user_id' => $owner->id,
        'name' => 'متجر "بيتي"',
        'slug' => 'bayti',
        'description' => 'قديم',
        'status' => 'pending',
    ]);

    $this->actingAs($owner)->getJson('/api/v1/account/store')
        ->assertOk()
        ->assertJsonPath('data.slug', 'bayti');

    $this->actingAs($owner)->putJson("/api/v1/account/store/{$store->id}", [
        'name' => 'متجر بيتي',
        'description' => 'جديد',
    ])->assertOk()
        ->assertJsonPath('data.name', 'متجر بيتي')
        ->assertJsonPath('data.description', 'جديد');

    $this->actingAs($other)->getJson('/api/v1/account/store')->assertStatus(404);
    $this->actingAs($other)->putJson("/api/v1/account/store/{$store->id}", [
        'name' => 'اختراق',
    ])->assertStatus(403);
});

test('admin can list, inspect and change store status, and approval grants the store role', function () {
    $admin = User::factory()->create();
    $admin->assignRole('super_admin');
    $owner = storeOwner();

    $store = Store::create([
        'user_id' => $owner->id,
        'name' => 'متجر قيد المراجعة',
        'slug' => 'under-review',
        'status' => 'pending',
    ]);

    $this->actingAs($admin)->getJson('/api/v1/admin/stores')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.status', 'pending')
        ->assertJsonPath('data.0.owner.id', $owner->id);

    $this->actingAs($admin)->getJson("/api/v1/admin/stores/{$store->id}")
        ->assertOk()
        ->assertJsonPath('data.slug', 'under-review');

    $this->actingAs($admin)->patchJson("/api/v1/admin/stores/{$store->id}", [
        'status' => 'active',
        'moderation_note' => 'تمت المراجعة',
    ])->assertOk()
        ->assertJsonPath('data.status', 'active');

    expect($owner->fresh()->hasRole('store'))->toBeTrue();

    $this->actingAs($admin)->patchJson("/api/v1/admin/stores/{$store->id}", [
        'status' => 'suspended',
    ])->assertOk()
        ->assertJsonPath('data.status', 'suspended');

    expect(AuditLog::where('action', 'admin.store.status.update')->count())->toBe(2);
});

test('after store approval the owner profile reports the merchant (store) role', function () {
    $admin = User::factory()->create();
    $admin->assignRole('super_admin');
    $owner = storeOwner();

    $store = Store::create([
        'user_id' => $owner->id,
        'name' => 'متجر تاجر',
        'slug' => 'merchant-store',
        'status' => 'pending',
    ]);

    expect($owner->fresh()->primaryRole())->toBe('customer');

    $this->actingAs($admin)->patchJson("/api/v1/admin/stores/{$store->id}", [
        'status' => 'active',
    ])->assertOk();

    $this->actingAs($owner->fresh())->getJson('/api/v1/profile')
        ->assertOk()
        ->assertJsonPath('data.role', 'store')
        ->assertJsonPath('data.roles.0', 'customer');
});

test('store admin endpoints are permission-guarded', function () {
    $finance = User::factory()->create();
    $finance->assignRole('finance');
    $owner = storeOwner();

    $store = Store::create([
        'user_id' => $owner->id,
        'name' => 'متجر',
        'slug' => 'guarded-store',
        'status' => 'pending',
    ]);

    $this->actingAs($finance)->getJson('/api/v1/admin/stores')->assertOk();
    $this->actingAs($finance)->patchJson("/api/v1/admin/stores/{$store->id}", [
        'status' => 'active',
    ])->assertStatus(403);
});

test('store slug change records history and old slug redirects 301 to the new slug', function () {
    $owner = storeOwner();

    $store = Store::create([
        'user_id' => $owner->id,
        'name' => 'مكتبة النور',
        'slug' => 'al-noor',
        'status' => 'active',
    ]);

    $store->update(['slug' => 'al-noor-2']);

    expect(StoreSlugHistory::where('slug', 'al-noor')->count())->toBe(1);

    $this->getJson('/api/v1/stores/al-noor')
        ->assertStatus(301)
        ->assertHeader('Location', route('stores.show', 'al-noor-2'))
        ->assertJsonPath('data.redirect_to', route('stores.show', 'al-noor-2'));

    $this->getJson('/api/v1/stores/al-noor-2')
        ->assertOk()
        ->assertJsonPath('data.slug', 'al-noor-2');
});

test('redirect endpoint canonicalizes old slugs and passes current slugs through', function () {
    $owner = storeOwner();

    $store = Store::create([
        'user_id' => $owner->id,
        'name' => 'متجر المنار',
        'slug' => 'al-manar',
        'status' => 'active',
    ]);

    $store->update(['slug' => 'al-manar-new']);

    $this->getJson('/api/v1/stores/al-manar/redirect')
        ->assertStatus(301)
        ->assertHeader('Location', route('stores.show', 'al-manar-new'));

    $this->getJson('/api/v1/stores/al-manar-new/redirect')
        ->assertOk()
        ->assertJsonPath('data.slug', 'al-manar-new');

    $this->getJson('/api/v1/stores/unknown-slug/redirect')->assertStatus(404);
});

test('stores can be reported as entities', function () {
    $owner = storeOwner();
    $reporter = storeOwner();
    $store = Store::create([
        'user_id' => $owner->id,
        'name' => 'متجر مُبلَّغ',
        'slug' => 'reported-store',
        'status' => 'active',
    ]);

    $this->actingAs($reporter)->postJson('/api/v1/reports', [
        'entity_type' => 'store',
        'entity_id' => $store->id,
        'category' => 'fraud',
        'description' => 'احتيال',
    ])->assertStatus(201)
        ->assertJsonPath('data.entity_type', 'store')
        ->assertJsonPath('data.entity_id', $store->id);
});
