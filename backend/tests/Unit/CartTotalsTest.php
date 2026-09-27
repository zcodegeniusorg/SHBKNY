<?php

use App\Domain\Cart\Support\CartTotals;
use App\Models\CartItem;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\Store;
use App\Models\User;
use App\Support\Commerce\Money;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

function totalsItem(Product $product, int $quantity, ?ProductVariant $variant = null): CartItem
{
    return (new CartItem(['quantity' => $quantity]))
        ->setRelation('product', $product)
        ->setRelation('variant', $variant);
}

function totalsStoreProduct(string $slug, float $price): Product
{
    $owner = User::factory()->create();
    $store = Store::create([
        'user_id' => $owner->id,
        'name' => 'متجر المجاميع',
        'slug' => $slug,
        'status' => 'active',
    ]);

    return $store->products()->create([
        'name' => 'منتج '.$slug,
        'slug' => $slug.'-product',
        'price_minor' => Money::toMinor($price),
        'stock' => 50,
        'status' => 'active',
    ]);
}

test('totals accumulate quantity and price in minor units', function () {
    $totals = CartTotals::fromItems(collect([
        totalsItem(totalsStoreProduct('p1', 10.5), 2),
        totalsItem(totalsStoreProduct('p2', 1.25), 4),
    ]));

    expect($totals->itemsCount)->toBe(6)
        ->and($totals->totalMinor)->toBe(Money::toMinor(10.5) * 2 + Money::toMinor(1.25) * 4);
});

test('totals use the effective variant price when a variant is attached', function () {
    $product = totalsStoreProduct('variant-base', 100.0);

    $variant = $product->variants()->create([
        'attributes' => ['size' => 'XL'],
        'sku' => 'XL-'.uniqid(),
        'price_minor' => Money::toMinor(175),
        'stock' => 10,
        'is_active' => true,
    ]);

    $totals = CartTotals::fromItems(collect([
        totalsItem($product, 2, $variant),
    ]));

    expect($totals->itemsCount)->toBe(2)
        ->and($totals->totalMinor)->toBe(Money::toMinor(175) * 2);
});

test('empty cart yields zero totals', function () {
    $totals = CartTotals::fromItems(collect());

    expect($totals->itemsCount)->toBe(0)
        ->and($totals->totalMinor)->toBe(0);
});
