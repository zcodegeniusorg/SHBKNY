<?php

use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use App\Models\Store;
use App\Models\User;
use App\Support\Commerce\Money;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

function catalogAdmin(): User
{
    $admin = User::factory()->create();
    $admin->assignRole('super_admin');

    return $admin;
}

test('admin can list categories tree including inactive', function () {
    $admin = catalogAdmin();
    Category::create(['name' => 'Active', 'slug' => 'active-cat', 'is_active' => true]);
    Category::create(['name' => 'Inactive', 'slug' => 'inactive-cat', 'is_active' => false]);

    $this->actingAs($admin)->getJson('/api/v1/admin/categories')
        ->assertOk()
        ->assertJsonCount(2, 'data');
});

test('admin can create, update and delete a category', function () {
    $admin = catalogAdmin();

    $response = $this->actingAs($admin)->postJson('/api/v1/admin/categories', [
        'name' => 'Electronics',
        'slug' => 'electronics',
        'sort_order' => 1,
        'is_active' => true,
    ])->assertStatus(201)
        ->assertJsonPath('data.slug', 'electronics');

    $id = $response->json('data.id');

    $this->actingAs($admin)->putJson("/api/v1/admin/categories/{$id}", [
        'name' => 'Electronics Updated',
    ])->assertOk()
        ->assertJsonPath('data.name', 'Electronics Updated');

    $this->actingAs($admin)->deleteJson("/api/v1/admin/categories/{$id}")
        ->assertOk();

    expect(Category::where('slug', 'electronics')->count())->toBe(0);
});

test('admin cannot delete category with products', function () {
    $admin = catalogAdmin();
    $category = Category::create(['name' => 'With Products', 'slug' => 'with-products', 'is_active' => true]);
    $owner = User::factory()->create();
    $store = Store::create(['user_id' => $owner->id, 'name' => 'Store', 'slug' => 'store', 'status' => 'active']);
    $product = Product::create(['store_id' => $store->id, 'name' => 'Prod', 'slug' => 'prod', 'price_minor' => Money::toMinor(10), 'status' => 'active']);
    $category->products()->attach($product);

    $this->actingAs($admin)->deleteJson("/api/v1/admin/categories/{$category->id}")
        ->assertStatus(422);
});

test('admin cannot delete category with children', function () {
    $admin = catalogAdmin();
    $parent = Category::create(['name' => 'Parent', 'slug' => 'parent', 'is_active' => true]);
    Category::create(['name' => 'Child', 'slug' => 'child', 'is_active' => true, 'parent_id' => $parent->id]);

    $this->actingAs($admin)->deleteJson("/api/v1/admin/categories/{$parent->id}")
        ->assertStatus(422);
});

test('admin cannot parent a category to itself', function () {
    $admin = catalogAdmin();
    $category = Category::create(['name' => 'Self', 'slug' => 'self', 'is_active' => true]);

    $this->actingAs($admin)->putJson("/api/v1/admin/categories/{$category->id}", [
        'parent_id' => $category->id,
    ])->assertStatus(422);
});

test('admin category endpoints require catalog permissions', function () {
    $customer = User::factory()->create();
    $customer->assignRole('customer');

    $this->actingAs($customer)->getJson('/api/v1/admin/categories')->assertStatus(403);
    $this->actingAs($customer)->postJson('/api/v1/admin/categories', ['name' => 'X', 'slug' => 'x'])->assertStatus(403);
});

test('admin can list brands, create, update and delete', function () {
    $admin = catalogAdmin();

    $response = $this->actingAs($admin)->postJson('/api/v1/admin/brands', [
        'name' => 'Nike',
        'slug' => 'nike',
        'category_id' => Category::create(['name' => 'Sports', 'slug' => 'sports', 'is_active' => true])->id,
    ])->assertStatus(201)
        ->assertJsonPath('data.slug', 'nike');

    $id = $response->json('data.id');

    $this->actingAs($admin)->getJson('/api/v1/admin/brands')
        ->assertOk()
        ->assertJsonCount(1, 'data');

    $this->actingAs($admin)->putJson("/api/v1/admin/brands/{$id}", [
        'name' => 'Nike Updated',
    ])->assertOk()
        ->assertJsonPath('data.name', 'Nike Updated');

    $this->actingAs($admin)->deleteJson("/api/v1/admin/brands/{$id}")
        ->assertOk();

    expect(Brand::where('slug', 'nike')->count())->toBe(0);
});

test('admin cannot delete brand with products', function () {
    $admin = catalogAdmin();
    $brand = Brand::create(['name' => 'Adidas', 'slug' => 'adidas', 'is_active' => true]);
    $owner = User::factory()->create();
    $store = Store::create(['user_id' => $owner->id, 'name' => 'Store', 'slug' => 'store', 'status' => 'active']);
    Product::create(['store_id' => $store->id, 'name' => 'Shoes', 'slug' => 'shoes', 'price_minor' => Money::toMinor(10), 'brand_id' => $brand->id, 'status' => 'active']);

    $this->actingAs($admin)->deleteJson("/api/v1/admin/brands/{$brand->id}")
        ->assertStatus(422);
});

test('admin brand endpoints require catalog permissions', function () {
    $customer = User::factory()->create();
    $customer->assignRole('customer');

    $this->actingAs($customer)->getJson('/api/v1/admin/brands')->assertStatus(403);
});
