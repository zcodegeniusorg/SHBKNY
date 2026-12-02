<?php

use App\Models\Brand;
use App\Models\Product;
use App\Models\SearchLog;
use App\Models\Store;
use App\Models\User;
use App\Support\Commerce\Money;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\Support\ApiContract;

uses(RefreshDatabase::class);

function searchOwner(): User
{
    return User::factory()->create();
}

function makeSearchableStore(string $name, string $slug, string $status = 'active'): Store
{
    $owner = searchOwner();

    return Store::create([
        'user_id' => $owner->id,
        'name' => $name,
        'slug' => $slug,
        'status' => $status,
    ]);
}

function makeSearchableProduct(Store $store, string $name, string $slug, float $price, string $status = 'active'): Product
{
    return Product::create([
        'store_id' => $store->id,
        'name' => $name,
        'slug' => $slug,
        'price_minor' => Money::toMinor($price),
        'status' => $status,
    ]);
}

test('public search returns products grouped by type and creates a log entry', function () {
    $store = makeSearchableStore('phone store', 'phones-store');
    makeSearchableProduct($store, 'smart phone X100', 'x100', 1500);
    $otherStore = makeSearchableStore('book store', 'books-store');
    makeSearchableProduct($otherStore, 'search book', 'search-book', 20, 'draft');

    $response = $this->getJson('/api/v1/search?q=phone');

    $response->assertOk()
        ->assertJsonStructure([
            'data' => [
                'products' => ['items', 'count'],
                'stores' => ['items', 'count'],
            ],
            'meta' => ['q', 'type', 'took_ms'],
        ])
        ->assertJsonCount(1, 'data.products.items')
        ->assertJsonPath('data.products.items.0.slug', 'x100');

    ApiContract::assertValid($response);

    expect(SearchLog::where('q', 'phone')->count())->toBe(1);
});

test('search type products returns paginated results', function () {
    $store = makeSearchableStore('clothes store', 'clothes');
    collect(range(1, 15))->each(fn ($i) => makeSearchableProduct($store, "shirt $i", "shirt-$i", $i * 10));

    $this->getJson('/api/v1/search?q=shirt&type=products&per_page=5')
        ->assertOk()
        ->assertJsonStructure(['meta' => ['pagination']])
        ->assertJsonCount(5, 'data');
});

test('search filters price and brand correctly for products type', function () {
    $brand = Brand::create(['name' => 'Samsung', 'slug' => 'samsung', 'is_active' => true]);
    $store = makeSearchableStore('gadget store', 'gstore');
    $cheap = makeSearchableProduct($store, 'gadget cheap', 'cheap', 50, 'active');
    $cheap->update(['brand_id' => $brand->id]);
    makeSearchableProduct($store, 'gadget expensive', 'expensive', 1500, 'active');

    $this->getJson('/api/v1/search?q=gadget&type=products&min_price=100&brand_id='.$brand->id)
        ->assertOk()
        ->assertJsonCount(0, 'data');
});

test('suggest returns limited items across all types', function () {
    $store = makeSearchableStore('lotus', 'lotus');
    makeSearchableProduct($store, 'lotus earbuds', 'buds', 80);

    $response = $this->getJson('/api/v1/search/suggest?q=lotus')
        ->assertOk()
        ->assertJsonStructure(['data' => ['items' => [0 => ['type', 'id', 'name']]]]);

    expect($response->json('data.items'))->toHaveCount(2);
});

test('search validates q length and rejects empty', function () {
    $this->getJson('/api/v1/search?q=')
        ->assertStatus(422)
        ->assertJsonStructure(['errors']);

    $this->getJson('/api/v1/search?q=a')
        ->assertOk();
});

test('search/history requires authentication', function () {
    $this->getJson('/api/v1/search/history')->assertStatus(401);
});

test('search/history returns recent queries for the current user', function () {
    $user = searchOwner();
    SearchLog::create(['q' => 'phone', 'user_id' => $user->id, 'result_count' => 5, 'took_ms' => 10]);
    SearchLog::create(['q' => 'laptop', 'user_id' => $user->id, 'result_count' => 2, 'took_ms' => 8]);
    SearchLog::create(['q' => 'book', 'user_id' => searchOwner()->id, 'result_count' => 3, 'took_ms' => 9]);

    $this->actingAs($user)->getJson('/api/v1/search/history')
        ->assertOk()
        ->assertJsonCount(2, 'data.items');
});

test('search/popular returns aggregated terms with minimum query count', function () {
    $user = searchOwner();
    SearchLog::create(['q' => 'phone', 'user_id' => $user->id, 'result_count' => 5, 'took_ms' => 10]);
    SearchLog::create(['q' => 'phone', 'user_id' => searchOwner()->id, 'result_count' => 2, 'took_ms' => 8]);
    SearchLog::create(['q' => 'shoes', 'user_id' => $user->id, 'result_count' => 1, 'took_ms' => 12]);

    $this->actingAs($user)->getJson('/api/v1/search/popular')
        ->assertOk()
        ->assertJsonCount(1, 'data.items')
        ->assertJsonPath('data.items.0.q', 'phone')
        ->assertJsonPath('data.items.0.count', 2);
});

test('search logs are recorded with result count and ip', function () {
    $owner = searchOwner();
    $store = makeSearchableStore('shop', 's1');
    makeSearchableProduct($store, 'product', 'prod1', 100);

    $this->withServerVariables(['REMOTE_ADDR' => '1.2.3.4'])
        ->getJson('/api/v1/search?q=product')
        ->assertOk();

    $log = SearchLog::where('q', 'product')->first();
    expect($log)->not->toBeNull()
        ->and($log->ip)->toBe('1.2.3.4')
        ->and($log->result_count)->toBeGreaterThan(0);
});

test('search supports sort price_asc and price_desc', function () {
    $owner = searchOwner();
    $store = makeSearchableStore('shop', 'shop');
    makeSearchableProduct($store, 'cheap item', 'cheap', 10);
    makeSearchableProduct($store, 'expensive item', 'expensive', 500);
    makeSearchableProduct($store, 'mid item', 'mid', 50);

    $this->getJson('/api/v1/search?q=item&type=products&sort=price_asc')
        ->assertOk()
        ->assertJsonPath('data.0.slug', 'cheap')
        ->assertJsonPath('data.2.slug', 'expensive');

    $this->getJson('/api/v1/search?q=item&type=products&sort=price_desc')
        ->assertOk()
        ->assertJsonPath('data.0.slug', 'expensive');
});

test('purge search logs removes old entries only', function () {
    SearchLog::create(['q' => 'q1', 'result_count' => 0, 'took_ms' => 0, 'created_at' => now()->subDays(100)]);
    SearchLog::create(['q' => 'q2', 'result_count' => 0, 'took_ms' => 0, 'created_at' => now()->subDays(10)]);

    $this->artisan('search:purge-logs')
        ->expectsOutputToContain('Purged 1');

    expect(SearchLog::where('q', 'q1')->count())->toBe(0);
    expect(SearchLog::where('q', 'q2')->count())->toBe(1);
});

test('search rebuild command runs without error', function () {
    $this->artisan('search:rebuild')
        ->expectsOutput('Search indexes rebuilt.')
        ->assertExitCode(0);
});

test('search works with the database scout driver used in production', function () {
    config(['scout.driver' => 'database']);
    $store = makeSearchableStore('phone store', 'phones-store');
    makeSearchableProduct($store, 'smart phone X100', 'x100', 1500);

    $this->getJson('/api/v1/search?q=phone')->assertOk()
        ->assertJsonPath('data.products.items.0.slug', 'x100');
});

test('arabic search ignores hamza, teh marbuta and alef maqsura differences', function () {
    $store = makeSearchableStore('خطوة السالمية', 'khotwa-salmiya');
    makeSearchableProduct($store, 'آيفون 15 برو', 'iphone-15', 1500);

    $this->getJson('/api/v1/search?q='.urlencode('ايفون'))->assertOk()
        ->assertJsonPath('data.products.items.0.slug', 'iphone-15');
    $this->getJson('/api/v1/search?q='.urlencode('السالميه'))->assertOk()
        ->assertJsonPath('data.stores.items.0.slug', 'khotwa-salmiya');
    $this->getJson('/api/v1/products?search='.urlencode('ايفون'))->assertOk()
        ->assertJsonPath('data.0.slug', 'iphone-15');
});

test('products list supports opt-in cursor pagination without losing the default', function () {
    $store = makeSearchableStore('cursor store', 'cursor-store');
    foreach (range(1, 5) as $i) {
        makeSearchableProduct($store, "cursor item $i", "cursor-item-$i", 100 + $i);
    }

    $first = $this->getJson('/api/v1/products?pagination=cursor&per_page=2&sort=price-asc')->assertOk();
    expect($first->json('data'))->toHaveCount(2)
        ->and($first->json('meta.pagination.has_more'))->toBeTrue();
    $next = $first->json('meta.pagination.next_cursor');

    $second = $this->getJson('/api/v1/products?per_page=2&sort=price-asc&cursor='.urlencode($next))->assertOk();
    expect($second->json('data.0.slug'))->toBe('cursor-item-3');

    $this->getJson('/api/v1/products?per_page=2')->assertOk()->assertJsonPath('meta.pagination.total', 5);
});
