<?php

use App\Domain\Cart\Support\CartTotals;
use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Product;
use App\Models\Store;
use App\Models\User;
use App\Support\Commerce\Money;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

function cartUser(): User
{
    return User::factory()->create();
}

function availableProduct(int $stock = 10, float $price = 100.0): Product
{
    $owner = User::factory()->create();
    $store = Store::create([
        'user_id' => $owner->id,
        'name' => 'متجر للسلع',
        'slug' => 'goods-store',
        'status' => 'active',
    ]);

    return $store->products()->create([
        'name' => 'سلعة',
        'slug' => "goods-{$stock}-".uniqid(),
        'price_minor' => Money::toMinor($price),
        'stock' => $stock,
        'status' => 'active',
    ]);
}

function variantProduct(int $variantStock = 3, float $variantPrice = 150.0): Product
{
    $owner = User::factory()->create();
    $store = Store::create([
        'user_id' => $owner->id,
        'name' => 'متجر تركيبات',
        'slug' => 'variants-store-'.uniqid(),
        'status' => 'active',
    ]);

    $product = $store->products()->create([
        'name' => 'سلعة بتركيبات',
        'slug' => 'variant-product-'.uniqid(),
        'price_minor' => Money::toMinor(100),
        'stock' => 0,
        'status' => 'active',
    ]);

    $product->variants()->create([
        'attributes' => ['size' => 'M'],
        'sku' => 'SKU-M-'.uniqid(),
        'price_minor' => Money::toMinor($variantPrice),
        'stock' => $variantStock,
        'is_active' => true,
    ]);

    $product->variants()->create([
        'attributes' => ['size' => 'بنفسجي'],
        'sku' => 'SKU-INACTIVE-'.uniqid(),
        'price_minor' => Money::toMinor(200),
        'stock' => 5,
        'is_active' => false,
    ]);

    return $product;
}

test('adding an item creates a cart and increments quantity on repeat', function () {
    $user = cartUser();
    $product = availableProduct();

    $this->actingAs($user)->postJson('/api/v1/account/cart/items', [
        'product_id' => $product->id,
        'quantity' => 2,
    ])->assertStatus(201)
        ->assertJsonPath('data.items_count', 2)
        ->assertJsonPath('data.total_minor', 200000)
        ->assertJsonPath('data.total', '200.000')
        ->assertJsonPath('data.items.0.product.id', $product->id)
        ->assertJsonPath('data.items.0.quantity', 2)
        ->assertJsonPath('data.stores.0.id', $product->store_id)
        ->assertJsonPath('data.stores.0.items_count', 2)
        ->assertJsonPath('data.stores.0.total_minor', 200000);

    $this->actingAs($user)->postJson('/api/v1/account/cart/items', [
        'product_id' => $product->id,
    ])->assertOk()
        ->assertJsonPath('data.items_count', 3)
        ->assertJsonPath('data.items.0.quantity', 3);

    expect(Cart::where('user_id', $user->id)->count())->toBe(1);
});

test('cart rejects unavailable or out-of-stock products', function () {
    $user = cartUser();
    $product = availableProduct(2);
    $draft = $product->store->products()->create([
        'name' => 'مسودة',
        'slug' => 'draft-goods'.uniqid(),
        'price_minor' => Money::toMinor(5),
        'stock' => 5,
        'status' => 'draft',
    ]);

    $this->actingAs($user)->postJson('/api/v1/account/cart/items', [
        'product_id' => $draft->id,
    ])->assertStatus(422);

    $this->actingAs($user)->postJson('/api/v1/account/cart/items', [
        'product_id' => $product->id,
        'quantity' => 3,
    ])->assertStatus(409)
        ->assertJsonPath('errors.0.code', 'insufficient_stock');
});

test('owner can update and remove cart items and clear the cart', function () {
    $user = cartUser();
    $product = availableProduct(10);

    $this->actingAs($user)->postJson('/api/v1/account/cart/items', [
        'product_id' => $product->id,
        'quantity' => 1,
    ])->assertStatus(201);

    $itemId = Cart::where('user_id', $user->id)->first()->items->first()->id;

    $this->actingAs($user)->putJson("/api/v1/account/cart/items/{$itemId}", [
        'quantity' => 7,
    ])->assertOk()
        ->assertJsonPath('data.items.0.quantity', 7)
        ->assertJsonPath('data.items_count', 7);

    $this->actingAs($user)->putJson("/api/v1/account/cart/items/{$itemId}", [
        'quantity' => 99,
    ])->assertStatus(409);

    $this->actingAs($user)->deleteJson("/api/v1/account/cart/items/{$itemId}")
        ->assertOk()
        ->assertJsonPath('data.items_count', 0);

    $this->actingAs($user)->postJson('/api/v1/account/cart/items', [
        'product_id' => $product->id,
    ])->assertStatus(201);

    $this->actingAs($user)->deleteJson('/api/v1/account/cart')
        ->assertOk()
        ->assertJsonPath('data.items', [])
        ->assertJsonPath('data.total_minor', 0)
        ->assertJsonPath('data.stores', []);
});

test('empty cart renders an empty structure', function () {
    $user = cartUser();

    $this->actingAs($user)->getJson('/api/v1/account/cart')
        ->assertOk()
        ->assertJsonPath('data.items', [])
        ->assertJsonPath('data.stores', [])
        ->assertJsonPath('data.items_count', 0)
        ->assertJsonPath('data.total_minor', 0)
        ->assertJsonPath('data.total', '0.000');
});

test('count endpoint returns the total quantity', function () {
    $user = cartUser();
    $product = availableProduct();

    $this->actingAs($user)->postJson('/api/v1/account/cart/items', [
        'product_id' => $product->id,
        'quantity' => 2,
    ])->assertStatus(201);

    $this->actingAs($user)->getJson('/api/v1/account/cart/count')
        ->assertOk()
        ->assertJsonPath('data.items_count', 2);
});

test('variant products require a variant and enforce variant stock', function () {
    $user = cartUser();
    $product = variantProduct(variantStock: 3, variantPrice: 150.0);
    $active = $product->variants()->where('is_active', true)->first();
    $inactive = $product->variants()->where('is_active', false)->first();

    /* منتج بتركيبات يرفض الإضافة بدون variant_id */
    $this->actingAs($user)->postJson('/api/v1/account/cart/items', [
        'product_id' => $product->id,
        'quantity' => 1,
    ])->assertStatus(422);

    /* منتج بلا تركيبات يرفض variant_id */
    $plain = availableProduct();
    $this->actingAs($user)->postJson('/api/v1/account/cart/items', [
        'product_id' => $plain->id,
        'variant_id' => $active->id,
    ])->assertStatus(422);

    /* تركيب آخر تابع لمنتج آخر */
    $other = variantProduct();
    $this->actingAs($user)->postJson('/api/v1/account/cart/items', [
        'product_id' => $product->id,
        'variant_id' => $other->variants()->where('is_active', true)->first()->id,
    ])->assertStatus(422);

    /* تركيب غير نشط */
    $this->actingAs($user)->postJson('/api/v1/account/cart/items', [
        'product_id' => $product->id,
        'variant_id' => $inactive->id,
    ])->assertStatus(422);

    /* التركيب النشط يُضاف ويُحتسب سعره (سعر التركيبة لا سعر المنتج) */
    $this->actingAs($user)->postJson('/api/v1/account/cart/items', [
        'product_id' => $product->id,
        'variant_id' => $active->id,
        'quantity' => 2,
    ])->assertStatus(201)
        ->assertJsonPath('data.items.0.variant.id', $active->id)
        ->assertJsonPath('data.items.0.unit_price_minor', Money::toMinor(150))
        ->assertJsonPath('data.items.0.line_total_minor', 2 * Money::toMinor(150))
        ->assertJsonPath('data.total_minor', 2 * Money::toMinor(150))
        ->assertJsonPath('data.stores.0.total_minor', 2 * Money::toMinor(150))
        ->assertJsonPath('data.stores.0.items.0.variant.id', $active->id);

    /* تجاوز مخزون التركيبة (3) */
    $this->actingAs($user)->postJson('/api/v1/account/cart/items', [
        'product_id' => $product->id,
        'variant_id' => $active->id,
        'quantity' => 2,
    ])->assertStatus(409)
        ->assertJsonPath('errors.0.code', 'insufficient_stock');

    /* تركيبة أخرى = سطر مستقل */
    $secondProduct = variantProduct(variantStock: 5, variantPrice: 200.0);
    $second = $secondProduct->variants()->where('is_active', true)->first();
    $this->actingAs($user)->postJson('/api/v1/account/cart/items', [
        'product_id' => $second->product_id,
        'variant_id' => $second->id,
    ])->assertStatus(201);

    $this->assertEquals(2, Cart::where('user_id', $user->id)->first()->items()->count());
});

test('cart totals compute from the effective variant price in minor units', function () {
    $totals = CartTotals::fromItems(collect([
        (new CartItem([
            'quantity' => 1,
        ]))->setRelation('product', availableProduct(2, 10.0))
            ->setRelation('variant', null),
        (function () {
            $product = variantProduct();
            $variant = $product->variants()->where('is_active', true)->first();

            return (new CartItem(['quantity' => 3]))
                ->setRelation('product', $product)
                ->setRelation('variant', $variant);
        })(),
    ]));

    expect($totals->itemsCount)->toBe(4)
        ->and($totals->totalMinor)->toBe(Money::toMinor(10) + 3 * Money::toMinor(150));
});

test('users cannot touch items belonging to other carts', function () {
    $owner = cartUser();
    $other = cartUser();
    $product = availableProduct();

    $this->actingAs($owner)->postJson('/api/v1/account/cart/items', [
        'product_id' => $product->id,
    ])->assertStatus(201);

    $itemId = Cart::where('user_id', $owner->id)->first()->items->first()->id;

    $this->actingAs($other)->putJson("/api/v1/account/cart/items/{$itemId}", [
        'quantity' => 3,
    ])->assertStatus(404);

    $this->actingAs($other)->deleteJson("/api/v1/account/cart/items/{$itemId}")
        ->assertStatus(404);
});

test('cart add is idempotent for the same Idempotency-Key [2.5.1]', function () {
    $user = cartUser();
    $product = availableProduct();

    $payload = ['product_id' => $product->id, 'quantity' => 1];

    $first = $this->actingAs($user)->postJson('/api/v1/account/cart/items', $payload, [
        'Idempotency-Key' => 'cart-add-repeat-0001',
    ])->assertStatus(201);

    /* إعادة نفس المفتاح تُعيد الاستجابة المخزنة بلا تنفيذ ثانٍ */
    $this->actingAs($user)->postJson('/api/v1/account/cart/items', $payload, [
        'Idempotency-Key' => 'cart-add-repeat-0001',
    ])->assertStatus(201)
        ->assertJson($first->json());

    expect(Cart::where('user_id', $user->id)->first()->items->first()->quantity)->toBe(1);

    /* مفتاح مختلف = تنفيذ حقيقي (يرفع الكمية إلى 2) */
    $this->actingAs($user)->postJson('/api/v1/account/cart/items', $payload, [
        'Idempotency-Key' => 'cart-add-repeat-0002',
    ])->assertOk()
        ->assertJsonPath('data.items.0.quantity', 2);
});
