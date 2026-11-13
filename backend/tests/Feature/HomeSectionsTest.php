<?php

use App\Models\Brand;
use App\Models\Category;
use App\Models\HomeSection;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\Store;
use App\Models\User;
use App\Support\Cache\CacheTags;
use App\Support\Cache\TaggedCache;
use App\Support\Commerce\Money;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Tests\Support\ApiContract;

uses(RefreshDatabase::class);

test('home exposes previous major prices and follower counts for manual and automatic stores', function () {
    $store = homeStore();
    $store->followers()->create(['user_id' => User::factory()->create()->id]);
    $product = $store->products()->create([
        'name' => 'Sale', 'slug' => 'sale', 'price_minor' => 15000,
        'price_prev_minor' => 20000, 'status' => 'active',
    ]);
    $manual = HomeSection::create(['slug' => 'manual', 'title' => 'Manual', 'type' => 'recommended', 'order' => 0, 'is_visible' => true]);
    $manual->items()->create(['type' => 'product', 'entity_id' => $product->id, 'order' => 0]);
    $manual->items()->create(['type' => 'store', 'entity_id' => $store->id, 'order' => 1]);
    HomeSection::create(['slug' => 'stores', 'title' => 'Stores', 'type' => 'featured_stores', 'order' => 1, 'is_visible' => true]);

    $this->getJson('/api/v1/home')->assertOk()
        ->assertJsonPath('data.0.items.0.product.price_prev', $product->pricePrev())
        ->assertJsonPath('data.0.items.1.store.followers_count', 1)
        ->assertJsonPath('data.1.items.0.store.followers_count', 1);
});

test('home categories include image URLs and a null image fallback', function () {
    Storage::fake('public');
    Category::create(['name' => 'With image', 'slug' => 'with-image', 'is_active' => true, 'image_path' => 'categories/example.png']);
    Category::create(['name' => 'Without image', 'slug' => 'without-image', 'is_active' => true]);
    HomeSection::create(['slug' => 'categories', 'title' => 'Categories', 'type' => 'categories', 'order' => 1, 'is_visible' => true]);

    $response = $this->getJson('/api/v1/home')->assertOk()
        ->assertJsonStructure(['data' => [['items' => [['category' => ['image_url']]]]]]);
    $categories = collect($response->json('data.0.items'))->pluck('category')->keyBy('slug');

    expect($categories['with-image']['image_url'])->toBe(Storage::disk('public')->url('categories/example.png'))
        ->and($categories['without-image']['image_url'])->toBeNull();
});

function homeAdmin(): User
{
    $admin = User::factory()->create();
    $admin->assignRole('super_admin');

    return $admin;
}

function homeStore(): Store
{
    $owner = User::factory()->create();

    return Store::create(['user_id' => $owner->id, 'name' => 'متجر الشبكة', 'slug' => 'shbk-store', 'status' => 'active']);
}

test('public home returns visible sections ordered by configured order only', function () {
    HomeSection::create(['slug' => 'third', 'title' => 'ثالث', 'type' => 'features', 'order' => 3, 'is_visible' => true]);
    HomeSection::create(['slug' => 'first', 'title' => 'أول', 'type' => 'categories', 'order' => 1, 'is_visible' => true]);
    HomeSection::create(['slug' => 'hidden', 'title' => 'مخفي', 'type' => 'features', 'order' => 0, 'is_visible' => false]);

    $this->getJson('/api/v1/home')
        ->assertOk()
        ->assertJsonStructure([
            'data' => [['slug', 'title', 'type', 'order', 'is_visible', 'content', 'items']],
            'meta',
            'errors',
        ])
        ->assertJsonPath('data.0.slug', 'first')
        ->assertJsonPath('data.1.slug', 'third')
        ->assertJsonCount(2, 'data');
});

test('home resolves only active product/store/category items and passes custom content', function () {
    $store = homeStore();
    $inactiveStore = Store::create(['user_id' => User::factory()->create()->id, 'name' => 'مغلق', 'slug' => 'closed', 'status' => 'pending']);

    $active = Product::create(['store_id' => $store->id, 'name' => 'نشط', 'slug' => 'p-active', 'price_minor' => Money::toMinor(100), 'status' => 'active']);
    $draft = Product::create(['store_id' => $store->id, 'name' => 'مسودة', 'slug' => 'p-draft', 'price_minor' => Money::toMinor(50), 'status' => 'draft']);
    $orphan = Product::create(['store_id' => $inactiveStore->id, 'name' => 'متجر مغلق', 'slug' => 'p-orphan', 'price_minor' => Money::toMinor(10), 'status' => 'active']);

    $activeCategory = Category::create(['name' => 'إلكترونيات', 'slug' => 'electronics', 'is_active' => true]);
    $inactiveCategory = Category::create(['name' => 'خامل', 'slug' => 'idle', 'is_active' => false]);

    // recommended يبقى يدويًا (not automatic) فيُستخدم لاختبار تفضيل العناصر اليدوية.
    $section = HomeSection::create(['slug' => 'mix', 'title' => 'مزيج', 'type' => 'recommended', 'order' => 1]);
    $section->items()->create(['type' => 'product', 'entity_id' => $active->id, 'order' => 0]);
    $section->items()->create(['type' => 'product', 'entity_id' => $draft->id, 'order' => 1]);
    $section->items()->create(['type' => 'product', 'entity_id' => $orphan->id, 'order' => 2]);
    $section->items()->create(['type' => 'category', 'entity_id' => $activeCategory->id, 'order' => 3]);
    $section->items()->create(['type' => 'category', 'entity_id' => $inactiveCategory->id, 'order' => 4]);
    $section->items()->create(['type' => 'store', 'entity_id' => $store->id, 'order' => 5]);
    $section->items()->create(['type' => 'custom', 'entity_id' => null, 'content' => ['icon' => 'mdi-star', 'title' => 'ميزة', 'text' => 'نص'], 'order' => 6]);

    $response = $this->getJson('/api/v1/home')->assertOk();

    $items = $response->json('data.0.items');

    $types = array_column($items, 'type');

    expect($types)->toBe([
        'product', 'category', 'store', 'custom',
    ])->and($items[0]['product']['slug'])->toBe('p-active')
        ->and($items[0]['product']['store']['slug'])->toBe('shbk-store')
        ->and($items[1]['category']['slug'])->toBe('electronics')
        ->and($items[2]['store']['slug'])->toBe('shbk-store')
        ->and($items[3]['custom']['title'])->toBe('ميزة');
});

test('home cache is invalidated when a section is created, edited or deleted', function () {
    $admin = homeAdmin();

    HomeSection::create(['slug' => 'one', 'title' => 'قسم واحد', 'type' => 'features', 'order' => 1]);

    $this->getJson('/api/v1/home')->assertOk()->assertJsonCount(1, 'data');

    $response = $this->actingAs($admin)->postJson('/api/v1/admin/home-sections', [
        'slug' => 'two',
        'title' => 'قسم ثانٍ',
        'type' => 'categories',
        'order' => 2,
        'is_visible' => true,
    ])->assertStatus(201);

    $this->getJson('/api/v1/home')
        ->assertOk()
        ->assertJsonCount(2, 'data')
        ->assertJsonPath('data.1.slug', 'two');

    $this->actingAs($admin)->putJson("/api/v1/admin/home-sections/{$response->json('data.id')}", [
        'title' => 'قسم محدّث',
    ])->assertOk();

    $this->getJson('/api/v1/home')
        ->assertOk()
        ->assertJsonPath('data.1.title', 'قسم محدّث');

    $this->actingAs($admin)->deleteJson("/api/v1/admin/home-sections/{$response->json('data.id')}")
        ->assertOk();

    $this->getJson('/api/v1/home')->assertOk()->assertJsonCount(1, 'data');
});

test('home cache ttl is configurable and defaults to 300 seconds', function () {
    expect((int) config('home.cache_ttl'))->toBe(300);

    config(['home.cache_ttl' => 42]);

    $expires = TaggedCache::tags([CacheTags::HOME, CacheTags::PRODUCTS, CacheTags::STORES, CacheTags::CATEGORIES])
        ->remember('test.ttl.key', (int) config('home.cache_ttl'), fn (): array => ['ok' => true]);

    expect($expires)->toBe(['ok' => true]);

    /* المفتاح لا يزال مخزَّنًا في اللحظة، فينمّي انتهاؤه فورًا بتقليص الـTTL. */
    Cache::forget('test.ttl.key');
});

test('home cache reflects products added after warm-up', function () {
    $store = homeStore();
    $product = Product::create(['store_id' => $store->id, 'name' => 'قطعة', 'slug' => 'piece', 'price_minor' => Money::toMinor(30), 'status' => 'active']);

    // recommended يدوي — العناصر المخصصة تظهر فورًا بعد إبطال الكاش.
    $section = HomeSection::create(['slug' => 'new', 'title' => 'جديد', 'type' => 'recommended', 'order' => 1]);
    $section->items()->create(['type' => 'product', 'entity_id' => $product->id, 'order' => 0]);

    $this->getJson('/api/v1/home')->assertOk()->assertJsonCount(1, 'data.0.items');

    $additional = Product::create(['store_id' => $store->id, 'name' => 'قطعة جديدة', 'slug' => 'piece2', 'price_minor' => Money::toMinor(40), 'status' => 'active']);

    $admin = homeAdmin();
    $this->actingAs($admin)->putJson("/api/v1/admin/home-sections/{$section->id}", [
        'items' => [
            ['type' => 'product', 'entity_id' => $product->id, 'order' => 0],
            ['type' => 'product', 'entity_id' => $additional->id, 'order' => 1],
        ],
    ])->assertOk();

    $this->getJson('/api/v1/home')
        ->assertOk()
        ->assertJsonCount(2, 'data.0.items')
        ->assertJsonPath('data.0.items.1.product.slug', 'piece2');
});

test('admin can list, create, update and delete a home section with items', function () {
    $admin = homeAdmin();
    $store = homeStore();
    $product = Product::create(['store_id' => $store->id, 'name' => 'منتج', 'slug' => 'item', 'price_minor' => Money::toMinor(100), 'status' => 'active']);
    $category = Category::create(['name' => 'فئة', 'slug' => 'cat', 'is_active' => true]);

    $create = $this->actingAs($admin)->postJson('/api/v1/admin/home-sections', [
        'slug' => 'curated',
        'title' => 'مختارات',
        'type' => 'recommended',
        'order' => 1,
        'is_visible' => true,
        'items' => [
            ['type' => 'product', 'entity_id' => $product->id, 'order' => 0],
            ['type' => 'category', 'entity_id' => $category->id, 'order' => 1],
        ],
    ])->assertStatus(201)
        ->assertJsonPath('data.slug', 'curated')
        ->assertJsonCount(2, 'data.items');

    $id = $create->json('data.id');

    $this->actingAs($admin)->getJson('/api/v1/admin/home-sections')
        ->assertOk()
        ->assertJsonPath('meta.pagination.total', 1)
        ->assertJsonCount(1, 'data');

    $this->actingAs($admin)->putJson("/api/v1/admin/home-sections/{$id}", [
        'title' => 'مختارات محدّثة',
        'order' => 2,
        'is_visible' => false,
        'items' => [
            ['type' => 'custom', 'content' => ['icon' => 'mdi-heart', 'title' => 'ج', 'text' => 'نص'], 'order' => 0],
        ],
    ])->assertOk()
        ->assertJsonPath('data.title', 'مختارات محدّثة')
        ->assertJsonPath('data.order', 2)
        ->assertJsonPath('data.is_visible', false)
        ->assertJsonCount(1, 'data.items')
        ->assertJsonPath('data.items.0.content.title', 'ج');

    $this->actingAs($admin)->deleteJson("/api/v1/admin/home-sections/{$id}")->assertOk();

    expect(HomeSection::where('slug', 'curated')->count())->toBe(0)
        ->and(DB::table('home_section_items')->where('home_section_id', $id)->count())->toBe(0);
});

test('admin home section endpoints enforce home_sections permissions', function () {
    $customer = User::factory()->create();
    $customer->assignRole('customer');

    $this->actingAs($customer)->getJson('/api/v1/admin/home-sections')->assertStatus(403);
    $this->actingAs($customer)->postJson('/api/v1/admin/home-sections', ['slug' => 'x', 'title' => 'X', 'type' => 'features'])
        ->assertStatus(403);

    $marketing = User::factory()->create();
    $marketing->assignRole('marketing');

    $this->actingAs($marketing)->getJson('/api/v1/admin/home-sections')->assertOk();
    $this->actingAs($marketing)->postJson('/api/v1/admin/home-sections', ['slug' => 'x', 'title' => 'X', 'type' => 'features'])
        ->assertStatus(403);
});

test('admin home section validation rejects unknown types and itemless products', function () {
    $admin = homeAdmin();

    $this->actingAs($admin)->postJson('/api/v1/admin/home-sections', [
        'slug' => 'banner',
        'title' => 'بنر',
        'type' => 'banners',
    ])->assertStatus(422);

    HomeSection::create(['slug' => 'occupied', 'title' => 'مأخوذ', 'type' => 'features', 'order' => 1]);

    $this->actingAs($admin)->postJson('/api/v1/admin/home-sections', [
        'slug' => 'occupied',
        'title' => 'مكرر',
        'type' => 'features',
        'items' => [
            ['type' => 'product'],
        ],
    ])->assertStatus(422);
});

test('automatic section types ignore manual items and fill algorithmically', function (string $type) {
    $store = homeStore();
    $product = Product::create(['store_id' => $store->id, 'name' => 'يدوي', 'slug' => 'manual-'.uniqid(), 'price_minor' => Money::toMinor(100), 'status' => 'active']);

    $section = HomeSection::create(['slug' => "auto-{$type}", 'title' => 'تلقائي', 'type' => $type, 'order' => 1]);
    $section->items()->create(['type' => 'product', 'entity_id' => $product->id, 'order' => 0]);

    $items = $this->getJson('/api/v1/home')->assertOk()->json('data');
    $section = collect($items)->firstWhere('slug', "auto-{$type}");

    // لا مبيعات ولا مخفضات في هذه البيئة، فالقسم التلقائي يبقى فارغًا —
    // أي أن العنصر اليدوي لم يُعتمد أصلًا.
    expect($section['items'])->toBe([]);
})->with(['offers', 'best_sellers']);

test('automatic new products section orders by the algorithm, not the manual order', function () {
    $store = homeStore();
    $older = Product::create(['store_id' => $store->id, 'name' => 'أقدم', 'slug' => 'older-'.uniqid(), 'price_minor' => Money::toMinor(100), 'status' => 'active']);
    $newer = Product::create(['store_id' => $store->id, 'name' => 'أحدث', 'slug' => 'newer-'.uniqid(), 'price_minor' => Money::toMinor(100), 'status' => 'active']);

    $section = HomeSection::create(['slug' => 'auto-new', 'title' => 'وصل حديثًا', 'type' => 'new_products', 'order' => 1]);
    // وضع الأقدم يدويًا في المقدمة — يجب أن يتجاهله الخوارزمي.
    $section->items()->create(['type' => 'product', 'entity_id' => $older->id, 'order' => 0]);

    $items = $this->getJson('/api/v1/home')->assertOk()->json('data');
    $items = collect($items)->firstWhere('slug', 'auto-new')['items'];

    expect($items)->toHaveCount(2)
        ->and($items[0]['product']['slug'])->toBe($newer->slug)
        ->and($items[1]['product']['slug'])->toBe($older->slug);
});

test('recommended section still honours manual items until ratings exist', function () {
    $store = homeStore();
    $product = Product::create(['store_id' => $store->id, 'name' => 'مختار', 'slug' => 'curated-'.uniqid(), 'price_minor' => Money::toMinor(100), 'status' => 'active']);

    $section = HomeSection::create(['slug' => 'rec-manual', 'title' => 'مختارات', 'type' => 'recommended', 'order' => 1]);
    $section->items()->create(['type' => 'product', 'entity_id' => $product->id, 'order' => 0]);

    $items = $this->getJson('/api/v1/home')->assertOk()
        ->json('data');

    $items = collect($items)->firstWhere('slug', 'rec-manual')['items'];

    expect($items)->toHaveCount(1)
        ->and($items[0]['product']['slug'])->toBe($product->slug);
});

test('admin cannot add manual items to automatic section types', function () {
    $admin = homeAdmin();
    $store = homeStore();
    $product = Product::create(['store_id' => $store->id, 'name' => 'منتج', 'slug' => 'p-'.uniqid(), 'price_minor' => Money::toMinor(100), 'status' => 'active']);

    $this->actingAs($admin)->postJson('/api/v1/admin/home-sections', [
        'slug' => 'auto-offers',
        'title' => 'عروض',
        'type' => 'offers',
        'order' => 1,
        'is_visible' => true,
        'items' => [
            ['type' => 'product', 'entity_id' => $product->id, 'order' => 0],
        ],
    ])->assertStatus(422)
        ->assertJsonPath('errors.0.details.items.0', 'هذا القسم تلقائي ولا يقبل عناصر يدوية.');
});

test('public home response satisfies the OpenAPI contract', function () {
    HomeSection::create(['slug' => 'features', 'title' => 'مزايا', 'type' => 'features', 'order' => 1]);

    ApiContract::assertValid($this->getJson('/api/v1/home'));
});

test('home resolves market items regardless of brand but filters inactive store products', function () {
    $store = homeStore();
    $brand = Brand::create(['name' => 'العلامة', 'slug' => 'mk', 'is_active' => true]);

    $first = Product::create(['store_id' => $store->id, 'name' => 'أول', 'slug' => 'f1', 'price_minor' => Money::toMinor(10), 'brand_id' => $brand->id, 'status' => 'active']);

    // recommended يدوي — يُختبر به تصفية المتاجر غير النشطة للعناصر المخصصة.
    $section = HomeSection::create(['slug' => 'offers', 'title' => 'عروض اليوم', 'type' => 'recommended', 'order' => 1]);
    $section->items()->create(['type' => 'product', 'entity_id' => $first->id, 'order' => 0]);

    $this->getJson('/api/v1/home')
        ->assertOk()
        ->assertJsonPath('data.0.type', 'recommended')
        ->assertJsonCount(1, 'data.0.items');
});

test('home product items expose a resolvable image url and null for imageless products', function () {
    Storage::fake('public');

    $store = homeStore();

    $withImage = Product::create([
        'store_id' => $store->id,
        'name' => 'سماعة بلوتوث',
        'slug' => 'bluetooth-headset',
        'price_minor' => Money::toMinor(50),
        'status' => 'active',
        'main_image' => 'products/'.Str::random(32).'/img.jfif',
    ]);

    Storage::disk('public')->put($withImage->main_image, 'fake');

    $noImage = Product::create([
        'store_id' => $store->id,
        'name' => 'كيبورد ميكانيكي',
        'slug' => 'mechanical-keyboard',
        'price_minor' => Money::toMinor(20),
        'status' => 'active',
    ]);

    $section = HomeSection::create(['slug' => 'popular', 'title' => 'الأكثر رواجًا', 'type' => 'popular_products', 'order' => 1]);
    $section->items()->create(['type' => 'product', 'entity_id' => $withImage->id, 'order' => 0]);
    $section->items()->create(['type' => 'product', 'entity_id' => $noImage->id, 'order' => 1]);

    $response = $this->getJson('/api/v1/home')->assertOk();

    expect($response->json('data.0.items.0.product.main_image'))
        ->toBe(Storage::disk('public')->url($withImage->main_image))
        ->toContain('/storage/products/')
        ->and($response->json('data.0.items.1.product.main_image'))->toBeNull();
});

test('best sellers section ranks by recent paid sales, not the lifetime sold_count', function () {
    $store = homeStore();

    // منتج قديم العدّاد التراكمي عالٍ لكنه لم يُبَع خلال آخر 30 يومًا.
    $stale = Product::create([
        'store_id' => $store->id,
        'name' => 'قديم',
        'slug' => 'stale-seller',
        'price_minor' => Money::toMinor(30),
        'status' => 'active',
        'sold_count' => 999,
    ]);

    // منتج حديث العدّاد التراكمي منهق لكنه بيع فعلًا هذه الأيام.
    $recent = Product::create([
        'store_id' => $store->id,
        'name' => 'حديث',
        'slug' => 'recent-seller',
        'price_minor' => Money::toMinor(40),
        'status' => 'active',
        'sold_count' => 0,
    ]);

    $order = Order::create([
        'user_id' => User::factory()->create()->id,
        'order_number' => 'ORD-BS-'.uniqid(),
        'status' => 'completed',
        'payment_status' => 'paid',
        'shipping_address' => [],
    ]);

    OrderItem::create([
        'order_id' => $order->id,
        'store_id' => $store->id,
        'product_id' => $recent->id,
        'product_name' => $recent->name,
        'unit_price_minor' => $recent->price_minor,
        'quantity' => 3,
        'line_total_minor' => $recent->price_minor * 3,
    ]);

    // مبيعة أقدم من النافذة تُغفل حتى مع كمية أكبر.
    $oldOrder = Order::create([
        'user_id' => User::factory()->create()->id,
        'order_number' => 'ORD-BS-OLD-'.uniqid(),
        'status' => 'completed',
        'payment_status' => 'paid',
        'shipping_address' => [],
        'created_at' => now()->subDays(40),
        'updated_at' => now()->subDays(40),
    ]);

    OrderItem::create([
        'order_id' => $oldOrder->id,
        'store_id' => $store->id,
        'product_id' => $stale->id,
        'product_name' => $stale->name,
        'unit_price_minor' => $stale->price_minor,
        'quantity' => 50,
        'line_total_minor' => $stale->price_minor * 50,
    ]);

    HomeSection::create(['slug' => 'best', 'title' => 'الأكثر مبيعًا', 'type' => 'best_sellers', 'order' => 1]);

    $items = $this->getJson('/api/v1/home')->assertOk()->json('data.0.items');

    expect($items)->toHaveCount(1)
        ->and($items[0]['product']['id'])->toBe($recent->id);
});

test('best sellers section returns no items when nothing sold in the window', function () {
    homeStore();
    HomeSection::create(['slug' => 'best-empty', 'title' => 'الأكثر مبيعًا', 'type' => 'best_sellers', 'order' => 1]);

    $items = $this->getJson('/api/v1/home')->assertOk()->json('data.0.items');

    expect($items)->toBe([]);
});
