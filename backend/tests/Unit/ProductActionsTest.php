<?php

use App\Domain\Products\Actions\ArchiveProductAction;
use App\Domain\Products\Actions\ChangeStockAction;
use App\Domain\Products\Actions\CopyProductAction;
use App\Domain\Products\Actions\CreateProductAction;
use App\Domain\Products\Actions\PublishProductAction;
use App\Models\AuditLog;
use App\Models\Category;
use App\Models\Product;
use App\Models\Store;
use App\Models\User;
use App\Support\Commerce\Money;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Validation\ValidationException;
use InvalidArgumentException;

uses(RefreshDatabase::class);

function unitStore(): Store
{
    $owner = User::factory()->create();
    $owner->assignRole('store');

    return Store::create([
        'user_id' => $owner->id,
        'name' => 'متجر الاختبار',
        'slug' => 'unit-store',
        'status' => 'active',
    ]);
}

function unitProduct(Store $store, array $overrides = []): Product
{
    return $store->products()->create([
        'name' => 'منتج تجريبي',
        'slug' => 'unit-product',
        'description' => 'وصف',
        'price_minor' => Money::toMinor('120.50'),
        'stock' => 10,
        'status' => 'active',
        ...$overrides,
    ]);
}

test('Money converts between major and minor units with the default KWD precision', function () {
    config()->set('app.money_currency', 'KWD');
    config()->set('app.money_decimal_places', 3);

    expect(Money::toMinor('15.500'))->toBe(15500)
        ->and(Money::toMinor('15.5'))->toBe(15500)
        ->and(Money::toMinor(20))->toBe(20000)
        ->and(Money::toMajor(15500))->toBe('15.500')
        ->and(Money::toMajor(123))->toBe('0.123')
        ->and(Money::code())->toBe('KWD')
        ->and(Money::decimals())->toBe(3);
});

test('CreateProductAction stores prices in minor units and computes the discount', function () {
    $store = unitStore();

    $product = (app(CreateProductAction::class))->run($store, [
        'name' => 'منتج جديد',
        'slug' => 'new-product',
        'short_description' => 'وصف قصير',
        'price' => '15.500',
        'price_prev' => '20.000',
        'stock' => 7,
        'status' => 'active',
    ]);

    expect($product->price_minor)->toBe(15500)
        ->and($product->price_prev_minor)->toBe(20000)
        ->and($product->discount_percent)->toBe(23)
        ->and($product->stock)->toBe(7)
        ->and($product->sku)->toBe('SKU-'.$product->id)
        ->and($product->status->value)->toBe('active');

    expect(AuditLog::where('action', 'store.product.create')->where('entity_id', (string) $product->id)->exists())->toBeTrue();
});

test('CreateProductAction persists variants with normalized attributes and minor prices', function () {
    $store = unitStore();

    $product = (app(CreateProductAction::class))->run($store, [
        'name' => 'بمتغيرات',
        'slug' => 'with-variants',
        'price' => '10.000',
    ], [
        ['attributes' => ['size' => 'L', 'color' => 'أسود'], 'sku' => 'T-1', 'price' => '9.000', 'price_prev' => '12.000', 'stock' => 3],
        ['attributes' => ['color' => 'أبيض'], 'price' => '10.000', 'stock' => 2],
    ]);

    expect($product->variants()->count())->toBe(2);

    $first = $product->variants()->orderBy('id')->first();
    expect($first->attributes)->toBe(['color' => 'أسود', 'size' => 'L'])
        ->and($first->sku)->toBe('T-1')
        ->and($first->price_minor)->toBe(9000)
        ->and($first->price_prev_minor)->toBe(12000)
        ->and($first->stock)->toBe(3);
});

test('CreateProductAction rejects duplicate variant combinations', function () {
    $store = unitStore();

    expect(fn () => (app(CreateProductAction::class))->run($store, [
        'name' => 'مكرر',
        'slug' => 'duplicate-combo',
        'price' => '5.000',
    ], [
        ['attributes' => ['color' => 'أحمر'], 'price' => '5.000'],
        ['attributes' => ['color' => 'أحمر'], 'price' => '6.000'],
    ]))->toThrow(ValidationException::class);

    expect(Product::where('slug', 'duplicate-combo')->count())->toBe(0);
});

test('CreateProductAction rejects a duplicate SKU inside the same store', function () {
    $store = unitStore();
    unitProduct($store, ['sku' => 'S-100', 'slug' => 'first']);

    expect(fn () => (app(CreateProductAction::class))->run($store, [
        'name' => 'ثانٍ',
        'slug' => 'second',
        'price' => '1.000',
        'sku' => 'S-100',
    ]))->toThrow(ValidationException::class);

    expect(Product::where('slug', 'second')->count())->toBe(0);
});

test('ChangeStockAction sets the absolute stock and audits the change', function () {
    $store = unitStore();
    $product = unitProduct($store, ['stock' => 10, 'slug' => 'stocked']);

    app(ChangeStockAction::class)->run($product, 25, 'unit-test');

    expect($product->refresh()->stock)->toBe(25);

    expect(AuditLog::where('action', 'store.product.stock.update')
        ->where('entity_id', (string) $product->id)
        ->where('old_values->stock', 10)
        ->where('new_values->stock', 25)
        ->exists())->toBeTrue();
});

test('ChangeStockAction rejects negative stock values', function () {
    $store = unitStore();
    $product = unitProduct($store);

    expect(fn () => app(ChangeStockAction::class)->run($product, -1))
        ->toThrow(ValidationException::class);
});

test('ChangeStockAction updates a variant with its own audit action', function () {
    $store = unitStore();
    $product = unitProduct($store);
    $variant = $product->variants()->create([
        'attributes' => ['color' => 'بني'],
        'price_minor' => 5000,
        'stock' => 2,
    ]);

    app(ChangeStockAction::class)->run($variant, 8, 'unit-test');

    expect($variant->refresh()->stock)->toBe(8);

    expect(AuditLog::where('action', 'store.product.variant.stock.update')
        ->where('entity_id', (string) $variant->id)
        ->exists())->toBeTrue();
});

test('CopyProductAction clones data, variants and categories as an independent draft', function () {
    $store = unitStore();
    $category = Category::create(['name' => 'إلكترونيات', 'slug' => 'electronics-unit']);

    $source = (app(CreateProductAction::class))->run($store, [
        'name' => 'أصلي',
        'slug' => 'original',
        'price' => '15.500',
        'price_prev' => '20.000',
        'sku' => 'ORIG',
    ], [
        ['attributes' => ['color' => 'أزرق'], 'price' => '14.000', 'stock' => 4],
    ], categoryIds: [$category->id]);

    $copy = app(CopyProductAction::class)->run($source, 'unit-test');

    expect($copy->id)->not->toBe($source->id)
        ->and($copy->status->value)->toBe('draft')
        ->and($copy->price_minor)->toBe(15500)
        ->and($copy->discount_percent)->toBe(23)
        ->and($copy->slug)->toMatch('/^original-copy-[a-z0-9]{6}(-\d+)?$/')
        ->and($copy->sku)->toStartWith('ORIG-copy-');

    expect($copy->variants()->count())->toBe(1)
        ->and($copy->variants()->first()->attributes)->toBe(['color' => 'أزرق'])
        ->and($copy->categories()->pluck('categories.id')->contains($category->id))->toBeTrue();

    expect(AuditLog::where('action', 'store.product.copy')
        ->where('entity_id', (string) $copy->id)
        ->where('new_values->source_product_id', (int) $source->id)
        ->exists())->toBeTrue();
});

test('state machine publishes from draft or archived and rejects republishing active', function () {
    $store = unitStore();

    $draft = unitProduct($store, ['status' => 'draft', 'slug' => 'draft-one']);
    app(PublishProductAction::class)->run($draft, 'unit-test');
    expect($draft->refresh()->status->value)->toBe('active');

    $active = unitProduct($store, ['status' => 'active', 'slug' => 'active-one']);
    expect(fn () => app(PublishProductAction::class)->run($active, 'unit-test'))
        ->toThrow(InvalidArgumentException::class);

    app(ArchiveProductAction::class)->run($active, 'unit-test');
    expect($active->refresh()->status->value)->toBe('archived');

    app(PublishProductAction::class)->run($active, 'unit-test');
    expect($active->refresh()->status->value)->toBe('active');

    expect(AuditLog::where('action', 'product.status.transition')->count())->toBe(3);
});
