<?php

use App\Models\Coupon;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

test('merchant manages only his own store coupons', function () {
    $a = makeTestStore();
    $b = makeTestStore();
    $ownerA = $a->owner;

    $res = $this->actingAs($ownerA)->postJson("/api/v1/account/store/{$a->id}/coupons", [
        'code' => 'save10', 'type' => 'percentage', 'value' => 1000, 'store_id' => $b->id,
    ])->assertStatus(201);
    $id = $res->json('data.id');
    expect(Coupon::find($id)->store_id)->toBe($a->id)->and(Coupon::find($id)->code)->toBe('SAVE10');

    $this->actingAs($ownerA)->postJson("/api/v1/account/store/{$b->id}/coupons", ['code' => 'x1234', 'type' => 'fixed', 'value' => 100])->assertStatus(403);

    $foreign = Coupon::create(['code' => 'OTHER', 'type' => 'fixed', 'value_minor' => 100, 'store_id' => $b->id, 'is_active' => true]);
    $this->actingAs($ownerA)->putJson("/api/v1/account/store/{$a->id}/coupons/{$foreign->id}", ['code' => 'OTHER', 'type' => 'fixed', 'value' => 5])->assertStatus(404);
    $this->actingAs($ownerA)->deleteJson("/api/v1/account/store/{$a->id}/coupons/{$foreign->id}")->assertStatus(404);

    $this->actingAs($ownerA)->postJson("/api/v1/account/store/{$a->id}/coupons/{$id}/toggle", ['is_active' => false])->assertOk();
    expect(Coupon::find($id)->is_active)->toBeFalse();
    $list = $this->actingAs($ownerA)->getJson("/api/v1/account/store/{$a->id}/coupons")->assertOk();
    expect($list->json('data'))->toHaveCount(1);

    $this->actingAs($ownerA)->postJson("/api/v1/account/store/{$a->id}/coupons", ['code' => 'big', 'type' => 'percentage', 'value' => 9000])->assertStatus(422);
    $this->actingAs(User::factory()->create())->getJson("/api/v1/account/store/{$a->id}/coupons")->assertStatus(403);
    $this->actingAs($ownerA)->deleteJson("/api/v1/account/store/{$a->id}/coupons/{$id}")->assertOk();
});
