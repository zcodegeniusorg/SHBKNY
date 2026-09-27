<?php

use App\Models\Brand;
use App\Models\Category;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\Store;
use App\Models\User;
use App\Support\Commerce\Money;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Queue;
use Laravel\Scout\Jobs\MakeSearchable;
use Laravel\Scout\Jobs\RemoveFromSearch;

uses(RefreshDatabase::class);

function storeWithOwner(bool $active = true, string $slug = 'test-store'): Store
{
    $owner = User::factory()->create();
    $owner->assignRole('store');

    return Store::create([
        'user_id' => $owner->id,
        'name' => 'متجر الاختبار',
        'slug' => $slug,
        'status' => $active ? 'active' : 'suspended',
    ]);
}

function ownerOf(Store $store): User
{
    return User::findOrFail($store->user_id);
}

function productFor(Store $store, array $overrides = []): Product
{
    return $store->products()->create([
        'name' => 'منتج تجريبي',
        'slug' => 'demo-product',
        'description' => 'وصف',
        'price_minor' => Money::toMinor('120.50'),
        'stock' => 10,
        'status' => 'active',
        ...$overrides,
    ]);
}

function pCategory(): Category
{
    return Category::create(['name' => 'كتب', 'slug' => 'books-'.uniqid(), 'is_active' => true]);
}

function pBrand(): Brand
{
    return Brand::create(['name' => 'النخبة', 'slug' => 'elite-'.uniqid(), 'is_active' => true]);
}

test('public product list returns only active products of active stores with money contract', function () {
    $store = storeWithOwner();
    productFor($store);
    productFor($store, ['slug' => 'draft-product', 'status' => 'draft']);

    storeWithOwner(false, 'suspended-store')->products()->create([
        'name' => 'منتج متجر معلّق',
        'slug' => 'suspended-store-product',
        'price_minor' => 5000,
        'status' => 'active',
    ]);

    $this->getJson('/api/v1/products')
        ->assertOk()
        ->assertJsonStructure(['data', 'meta' => ['pagination'], 'errors'])
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.slug', 'demo-product')
        ->assertJsonPath('data.0.price', '120.500')
        ->assertJsonPath('data.0.price_minor', 120500)
        ->assertJsonPath('data.0.currency', Money::code());

    $this->getJson('/api/v1/products?search=تجريبي')
        ->assertOk()
        ->assertJsonCount(1, 'data');

    $this->getJson("/api/v1/products?store_id={$store->id}")
        ->assertOk()
        ->assertJsonCount(1, 'data');
});

test('public product list filters by category and brand', function () {
    $store = storeWithOwner();
    $category = Category::create(['name' => 'إلكترونيات', 'slug' => 'electronics']);
    $brand = Brand::create(['name' => 'سامسونج', 'slug' => 'samsung']);
    $product = productFor($store);
    $product->categories()->attach($category);
    $product->update(['brand_id' => $brand->id]);

    productFor($store, ['slug' => 'other', 'price_minor' => 9999]);

    $this->getJson("/api/v1/products?category_id={$category->id}")
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.slug', 'demo-product');

    $this->getJson("/api/v1/products?brand_id={$brand->id}")
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.slug', 'demo-product');
});

test('public product list supports price sort', function () {
    $store = storeWithOwner();
    productFor($store);
    productFor($store, ['slug' => 'cheap', 'price_minor' => 1000]);

    $this->getJson('/api/v1/products?sort=price-asc')
        ->assertOk()
        ->assertJsonPath('data.0.slug', 'cheap');

    $this->getJson('/api/v1/products?sort=price-desc')
        ->assertOk()
        ->assertJsonPath('data.0.slug', 'demo-product');
});

test('public product list supports best sellers sort from recent paid sales', function () {
    $store = storeWithOwner();
    $seller = productFor($store, ['slug' => 'seller']);
    $quiet = productFor($store, ['slug' => 'quiet']);

    $order = Order::create([
        'user_id' => User::factory()->create()->id,
        'order_number' => 'ORD-SORT-'.uniqid(),
        'status' => 'completed',
        'payment_status' => 'paid',
        'shipping_address' => [],
        'paid_at' => now(),
    ]);

    OrderItem::create([
        'order_id' => $order->id,
        'store_id' => $store->id,
        'product_id' => $seller->id,
        'product_name' => $seller->name,
        'unit_price_minor' => $seller->price_minor,
        'quantity' => 4,
        'line_total_minor' => $seller->price_minor * 4,
    ]);

    $this->getJson('/api/v1/products?sort=best-sellers')
        ->assertOk()
        ->assertJsonPath('data.0.slug', 'seller')
        ->assertJsonPath('data.1.slug', 'quiet');
});

test('public product list treats an unknown sort as latest', function () {
    $store = storeWithOwner();
    productFor($store, ['slug' => 'older']);
    productFor($store, ['slug' => 'newer']);

    $this->getJson('/api/v1/products?sort=bogus')
        ->assertOk()
        ->assertJsonPath('data.0.slug', 'newer');
});

test('public product list filters by min and max price in major units', function () {
    $store = storeWithOwner();
    productFor($store, ['slug' => 'cheap', 'price_minor' => 1000]);
    productFor($store, ['slug' => 'mid', 'price_minor' => 50000]);
    $store->products()->create([
        'name' => 'باهظ',
        'slug' => 'pricy',
        'price_minor' => 100000,
        'status' => 'active',
        'price_prev_minor' => null,
    ]);

    $this->getJson('/api/v1/products?min_price='.Money::toMajor(1000))
        ->assertOk()
        ->assertJsonCount(3, 'data');

    $this->getJson('/api/v1/products?max_price='.Money::toMajor(50000))
        ->assertOk()
        ->assertJsonCount(2, 'data');

    $this->getJson('/api/v1/products?min_price='.Money::toMajor(50000).'&max_price='.Money::toMajor(99999))
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.slug', 'mid');
});

test('public product show uses public_id and exposes full details', function () {
    $store = storeWithOwner();
    $product = productFor($store);

    $this->getJson("/api/v1/products/{$product->public_id}")
        ->assertOk()
        ->assertJsonPath('data.slug', 'demo-product')
        ->assertJsonPath('data.price', '120.500')
        ->assertJsonPath('data.price_minor', 120500)
        ->assertJsonPath('data.currency', Money::code())
        ->assertJsonStructure(['data' => ['store', 'variants', 'images', 'categories']]);

    $draft = productFor($store, ['slug' => 'draft', 'status' => 'draft']);

    $this->getJson("/api/v1/products/{$draft->public_id}")->assertStatus(404);

    $this->getJson('/api/v1/products/does-not-exist')->assertStatus(404);
});

test('related returns actual products sharing category or store excluding self', function () {
    $store = storeWithOwner();
    $category = Category::create(['name' => 'ملابس', 'slug' => 'clothes']);
    $first = productFor($store);
    $first->categories()->attach($category);

    $second = productFor($store, ['slug' => 'related-product', 'price_minor' => 5000]);
    $second->categories()->attach($category);

    $this->getJson("/api/v1/products/{$first->public_id}/related")
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.slug', 'related-product');

    $hidden = productFor($store, ['slug' => 'hidden', 'status' => 'draft']);
    $hidden->categories()->attach($category);

    $this->getJson("/api/v1/products/{$first->public_id}/related")
        ->assertOk()
        ->assertJsonCount(1, 'data');
});

test('merchant create persists money discount back end and defaults to draft with auto sku', function () {
    $owner = User::factory()->create();
    $store = storeWithOwner();
    $store->update(['user_id' => $owner->id]);

    $response = $this->actingAs($owner)->postJson('/api/v1/account/store/products', [
        'name' => 'منتج جديد',
        'slug' => 'new-product',
        'description' => 'وصف',
        'price' => '90.000',
        'price_prev' => '120.000',
        'stock' => 5,
        'brand_id' => pBrand()->id,
        'category_id' => pCategory()->id,
    ])->assertStatus(201)
        ->assertJsonPath('data.slug', 'new-product')
        ->assertJsonPath('data.status', 'draft')
        ->assertJsonPath('data.price', '90.000')
        ->assertJsonPath('data.price_minor', 90000)
        ->assertJsonPath('data.price_prev', '120.000')
        ->assertJsonPath('data.currency', Money::code())
        ->assertJsonPath('data.discount_percent', 25)
        ->assertJsonPath('data.stock', 5);

    expect($response->json('data.sku'))->toBeString()
        ->and($response->json('data.sku'))->toStartWith('SKU-');
});

test('merchant list filters by status and trashed', function () {
    $owner = User::factory()->create();
    $store = storeWithOwner();
    $store->update(['user_id' => $owner->id]);

    $active = productFor($store);
    $draft = productFor($store, ['slug' => 'draft-p', 'status' => 'draft']);

    $this->actingAs($owner)->getJson('/api/v1/account/store/products')
        ->assertOk()
        ->assertJsonCount(2, 'data');

    $this->actingAs($owner)->getJson('/api/v1/account/store/products?status=draft')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.slug', 'draft-p');

    $this->actingAs($owner)->getJson('/api/v1/account/store/products?search=تجريبي')
        ->assertOk()
        ->assertJsonCount(2, 'data');

    $active->delete();

    $this->actingAs($owner)->getJson('/api/v1/account/store/products?status=trashed')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.slug', 'demo-product');
});

test('merchant can update and destroy their own products', function () {
    $owner = User::factory()->create();
    $store = storeWithOwner();
    $store->update(['user_id' => $owner->id]);
    $product = productFor($store);

    $this->actingAs($owner)->putJson("/api/v1/account/store/products/{$product->id}", [
        'price' => '49.50',
        'stock' => 3,
    ])->assertOk()
        ->assertJsonPath('data.price', '49.500')
        ->assertJsonPath('data.stock', 3);

    $this->actingAs($owner)->deleteJson("/api/v1/account/store/products/{$product->id}")
        ->assertOk();

    expect($store->products()->count())->toBe(0)
        ->and($store->products()->withTrashed()->count())->toBe(1);
});

test('cannot create products without owning a store nor touch others products', function () {
    $nosy = User::factory()->create();
    $owner = User::factory()->create();
    $store = storeWithOwner();
    $store->update(['user_id' => $owner->id]);
    $product = productFor($store);

    $this->actingAs($nosy)->postJson('/api/v1/account/store/products', [
        'name' => 'اختراق',
        'slug' => 'hack-product',
        'price' => 1,
        'brand_id' => pBrand()->id,
        'category_id' => pCategory()->id,
    ])->assertStatus(422);

    $this->actingAs($nosy)->getJson("/api/v1/account/store/products/{$product->id}")->assertStatus(403);
    $this->actingAs($nosy)->putJson("/api/v1/account/store/products/{$product->id}", [
        'name' => 'اختراق',
    ])->assertStatus(403);
    $this->actingAs($nosy)->deleteJson("/api/v1/account/store/products/{$product->id}")->assertStatus(403);
    $this->actingAs($nosy)->putJson("/api/v1/account/store/products/{$product->id}/stock", [
        'stock' => 1,
    ])->assertStatus(403);
});

test('product slug must match the pattern and be unique', function () {
    $owner = User::factory()->create();
    $store = storeWithOwner();
    $store->update(['user_id' => $owner->id]);
    productFor($store);

    $this->actingAs($owner)->postJson('/api/v1/account/store/products', [
        'name' => 'رابط خاطئ',
        'slug' => 'Not Valid',
        'price' => 5,
        'brand_id' => pBrand()->id,
        'category_id' => pCategory()->id,
    ])->assertStatus(422);

    $this->actingAs($owner)->postJson('/api/v1/account/store/products', [
        'name' => 'رابط مأخوذ',
        'slug' => 'demo-product',
        'price' => 5,
        'brand_id' => pBrand()->id,
        'category_id' => pCategory()->id,
    ])->assertStatus(422);
});

test('product sku must be unique per store across products and variants', function () {
    $owner = User::factory()->create();
    $store = storeWithOwner();
    $store->update(['user_id' => $owner->id]);
    productFor($store, ['sku' => 'SKU-1']);

    $this->actingAs($owner)->postJson('/api/v1/account/store/products', [
        'name' => 'مكرر',
        'slug' => 'dup-sku',
        'price' => 5,
        'sku' => 'SKU-1',
        'brand_id' => pBrand()->id,
        'category_id' => pCategory()->id,
    ])->assertStatus(422)->assertJsonPath('errors.0.details.sku.0', 'SKU مستخدم بالفعل في المتجر.');
});

test('variants can be created with the product and duplicate combinations rejected', function () {
    $owner = User::factory()->create();
    $store = storeWithOwner();
    $store->update(['user_id' => $owner->id]);

    $this->actingAs($owner)->postJson('/api/v1/account/store/products', [
        'name' => 'تيشيرت',
        'slug' => 't-shirt',
        'price' => '10.000',
        'brand_id' => pBrand()->id,
        'category_id' => pCategory()->id,
        'variants' => [
            ['attributes' => ['size' => 'M'], 'sku' => 'T-M', 'price' => '10.000', 'stock' => 5],
            ['attributes' => ['size' => 'L'], 'sku' => 'T-L', 'price' => '12.000', 'stock' => 3],
        ],
    ])->assertStatus(201)
        ->assertJsonCount(2, 'data.variants');

    $this->actingAs($owner)->postJson('/api/v1/account/store/products', [
        'name' => 'تيشيرت مكرر',
        'slug' => 't-shirt-dup',
        'price' => '10.000',
        'brand_id' => pBrand()->id,
        'category_id' => pCategory()->id,
        'variants' => [
            ['attributes' => ['size' => 'M'], 'sku' => 'D-1', 'price' => 10],
            ['attributes' => ['color' => 'أحمر', 'size' => 'M'], 'sku' => 'D-2', 'price' => 11],
            ['attributes' => ['color' => 'أحمر', 'size' => 'M'], 'sku' => 'D-3', 'price' => 12],
        ],
    ])->assertStatus(422)->assertJsonPath('errors.0.code', 'validation_error');
});

test('variants endpoint replaces the whole set (update, create, delete)', function () {
    $owner = User::factory()->create();
    $store = storeWithOwner();
    $store->update(['user_id' => $owner->id]);
    $product = productFor($store);

    $v1 = $product->variants()->create([
        'attributes' => ['size' => 'M'],
        'sku' => 'T-M',
        'price_minor' => 10000,
        'stock' => 5,
    ]);
    $product->variants()->create([
        'attributes' => ['size' => 'L'],
        'sku' => 'T-L',
        'price_minor' => 12000,
        'stock' => 3,
    ]);

    $this->actingAs($owner)->putJson("/api/v1/account/store/products/{$product->id}/variants", [
        'variants' => [
            ['id' => $v1->id, 'attributes' => ['size' => 'M'], 'sku' => 'T-M', 'price' => '9.900', 'stock' => 4],
            ['attributes' => ['size' => 'XL'], 'sku' => 'T-XL', 'price' => '13.000', 'stock' => 2],
        ],
    ])->assertOk()
        ->assertJsonCount(2, 'data.variants');

    $product->refresh();

    expect($product->variants()->count())->toBe(2)
        ->and($product->variants()->whereKey($v1->id)->value('price_minor'))->toBe(9900)
        ->and($product->variants()->where('sku', 'T-L')->exists())->toBeFalse()
        ->and($product->variants()->where('sku', 'T-XL')->exists())->toBeTrue();
});

test('stock can be changed for a product and a variant via ChangeStockAction', function () {
    $owner = User::factory()->create();
    $store = storeWithOwner();
    $store->update(['user_id' => $owner->id]);
    $product = productFor($store);
    $variant = $product->variants()->create([
        'attributes' => ['size' => 'M'],
        'sku' => 'T-M',
        'price_minor' => 10000,
        'stock' => 5,
    ]);

    $this->actingAs($owner)->putJson("/api/v1/account/store/products/{$product->id}/stock", [
        'stock' => 7,
    ])->assertOk()->assertJsonPath('data.stock', 7);

    $this->actingAs($owner)->putJson("/api/v1/account/store/products/{$product->id}/stock", [
        'stock' => 2,
        'variant_id' => $variant->id,
    ])->assertOk()->assertJsonPath('data.variants.0.stock', 2);

    $this->actingAs($owner)->putJson("/api/v1/account/store/products/{$product->id}/stock", [
        'stock' => -1,
    ])->assertStatus(422);

    $other = productFor($store, ['slug' => 'other-product']);
    $foreign = $other->variants()->create([
        'attributes' => ['size' => 'M'],
        'sku' => 'F-M',
        'price_minor' => 10000,
        'stock' => 1,
    ]);

    $this->actingAs($owner)->putJson("/api/v1/account/store/products/{$product->id}/stock", [
        'stock' => 1,
        'variant_id' => $foreign->id,
    ])->assertStatus(422);
});

test('publish, archive and restore follow the state machine', function () {
    $owner = User::factory()->create();
    $store = storeWithOwner();
    $store->update(['user_id' => $owner->id]);
    $product = productFor($store, ['status' => 'draft']);

    $this->actingAs($owner)->postJson("/api/v1/account/store/products/{$product->id}/publish")
        ->assertOk()
        ->assertJsonPath('data.status', 'active');

    $this->getJson("/api/v1/products/{$product->public_id}")->assertOk();

    $this->actingAs($owner)->postJson("/api/v1/account/store/products/{$product->id}/publish")
        ->assertStatus(422);

    $this->actingAs($owner)->postJson("/api/v1/account/store/products/{$product->id}/archive")
        ->assertOk()
        ->assertJsonPath('data.status', 'archived');

    $this->getJson("/api/v1/products/{$product->public_id}")->assertStatus(404);

    $this->actingAs($owner)->postJson("/api/v1/account/store/products/{$product->id}/restore")
        ->assertOk()
        ->assertJsonPath('data.status', 'active');

    $this->getJson("/api/v1/products/{$product->public_id}")->assertOk();
});

test('copy creates a draft copy with new slug, sku and copied variants', function () {
    $owner = User::factory()->create();
    $store = storeWithOwner();
    $store->update(['user_id' => $owner->id]);
    $product = productFor($store, ['sku' => 'SKU-9']);
    $product->variants()->create([
        'attributes' => ['size' => 'M'],
        'sku' => 'T-M',
        'price_minor' => 10000,
        'stock' => 5,
    ]);

    $this->actingAs($owner)->postJson("/api/v1/account/store/products/{$product->id}/copy")
        ->assertStatus(201)
        ->assertJsonPath('data.status', 'draft')
        ->assertJsonCount(1, 'data.variants')
        ->assertJsonStructure(['data' => ['public_id']]);

    $copy = $store->products()->where('id', '!=', $product->id)->firstOrFail();

    expect($copy->id)->not->toBe($product->id)
        ->and($copy->status->value)->toBe('draft')
        ->and($copy->slug)->toMatch('/^demo-product-copy-[a-z0-9]+$/')
        ->and($copy->sku)->toMatch('/^SKU-9-copy-[a-z0-9]+$/')
        ->and($copy->variants()->count())->toBe(1)
        ->and($copy->public_id)->not->toBe($product->public_id);
});

test('rejects uploaded files with wrong mime', function () {
    $owner = User::factory()->create();
    $store = storeWithOwner();
    $store->update(['user_id' => $owner->id]);

    $this->actingAs($owner)->postJson('/api/v1/account/store/products', [
        'name' => 'ملف خبيث',
        'slug' => 'evil-file',
        'price' => 5,
        'brand_id' => pBrand()->id,
        'category_id' => pCategory()->id,
        'images' => [UploadedFile::fake()->create('evil.php', 200)],
    ])->assertStatus(422)->assertJsonPath('errors.0.code', 'validation_error');
});

test('merchant product endpoints are rate limited per store', function () {
    config()->set('rate_limits.store.medium.per_minute', 2);
    $owner = User::factory()->create();
    $store = storeWithOwner();
    $store->update(['user_id' => $owner->id]);
    productFor($store);

    $this->actingAs($owner)->getJson('/api/v1/account/store/products')->assertOk();
    $this->actingAs($owner)->getJson('/api/v1/account/store/products')->assertOk();
    $this->actingAs($owner)->getJson('/api/v1/account/store/products')->assertStatus(429);
});

test('products can be reported as entities', function () {
    $reporter = User::factory()->create();
    $store = storeWithOwner();
    $product = productFor($store);

    $this->actingAs($reporter)->postJson('/api/v1/reports', [
        'entity_type' => 'product',
        'entity_id' => $product->id,
        'category' => 'abuse',
    ])->assertStatus(201)
        ->assertJsonPath('data.entity_type', 'product')
        ->assertJsonPath('data.entity_id', $product->id);
});

test('product indexing is queued asynchronously via scout (no inline sync)', function () {
    Queue::fake();
    config()->set('scout.queue', true);

    $store = storeWithOwner();
    $product = productFor($store);

    $product->searchable();

    Queue::assertPushed(
        MakeSearchable::class,
        fn (MakeSearchable $job): bool => $job->models->contains(
            fn ($model): bool => $model->getScoutKey() === $product->getScoutKey()
        ),
    );
    Queue::assertNotPushed(RemoveFromSearch::class);

    // إعادة الحالة الافتراضية حتى لا يؤثر الاختبار على بقية الحالة (sync في الاختبارات).
    config()->set('scout.queue', false);
});
