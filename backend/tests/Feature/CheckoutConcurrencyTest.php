<?php

use App\Models\Order;
use App\Models\Product;
use App\Models\Store;
use App\Models\User;
use App\Support\Commerce\Money;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Concurrency;
use Tests\Support\ConcurrentCheckout;

/**
 * اختبار يمين التوازي/الذري (لا يعمل افتراضيًا):
 * يتطلب RUN_CONCURRENCY=true مع قاعدة MySQL مشتركة (phpunit-concurrency.xml).
 */
function concurrencyGate(): bool
{
    return getenv('RUN_CONCURRENCY') === 'true' && getenv('DB_CONNECTION') === 'mysql';
}

/**
 * @return array{0: Store, 1: Product}
 */
function concurrencyStoreAndProduct(int $stock, float $price = 100.0): array
{
    $owner = User::factory()->create();
    $store = Store::create([
        'user_id' => $owner->id,
        'name' => 'متجر توازي',
        'slug' => 'conc-store-'.uniqid(),
        'status' => 'active',
    ]);

    $product = $store->products()->create([
        'name' => 'سلعة توازي',
        'slug' => 'conc-goods-'.uniqid(),
        'price_minor' => Money::toMinor($price),
        'stock' => $stock,
        'status' => 'active',
    ]);

    return [$store, $product];
}

function concurrencyUserWithCart(int $productId, int $quantity, array $extraItems = []): array
{
    $user = User::factory()->create();

    $user->addresses()->create([
        'label' => 'home',
        'name' => $user->name,
        'phone' => '1000000000',
        'address_line1' => 'طريق المطار',
        'city' => 'الكويت',
        'country' => 'KW',
        'is_default' => true,
    ]);

    $cart = $user->cart()->create();

    $cart->items()->create(['product_id' => $productId, 'quantity' => $quantity]);

    foreach ($extraItems as [$extraProductId, $extraQuantity]) {
        $cart->items()->create(['product_id' => $extraProductId, 'quantity' => $extraQuantity]);
    }

    return [$user->id, $user->addresses()->first()->id];
}

test('concurrent checkouts never oversell stock [2.2.4]', function () {
    if (! concurrencyGate()) {
        $this->markTestSkipped('Set RUN_CONCURRENCY=true with a MySQL test DB (phpunit-concurrency.xml) to enable this test.');

        return;
    }

    Artisan::call('migrate:fresh', ['--force' => true]);
    $this->seed(RolePermissionSeeder::class);

    [, $product] = concurrencyStoreAndProduct(50);
    $productId = $product->id;

    [$userAId, $addrAId] = concurrencyUserWithCart($productId, 40);
    [$userBId, $addrBId] = concurrencyUserWithCart($productId, 40);

    $results = Concurrency::run([
        'a' => ConcurrentCheckout::task($userAId, $addrAId),
        'b' => ConcurrentCheckout::task($userBId, $addrBId),
    ]);

    $ok = array_values(array_filter($results, fn (array $r) => $r['ok'] === true));
    $failed = array_values(array_filter($results, fn (array $r) => $r['ok'] !== true));

    /* 40+40 > 50 ⇒ مبيع واحد فقط ينجح، والآخر يرفض بلا تجاوز للمخزون */
    expect(count($ok))->toBe(1)
        ->and(count($failed))->toBe(1)
        ->and(array_column($failed, 'code'))->toContain('insufficient_stock')
        ->and($product->fresh()->stock)->toBeGreaterThanOrEqual(0)
        ->and(Order::count())->toBe(1);
});

test('concurrent checkouts in reverse order never deadlock [2.2.4]', function () {
    if (! concurrencyGate()) {
        $this->markTestSkipped('Set RUN_CONCURRENCY=true with a MySQL test DB (phpunit-concurrency.xml) to enable this test.');

        return;
    }

    Artisan::call('migrate:fresh', ['--force' => true]);
    $this->seed(RolePermissionSeeder::class);

    [, $p1] = concurrencyStoreAndProduct(100, 50);
    [, $p2] = concurrencyStoreAndProduct(100, 60);

    /* A يشتري p1 ثم p2 — B يشتري p2 ثم p1 (ترتيب معاكس) */
    [$userAId, $addrAId] = concurrencyUserWithCart($p1->id, 2, [[$p2->id, 1]]);
    [$userBId, $addrBId] = concurrencyUserWithCart($p2->id, 1, [[$p1->id, 2]]);

    $results = Concurrency::run([
        'a' => ConcurrentCheckout::task($userAId, $addrAId),
        'b' => ConcurrentCheckout::task($userBId, $addrBId),
    ]);

    /* كلاهما ينجح — لا تعارض أقفال */
    expect(array_values(array_filter($results, fn (array $r) => $r['ok'] === true)))->toHaveCount(2)
        ->and(Order::count())->toBe(2)
        ->and($p1->fresh()->stock)->toBe(96)
        ->and($p1->fresh()->sold_count)->toBe(4)
        ->and($p2->fresh()->stock)->toBe(98)
        ->and($p2->fresh()->sold_count)->toBe(2);
});
