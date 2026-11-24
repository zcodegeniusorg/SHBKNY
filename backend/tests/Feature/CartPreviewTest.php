<?php

use App\Models\Cart;
use App\Models\Product;
use App\Models\Store;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Route;

uses(RefreshDatabase::class);

function previewProduct(int $stock = 10, int $price = 12500): Product
{
    $store = Store::create([
        'user_id' => User::factory()->create()->id,
        'name' => 'Preview store',
        'slug' => 'preview-store-'.uniqid(),
        'status' => 'active',
    ]);

    return $store->products()->create([
        'name' => 'Preview product',
        'slug' => 'preview-product-'.uniqid(),
        'price_minor' => $price,
        'stock' => $stock,
        'status' => 'active',
    ]);
}

function previewVariant(Product $product, int $stock = 5, bool $active = true): int
{
    return $product->variants()->create([
        'attributes' => ['size' => 'M'],
        'sku' => 'PREVIEW-'.uniqid(),
        'price_minor' => 23000,
        'stock' => $stock,
        'is_active' => $active,
    ])->id;
}

test('guest preview uses live product and variant prices and the cart resource shape', function () {
    $plain = previewProduct();
    $product = previewProduct(stock: 0);
    $variantId = previewVariant($product);
    $plain->update(['price_minor' => 15000]);

    $this->postJson('/api/v1/cart/preview', ['items' => [
        ['product_id' => $plain->id, 'variant_id' => null, 'quantity' => 2],
        ['product_id' => $product->id, 'variant_id' => $variantId, 'quantity' => 3],
    ]])->assertOk()
        ->assertJsonStructure(['data' => [
            'id', 'items_count', 'products_count', 'total_minor', 'total', 'currency', 'unavailable',
            'items' => [['id', 'product' => ['id', 'public_id', 'name', 'slug', 'main_image'], 'variant', 'quantity', 'unit_price_minor', 'unit_price', 'line_total_minor', 'line_total']],
            'stores' => [['id', 'name', 'slug', 'items_count', 'total_minor', 'total', 'items']],
        ], 'meta', 'errors'])
        ->assertJsonPath('data.items_count', 5)
        ->assertJsonPath('data.products_count', 2)
        ->assertJsonPath('data.total_minor', 99000)
        ->assertJsonPath('data.total', '99.000')
        ->assertJsonPath('data.currency', 'KWD')
        ->assertJsonPath('data.items.0.unit_price_minor', 15000)
        ->assertJsonPath('data.items.0.unit_price', '15.000')
        ->assertJsonPath('data.items.1.variant.id', $variantId)
        ->assertJsonPath('data.items.1.unit_price_minor', 23000)
        ->assertJsonPath('data.items.1.line_total_minor', 69000)
        ->assertJsonPath('data.stores.1.total_minor', 69000)
        ->assertJsonPath('data.unavailable', []);
});

test('preview sums duplicates before clamping and keeps different variants separate', function () {
    $plain = previewProduct(stock: 4);
    $product = previewProduct(stock: 0);
    $first = previewVariant($product, stock: 5);
    $second = previewVariant($product, stock: 10);

    $this->postJson('/api/v1/cart/preview', ['items' => [
        ['product_id' => $plain->id, 'quantity' => 3],
        ['product_id' => $plain->id, 'variant_id' => null, 'quantity' => 3],
        ['product_id' => $product->id, 'variant_id' => $first, 'quantity' => 2],
        ['product_id' => $product->id, 'variant_id' => $first, 'quantity' => 4],
        ['product_id' => $product->id, 'variant_id' => $second, 'quantity' => 1],
    ]])->assertOk()
        ->assertJsonCount(3, 'data.items')
        ->assertJsonPath('data.items.0.quantity', 4)
        ->assertJsonPath('data.items.1.quantity', 5)
        ->assertJsonPath('data.items.2.quantity', 1)
        ->assertJsonPath('data.items_count', 10)
        ->assertJsonPath('data.total_minor', 188000)
        ->assertJsonPath('data.stores.1.items_count', 6)
        ->assertJsonPath('data.unavailable', []);
});

test('preview excludes unavailable lines with every reason and preserves valid lines', function () {
    $valid = previewProduct();
    $inactive = previewProduct();
    $inactive->update(['status' => 'draft']);
    $inactiveStore = previewProduct();
    $inactiveStore->store->update(['status' => 'suspended']);
    $deleted = previewProduct();
    $deleted->delete();
    $deletedStore = previewProduct();
    $deletedStore->store->delete();
    $zero = previewProduct(stock: 0);
    $product = previewProduct();
    $activeVariant = previewVariant($product);
    $inactiveVariant = previewVariant($product, active: false);
    $zeroVariant = previewVariant($product, stock: 0);
    $other = previewProduct();
    $otherVariant = previewVariant($other);
    $missingId = Product::max('id') + 100;

    $cases = [
        [$missingId, null, 'not_found'],
        [$deleted->id, null, 'not_found'],
        [$inactive->id, null, 'inactive'],
        [$inactiveStore->id, null, 'inactive'],
        [$deletedStore->id, null, 'inactive'],
        [$product->id, null, 'variant_required'],
        [$valid->id, $activeVariant, 'variant_invalid'],
        [$product->id, $otherVariant, 'variant_invalid'],
        [$product->id, $inactiveVariant, 'variant_invalid'],
        [$product->id, $zeroVariant + 1000, 'variant_invalid'],
        [$zero->id, null, 'out_of_stock'],
        [$product->id, $zeroVariant, 'out_of_stock'],
    ];
    $lines = array_map(fn ($case) => ['product_id' => $case[0], 'variant_id' => $case[1], 'quantity' => 1], $cases);
    $lines[] = ['product_id' => $valid->id, 'quantity' => 1];

    $this->postJson('/api/v1/cart/preview', ['items' => $lines])->assertOk()
        ->assertJsonCount(1, 'data.items')
        ->assertJsonPath('data.total_minor', 12500)
        ->assertJsonPath('data.unavailable', array_map(fn ($case) => [
            'product_id' => $case[0], 'variant_id' => $case[1], 'reason' => $case[2],
        ], $cases));
});

test('entirely unavailable preview returns empty cart totals', function () {
    $this->postJson('/api/v1/cart/preview', ['items' => [
        ['product_id' => 999, 'quantity' => 1],
        ['product_id' => 999, 'quantity' => 2],
    ]])->assertOk()
        ->assertJsonPath('data.items', [])
        ->assertJsonPath('data.stores', [])
        ->assertJsonPath('data.items_count', 0)
        ->assertJsonPath('data.products_count', 0)
        ->assertJsonPath('data.total_minor', 0)
        ->assertJsonPath('data.total', '0.000')
        ->assertJsonCount(1, 'data.unavailable');
});

test('preview accepts fifty input lines and rejects fifty one before merging', function () {
    $product = previewProduct(stock: 100);
    $line = ['product_id' => $product->id, 'quantity' => 1];

    $this->postJson('/api/v1/cart/preview', ['items' => array_fill(0, 50, $line)])
        ->assertOk()->assertJsonPath('data.items_count', 50);
    $this->postJson('/api/v1/cart/preview', ['items' => array_fill(0, 51, $line)])
        ->assertUnprocessable()->assertJsonPath('errors.0.code', 'validation_error');
});

test('preview validates request structure and add item field bounds', function (array $payload) {
    $this->postJson('/api/v1/cart/preview', $payload)
        ->assertUnprocessable()->assertJsonPath('errors.0.code', 'validation_error');
    $this->assertDatabaseCount('carts', 0);
    $this->assertDatabaseCount('cart_items', 0);
})->with([
    'missing items' => [[]],
    'empty items' => [['items' => []]],
    'items is not an array' => [['items' => 'invalid']],
    'items is not a list' => [['items' => ['line' => ['product_id' => 1, 'quantity' => 1]]]],
    'invalid line' => [['items' => ['invalid']]],
    'missing product' => [['items' => [['quantity' => 1]]]],
    'invalid product' => [['items' => [['product_id' => 'abc', 'quantity' => 1]]]],
    'zero product' => [['items' => [['product_id' => 0, 'quantity' => 1]]]],
    'missing quantity' => [['items' => [['product_id' => 1]]]],
    'zero quantity' => [['items' => [['product_id' => 1, 'quantity' => 0]]]],
    'negative quantity' => [['items' => [['product_id' => 1, 'quantity' => -1]]]],
    'fractional quantity' => [['items' => [['product_id' => 1, 'quantity' => 1.5]]]],
    'excessive quantity' => [['items' => [['product_id' => 1, 'quantity' => 10001]]]],
    'invalid variant' => [['items' => [['product_id' => 1, 'variant_id' => 'abc', 'quantity' => 1]]]],
    'zero variant' => [['items' => [['product_id' => 1, 'variant_id' => 0, 'quantity' => 1]]]],
]);

test('preview never writes carts or cart items and does not replay idempotency responses', function () {
    $product = previewProduct(stock: 20000);
    $user = User::factory()->create();
    $cart = Cart::create(['user_id' => $user->id]);
    $existing = $cart->items()->create(['product_id' => $product->id, 'quantity' => 2]);
    $writes = [];
    DB::listen(function ($query) use (&$writes) {
        if (preg_match('/^\s*(insert|update|delete|replace)\b/i', $query->sql)
            && preg_match('/\b(carts|cart_items)\b/i', $query->sql)) {
            $writes[] = $query->sql;
        }
    });
    $payload = ['items' => [['product_id' => $product->id, 'quantity' => 10000]]];
    $headers = ['Idempotency-Key' => 'preview-same-key'];

    $this->postJson('/api/v1/cart/preview', $payload, $headers)->assertOk()
        ->assertJsonPath('data.items_count', 10000)
        ->assertJsonPath('data.total_minor', 125000000);
    $product->update(['price_minor' => 1000]);
    $this->actingAs($user)->postJson('/api/v1/cart/preview', $payload, $headers)->assertOk()
        ->assertJsonPath('data.total_minor', 10000000);

    expect($writes)->toBe([]);
    $this->assertDatabaseCount('carts', 1);
    $this->assertDatabaseCount('cart_items', 1);
    expect($existing->fresh()->quantity)->toBe(2);
});

test('preview route has the required throttle without authentication or idempotency', function () {
    $route = Route::getRoutes()->match(Request::create('/api/v1/cart/preview', 'POST'));

    expect($route->gatherMiddleware())->toContain('throttle:60,1');
    foreach ($route->gatherMiddleware() as $middleware) {
        expect($middleware)->not->toStartWith('auth')->not->toStartWith('idempotency');
    }
});
