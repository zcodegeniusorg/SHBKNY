<?php

use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use App\Models\Store;
use App\Models\User;
use App\Support\Commerce\Money;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\Support\ApiContract;

uses(RefreshDatabase::class);

function brandAdmin(): User
{
    $admin = User::factory()->create();
    $admin->assignRole('super_admin');

    return $admin;
}

function logoCategory(): Category
{
    return Category::create(['name' => 'تصنيف', 'slug' => 'logo-cat-'.uniqid(), 'is_active' => true]);
}

function fakeLogo(string $name = 'logo.png', int $bytes = 8): UploadedFile
{
    return UploadedFile::fake()->create($name, $bytes, 'image/png');
}

test('a brand created without is_active is active in the response and the database', function () {
    Storage::fake('public');

    $response = $this->actingAs(brandAdmin())->postJson('/api/v1/admin/brands', [
        'name' => 'افتراضي',
        'slug' => 'default-active',
        'category_id' => logoCategory()->id,
    ]);

    $response->assertCreated()->assertJsonPath('data.is_active', true);

    expect(Brand::find($response->json('data.id'))->is_active)->toBeTrue();
});

test('an explicitly inactive brand stays inactive', function () {
    Storage::fake('public');

    $response = $this->actingAs(brandAdmin())->postJson('/api/v1/admin/brands', [
        'name' => 'معطّل',
        'slug' => 'explicit-inactive',
        'category_id' => logoCategory()->id,
        'is_active' => false,
    ]);

    $response->assertCreated()->assertJsonPath('data.is_active', false);

    expect(Brand::find($response->json('data.id'))->is_active)->toBeFalse();
});

test('admin creates a brand with an uploaded logo', function () {
    Storage::fake('public');

    $response = $this->actingAs(brandAdmin())->postJson('/api/v1/admin/brands', [
        'name' => 'براند',
        'slug' => 'my-brand',
        'category_id' => logoCategory()->id,
        'logo' => fakeLogo(),
    ]);

    $response->assertCreated()
        ->assertJsonPath('data.slug', 'my-brand')
        ->assertJsonStructure(['data' => ['id', 'logo_path', 'logo_url']]);

    $path = $response->json('data.logo_path');

    expect($path)->toStartWith('brands/');
    Storage::disk('public')->assertExists($path);
    expect($response->json('data.logo_url'))->toContain($path);

    ApiContract::assertValid($response);
});

test('admin creates a brand without a logo', function () {
    Storage::fake('public');

    $this->actingAs(brandAdmin())
        ->postJson('/api/v1/admin/brands', [
            'name' => 'بلا شعار',
            'slug' => 'no-logo',
            'category_id' => logoCategory()->id,
        ])
        ->assertCreated()
        ->assertJsonPath('data.logo_path', null)
        ->assertJsonPath('data.logo_url', null);
});

test('admin can no longer set a raw logo path', function () {
    Storage::fake('public');

    $this->actingAs(brandAdmin())
        ->postJson('/api/v1/admin/brands', [
            'name' => 'خام',
            'slug' => 'raw-path',
            'category_id' => logoCategory()->id,
            'logo_path' => 'brands/injected/img.png',
        ])
        ->assertCreated()
        ->assertJsonPath('data.logo_path', null);

    Storage::disk('public')->assertMissing('brands/injected/img.png');
});

test('admin replaces a brand logo and deletes the old file', function () {
    Storage::fake('public');
    $admin = brandAdmin();
    $old = 'brands/old/img.png';
    Storage::disk('public')->put($old, 'x');

    $brand = Brand::create([
        'name' => 'براند',
        'slug' => 'replace-me',
        'category_id' => logoCategory()->id,
        'logo_path' => $old,
    ]);

    $response = $this->actingAs($admin)->putJson("/api/v1/admin/brands/{$brand->id}", [
        'logo' => fakeLogo('new.png'),
    ]);

    $response->assertOk();

    $new = $response->json('data.logo_path');

    expect($new)->not->toBe($old);
    Storage::disk('public')->assertExists($new);
    Storage::disk('public')->assertMissing($old);
    expect(Brand::find($brand->id)->logo_path)->toBe($new);
});

test('admin updates a brand without touching the logo', function () {
    Storage::fake('public');
    $admin = brandAdmin();
    $existing = 'brands/keep/img.png';
    Storage::disk('public')->put($existing, 'x');

    $brand = Brand::create([
        'name' => 'براند',
        'slug' => 'keep-logo',
        'category_id' => logoCategory()->id,
        'logo_path' => $existing,
    ]);

    $this->actingAs($admin)
        ->putJson("/api/v1/admin/brands/{$brand->id}", ['name' => 'اسم جديد'])
        ->assertOk()
        ->assertJsonPath('data.logo_path', $existing);

    Storage::disk('public')->assertExists($existing);
});

test('admin removes a brand logo on request', function () {
    Storage::fake('public');
    $admin = brandAdmin();
    $path = 'brands/remove/img.png';
    Storage::disk('public')->put($path, 'x');

    $brand = Brand::create([
        'name' => 'براند',
        'slug' => 'remove-logo',
        'category_id' => logoCategory()->id,
        'logo_path' => $path,
    ]);

    $this->actingAs($admin)
        ->putJson("/api/v1/admin/brands/{$brand->id}", ['logo_remove' => true])
        ->assertOk()
        ->assertJsonPath('data.logo_path', null)
        ->assertJsonPath('data.logo_url', null);

    Storage::disk('public')->assertMissing($path);
    expect(Brand::find($brand->id)->logo_path)->toBeNull();
});

test('a new logo wins over logo_remove in the same request', function () {
    Storage::fake('public');
    $admin = brandAdmin();
    $old = 'brands/old2/img.png';
    Storage::disk('public')->put($old, 'x');

    $brand = Brand::create([
        'name' => 'براند',
        'slug' => 'both-ops',
        'category_id' => logoCategory()->id,
        'logo_path' => $old,
    ]);

    $this->actingAs($admin)
        ->putJson("/api/v1/admin/brands/{$brand->id}", [
            'logo' => fakeLogo('winner.png'),
            'logo_remove' => true,
        ])
        ->assertOk();

    $new = Brand::find($brand->id)->logo_path;

    expect($new)->not->toBeNull()->not->toBe($old);
    Storage::disk('public')->assertExists($new);
    Storage::disk('public')->assertMissing($old);
});

test('deleting a brand removes its logo file', function () {
    Storage::fake('public');
    $admin = brandAdmin();
    $path = 'brands/gone/img.png';
    Storage::disk('public')->put($path, 'x');

    $brand = Brand::create([
        'name' => 'براند',
        'slug' => 'to-delete',
        'category_id' => logoCategory()->id,
        'logo_path' => $path,
    ]);

    $this->actingAs($admin)->deleteJson("/api/v1/admin/brands/{$brand->id}")->assertOk();

    Storage::disk('public')->assertMissing($path);
});

test('deleting a brand without a logo does not fail', function () {
    Storage::fake('public');

    $brand = Brand::create([
        'name' => 'براند',
        'slug' => 'delete-no-logo',
        'category_id' => logoCategory()->id,
        'logo_path' => null,
    ]);

    $this->actingAs(brandAdmin())->deleteJson("/api/v1/admin/brands/{$brand->id}")->assertOk();

    expect(Brand::where('slug', 'delete-no-logo')->count())->toBe(0);
});

test('brand logo validation rejects unsupported mimes and oversize files', function () {
    Storage::fake('public');
    $admin = brandAdmin();
    $categoryId = logoCategory()->id;

    $bad = $this->actingAs($admin)->postJson('/api/v1/admin/brands', [
        'name' => 'سيء',
        'slug' => 'bad-mime',
        'category_id' => $categoryId,
        'logo' => UploadedFile::fake()->create('logo.txt', 4, 'text/plain'),
    ]);

    expect($bad->status())->toBe(422)
        ->and($bad->json('errors.0.details'))->toHaveKey('logo');

    $huge = $this->actingAs($admin)->postJson('/api/v1/admin/brands', [
        'name' => 'كبير',
        'slug' => 'huge-logo',
        'category_id' => $categoryId,
        'logo' => UploadedFile::fake()->create('huge.png', 6000, 'image/png'),
    ]);

    expect($huge->status())->toBe(422)
        ->and($huge->json('errors.0.details'))->toHaveKey('logo');

    expect(Brand::whereIn('slug', ['bad-mime', 'huge-logo'])->count())->toBe(0);
});

test('duplicating a brand does not copy the logo file', function () {
    Storage::fake('public');
    $admin = brandAdmin();
    $path = 'brands/original/img.png';
    Storage::disk('public')->put($path, 'x');

    $brand = Brand::create([
        'name' => 'براند',
        'slug' => 'dup-source',
        'category_id' => logoCategory()->id,
        'logo_path' => $path,
    ]);

    $this->actingAs($admin)
        ->postJson("/api/v1/admin/brands/{$brand->id}/duplicate")
        ->assertCreated()
        ->assertJsonPath('data.logo_path', null)
        ->assertJsonPath('data.is_active', false);

    Storage::disk('public')->assertExists($path);
});

test('brands with products still cannot be deleted', function () {
    Storage::fake('public');
    $admin = brandAdmin();
    $storeOwner = User::factory()->create();
    $store = Store::create(['user_id' => $storeOwner->id, 'name' => 'متجر', 'slug' => 'brand-store', 'status' => 'active']);

    $brand = Brand::create(['name' => 'براند', 'slug' => 'linked', 'category_id' => logoCategory()->id, 'logo_path' => null]);
    Product::create([
        'store_id' => $store->id,
        'brand_id' => $brand->id,
        'name' => 'منتج',
        'slug' => 'linked-product',
        'price_minor' => Money::toMinor(10),
        'status' => 'active',
    ]);

    $this->actingAs($admin)
        ->deleteJson("/api/v1/admin/brands/{$brand->id}")
        ->assertStatus(422);

    expect(Brand::where('slug', 'linked')->count())->toBe(1);
});
