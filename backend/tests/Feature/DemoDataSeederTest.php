<?php

use App\Domain\Content\Services\HomeService;
use App\Domain\Products\Actions\CreateProductAction;
use App\Models\Banner;
use App\Models\Category;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\OrderStatusHistory;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\PromoStrip;
use App\Models\Store;
use App\Models\StoreFollower;
use App\Models\User;
use App\Support\Commerce\Money;
use Database\Seeders\DemoDataSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Client\Factory;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;

uses(RefreshDatabase::class);

beforeEach(function () {
    config(['app.demo_data_allowed' => true]);
    Storage::fake('public');
    Http::preventStrayRequests();
    $file = UploadedFile::fake()->image('demo.jpg', 2, 2);
    $body = file_get_contents($file->getRealPath());
    $images = json_decode(file_get_contents(database_path('seeders/demo/images.json')), true, flags: JSON_THROW_ON_ERROR);
    $responses = [];
    foreach ($images as $group) {
        foreach ($group as $image) {
            $responses[$image['url']] = Http::response($body, 200, ['Content-Type' => 'image/jpeg']);
        }
    }
    Http::fake($responses);
});

test('demo compare-at repair is scoped, dry-run by default and idempotent', function () {
    $catalog = require database_path('seeders/demo/catalog.php');
    $entry = $catalog['stores'][0];
    $owner = User::factory()->create(['email' => 'merchant1@shbkny.demo']);
    $store = Store::create(['user_id' => $owner->id, 'slug' => $entry['slug'], 'name' => $entry['name']]);
    $product = $store->products()->create(['name' => $entry['products'][0][0], 'slug' => $entry['slug'].'-1', 'price_minor' => 10000, 'price_prev_minor' => 12000]);
    $variant = $product->variants()->create(['attributes' => ['size' => 'M'], 'price_minor' => 10000]);
    $different = $product->variants()->create(['attributes' => ['size' => 'L'], 'price_minor' => 11000]);
    $existing = $product->variants()->create(['attributes' => ['size' => 'S'], 'price_minor' => 10000, 'price_prev_minor' => 13000]);
    $other = $store->products()->create(['name' => 'Other', 'slug' => 'other', 'price_minor' => 10000, 'price_prev_minor' => 12000]);
    $unrelated = $other->variants()->create(['attributes' => [], 'price_minor' => 10000]);

    $this->artisan('shbkny:repair-demo-compare-at')->expectsOutputToContain('matched: 1; updated: 0; mode: dry-run')->assertSuccessful();
    expect($variant->fresh()->price_prev_minor)->toBeNull();
    $this->artisan('shbkny:repair-demo-compare-at', ['--apply' => true])->expectsOutputToContain('matched: 1; updated: 1')->assertSuccessful();
    expect($variant->fresh()->price_prev_minor)->toBe(12000)
        ->and($different->fresh()->price_prev_minor)->toBeNull()
        ->and($existing->fresh()->price_prev_minor)->toBe(13000)
        ->and($unrelated->fresh()->price_prev_minor)->toBeNull();
    $this->artisan('shbkny:repair-demo-compare-at', ['--apply' => true])->expectsOutputToContain('matched: 0; updated: 0')->assertSuccessful();
});

test('DemoDataSeeder refuses to run without the explicit config flag', function () {
    config(['app.demo_data_allowed' => false]);

    expect(fn () => $this->seed(DemoDataSeeder::class))->toThrow(RuntimeException::class, 'app.demo_data_allowed');
    expect(User::count())->toBe(0)->and(Store::count())->toBe(0);
    Http::assertNothingSent();
});

test('DemoDataSeeder refuses an occupied products table including soft deleted products', function () {
    $user = User::create(['name' => 'مستخدم', 'email' => 'existing@example.com', 'password' => DemoDataSeeder::PASSWORD]);
    $store = Store::create(['user_id' => $user->id, 'name' => 'متجر موجود', 'slug' => 'existing-store']);
    $product = $store->products()->create(['name' => 'موجود', 'slug' => 'existing', 'price_minor' => 1000]);
    $product->delete();
    expect(fn () => $this->seed(DemoDataSeeder::class))->toThrow(RuntimeException::class, 'empty products');
    Http::assertNothingSent();
});

test('DemoDataSeeder creates a complete Kuwait marketplace through commerce actions', function () {
    $before = now();
    $mailer = config('mail.default');
    $this->seed(DemoDataSeeder::class);

    expect(Carbon::hasTestNow())->toBeFalse()
        ->and(config('mail.default'))->toBe($mailer)
        ->and(Store::where('status', 'active')->count())->toBe(6)
        ->and(Product::where('status', 'active')->count())->toBeGreaterThanOrEqual(50)
        ->and(Product::whereDoesntHave('images')->count())->toBe(0)
        ->and(Order::count())->toBeGreaterThanOrEqual(30)
        ->and(Product::where('stock', '<', 0)->count())->toBe(0)
        ->and(ProductVariant::where('stock', '<', 0)->count())->toBe(0)
        ->and(Order::whereDoesntHave('statusHistory')->count())->toBe(0)
        ->and(User::where('email', 'admin@shbkny.com')->firstOrFail()->hasRole('super_admin'))->toBeTrue()
        ->and(User::count())->toBe(27)
        ->and(User::whereNull('email_verified_at')->count())->toBe(0)
        ->and(Banner::whereNull('store_id')->where('is_active', true)->count())->toBe(4)
        ->and(Banner::whereNotNull('store_id')->whereNotNull('image_desktop_path')->count())->toBe(6)
        ->and(Store::whereNull('logo_path')->orWhereNull('cover_path')->count())->toBe(0)
        ->and(StoreFollower::count())->toBe(50)
        ->and(PromoStrip::where('is_active', true)->count())->toBe(3)
        ->and(Money::decimals())->toBe(3);

    foreach (Category::all() as $category) {
        expect($category->slug)->toMatch('/^[a-z0-9\-]+$/i');
    }
    foreach (User::all() as $user) {
        expect($user->phone)->toMatch('/^965[569][0-9]{7}$/');
        expect(Hash::check(DemoDataSeeder::PASSWORD, $user->password))->toBeTrue();
    }
    foreach (Product::with('images', 'variants')->get() as $product) {
        expect($product->brand_id)->not->toBeNull();
        foreach ($product->images as $image) {
            Storage::disk('public')->assertExists($image->path);
            expect(getimagesizefromstring(Storage::disk('public')->get($image->path)))->not->toBeFalse();
        }
        // Only non-cancelled units remain consumed; cancellation must restore both layers.
        $sold = OrderItem::where('product_id', $product->id)->whereHas('subOrder', fn ($query) => $query->where('status', '!=', 'cancelled'))->sum('quantity');
        expect($product->sold_count)->toBe((int) $sold);
        $initialStock = $product->variants->isEmpty()
            ? (str_ends_with($product->slug, '-10') ? 3 : 35)
            : ($product->variants->count() - 1) * 12 + 2;
        expect($product->stock)->toBe($initialStock - $sold);
        foreach ($product->variants as $index => $variant) {
            if ($variant->price_minor === $product->price_minor) {
                expect($variant->pricePrev())->toBe($product->pricePrev());
            } else {
                expect($variant->pricePrev())->toBeNull();
            }
            $consumed = DB::table('order_items')->join('sub_orders', 'sub_orders.id', '=', 'order_items.sub_order_id')
                ->where('product_variant_id', $variant->id)->where('sub_orders.status', '!=', 'cancelled')->sum('quantity');
            expect($variant->stock)->toBe(($index === $product->variants->count() - 1 ? 2 : 12) - $consumed);
        }
    }
    foreach (Order::with('items', 'subOrders.items', 'statusHistory')->get() as $order) {
        expect($order->currency)->toBe('KWD');
        expect($order->total_minor)->toBe($order->items->sum('line_total_minor') + $order->shipping_fee_minor - $order->discount_minor);
        expect($order->total_minor)->toBe($order->subOrders->sum('total_minor'));
        foreach ($order->subOrders as $subOrder) {
            expect($subOrder->total_minor)->toBe($subOrder->items->sum('line_total_minor') + $subOrder->shipping_fee_minor - $subOrder->discount_minor);
            expect($subOrder->statusHistory()->exists())->toBeTrue();
        }
        expect($order->created_at->gte($before->copy()->subDays(60)))->toBeTrue();
        foreach ($order->statusHistory as $history) {
            expect($history->created_at->gte($order->created_at))->toBeTrue();
            expect($history->created_at->lte(now()))->toBeTrue();
            if (in_array($history->to_status->value, ['completed', 'cancelled', 'disputed'], true)) {
                expect($history->actor_id)->toBe($order->user_id);
            }
        }
    }
    expect(Order::where('status', 'cancelled')->count())->toBe(3)
        ->and(Order::where('status', 'disputed')->count())->toBe(1)
        ->and(Order::where('status', 'completed')->count())->toBe(18)
        ->and(Order::has('subOrders', '>', 1)->count())->toBeGreaterThan(0);
    foreach (app(HomeService::class)->getSections() as $section) {
        expect($section['items'])->not->toBeEmpty();
    }
    // Every URL is fetched once, even when reused for a category or another product.
    $urls = Http::recorded()->map(fn ($pair) => $pair[0]->url());
    expect($urls->count())->toBe($urls->unique()->count());

    $this->postJson('/api/v1/auth/login', [
        'identifier' => 'customer1@shbkny.demo', 'password' => DemoDataSeeder::PASSWORD,
    ])->assertOk()->assertJsonPath('data.user.id', User::where('email', 'customer1@shbkny.demo')->firstOrFail()->id);

    expect(fn () => $this->seed(DemoDataSeeder::class))->toThrow(RuntimeException::class, 'empty products');
});

test('DemoDataSeeder logs failed image downloads and continues with orders', function () {
    Http::swap(new Factory);
    Http::preventStrayRequests();
    Http::fake(['*' => Http::response('unavailable', 404)]);
    Log::spy();
    $this->seed(DemoDataSeeder::class);

    expect(Product::count())->toBe(60)->and(Order::count())->toBe(35)
        ->and(OrderStatusHistory::count())->toBeGreaterThan(35)
        ->and(Carbon::hasTestNow())->toBeFalse();
    Log::shouldHaveReceived('warning')->withArgs(fn ($message, $context) => $message === 'Demo image download failed' && isset($context['url'], $context['error']));
});

test('DemoDataSeeder resets the clock and mailer when an action fails', function () {
    $mailer = config('mail.default');
    $temporaryFiles = glob(sys_get_temp_dir().'/shbkny-demo-*');
    $this->app->bind(CreateProductAction::class, function () {
        throw new RuntimeException('Demo action failure');
    });

    expect(fn () => $this->seed(DemoDataSeeder::class))->toThrow(RuntimeException::class, 'Demo action failure');
    expect(Carbon::hasTestNow())->toBeFalse()
        ->and(config('mail.default'))->toBe($mailer)
        ->and(glob(sys_get_temp_dir().'/shbkny-demo-*'))->toBe($temporaryFiles);
});
