<?php

use App\Models\AppNotification;
use App\Models\Store;
use App\Models\User;
use App\Support\Commerce\Money;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

function ntfUser(): User
{
    $u = User::factory()->create();
    $u->addresses()->create([
        'label' => 'home', 'name' => $u->name, 'phone' => '1000000000',
        'address_line1' => 'شارع', 'city' => 'مدينة', 'country' => 'EG', 'is_default' => true,
    ]);

    return $u;
}

function ntfMerchantStore(): array
{
    $m = User::factory()->create();
    $s = Store::create(['user_id' => $m->id, 'name' => 'متجر', 'slug' => 'st-'.uniqid(), 'status' => 'active']);

    return [$m, $s];
}

test('order placement creates an in-app notification for the merchant', function () {
    $user = ntfUser();
    $address = $user->addresses()->first();
    [$merchant, $store] = ntfMerchantStore();
    $product = $store->products()->create([
        'name' => 'بضاعة', 'slug' => 'g-'.uniqid(), 'price_minor' => Money::toMinor(100), 'stock' => 10, 'status' => 'active',
    ]);

    test()->actingAs($user)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id])->assertStatus(201);
    test()->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'cod',
    ], ['Idempotency-Key' => 'notif-'.uniqid()])->assertStatus(201);

    $notif = AppNotification::query()->where('user_id', $merchant->id)->first();
    expect($notif)->not->toBeNull()
        ->and($notif->type)->toBe('order.placed');
});

test('customer can list and mark notifications as read', function () {
    $user = ntfUser();
    AppNotification::create(['user_id' => $user->id, 'type' => 'order.paid', 'title' => 'تم الدفع', 'body' => '...']);

    test()->actingAs($user)->getJson('/api/v1/account/notifications')
        ->assertOk()
        ->assertJsonPath('data.0.type', 'order.paid');

    $count = test()->actingAs($user)->getJson('/api/v1/account/notifications/unread-count')->assertOk();
    expect($count->json('data.count'))->toBe(1);

    $id = AppNotification::query()->first()->id;
    test()->actingAs($user)->postJson("/api/v1/account/notifications/{$id}/read")->assertOk();
    expect(AppNotification::query()->first()->read_at)->not->toBeNull();

    $count2 = test()->actingAs($user)->getJson('/api/v1/account/notifications/unread-count')->assertOk();
    expect($count2->json('data.count'))->toBe(0);
});

test('customer can update notification preferences', function () {
    $user = ntfUser();

    test()->actingAs($user)->putJson('/api/v1/account/notification-preferences', [
        'preferences' => [
            ['event_type' => 'order.paid', 'channel' => 'email', 'enabled' => false],
        ],
    ])->assertOk();

    $prefs = test()->actingAs($user)->getJson('/api/v1/account/notification-preferences')->assertOk();
    $found = collect($prefs->json('data'))->firstWhere('event_type', 'order.paid');
    expect($found['channels']['email'])->toBeFalse();
});

test('user cannot mark another user notification as read (403)', function () {
    $userA = ntfUser();
    $userB = ntfUser();
    $n = AppNotification::create(['user_id' => $userA->id, 'type' => 'order.paid', 'title' => 'x']);

    test()->actingAs($userB)->postJson("/api/v1/account/notifications/{$n->id}/read")->assertStatus(403);
});
