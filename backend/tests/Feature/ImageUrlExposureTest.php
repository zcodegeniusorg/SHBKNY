<?php

use App\Domain\Catalog\Http\Resources\CatalogProductResource;
use App\Domain\Catalog\Http\Resources\CategoryResource;
use App\Domain\Search\Http\Resources\SearchBrandResource;
use App\Domain\Search\Http\Resources\SearchCategoryResource;
use App\Domain\Search\Http\Resources\SearchProductResource;
use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use App\Models\Store;
use App\Models\User;
use App\Support\Commerce\Money;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Request;
use Tests\Support\ApiContract;

uses(RefreshDatabase::class);

test('catalog and search resources expose absolute image urls', function () {
    $owner = User::factory()->create();
    $store = Store::create(['user_id' => $owner->id, 'name' => 'متجر', 'slug' => 'img-store', 'status' => 'active']);
    $category = Category::create(['name' => 'إلكترونيات', 'slug' => 'img-cat', 'is_active' => true, 'image_path' => 'categories/demo/img.png']);
    $brand = Brand::create(['name' => 'براند', 'slug' => 'img-brand', 'is_active' => true, 'logo_path' => 'brands/demo/img.png']);
    $product = Product::create([
        'store_id' => $store->id,
        'name' => 'ساعة',
        'slug' => 'watch',
        'price_minor' => Money::toMinor(10),
        'status' => 'active',
        'main_image' => 'products/demo/img.png',
    ]);
    $category->products()->attach($product);
    $product->update(['brand_id' => $brand->id]);

    $request = Request::create('/');

    expect((new CatalogProductResource($product))->toArray($request)['main_image'])
        ->toBe(url('/storage/products/demo/img.png'));

    expect((new SearchProductResource($product))->toArray($request)['main_image'])
        ->toBe(url('/storage/products/demo/img.png'));

    expect((new CategoryResource($category))->toArray($request)['image_url'])
        ->toBe(url('/storage/categories/demo/img.png'));

    expect((new SearchCategoryResource($category))->toArray($request)['image_url'])
        ->toBe(url('/storage/categories/demo/img.png'));

    expect((new SearchBrandResource($brand))->toArray($request)['logo_url'])
        ->toBe(url('/storage/brands/demo/img.png'));
});

test('image urls are null when the entity has no image', function () {
    $request = Request::create('/');
    $product = Product::make(['name' => 'بلا صورة']);
    $category = Category::make(['name' => 'بلا صورة']);
    $brand = Brand::make(['name' => 'بلا صورة']);

    expect((new CatalogProductResource($product))->toArray($request)['main_image'])->toBeNull();
    expect((new SearchProductResource($product))->toArray($request)['main_image'])->toBeNull();
    expect((new CategoryResource($category))->toArray($request)['image_url'])->toBeNull();
    expect((new SearchCategoryResource($category))->toArray($request)['image_url'])->toBeNull();
    expect((new SearchBrandResource($brand))->toArray($request)['logo_url'])->toBeNull();
});

test('public category browse includes the product image url', function () {
    $owner = User::factory()->create();
    $store = Store::create(['user_id' => $owner->id, 'name' => 'متجر', 'slug' => 'browse-store', 'status' => 'active']);
    $category = Category::create(['name' => 'أحذية', 'slug' => 'browse-shoes', 'is_active' => true]);
    $product = Product::create([
        'store_id' => $store->id,
        'name' => 'حذاء',
        'slug' => 'shoe',
        'price_minor' => Money::toMinor(10),
        'status' => 'active',
        'main_image' => 'products/demo/shoe.png',
    ]);
    $category->products()->attach($product);

    $this->getJson('/api/v1/categories/browse-shoes')
        ->assertOk()
        ->assertJsonPath('data.0.main_image', url('/storage/products/demo/shoe.png'));

    ApiContract::assertValid($this->getJson('/api/v1/categories/browse-shoes'));
});

test('category browse falls back to the gallery image and reports the real discount', function () {
    $owner = User::factory()->create();
    $store = Store::create(['user_id' => $owner->id, 'name' => 'متجر', 'slug' => 'gallery-store', 'status' => 'active']);
    $category = Category::create(['name' => 'بولو', 'slug' => 'gallery-polo', 'is_active' => true, 'image_path' => 'categories/demo/polo.png']);
    $product = Product::create([
        'store_id' => $store->id,
        'name' => 'بولو',
        'slug' => 'polo',
        'price_minor' => 7250,
        'price_prev_minor' => 9250,
        'status' => 'active',
    ]);
    $product->images()->create(['path' => 'products/demo/second.png', 'order' => 0, 'is_main' => false]);
    $product->images()->create(['path' => 'products/demo/main.png', 'order' => 1, 'is_main' => true]);
    $category->products()->attach($product);

    $this->getJson('/api/v1/categories/gallery-polo')
        ->assertOk()
        ->assertJsonPath('data.0.main_image', url('/storage/products/demo/main.png'))
        ->assertJsonPath('data.0.discount_percent', 22)
        ->assertJsonPath('meta.category.image_url', url('/storage/categories/demo/polo.png'));

    $product->load('images');

    expect((new SearchProductResource($product))->toArray(Request::create('/'))['main_image'])
        ->toBe(url('/storage/products/demo/main.png'));
});
