<?php

use App\Domain\Cart\Http\Resources\CartResource;
use App\Domain\Cart\Services\CartService;
use App\Domain\Content\Services\HomeService;
use App\Domain\Products\Http\Resources\ProductResource;
use App\Models\Cart;
use App\Models\CartItem;
use App\Models\HomeSection;
use App\Models\Product;
use App\Models\ProductImage;
use App\Models\Store;
use App\Models\User;
use App\Support\Commerce\Money;
use App\Support\Content\HomeSectionType;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Request;

uses(RefreshDatabase::class);

function galleryStore(): Store
{
    $owner = User::factory()->create();

    return Store::create([
        'user_id' => $owner->id,
        'name' => 'متجر',
        'slug' => 'gallery-store-'.uniqid(),
        'status' => 'active',
    ]);
}

function galleryProduct(array $attributes = []): Product
{
    return galleryStore()->products()->create(array_merge([
        'name' => 'منتج',
        'slug' => 'gallery-product-'.uniqid(),
        'price_minor' => Money::toMinor(10),
        'status' => 'active',
    ], $attributes));
}

function attachImages(Product $product, array $images): void
{
    foreach ($images as $image) {
        ProductImage::create(array_merge(['product_id' => $product->id], $image));
    }

    $product->load('images');
}

test('main_image column wins over the gallery', function () {
    $product = galleryProduct(['main_image' => 'products/column.png']);
    attachImages($product, [
        ['path' => 'products/gallery-main.png', 'is_main' => true, 'order' => 1],
    ]);

    $path = $product->mainImagePath();

    expect($path)->toBe('products/column.png');
    expect((new ProductResource($product))->toArray(Request::create('/'))['main_image'])
        ->toBe(url('/storage/products/column.png'));
});

test('gallery is_main image is used when the column is empty', function () {
    $product = galleryProduct();
    attachImages($product, [
        ['path' => 'products/first.png', 'is_main' => false, 'order' => 1],
        ['path' => 'products/gallery-main.png', 'is_main' => true, 'order' => 2],
    ]);

    $path = $product->mainImagePath();

    expect($path)->toBe('products/gallery-main.png');
    expect((new ProductResource($product))->toArray(Request::create('/'))['main_image'])
        ->toBe(url('/storage/products/gallery-main.png'));
});

test('first gallery image is used when no image is flagged as main', function () {
    $product = galleryProduct();
    attachImages($product, [
        ['path' => 'products/first.png', 'is_main' => false, 'order' => 1],
        ['path' => 'products/second.png', 'is_main' => false, 'order' => 2],
    ]);

    expect($product->mainImagePath())->toBe('products/first.png');
});

test('no column and no gallery resolves to null', function () {
    $product = galleryProduct();

    expect($product->mainImagePath())->toBeNull();
    expect((new ProductResource($product))->toArray(Request::create('/'))['main_image'])->toBeNull();
});

test('unloaded gallery is skipped instead of querying per product', function () {
    $product = galleryProduct();

    expect($product->relationLoaded('images'))->toBeFalse();
    expect($product->mainImagePath())->toBeNull();
});

test('cart item falls back to the gallery image', function () {
    $user = User::factory()->create();
    $cart = Cart::create(['user_id' => $user->id]);

    $product = galleryProduct(['stock' => 5]);
    attachImages($product, [
        ['path' => 'products/first.png', 'is_main' => false, 'order' => 1],
        ['path' => 'products/gallery-main.png', 'is_main' => true, 'order' => 2],
    ]);

    CartItem::create(['cart_id' => $cart->id, 'product_id' => $product->id, 'quantity' => 1]);

    $items = app(CartService::class)->loadCart($cart);
    $payload = (new CartResource($cart->setRelation('items', $items)))->toArray(Request::create('/'));

    expect($items->first()->product->relationLoaded('images'))->toBeTrue();
    expect($payload['items'][0]['product']['main_image'])
        ->toBe(url('/storage/products/gallery-main.png'));
});

test('cart endpoint returns the gallery image', function () {
    $user = User::factory()->create();
    $product = galleryProduct(['stock' => 5]);
    attachImages($product, [
        ['path' => 'products/gallery-main.png', 'is_main' => true, 'order' => 1],
    ]);

    $add = $this->actingAs($user)
        ->withHeader('Idempotency-Key', 'gallery-cart-1')
        ->postJson('/api/v1/account/cart/items', ['product_id' => $product->id, 'quantity' => 1]);

    expect($add->status())->toBeIn([200, 201], $add->getContent());

    $this->getJson('/api/v1/account/cart')
        ->assertOk()
        ->assertJsonPath('data.items.0.product.main_image', url('/storage/products/gallery-main.png'));
});

test('home sections fall back to the gallery image', function () {
    $product = galleryProduct(['price_prev_minor' => Money::toMinor(20)]);
    attachImages($product, [
        ['path' => 'products/gallery-main.png', 'is_main' => true, 'order' => 1],
    ]);

    HomeSection::create(['slug' => 'offers', 'title' => 'العروض', 'type' => 'offers', 'order' => 1, 'is_visible' => true]);

    $sections = collect(app(HomeService::class)->getSections())->keyBy('type');
    $offers = $sections->get(HomeSectionType::Offers->value);

    expect($offers)->not->toBeNull();
    expect($offers['items'][0]['product']['id'])->toBe($product->id);
    expect($offers['items'][0]['product']['main_image'])->toBe(url('/storage/products/gallery-main.png'));
});
