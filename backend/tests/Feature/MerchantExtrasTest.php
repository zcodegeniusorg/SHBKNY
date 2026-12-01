<?php

use App\Models\Order;
use App\Models\Product;
use App\Models\ProductReview;
use App\Models\SubOrder;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

test('merchant tracking, own notes and review replies are store scoped', function () {
    $sub = acctSub('card');
    $owner = $sub->store->owner;
    $other = acctSub('card');

    $this->actingAs($owner)->putJson("/api/v1/account/store/orders/{$sub->id}/tracking", ['carrier_name' => 'DHL', 'tracking_number' => 'AB123', 'tracking_url' => 'https://example.com/t/AB123'])->assertOk();
    expect($sub->refresh()->tracking_number)->toBe('AB123');
    $this->actingAs($owner)->putJson("/api/v1/account/store/orders/{$other->id}/tracking", ['tracking_number' => 'X'])->assertStatus(403);
    $this->actingAs($owner)->putJson("/api/v1/account/store/orders/{$sub->id}/tracking", ['tracking_url' => 'javascript:alert(1)'])->assertStatus(422);

    $this->actingAs($owner)->postJson("/api/v1/account/store/orders/{$sub->id}/notes", ['body' => 'اتصل بالعميل'])->assertStatus(201);
    \App\Models\OrderNote::create(['order_id' => $sub->order_id, 'sub_order_id' => $sub->id, 'body' => 'داخلي للأدمن']);
    $notes = $this->actingAs($owner)->getJson("/api/v1/account/store/orders/{$sub->id}/notes")->assertOk()->json('data');
    expect($notes)->toHaveCount(1)->and($notes[0]['body'])->toBe('اتصل بالعميل');

    $product = Product::create(['store_id' => $sub->store_id, 'name' => 'منتج', 'slug' => 'p-'.uniqid(), 'price_minor' => 1000, 'status' => 'active']);
    $buyer = User::factory()->create();
    $rev = ProductReview::create(['product_id' => $product->id, 'user_id' => $buyer->id, 'rating' => 5, 'comment' => 'ممتاز']);
    $this->actingAs($owner)->putJson("/api/v1/account/store/{$sub->store_id}/reviews/{$rev->id}/reply", ['reply' => 'شكرًا لك'])->assertOk();
    expect($rev->refresh()->store_reply)->toBe('شكرًا لك');
    $this->actingAs($other->store->owner)->putJson("/api/v1/account/store/{$other->store_id}/reviews/{$rev->id}/reply", ['reply' => 'x'])->assertStatus(404);
    $this->actingAs($owner)->getJson("/api/v1/account/store/{$sub->store_id}/reviews")->assertOk();
});
