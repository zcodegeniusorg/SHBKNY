<?php

use App\Models\Category;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\Support\ApiContract;

uses(RefreshDatabase::class);

function categoryAdmin(): User
{
    $admin = User::factory()->create();
    $admin->assignRole('super_admin');

    return $admin;
}

function fakeCategoryImage(string $name = 'cat.png', int $bytes = 8): UploadedFile
{
    return UploadedFile::fake()->create($name, $bytes, 'image/png');
}

test('a category created without is_active is active in the response and the database', function () {
    Storage::fake('public');

    $response = $this->actingAs(categoryAdmin())->postJson('/api/v1/admin/categories', [
        'name' => 'افتراضي',
        'slug' => 'default-active',
    ]);

    $response->assertCreated()->assertJsonPath('data.is_active', true);

    expect(Category::find($response->json('data.id'))->is_active)->toBeTrue();
});

test('admin creates a category with an uploaded image', function () {
    Storage::fake('public');
    $admin = categoryAdmin();

    $response = $this->actingAs($admin)->postJson('/api/v1/admin/categories', [
        'name' => 'إلكترونيات',
        'slug' => 'electronics',
        'sort_order' => 1,
        'is_active' => true,
        'image' => fakeCategoryImage(),
    ]);

    $response->assertCreated()
        ->assertJsonPath('data.slug', 'electronics')
        ->assertJsonStructure(['data' => ['id', 'image_path', 'image_url']]);

    $path = $response->json('data.image_path');

    expect($path)->toStartWith('categories/');
    Storage::disk('public')->assertExists($path);
    expect($response->json('data.image_url'))->toContain($path);

    ApiContract::assertValid($response);
});

test('admin creates a category without an image', function () {
    Storage::fake('public');

    $this->actingAs(categoryAdmin())
        ->postJson('/api/v1/admin/categories', ['name' => 'كتب', 'slug' => 'books'])
        ->assertCreated()
        ->assertJsonPath('data.image_path', null)
        ->assertJsonPath('data.image_url', null);
});

test('admin replaces a category image and deletes the old file', function () {
    Storage::fake('public');
    $admin = categoryAdmin();
    $old = 'categories/old/img.png';
    Storage::disk('public')->put($old, 'x');

    $category = Category::create(['name' => 'أحذية', 'slug' => 'shoes', 'is_active' => true, 'image_path' => $old]);

    $response = $this->actingAs($admin)->putJson("/api/v1/admin/categories/{$category->id}", [
        'image' => fakeCategoryImage('new.png'),
    ]);

    $response->assertOk();

    $new = $response->json('data.image_path');

    expect($new)->not->toBe($old);
    Storage::disk('public')->assertExists($new);
    Storage::disk('public')->assertMissing($old);
    expect(Category::find($category->id)->image_path)->toBe($new);
});

test('admin updates a category without touching the image', function () {
    Storage::fake('public');
    $admin = categoryAdmin();
    $existing = 'categories/keep/img.png';
    Storage::disk('public')->put($existing, 'x');

    $category = Category::create(['name' => 'أحذية', 'slug' => 'shoes', 'is_active' => true, 'image_path' => $existing]);

    $this->actingAs($admin)
        ->putJson("/api/v1/admin/categories/{$category->id}", ['name' => 'أحذية معدّلة'])
        ->assertOk()
        ->assertJsonPath('data.image_path', $existing);

    Storage::disk('public')->assertExists($existing);
});

test('deleting a category removes its image file', function () {
    Storage::fake('public');
    $admin = categoryAdmin();
    $path = 'categories/gone/img.png';
    Storage::disk('public')->put($path, 'x');

    $category = Category::create(['name' => 'مؤقت', 'slug' => 'temp', 'is_active' => true, 'image_path' => $path]);

    $this->actingAs($admin)
        ->deleteJson("/api/v1/admin/categories/{$category->id}")
        ->assertOk();

    Storage::disk('public')->assertMissing($path);
});

test('deleting a category without an image does not fail', function () {
    Storage::fake('public');

    $category = Category::create(['name' => 'بلا صورة', 'slug' => 'no-image', 'is_active' => true, 'image_path' => null]);

    $this->actingAs(categoryAdmin())
        ->deleteJson("/api/v1/admin/categories/{$category->id}")
        ->assertOk();

    expect(Category::where('slug', 'no-image')->count())->toBe(0);
});

test('category image validation rejects non-images and unsupported mimes', function () {
    Storage::fake('public');
    $admin = categoryAdmin();

    $bad = $this->actingAs($admin)->postJson('/api/v1/admin/categories', [
        'name' => 'سيء',
        'slug' => 'bad',
        'image' => UploadedFile::fake()->create('note.txt', 4, 'text/plain'),
    ]);

    expect($bad->status())->toBe(422)
        ->and($bad->json('errors.0.details'))->toHaveKey('image')
        ->and($bad->json('errors.0.details.image'))->not->toBeEmpty();

    $huge = $this->actingAs($admin)->postJson('/api/v1/admin/categories', [
        'name' => 'كبير',
        'slug' => 'big',
        'image' => UploadedFile::fake()->create('huge.png', 6000, 'image/png'),
    ]);

    expect($huge->status())->toBe(422)
        ->and($huge->json('errors.0.details'))->toHaveKey('image');

    expect(Category::where('slug', 'bad')->orWhere('slug', 'big')->count())->toBe(0);
});

test('category tree list exposes the image url', function () {
    Storage::fake('public');
    $path = 'categories/tree/img.png';
    Storage::disk('public')->put($path, 'x');

    Category::create(['name' => 'إلكترونيات', 'slug' => 'electronics', 'is_active' => true, 'image_path' => $path]);

    $this->actingAs(categoryAdmin())
        ->getJson('/api/v1/admin/categories')
        ->assertOk()
        ->assertJsonPath('data.0.category.image_path', $path)
        ->assertJsonPath('data.0.category.image_url', fn ($url) => str_contains((string) $url, $path));
});
