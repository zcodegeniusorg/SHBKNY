<?php

use App\Domain\Users\Models\UserAddress;
use App\Models\Coupon;
use App\Models\CouponUsage;
use App\Models\Order;
use App\Models\Product;
use App\Models\Setting;
use App\Models\Store;
use App\Models\SubOrder;
use App\Models\User;
use App\Support\Commerce\Money;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

/**
 * S2 — كوبونات:
 * - 3 أنواع (نسبة/ثابت/شحن مجاني) + نطاقات (متجر/منتج).
 * - السلة: preview/apply/remove + عرض الكوبون داخل `Cart` (مع safe-invalid).
 * - الشراء: `coupon_code` في جسم الطلب أو من السلة، توزيع الخصم متعدد المتاجر،
 *   `coupon_usages` + `orders.coupon_*` داخل نفس الترانزاكشن.
 * - الإدارة: CRUD + صلاحيات `coupons.view/manage`.
 * - حدود: max_uses / uses_per_user / min_subtotal / انتهاء زمني / كوبون شخصي.
 */
function couponUser(): User
{
    return User::factory()->create();
}

function couponAddress(User $user): UserAddress
{
    return $user->addresses()->create([
        'label' => 'home',
        'name' => $user->name,
        'phone' => '1000000000',
        'address_line1' => 'شارع التحرير',
        'city' => 'الكويت',
        'country' => 'KW',
        'is_default' => true,
    ]);
}

/**
 * @return array{0: User, 1: Store}
 */
function couponMerchantWithStore(string $name = 'متجر كوبون'): array
{
    $merchant = User::factory()->create();
    $store = Store::create([
        'user_id' => $merchant->id,
        'name' => $name,
        'slug' => str_replace(' ', '-', $name).'-'.uniqid(),
        'status' => 'active',
    ]);

    return [$merchant, $store];
}

function couponProduct(Store $store, float $price, int $stock = 10): Product
{
    return $store->products()->create([
        'name' => 'بضاعة كوبون',
        'slug' => 'coupon-goods-'.uniqid(),
        'price_minor' => Money::toMinor($price),
        'stock' => $stock,
        'status' => 'active',
    ]);
}

function couponAdmin(): User
{
    $admin = User::factory()->create();
    $admin->assignRole('admin');

    return $admin;
}

function makeCoupon(array $overrides = []): Coupon
{
    return Coupon::create(array_merge([
        'code' => strtoupper(uniqid('CPN', true)),
        'type' => Coupon::TYPE_FIXED,
        'value_minor' => Money::toMinor(10),
        'min_subtotal_minor' => 0,
        'is_active' => true,
    ], $overrides));
}

function addProductToCart(User $user, Product $product, int $qty = 1): void
{
    test()->actingAs($user)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id, 'quantity' => $qty])
        ->assertStatus(201);
}

/* =========================================================================
 * 1) أنواع الخصم + التوزيع متعدد المتاجر
 * ======================================================================= */

test('percentage coupon is prorated per store at checkout', function () {
    $user = couponUser();
    $address = couponAddress($user);

    [, $storeA] = couponMerchantWithStore();
    [$m2, $storeB] = couponMerchantWithStore('متجر ثان');
    $prodA = couponProduct($storeA, 100);
    $prodB = couponProduct($storeB, 50);

    addProductToCart($user, $prodA, 2);   // 200 من A
    addProductToCart($user, $prodB, 2);   // 100 من B
    // إجمالي 300 → 10% = 30 (20 من A + 10 من B)

    $coupon = makeCoupon(['type' => Coupon::TYPE_PERCENTAGE, 'value_bps' => 1000, 'value_minor' => 0]);

    $res = test()->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'cod',
        'coupon_code' => $coupon->code,
    ], ['Idempotency-Key' => 'cou'.uniqid()])->assertStatus(201)
        ->assertJsonPath('data.subtotal_minor', Money::toMinor(300))
        ->assertJsonPath('data.discount_minor', Money::toMinor(30))
        ->assertJsonPath('data.total_minor', Money::toMinor(270))
        ->assertJsonPath('data.coupon_code', $coupon->code);

    $order = Order::find($res->json('data.id'));
    expect($order->coupon_id)->toBe($coupon->id);
    expect($order->coupon_discount_minor)->toBe(Money::toMinor(30));
    expect($order->discount_breakdown)->toHaveCount(2);

    // قيد الاستخدام سُجِّل داخل نفس الترانزاكشن
    expect(CouponUsage::where('coupon_id', $coupon->id)->where('order_id', $order->id)->count())->toBe(1);
    expect((int) $coupon->fresh()->used_count)->toBe(1);
});

test('fixed coupon is applied once for the whole order, not per store', function () {
    $user = couponUser();
    $address = couponAddress($user);

    [, $storeA] = couponMerchantWithStore();
    [, $storeB] = couponMerchantWithStore('متجر ثابت');
    $prodA = couponProduct($storeA, 80);
    $prodB = couponProduct($storeB, 40);

    addProductToCart($user, $prodA, 1);  // 80
    addProductToCart($user, $prodB, 1);  // 40
    // خصم ثابت 25 على الطلب كاملًا (لا 50 لكل متجر)

    $coupon = makeCoupon(['value_minor' => Money::toMinor(25)]);

    $res = test()->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'cod',
        'coupon_code' => $coupon->code,
    ], ['Idempotency-Key' => 'cfx'.uniqid()])->assertStatus(201)
        ->assertJsonPath('data.discount_minor', Money::toMinor(25))
        ->assertJsonPath('data.total_minor', Money::toMinor(95));
});

test('fixed coupon larger than cart is capped at the cart total', function () {
    $user = couponUser();
    $address = couponAddress($user);

    [, $store] = couponMerchantWithStore();
    $prod = couponProduct($store, 40);
    addProductToCart($user, $prod, 1);

    $coupon = makeCoupon(['value_minor' => Money::toMinor(999)]);

    $res = test()->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'cod',
        'coupon_code' => $coupon->code,
    ], ['Idempotency-Key' => 'cfx'.uniqid()])->assertStatus(201)
        ->assertJsonPath('data.discount_minor', Money::toMinor(40))
        ->assertJsonPath('data.total_minor', 0);
});

/* =========================================================================
 * 2) الشحن المجاني
 * ======================================================================= */

test('free_shipping coupon zeroes shipping only for matching stores', function () {
    Setting::set('checkout.default_shipping_fee_minor', Money::toMinor(5));

    $user = couponUser();
    $address = couponAddress($user);

    [, $storeA] = couponMerchantWithStore();
    [, $storeB] = couponMerchantWithStore('متجر شحن');
    $prodA = couponProduct($storeA, 100);
    $prodB = couponProduct($storeB, 60);

    addProductToCart($user, $prodA, 1);
    addProductToCart($user, $prodB, 1);

    // كوبون شحن مجاني لمتجر A فقط
    $coupon = makeCoupon([
        'type' => Coupon::TYPE_FREE_SHIPPING,
        'value_minor' => 0,
        'store_id' => $storeA->id,
    ]);

    $res = test()->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'cod',
        'coupon_code' => $coupon->code,
    ], ['Idempotency-Key' => 'fs'.uniqid()])->assertStatus(201)
        ->assertJsonPath('data.shipping_fee_minor', Money::toMinor(5)); // فقط B

    $subOrders = SubOrder::where('order_id', $res->json('data.id'))->get();
    $subA = $subOrders->firstWhere('store_id', $storeA->id);
    $subB = $subOrders->firstWhere('store_id', $storeB->id);

    expect((int) $subA->shipping_fee_minor)->toBe(0);
    expect((int) $subB->shipping_fee_minor)->toBe(Money::toMinor(5));
});

/* =========================================================================
 * 3) سلة المستخدم: preview / apply / remove
 * ======================================================================= */

test('cart coupon preview shows the discount without storing anything', function () {
    $user = couponUser();
    [, $store] = couponMerchantWithStore();
    $prod = couponProduct($store, 100);
    addProductToCart($user, $prod, 2);

    $coupon = makeCoupon(['type' => Coupon::TYPE_PERCENTAGE, 'value_bps' => 1000, 'value_minor' => 0]);

    $res = test()->actingAs($user)->getJson('/api/v1/account/cart/coupon/preview?code='.$coupon->code);

    $res->assertOk()
        ->assertJsonPath('data.discount_minor', Money::toMinor(20))
        ->assertJsonPath('data.coupon.code', $coupon->code);

    expect(CouponUsage::count())->toBe(0);
});

test('applying a coupon stores it on the cart and the order flow will use it', function () {
    $user = couponUser();
    $address = couponAddress($user);
    [, $store] = couponMerchantWithStore();
    $prod = couponProduct($store, 100);
    addProductToCart($user, $prod, 1);

    $coupon = makeCoupon(['value_minor' => Money::toMinor(15)]);

    test()->actingAs($user)
        ->postJson('/api/v1/account/cart/coupon', ['code' => $coupon->code], ['Idempotency-Key' => 'ca'.uniqid()])
        ->assertStatus(200)
        ->assertJsonPath('data.coupon.code', $coupon->code)
        ->assertJsonPath('data.coupon.discount_minor', Money::toMinor(15));

    // إتمام الطلب بلا كود في الجسم → يُطبق كوبون السلة تلقائيًا
    test()->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'cod',
    ], ['Idempotency-Key' => 'ca2'.uniqid()])->assertStatus(201)
        ->assertJsonPath('data.discount_minor', Money::toMinor(15))
        ->assertJsonPath('data.coupon_code', $coupon->code);
});

test('applying an unknown coupon returns 404 and an invalid cart coupon keeps checkout working', function () {
    $user = couponUser();
    $address = couponAddress($user);
    [, $store] = couponMerchantWithStore();
    $prod = couponProduct($store, 100);
    addProductToCart($user, $prod, 1);

    test()->actingAs($user)
        ->postJson('/api/v1/account/cart/coupon', ['code' => 'NOPE-77'], ['Idempotency-Key' => 'nx'.uniqid()])
        ->assertStatus(404);

    // كوبون السلة محذوف/غير موجود عند الشراء: الطلب يكمل بلا خصم (لا فشل)
    $cart = $user->cart()->first();
    $cart->update(['coupon_code' => 'GONE-CODE']);

    test()->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'cod',
    ], ['Idempotency-Key' => 'nx2'.uniqid()])->assertStatus(201)
        ->assertJsonPath('data.discount_minor', 0)
        ->assertJsonPath('data.coupon_code', null);
});

test('removing the cart coupon drops it from the cart payload', function () {
    $user = couponUser();
    [, $store] = couponMerchantWithStore();
    $prod = couponProduct($store, 100);
    addProductToCart($user, $prod, 1);

    $coupon = makeCoupon(['value_minor' => Money::toMinor(10)]);

    test()->actingAs($user)
        ->postJson('/api/v1/account/cart/coupon', ['code' => $coupon->code], ['Idempotency-Key' => 'rm1'.uniqid()])
        ->assertJsonPath('data.coupon.code', $coupon->code);

    test()->actingAs($user)
        ->deleteJson('/api/v1/account/cart/coupon', headers: ['Idempotency-Key' => 'rm2'.uniqid()])
        ->assertStatus(200)
        ->assertJsonPath('data.coupon', null);
});

/* =========================================================================
 * 4) نطاقات الكوبون (متجر/منتج)
 * ======================================================================= */

test('store-scoped coupon only reduces the matching store', function () {
    $user = couponUser();
    $address = couponAddress($user);

    [, $storeA] = couponMerchantWithStore();
    [, $storeB] = couponMerchantWithStore('متجر نطاق');
    $prodA = couponProduct($storeA, 100);
    $prodB = couponProduct($storeB, 400);

    addProductToCart($user, $prodA, 1);
    addProductToCart($user, $prodB, 1);

    $coupon = makeCoupon(['value_minor' => Money::toMinor(50), 'store_id' => $storeA->id]);

    test()->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'cod',
        'coupon_code' => $coupon->code,
    ], ['Idempotency-Key' => 'sc'.uniqid()])->assertStatus(201)
        ->assertJsonPath('data.discount_minor', Money::toMinor(50))
        ->assertJsonPath('data.total_minor', Money::toMinor(50) + Money::toMinor(400));
});

test('product-scoped coupon that matches nothing is rejected at apply and checkout', function () {
    $user = couponUser();
    $address = couponAddress($user);

    [, $store] = couponMerchantWithStore();
    $prod = couponProduct($store, 100);
    $other = couponProduct($store, 200);
    addProductToCart($user, $prod, 1);

    $coupon = makeCoupon(['value_minor' => Money::toMinor(10), 'product_id' => $other->id]);

    // في السلة: رفض واضح
    test()->actingAs($user)
        ->postJson('/api/v1/account/cart/coupon', ['code' => $coupon->code], ['Idempotency-Key' => 'ps1'.uniqid()])
        ->assertStatus(422)
        ->assertJsonStructure(['data', 'meta', 'errors']);

    // وفي الشراء مباشرة: 422 (لا يُسقط خصمًا صامتًا على بضاعة غير مشمولة)
    $cart = $user->cart()->first();
    $cart->update(['coupon_code' => $coupon->code]);

    test()->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'cod',
    ], ['Idempotency-Key' => 'ps2'.uniqid()])->assertStatus(422);
});

/* =========================================================================
 * 5) القيود: min_subtotal / الاستخدامات / الشخصي / الزمني
 * ======================================================================= */

test('coupon under its min_subtotal is rejected', function () {
    $user = couponUser();
    [, $store] = couponMerchantWithStore();
    $prod = couponProduct($store, 20);
    addProductToCart($user, $prod, 1);

    $coupon = makeCoupon(['value_minor' => Money::toMinor(5), 'min_subtotal_minor' => Money::toMinor(100)]);

    test()->actingAs($user)
        ->postJson('/api/v1/account/cart/coupon', ['code' => $coupon->code], ['Idempotency-Key' => 'ms'.uniqid()])
        ->assertStatus(422);
});

test('max_uses stops new applications once exhausted', function () {
    $user1 = couponUser();
    $address1 = couponAddress($user1);
    $user2 = couponUser();
    $address2 = couponAddress($user2);

    [, $store] = couponMerchantWithStore();
    $prod = couponProduct($store, 60, 100);

    $coupon = makeCoupon(['value_minor' => Money::toMinor(10), 'max_uses' => 1]);

    addProductToCart($user1, $prod, 1);
    test()->actingAs($user1)->postJson('/api/v1/account/orders', [
        'address_id' => $address1->id,
        'payment_method' => 'cod',
        'coupon_code' => $coupon->code,
    ], ['Idempotency-Key' => 'mu1'.uniqid()])->assertStatus(201);

    addProductToCart($user2, $prod, 1);
    test()->actingAs($user2)
        ->postJson('/api/v1/account/cart/coupon', ['code' => $coupon->code], ['Idempotency-Key' => 'mu2'.uniqid()])
        ->assertStatus(422);
});

test('uses_per_user limits each user separately', function () {
    $user = couponUser();
    $address = couponAddress($user);
    [, $store] = couponMerchantWithStore();
    $prod = couponProduct($store, 60, 100);

    $coupon = makeCoupon(['value_minor' => Money::toMinor(10), 'uses_per_user' => 1]);

    addProductToCart($user, $prod, 1);
    test()->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'cod',
        'coupon_code' => $coupon->code,
    ], ['Idempotency-Key' => 'pu1'.uniqid()])->assertStatus(201);

    addProductToCart($user, $prod, 1);
    test()->actingAs($user)
        ->postJson('/api/v1/account/cart/coupon', ['code' => $coupon->code], ['Idempotency-Key' => 'pu2'.uniqid()])
        ->assertStatus(422);
});

test('personal coupon can only be used by its owner', function () {
    $owner = couponUser();
    $address = couponAddress($owner);
    $stranger = couponUser();

    [, $store] = couponMerchantWithStore();
    $prod = couponProduct($store, 60, 100);

    $coupon = makeCoupon(['value_minor' => Money::toMinor(10), 'user_id' => $owner->id]);

    addProductToCart($stranger, $prod, 1);

    test()->actingAs($stranger)
        ->postJson('/api/v1/account/cart/coupon', ['code' => $coupon->code], ['Idempotency-Key' => 'pc1'.uniqid()])
        ->assertStatus(403);

    addProductToCart($owner, $prod, 1);
    test()->actingAs($owner)
        ->postJson('/api/v1/account/cart/coupon', ['code' => $coupon->code], ['Idempotency-Key' => 'pc2'.uniqid()])
        ->assertStatus(200);
});

test('expired and inactive coupons are rejected', function () {
    $user = couponUser();
    [, $store] = couponMerchantWithStore();
    $prod = couponProduct($store, 60, 100);
    addProductToCart($user, $prod, 1);

    $expired = makeCoupon(['value_minor' => Money::toMinor(10), 'ends_at' => now()->subDays(1)->toDateString()]);
    $inactive = makeCoupon(['value_minor' => Money::toMinor(10), 'is_active' => false]);

    test()->actingAs($user)
        ->postJson('/api/v1/account/cart/coupon', ['code' => $expired->code], ['Idempotency-Key' => 'ex1'.uniqid()])
        ->assertStatus(422);

    test()->actingAs($user)
        ->postJson('/api/v1/account/cart/coupon', ['code' => $inactive->code], ['Idempotency-Key' => 'ex2'.uniqid()])
        ->assertStatus(422);
});

test('coupon codes are case-insensitive', function () {
    $user = couponUser();
    [, $store] = couponMerchantWithStore();
    $prod = couponProduct($store, 100);
    addProductToCart($user, $prod, 1);

    $coupon = makeCoupon(['code' => 'WELCOME10', 'value_minor' => Money::toMinor(10)]);

    test()->actingAs($user)
        ->getJson('/api/v1/account/cart/coupon/preview?code=welcome10')
        ->assertOk()
        ->assertJsonPath('data.coupon.code', 'WELCOME10');
});

/* =========================================================================
 * 6) الإدارة: CRUD + الصلاحيات
 * ======================================================================= */

test('admin can create, update, toggle and delete coupons', function () {
    $admin = couponAdmin();

    $create = test()->actingAs($admin)->postJson('/api/v1/admin/coupons', [
        'code' => 'spring1off',
        'type' => 'percentage',
        'value' => 500, // 5%
        'min_subtotal' => '50.000',
        'max_uses' => 100,
        'uses_per_user' => 2,
    ]);

    $create->assertStatus(201)
        ->assertJsonPath('data.code', 'SPRING1OFF')
        ->assertJsonPath('data.value', 500)
        ->assertJsonPath('data.min_subtotal_minor', Money::toMinor(50));

    $id = $create->json('data.id');

    $toggle = test()->actingAs($admin)->postJson("/api/v1/admin/coupons/{$id}/toggle", ['is_active' => false]);
    $toggle->assertStatus(200)->assertJsonPath('data.is_active', false);

    $update = test()->actingAs($admin)->putJson("/api/v1/admin/coupons/{$id}", [
        'code' => 'SPRING1OFF',
        'type' => 'percentage',
        'value' => 750,
        'is_active' => false,
    ]);
    $update->assertStatus(200)->assertJsonPath('data.value', 750);

    test()->actingAs($admin)->deleteJson("/api/v1/admin/coupons/{$id}")->assertStatus(200)
        ->assertJsonPath('data.deleted', true);

    expect(Coupon::find($id))->toBeNull();
});

test('creating a conflicting product+category scope is rejected', function () {
    $admin = couponAdmin();

    test()->actingAs($admin)->postJson('/api/v1/admin/coupons', [
        'code' => 'BAD-SCOPE',
        'type' => 'fixed',
        'value' => 1000,
        'category_id' => 1,
        'product_id' => 1,
    ])->assertStatus(422);
});

test('admin coupon endpoints are permission-guarded', function () {
    $plain = User::factory()->create();

    $plain->assignRole('customer');

    test()->actingAs($plain)->getJson('/api/v1/admin/coupons')->assertStatus(403);
    test()->actingAs($plain)->postJson('/api/v1/admin/coupons', [
        'code' => 'X1', 'type' => 'fixed', 'value' => 1,
    ])->assertStatus(403);
});
