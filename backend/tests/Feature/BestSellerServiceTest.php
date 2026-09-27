<?php

use App\Domain\Catalog\Services\BestSellerService;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\Store;
use App\Models\User;
use App\Support\Commerce\Money;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;

uses(RefreshDatabase::class);

function bsStore(string $name = 'متجر نشط', string $status = 'active'): Store
{
    return Store::create([
        'user_id' => User::factory()->create()->id,
        'name' => $name,
        'slug' => 'store-'.Str::slug($name).'-'.uniqid(),
        'status' => $status,
    ]);
}

function bsProduct(Store $store, string $name, int $price = 100, string $status = 'active'): Product
{
    return Product::create([
        'store_id' => $store->id,
        'name' => $name,
        'slug' => 'p-'.Str::slug($name).'-'.uniqid(),
        'price_minor' => Money::toMinor($price),
        'status' => $status,
    ]);
}

function bsSale(
    Product $product,
    Store $store,
    int $quantity = 1,
    string $status = 'completed',
    string $paymentStatus = 'paid',
    ?Carbon $createdAt = null,
    ?Carbon $paidAt = null,
): Order {
    $order = Order::create([
        'user_id' => User::factory()->create()->id,
        'order_number' => 'ORD-'.uniqid(),
        'status' => $status,
        'payment_status' => $paymentStatus,
        'shipping_address' => [],
        'created_at' => $createdAt ?? now(),
        'updated_at' => $createdAt ?? now(),
        'paid_at' => $paymentStatus === 'paid' ? ($paidAt ?? $createdAt ?? now()) : null,
    ]);

    OrderItem::create([
        'order_id' => $order->id,
        'store_id' => $store->id,
        'product_id' => $product->id,
        'product_name' => $product->name,
        'unit_price_minor' => $product->price_minor,
        'quantity' => $quantity,
        'line_total_minor' => $product->price_minor * $quantity,
    ]);

    return $order;
}

test('ranks products by units sold in the last 30 days, highest first', function () {
    $store = bsStore();
    $less = bsProduct($store, 'الأقل');
    $more = bsProduct($store, 'الأكثر');

    bsSale($less, $store, quantity: 2);
    bsSale($more, $store, quantity: 7);

    $top = app(BestSellerService::class)->top();

    expect($top)->toHaveCount(2)
        ->and($top[0]->id)->toBe($more->id)
        ->and($top[0]->sold_units_30d)->toBe(7)
        ->and($top[1]->id)->toBe($less->id)
        ->and($top[1]->sold_units_30d)->toBe(2);
});

test('aggregates units from multiple orders of the same product', function () {
    $store = bsStore();
    $product = bsProduct($store, 'مجمّع');

    bsSale($product, $store, quantity: 3);
    bsSale($product, $store, quantity: 4);

    $top = app(BestSellerService::class)->top();

    expect($top)->toHaveCount(1)
        ->and($top[0]->sold_units_30d)->toBe(7);
});

test('ignores orders whose payment is older than the 30 day window', function () {
    $store = bsStore();
    $recent = bsProduct($store, 'حديث');
    $old = bsProduct($store, 'قديم');

    bsSale($recent, $store, quantity: 1);
    bsSale($old, $store, quantity: 50, paidAt: now()->subDays(31));

    $top = app(BestSellerService::class)->top();

    expect($top)->toHaveCount(1)
        ->and($top[0]->id)->toBe($recent->id);
});

test('counts an order created long ago but paid inside the window', function () {
    $store = bsStore();
    $product = bsProduct($store, 'قديم الإنشاء');

    // أُنشئ الطلب قبل 40 يومًا لكن دُفع اليوم — يُحتسب لأن المرجع هو paid_at.
    bsSale($product, $store, quantity: 5, createdAt: now()->subDays(40), paidAt: now()->subDay());

    $top = app(BestSellerService::class)->top();

    expect($top)->toHaveCount(1)
        ->and($top[0]->sold_units_30d)->toBe(5);
});

test('falls back to created_at for legacy rows without paid_at', function () {
    $store = bsStore();
    $product = bsProduct($store, 'بلا paid_at');

    bsSale($product, $store, quantity: 4, paidAt: null);

    $top = app(BestSellerService::class)->top();

    expect($top)->toHaveCount(1)
        ->and($top[0]->sold_units_30d)->toBe(4);
});

test('ignores legacy rows whose created_at is outside the window', function () {
    $store = bsStore();
    $product = bsProduct($store, 'قديم بلا paid_at');

    bsSale($product, $store, quantity: 4, createdAt: now()->subDays(45), paidAt: null);

    expect(app(BestSellerService::class)->top())->toBeEmpty();
});

test('ignores orders paid exactly outside the window boundary', function () {
    $store = bsStore();
    $product = bsProduct($store, 'حدود');

    bsSale($product, $store, quantity: 5, paidAt: now()->subDays(30)->subMinute());

    expect(app(BestSellerService::class)->top())->toBeEmpty();
});

test('counts a sale paid at the exact window start', function () {
    $store = bsStore();
    $product = bsProduct($store, 'بداية');

    bsSale($product, $store, quantity: 5, paidAt: now()->subDays(BestSellerService::WINDOW_DAYS));

    $top = app(BestSellerService::class)->top();

    expect($top)->toHaveCount(1)
        ->and($top[0]->sold_units_30d)->toBe(5);
});

test('excludes orders that are not actually paid', function (string $paymentStatus) {
    $store = bsStore();
    $product = bsProduct($store, 'غير مدفوع');

    bsSale($product, $store, quantity: 10, paymentStatus: $paymentStatus);

    expect(app(BestSellerService::class)->top())->toBeEmpty();
})->with(['unpaid', 'failed', 'refunded', 'partially_refunded']);

test('excludes orders that never progressed past payment', function (string $status) {
    $store = bsStore();
    $product = bsProduct($store, 'غير مُنجز');

    bsSale($product, $store, quantity: 10, status: $status);

    expect(app(BestSellerService::class)->top())->toBeEmpty();
})->with(['draft', 'pending_payment', 'cancelled', 'refunded', 'disputed']);

test('accepts every progressed paid status', function (string $status) {
    $store = bsStore();
    $product = bsProduct($store, 'مُنجز');

    bsSale($product, $store, quantity: 1, status: $status);

    expect(app(BestSellerService::class)->top())->toHaveCount(1);
})->with(['paid', 'processing', 'shipped', 'delivered', 'completed']);

test('excludes soft deleted orders', function () {
    $store = bsStore();
    $product = bsProduct($store, 'محذوف');

    $order = bsSale($product, $store, quantity: 10);
    $order->delete();

    expect(app(BestSellerService::class)->top())->toBeEmpty();
});

test('excludes items whose product was deleted (null product_id)', function () {
    $store = bsStore();
    $product = bsProduct($store, 'محذوف المنتج');

    bsSale($product, $store, quantity: 10);
    $product->delete();

    expect(app(BestSellerService::class)->top())->toBeEmpty();
});

test('excludes inactive products and products from inactive stores', function () {
    $activeStore = bsStore('نشط');
    $closedStore = bsStore('معلق', 'suspended');

    $draft = bsProduct($activeStore, 'مسودة', status: 'draft');
    $orphan = bsProduct($closedStore, 'متجر معلق');
    $live = bsProduct($activeStore, 'نشط');

    bsSale($draft, $activeStore, quantity: 5);
    bsSale($orphan, $closedStore, quantity: 6);
    bsSale($live, $activeStore, quantity: 1);

    $top = app(BestSellerService::class)->top();

    expect($top)->toHaveCount(1)
        ->and($top[0]->id)->toBe($live->id);
});

test('returns an empty list when there are no sales', function () {
    expect(app(BestSellerService::class)->top())->toBeEmpty();
});

test('caps the result at the requested limit', function () {
    $store = bsStore();

    for ($i = 1; $i <= 5; $i++) {
        bsSale(bsProduct($store, "منتج {$i}"), $store, quantity: $i);
    }

    $top = app(BestSellerService::class)->top(3);

    expect($top)->toHaveCount(3)
        ->and($top[0]->sold_units_30d)->toBe(5)
        ->and($top[2]->sold_units_30d)->toBe(3);
});

test('matches the default limit used by the home section', function () {
    $store = bsStore();

    expect(BestSellerService::DEFAULT_LIMIT)->toBe(12);

    for ($i = 1; $i <= 15; $i++) {
        bsSale(bsProduct($store, "منتج {$i}"), $store, quantity: $i);
    }

    expect(app(BestSellerService::class)->top())->toHaveCount(12);
});

test('returns hydrated products with store and images eager loaded', function () {
    $store = bsStore();
    $product = bsProduct($store, 'محمّل');
    $product->images()->create(['path' => 'products/x.jpg', 'is_main' => true, 'order' => 0]);

    bsSale($product, $store, quantity: 2);

    $top = app(BestSellerService::class)->top();

    expect($top[0]->store->name)->toBe($store->name)
        ->and($top[0]->images)->toHaveCount(1)
        ->and($top[0]->relationLoaded('store'))->toBeTrue()
        ->and($top[0]->relationLoaded('images'))->toBeTrue();
});
