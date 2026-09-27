<?php

use App\Models\PromoStrip;
use App\Models\Store;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\Support\ApiContract;

uses(RefreshDatabase::class);

function promoStripStore(): Store
{
    return Store::create([
        'user_id' => User::factory()->create()->id,
        'name' => 'متجر شريط',
        'slug' => 'promo-strip-store',
        'status' => 'active',
    ]);
}

function promoStripAdmin(): User
{
    $admin = User::factory()->create();
    $admin->assignRole('super_admin');

    return $admin;
}

function promoStripMerchant(?Store $store = null): User
{
    $store ??= Store::create([
        'user_id' => User::factory()->create()->id,
        'name' => 'متجر التاجر',
        'slug' => 'merchant-strip-store',
        'status' => 'active',
    ]);

    $merchant = $store->owner;
    $merchant->assignRole('store');

    return $merchant;
}

function promoStripContractPayload(): array
{
    return [
        'text_ar' => 'رسالة تعاقدية',
        'text_en' => 'Contract message',
        'icon' => 'mdi-sale-outline',
        'link' => '/products',
        'is_active' => true,
        'sort_order' => 1,
        'starts_at' => '2026-09-20 09:00:00',
        'ends_at' => '2026-10-20 09:00:00',
    ];
}

test('public home exposes active platform promo strips ordered by sort order', function () {
    PromoStrip::create(['text_ar' => 'بدون ترتيب', 'sort_order' => 0]);
    PromoStrip::create(['text_ar' => 'الثاني', 'sort_order' => 2, 'icon' => 'mdi-truck-fast-outline', 'link' => '/products']);
    PromoStrip::create(['text_ar' => 'الأول', 'sort_order' => 1]);

    $response = $this->getJson('/api/v1/home')
        ->assertOk()
        ->assertJsonStructure([
            'data',
            'meta' => ['promo_strips' => [['id', 'store_id', 'text_ar', 'text_en', 'icon', 'link', 'is_active', 'sort_order', 'starts_at', 'ends_at', 'created_at', 'updated_at']]],
            'errors',
        ]);

    expect(array_column($response->json('meta.promo_strips'), 'text_ar'))
        ->toBe(['بدون ترتيب', 'الأول', 'الثاني']);
});

test('public home hides inactive, expired, scheduled and store owned promo strips', function () {
    $store = promoStripStore();

    PromoStrip::create(['text_ar' => 'مفعّلة']);
    PromoStrip::factory()->inactive()->create(['text_ar' => 'معطّلة']);
    PromoStrip::factory()->expired()->create(['text_ar' => 'منتهية']);
    PromoStrip::factory()->scheduled()->create(['text_ar' => 'مجدولة']);
    PromoStrip::factory()->forStore($store)->create(['text_ar' => 'رسالة متجر']);

    $response = $this->getJson('/api/v1/home')->assertOk()->assertJsonCount(1, 'meta.promo_strips');

    expect($response->json('meta.promo_strips.0.text_ar'))->toBe('مفعّلة')
        ->and($response->json('meta.promo_strips.0.store_id'))->toBeNull();
});

test('public home promo strips reflect the scheduling window as time passes', function () {
    PromoStrip::create([
        'text_ar' => 'ينتهي لاحقًا',
        'starts_at' => now()->subDay(),
        'ends_at' => now()->addMinute(),
    ]);

    $this->getJson('/api/v1/home')
        ->assertOk()
        ->assertJsonCount(1, 'meta.promo_strips')
        ->assertJsonPath('meta.promo_strips.0.text_ar', 'ينتهي لاحقًا');

    $this->travel(5)->minutes();

    $this->getJson('/api/v1/home')
        ->assertOk()
        ->assertJsonCount(0, 'meta.promo_strips');
});

test('public home promo strips reflect a strip created after the home cache warmed up', function () {
    PromoStrip::create(['text_ar' => 'قبل التسخين']);

    $this->getJson('/api/v1/home')->assertOk()->assertJsonCount(1, 'meta.promo_strips');

    PromoStrip::create(['text_ar' => 'بعد التسخين']);

    $this->getJson('/api/v1/home')
        ->assertOk()
        ->assertJsonCount(2, 'meta.promo_strips');
});

test('admin can list, create, update, duplicate and delete a platform promo strip', function () {
    $admin = promoStripAdmin();

    $create = $this->actingAs($admin)->postJson('/api/v1/admin/promo-strips', [
        'text_ar' => 'توصيل مجاني فوق 500 ج.م',
        'text_en' => 'Free shipping over 500',
        'icon' => 'mdi-truck-fast-outline',
        'link' => '/products',
        'is_active' => true,
        'sort_order' => 3,
        'starts_at' => '2026-09-27 09:00:00',
        'ends_at' => '2026-10-27 09:00:00',
    ])->assertStatus(201)
        ->assertJsonPath('data.text_ar', 'توصيل مجاني فوق 500 ج.م')
        ->assertJsonPath('data.store_id', null)
        ->assertJsonPath('data.sort_order', 3);

    $id = $create->json('data.id');

    $this->actingAs($admin)->getJson('/api/v1/admin/promo-strips')
        ->assertOk()
        ->assertJsonPath('meta.pagination.total', 1)
        ->assertJsonCount(1, 'data');

    $this->actingAs($admin)->putJson("/api/v1/admin/promo-strips/{$id}", [
        'text_ar' => 'رسالة محدّثة',
        'is_active' => false,
        'sort_order' => 1,
    ])->assertOk()
        ->assertJsonPath('data.text_ar', 'رسالة محدّثة')
        ->assertJsonPath('data.is_active', false)
        ->assertJsonPath('data.sort_order', 1);

    $copy = $this->actingAs($admin)->postJson("/api/v1/admin/promo-strips/{$id}/duplicate")
        ->assertStatus(201)
        ->assertJsonPath('data.is_active', false)
        ->assertJsonPath('data.text_ar', 'رسالة محدّثة');

    $this->actingAs($admin)->deleteJson("/api/v1/admin/promo-strips/{$id}")->assertOk();

    expect(PromoStrip::find($id))->toBeNull()
        ->and(PromoStrip::find($copy->json('data.id')))->not->toBeNull()
        ->and($this->assertDatabaseHas('audit_logs', ['action' => 'admin.home_promo_strips.create', 'entity_id' => (string) $id]))
        ->and($this->assertDatabaseHas('audit_logs', ['action' => 'admin.home_promo_strips.update', 'entity_id' => (string) $id]))
        ->and($this->assertDatabaseHas('audit_logs', ['action' => 'admin.home_promo_strips.copy']))
        ->and($this->assertDatabaseHas('audit_logs', ['action' => 'admin.home_promo_strips.delete', 'entity_id' => (string) $id]));
});

test('admin promo strip list ignores store owned strips and admin cannot modify them', function () {
    $admin = promoStripAdmin();
    $store = promoStripStore();

    $platform = PromoStrip::create(['text_ar' => 'منصة']);
    $owned = PromoStrip::factory()->forStore($store)->create(['text_ar' => 'متجر']);

    $this->actingAs($admin)->getJson('/api/v1/admin/promo-strips')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.id', $platform->id);

    $this->actingAs($admin)->putJson("/api/v1/admin/promo-strips/{$owned->id}", ['text_ar' => 'اختراق'])
        ->assertNotFound();
    $this->actingAs($admin)->deleteJson("/api/v1/admin/promo-strips/{$owned->id}")
        ->assertNotFound();
    $this->actingAs($admin)->postJson("/api/v1/admin/promo-strips/{$owned->id}/duplicate")
        ->assertNotFound();

    expect($owned->fresh()->text_ar)->toBe('متجر');
});

test('admin promo strip endpoints enforce home_sections permissions', function () {
    $customer = User::factory()->create();
    $customer->assignRole('customer');

    $this->actingAs($customer)->getJson('/api/v1/admin/promo-strips')->assertStatus(403);
    $this->actingAs($customer)->postJson('/api/v1/admin/promo-strips', ['text_ar' => 'ممنوع'])
        ->assertStatus(403);

    $marketing = User::factory()->create();
    $marketing->assignRole('marketing');

    $this->actingAs($marketing)->getJson('/api/v1/admin/promo-strips')->assertOk();
    $this->actingAs($marketing)->postJson('/api/v1/admin/promo-strips', ['text_ar' => 'ممنوع'])
        ->assertStatus(403);
});

test('admin promo strip validation rejects missing text and inverted scheduling', function () {
    $admin = promoStripAdmin();

    $this->actingAs($admin)->postJson('/api/v1/admin/promo-strips', [])
        ->assertStatus(422)
        ->assertJsonPath('errors.0.details.text_ar.0', 'نص الرسالة بالعربية مطلوب.');

    $this->actingAs($admin)->postJson('/api/v1/admin/promo-strips', [
        'text_ar' => 'مقلوبة',
        'starts_at' => '2026-10-10 09:00:00',
        'ends_at' => '2026-10-01 09:00:00',
    ])->assertStatus(422)
        ->assertJsonPath('errors.0.details.ends_at.0', 'تاريخ النهاية يجب أن يكون بعد تاريخ البداية (أو مساويًا له).');

    $this->actingAs($admin)->postJson('/api/v1/admin/promo-strips', [
        'text_ar' => 'س',
        'sort_order' => -1,
    ])->assertStatus(422)
        ->assertJsonPath('errors.0.details.text_ar.0', 'نص الرسالة بالعربية يجب ألا يقل عن حرفين.')
        ->assertJsonPath('errors.0.details.sort_order.0', 'ترتيب العرض يجب ألا يكون سالبًا.');
});

test('a promo strip created by admin appears on the public home immediately', function () {
    $admin = promoStripAdmin();

    $this->getJson('/api/v1/home')->assertOk()->assertJsonCount(0, 'meta.promo_strips');

    $this->actingAs($admin)->postJson('/api/v1/admin/promo-strips', ['text_ar' => 'رسالة جديدة'])
        ->assertStatus(201);

    $this->getJson('/api/v1/home')
        ->assertOk()
        ->assertJsonCount(1, 'meta.promo_strips')
        ->assertJsonPath('meta.promo_strips.0.text_ar', 'رسالة جديدة');
});

test('merchant can list, create, update, duplicate and delete its own promo strips', function () {
    $merchant = promoStripMerchant();
    $store = $merchant->store;

    $create = $this->actingAs($merchant)->postJson('/api/v1/account/store/promo-strips', [
        'text_ar' => 'خصم 20% على المتجر',
        'icon' => 'mdi-sale-outline',
        'link' => '/stores/'.$store->slug,
        'sort_order' => 2,
    ])->assertStatus(201)
        ->assertJsonPath('data.store_id', $store->id)
        ->assertJsonPath('data.text_ar', 'خصم 20% على المتجر');

    $id = $create->json('data.id');

    $this->actingAs($merchant)->getJson('/api/v1/account/store/promo-strips')
        ->assertOk()
        ->assertJsonPath('meta.pagination.total', 1)
        ->assertJsonCount(1, 'data');

    $this->actingAs($merchant)->getJson("/api/v1/account/store/promo-strips/{$id}")
        ->assertOk()
        ->assertJsonPath('data.id', $id);

    $this->actingAs($merchant)->putJson("/api/v1/account/store/promo-strips/{$id}", [
        'text_ar' => 'خصم 30%',
        'is_active' => false,
    ])->assertOk()
        ->assertJsonPath('data.text_ar', 'خصم 30%')
        ->assertJsonPath('data.is_active', false);

    $copy = $this->actingAs($merchant)->postJson("/api/v1/account/store/promo-strips/{$id}/duplicate")
        ->assertStatus(201)
        ->assertJsonPath('data.is_active', false)
        ->assertJsonPath('data.store_id', $store->id);

    $this->actingAs($merchant)->deleteJson("/api/v1/account/store/promo-strips/{$id}")->assertOk();

    expect(PromoStrip::find($id))->toBeNull()
        ->and(PromoStrip::find($copy->json('data.id')))->not->toBeNull();
});

test('merchant promo strip endpoints reject other stores and platform strips', function () {
    $merchant = promoStripMerchant();
    $otherStore = promoStripStore();

    $otherStrip = PromoStrip::factory()->forStore($otherStore)->create(['text_ar' => 'شريط متجر آخر']);
    $platformStrip = PromoStrip::create(['text_ar' => 'شريط منصة']);

    $this->actingAs($merchant)->getJson("/api/v1/account/store/promo-strips/{$otherStrip->id}")
        ->assertNotFound();
    $this->actingAs($merchant)->putJson("/api/v1/account/store/promo-strips/{$otherStrip->id}", ['text_ar' => 'اختراق'])
        ->assertNotFound();
    $this->actingAs($merchant)->deleteJson("/api/v1/account/store/promo-strips/{$otherStrip->id}")
        ->assertNotFound();
    $this->actingAs($merchant)->postJson("/api/v1/account/store/promo-strips/{$otherStrip->id}/duplicate")
        ->assertNotFound();

    $this->actingAs($merchant)->putJson("/api/v1/account/store/promo-strips/{$platformStrip->id}", ['text_ar' => 'اختراق'])
        ->assertNotFound();
    $this->actingAs($merchant)->deleteJson("/api/v1/account/store/promo-strips/{$platformStrip->id}")
        ->assertNotFound();

    expect($otherStrip->fresh()->text_ar)->toBe('شريط متجر آخر')
        ->and($platformStrip->fresh()->text_ar)->toBe('شريط منصة');
});

test('merchant cannot create a platform promo strip and customers cannot reach merchant endpoints', function () {
    $merchant = promoStripMerchant();

    $create = $this->actingAs($merchant)->postJson('/api/v1/account/store/promo-strips', [
        'text_ar' => 'محاولة ترقية لمنصة',
        'store_id' => null,
    ])->assertStatus(201);

    expect($create->json('data.store_id'))->toBe($merchant->store->id);

    $customer = User::factory()->create();
    $customer->assignRole('customer');

    // العميل بلا متجر: القراءة تُرفض 404 (حارس التاجر) والكتابة 403 (تحقق PromoStripRequest).
    $this->actingAs($customer)->getJson('/api/v1/account/store/promo-strips')->assertNotFound();
    $this->actingAs($customer)->postJson('/api/v1/account/store/promo-strips', ['text_ar' => 'ممنوع'])
        ->assertForbidden();
});

test('merchant promo strips stay out of the platform top strip', function () {
    $merchant = promoStripMerchant();

    $this->actingAs($merchant)->postJson('/api/v1/account/store/promo-strips', ['text_ar' => 'رسالة المتجر'])
        ->assertStatus(201);

    $this->getJson('/api/v1/home')
        ->assertOk()
        ->assertJsonCount(0, 'meta.promo_strips');
});

test('public store page exposes its own active promo strips ordered by sort order', function () {
    $merchant = promoStripMerchant();
    $store = $merchant->store;

    $this->actingAs($merchant)->postJson('/api/v1/account/store/promo-strips', [
        'text_ar' => 'شحن مجاني للطلبات فوق 500 ج.م',
        'text_en' => 'Free shipping over 500',
        'icon' => 'mdi-truck-fast-outline',
        'link' => '/products',
        'sort_order' => 2,
    ])->assertStatus(201);

    $this->actingAs($merchant)->postJson('/api/v1/account/store/promo-strips', [
        'text_ar' => 'بدون ترتيب',
        'sort_order' => 0,
    ])->assertStatus(201);

    $this->getJson("/api/v1/stores/{$store->slug}")
        ->assertOk()
        ->assertJsonCount(2, 'data.promo_strips')
        ->assertJsonPath('data.promo_strips.0.text_ar', 'بدون ترتيب')
        ->assertJsonPath('data.promo_strips.1.text_ar', 'شحن مجاني للطلبات فوق 500 ج.م')
        ->assertJsonPath('data.promo_strips.1.text_en', 'Free shipping over 500')
        ->assertJsonPath('data.promo_strips.1.store_id', $store->id)
        ->assertJsonPath('data.promo_strips.1.icon', 'mdi-truck-fast-outline');
});

test('public store page hides inactive, expired, scheduled and platform promo strips', function () {
    $merchant = promoStripMerchant();
    $store = $merchant->store;

    PromoStrip::create(['store_id' => null, 'text_ar' => 'منصة', 'is_active' => true, 'sort_order' => 1]);
    PromoStrip::create(['store_id' => $store->id, 'text_ar' => 'معطّل', 'is_active' => false, 'sort_order' => 2]);
    PromoStrip::create(['store_id' => $store->id, 'text_ar' => 'منتهي', 'is_active' => true, 'sort_order' => 3, 'ends_at' => now()->subMinute()]);
    PromoStrip::create(['store_id' => $store->id, 'text_ar' => 'مجدول', 'is_active' => true, 'sort_order' => 4, 'starts_at' => now()->addHour()]);
    PromoStrip::create(['store_id' => promoStripStore()->id, 'text_ar' => 'متجر آخر', 'is_active' => true, 'sort_order' => 5]);

    $this->getJson("/api/v1/stores/{$store->slug}")
        ->assertOk()
        ->assertJsonCount(0, 'data.promo_strips');
});

test('public store page promo strips reflect the scheduling window as time passes', function () {
    $merchant = promoStripMerchant();
    $store = $merchant->store;

    PromoStrip::create([
        'store_id' => $store->id,
        'text_ar' => 'ينتهي بعد قليل',
        'is_active' => true,
        'sort_order' => 1,
        'ends_at' => now()->addMinute(),
    ]);

    $this->getJson("/api/v1/stores/{$store->slug}")
        ->assertOk()
        ->assertJsonCount(1, 'data.promo_strips');

    $this->travel(2)->minutes();

    $this->getJson("/api/v1/stores/{$store->slug}")
        ->assertOk()
        ->assertJsonCount(0, 'data.promo_strips');
});

test('public store page promo strips conform to the OpenAPI contract', function () {
    $merchant = promoStripMerchant();
    $store = $merchant->store;

    PromoStrip::create([
        'store_id' => $store->id,
        'text_ar' => 'إرجاع مجاني خلال 14 يومًا',
        'text_en' => 'Free returns within 14 days',
        'icon' => 'mdi-undo-variant',
        'link' => '/returns',
        'sort_order' => 1,
        'starts_at' => now()->subDay(),
        'ends_at' => now()->addWeek(),
    ]);

    $response = $this->getJson("/api/v1/stores/{$store->slug}");

    $response->assertOk();
    ApiContract::assertValid($response);
    $response->assertJsonPath('data.promo_strips.0.text_ar', 'إرجاع مجاني خلال 14 يومًا')
        ->assertJsonPath('data.promo_strips.0.text_en', 'Free returns within 14 days');
});

test('public home with promo strips conforms to the OpenAPI contract', function () {
    PromoStrip::create([
        'text_ar' => 'توصيل مجاني للطلبات فوق 500 ج.م',
        'text_en' => 'Free shipping over 500',
        'icon' => 'mdi-truck-fast-outline',
        'link' => '/products',
        'sort_order' => 1,
        'starts_at' => now()->subDay(),
        'ends_at' => now()->addWeek(),
    ]);

    $response = $this->getJson('/api/v1/home');

    $response->assertOk();
    ApiContract::assertValid($response);
    $response->assertJsonPath('meta.promo_strips.0.text_ar', 'توصيل مجاني للطلبات فوق 500 ج.م')
        ->assertJsonPath('meta.promo_strips.0.icon', 'mdi-truck-fast-outline');
});

test('admin promo strip endpoints conform to the OpenAPI contract', function () {
    $admin = promoStripAdmin();
    $payload = promoStripContractPayload();

    $list = $this->actingAs($admin)->getJson('/api/v1/admin/promo-strips');
    $list->assertOk();
    ApiContract::assertValid($list);

    $created = $this->actingAs($admin)->postJson('/api/v1/admin/promo-strips', $payload);
    $created->assertStatus(201);
    ApiContract::assertValid($created);

    $id = $created->json('data.id');

    $updated = $this->actingAs($admin)->putJson("/api/v1/admin/promo-strips/{$id}", $payload);
    $updated->assertOk();
    ApiContract::assertValid($updated);

    $copy = $this->actingAs($admin)->postJson("/api/v1/admin/promo-strips/{$id}/duplicate");
    $copy->assertStatus(201);
    ApiContract::assertValid($copy);

    $deleted = $this->actingAs($admin)->deleteJson("/api/v1/admin/promo-strips/{$id}");
    $deleted->assertOk();
    ApiContract::assertValid($deleted);
});

test('merchant promo strip endpoints conform to the OpenAPI contract', function () {
    $merchant = promoStripMerchant();
    $payload = promoStripContractPayload();

    $created = $this->actingAs($merchant)->postJson('/api/v1/account/store/promo-strips', $payload);
    $created->assertStatus(201);
    ApiContract::assertValid($created);

    $id = $created->json('data.id');

    $list = $this->actingAs($merchant)->getJson('/api/v1/account/store/promo-strips');
    $list->assertOk();
    ApiContract::assertValid($list);

    $show = $this->actingAs($merchant)->getJson("/api/v1/account/store/promo-strips/{$id}");
    $show->assertOk();
    ApiContract::assertValid($show);

    $updated = $this->actingAs($merchant)->putJson("/api/v1/account/store/promo-strips/{$id}", $payload);
    $updated->assertOk();
    ApiContract::assertValid($updated);

    $copy = $this->actingAs($merchant)->postJson("/api/v1/account/store/promo-strips/{$id}/duplicate");
    $copy->assertStatus(201);
    ApiContract::assertValid($copy);

    $deleted = $this->actingAs($merchant)->deleteJson("/api/v1/account/store/promo-strips/{$id}");
    $deleted->assertOk();
    ApiContract::assertValid($deleted);
});
