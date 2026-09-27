<?php

use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use App\Models\Store;
use App\Models\User;
use App\Support\Commerce\Money;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\Support\ApiContract;

uses(RefreshDatabase::class);

function contractStore(): Store
{
    $owner = User::factory()->create();
    $owner->assignRole('store');

    return Store::create([
        'user_id' => $owner->id,
        'name' => 'متجر التعاقد',
        'slug' => 'contract-store',
        'status' => 'active',
    ]);
}

function contractOwner(Store $store): User
{
    return User::findOrFail($store->user_id);
}

function contractProduct(Store $store, array $overrides = []): Product
{
    $defaultSku = 'SKU-'.($overrides['slug'] ?? 'contract-product');

    return $store->products()->create([
        'name' => 'منتج تعاقدي',
        'slug' => 'contract-product',
        'description' => 'وصف',
        'short_description' => 'وصف قصير',
        'full_description' => 'وصف كامل',
        'sku' => $defaultSku,
        'price_minor' => Money::toMinor('120.50'),
        'price_prev_minor' => Money::toMinor('120.50'),
        'stock' => 10,
        'status' => 'active',
        ...$overrides,
    ]);
}

test('public product list conforms to the OpenAPI contract with the money fields', function () {
    $store = contractStore();
    contractProduct($store);

    $response = $this->getJson('/api/v1/products');

    $response->assertOk();
    ApiContract::assertValid($response);
    $response->assertJsonPath('data.0.currency', Money::code())
        ->assertJsonPath('data.0.price', '120.500')
        ->assertJsonPath('data.0.price_minor', 120500);
});

test('public product show conforms to the OpenAPI money contract', function () {
    $store = contractStore();
    $product = contractProduct($store);

    $response = $this->getJson('/api/v1/products/'.$product->public_id);

    $response->assertOk();
    ApiContract::assertValid($response);
    $response->assertJsonPath('data.public_id', $product->public_id)
        ->assertJsonPath('data.currency', Money::code())
        ->assertJsonPath('data.price', '120.500')
        ->assertJsonPath('data.price_minor', 120500)
        ->assertJsonPath('data.status', 'active');
});

test('public related products conform to the OpenAPI contract', function () {
    $store = contractStore();
    $product = contractProduct($store);
    contractProduct($store, ['slug' => 'similar-one']);

    $response = $this->getJson('/api/v1/products/'.$product->public_id.'/related');

    $response->assertOk();
    ApiContract::assertValid($response);
    $response->assertJsonCount(1, 'data');
});

test('merchant product list conforms to the OpenAPI contract', function () {
    $store = contractStore();
    $product = contractProduct($store);
    $this->actingAs(contractOwner($store), 'sanctum');

    $response = $this->getJson('/api/v1/account/store/products');

    $response->assertOk();
    ApiContract::assertValid($response);
    $response->assertJsonPath('data.0.id', $product->id)
        ->assertJsonPath('data.0.price_minor', 120500);
});

test('merchant product show conforms to the OpenAPI contract', function () {
    $store = contractStore();
    $product = contractProduct($store);
    $this->actingAs(contractOwner($store), 'sanctum');

    $response = $this->getJson('/api/v1/account/store/products/'.$product->id);

    $response->assertOk();
    ApiContract::assertValid($response);
    $response->assertJsonPath('data.id', $product->id);
});

test('merchant creation conforms to the OpenAPI contract and computes minor money', function () {
    $store = contractStore();
    $this->actingAs(contractOwner($store), 'sanctum');

    $response = $this->postJson('/api/v1/account/store/products', [
        'name' => 'منتج تعاقدي جديد',
        'slug' => 'contract-created',
        'price' => '15.500',
        'price_prev' => '20.000',
        'stock' => 7,
        'brand_id' => Brand::create(['name' => 'تعاقدي', 'slug' => 'contract-brand', 'is_active' => true])->id,
        'category_id' => Category::create(['name' => 'تعاقدي', 'slug' => 'contract-cat', 'is_active' => true])->id,
    ]);

    $response->assertStatus(201);
    ApiContract::assertValid($response);
    $response->assertJsonPath('data.price_minor', 15500)
        ->assertJsonPath('data.price_prev_minor', 20000)
        ->assertJsonPath('data.discount_percent', 23);
});

test('merchant update conforms to the OpenAPI contract', function () {
    $store = contractStore();
    $product = contractProduct($store);
    $this->actingAs(contractOwner($store), 'sanctum');

    $response = $this->putJson('/api/v1/account/store/products/'.$product->id, [
        'price' => '10.000',
        'stock' => 25,
    ]);

    $response->assertOk();
    ApiContract::assertValid($response);
    $response->assertJsonPath('data.stock', 25)
        ->assertJsonPath('data.price_minor', 10000);
});

test('merchant deletion conforms to the OpenAPI contract', function () {
    $store = contractStore();
    $product = contractProduct($store);
    $this->actingAs(contractOwner($store), 'sanctum');

    $response = $this->deleteJson('/api/v1/account/store/products/'.$product->id);

    $response->assertOk();
    ApiContract::assertValid($response);
});

test('merchant copy conforms to the OpenAPI contract', function () {
    $store = contractStore();
    $product = contractProduct($store);
    $this->actingAs(contractOwner($store), 'sanctum');

    $response = $this->postJson('/api/v1/account/store/products/'.$product->id.'/copy');

    $response->assertStatus(201);
    ApiContract::assertValid($response);
    $response->assertJsonPath('data.status', 'draft');
});

test('merchant archive, restore and publish conform to the OpenAPI contract', function () {
    $store = contractStore();
    $product = contractProduct($store, ['status' => 'draft']);
    $this->actingAs(contractOwner($store), 'sanctum');

    $published = $this->postJson('/api/v1/account/store/products/'.$product->id.'/publish');
    $published->assertOk();
    ApiContract::assertValid($published);
    $published->assertJsonPath('data.status', 'active');

    $archived = $this->postJson('/api/v1/account/store/products/'.$product->id.'/archive');
    $archived->assertOk();
    ApiContract::assertValid($archived);
    $archived->assertJsonPath('data.status', 'archived');

    $restored = $this->postJson('/api/v1/account/store/products/'.$product->id.'/restore');
    $restored->assertOk();
    ApiContract::assertValid($restored);
    $restored->assertJsonPath('data.status', 'active');
});

test('merchant stock update conforms to the OpenAPI contract', function () {
    $store = contractStore();
    $product = contractProduct($store);
    $this->actingAs(contractOwner($store), 'sanctum');

    $response = $this->putJson('/api/v1/account/store/products/'.$product->id.'/stock', [
        'stock' => 25,
    ]);

    $response->assertOk();
    ApiContract::assertValid($response);
    $response->assertJsonPath('data.stock', 25);
});

test('merchant variants update conforms to the OpenAPI contract', function () {
    $store = contractStore();
    $product = contractProduct($store);
    $this->actingAs(contractOwner($store), 'sanctum');

    $response = $this->putJson('/api/v1/account/store/products/'.$product->id.'/variants', [
        'variants' => [
            ['attributes' => ['color' => 'أحمر'], 'price' => '10.000', 'stock' => 2],
            ['attributes' => ['color' => 'أزرق'], 'price' => '11.000', 'stock' => 3],
        ],
    ]);

    $response->assertOk();
    ApiContract::assertValid($response);
    expect($response->json('data.variants'))->toHaveCount(2);
});
