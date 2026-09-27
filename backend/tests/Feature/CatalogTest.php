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

function catalogOwner(): User
{
    return User::factory()->create();
}

test('public categories index returns nested active tree only', function () {
    $root = Category::create(['name' => 'إلكترونيات', 'slug' => 'electronics', 'is_active' => true, 'sort_order' => 1]);
    $child = Category::create(['name' => 'هواتف', 'slug' => 'phones', 'is_active' => true, 'parent_id' => $root->id, 'sort_order' => 2]);
    Category::create(['name' => 'معلّق', 'slug' => 'inactive', 'is_active' => false]);

    $this->getJson('/api/v1/categories')
        ->assertOk()
        ->assertJsonStructure(['data' => [0 => ['id', 'name', 'slug', 'children']]])
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.id', $root->id)
        ->assertJsonPath('data.0.children.0.id', $child->id);

    ApiContract::assertValid($this->getJson('/api/v1/categories'));
});

test('public category browse returns descendants products sorted by price asc', function () {
    $root = Category::create(['name' => 'أحذية', 'slug' => 'shoes', 'is_active' => true]);
    $child = Category::create(['name' => 'رياضية', 'slug' => 'sports', 'is_active' => true, 'parent_id' => $root->id]);

    $owner = catalogOwner();
    $store = Store::create(['user_id' => $owner->id, 'name' => 'متجر鞋子', 'slug' => 'shoes-store', 'status' => 'active']);

    $cheap = Product::create(['store_id' => $store->id, 'name' => 'حذاء رخيص', 'slug' => 'cheap', 'price_minor' => Money::toMinor(100), 'status' => 'active']);
    $expensive = Product::create(['store_id' => $store->id, 'name' => 'حذاء غالي', 'slug' => 'expensive', 'price_minor' => Money::toMinor(500), 'status' => 'active']);
    $draft = Product::create(['store_id' => $store->id, 'name' => 'مسودة', 'slug' => 'draft', 'price_minor' => Money::toMinor(200), 'status' => 'draft']);

    $child->products()->attach($cheap);
    $child->products()->attach($draft);
    $root->products()->attach($expensive);

    $this->getJson('/api/v1/categories/shoes?sort=price_asc')
        ->assertOk()
        ->assertJsonCount(2, 'data') // cheap + expensive, draft excluded
        ->assertJsonPath('data.0.slug', 'cheap')
        ->assertJsonPath('data.1.slug', 'expensive');
});

test('category browse filters by brand and price', function () {
    $category = Category::create(['name' => 'كتب', 'slug' => 'books', 'is_active' => true]);
    $brand = Brand::create(['name' => 'دار المعارف', 'slug' => 'dar', 'is_active' => true]);
    $owner = catalogOwner();
    $store = Store::create(['user_id' => $owner->id, 'name' => 'مكتبة', 'slug' => 'lib', 'status' => 'active']);
    $p1 = Product::create(['store_id' => $store->id, 'name' => 'رواية', 'slug' => 'novel', 'price_minor' => Money::toMinor(50), 'brand_id' => $brand->id, 'status' => 'active']);
    $p2 = Product::create(['store_id' => $store->id, 'name' => 'موسوعة', 'slug' => 'encyc', 'price_minor' => Money::toMinor(200), 'brand_id' => null, 'status' => 'active']);
    $category->products()->attach([$p1, $p2]);

    $this->getJson('/api/v1/categories/books?brand_id='.$brand->id.'&max_price=100')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.slug', 'novel');
});

test('category browse excludes children categories inactive', function () {
    $root = Category::create(['name' => 'ruit', 'slug' => 'fruit', 'is_active' => true]);
    $child = Category::create(['name' => 'تفاح', 'slug' => 'apple', 'is_active' => false, 'parent_id' => $root->id]);
    $owner = catalogOwner();
    $store = Store::create(['user_id' => $owner->id, 'name' => 'جهينة', 'slug' => 'juhayna', 'status' => 'active']);
    $p = Product::create(['store_id' => $store->id, 'name' => 'تفاح أحمر', 'slug' => 'red', 'price_minor' => Money::toMinor(10), 'status' => 'active']);
    $child->products()->attach($p);

    $this->getJson('/api/v1/categories/fruit')
        ->assertOk()
        ->assertJsonCount(0, 'data');
});

test('category not found or inactive returns 404', function () {
    $inactive = Category::create(['name' => 'X', 'slug' => 'x', 'is_active' => false]);
    $this->getJson('/api/v1/categories/x')->assertStatus(404);
    $this->getJson('/api/v1/categories/nonexistent')->assertStatus(404);
});
