<?php

namespace Database\Seeders;

use App\Domain\Admin\Actions\AdminUpdateUserAction;
use App\Domain\Cart\Services\CartService;
use App\Domain\Catalog\Services\CategoryStorage;
use App\Domain\Checkout\Actions\PlaceOrderAction;
use App\Domain\Content\Services\BannerStorage;
use App\Domain\Finance\Services\LedgerService;
use App\Domain\Identity\Actions\RegisterUserAction;
use App\Domain\Identity\Actions\VerifyOtpAction;
use App\Domain\Products\Actions\CreateProductAction;
use App\Domain\Products\Actions\PublishProductAction;
use App\Domain\Stores\Actions\CreateStoreAction;
use App\Domain\Stores\Actions\UpdateStoreStatusAction;
use App\Domain\Stores\Services\StoreStorage;
use App\Domain\Users\Services\ConsentService;
use App\Models\Banner;
use App\Models\Brand;
use App\Models\Category;
use App\Models\HomeSection;
use App\Models\Order;
use App\Models\Product;
use App\Models\PromoStrip;
use App\Models\Store;
use App\Models\StoreFollower;
use App\Models\User;
use App\Support\Audit\AuditService;
use App\Support\Commerce\Money;
use App\Support\Commerce\OrderStatus;
use App\Support\Commerce\OrderStatusMachine;
use App\Support\Commerce\PaymentStatus;
use App\Support\Commerce\StoreStatus;
use Illuminate\Database\Seeder;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use RuntimeException;
use Throwable;

final class DemoDataSeeder extends Seeder
{
    public const string PASSWORD = 'Shbkny@2026';

    private array $downloads = [];

    private array $temporaryFiles = [];

    private array $images = [];

    private int $imagesStored = 0;

    private int $imagesFailed = 0;

    public function run(): void
    {
        if (! config('app.demo_data_allowed')) {
            throw new RuntimeException('Demo data requires app.demo_data_allowed=true.');
        }

        if (DB::table('products')->exists()) {
            throw new RuntimeException('Demo data requires an empty products table.');
        }

        $this->call([RolePermissionSeeder::class, CurrencySeeder::class, HomeSectionSeeder::class]);
        Cache::forget('money.default.code');
        Cache::forget('money.default.decimals');

        $catalog = require __DIR__.'/demo/catalog.php';
        $this->images = json_decode(file_get_contents(__DIR__.'/demo/images.json'), true, flags: JSON_THROW_ON_ERROR);
        $this->downloads = $this->temporaryFiles = [];
        $this->imagesStored = $this->imagesFailed = 0;
        $today = Carbon::now();
        $mailer = config('mail.default');

        try {
            // Registration still runs its consent/role/hash/OTP logic, without sending demo mail.
            config(['mail.default' => 'array']);
            Carbon::setTestNow($today->copy()->subDays(60));
            $admin = $this->createUser($catalog['admin_name'], 'admin@shbkny.com', 0);
            app(AdminUpdateUserAction::class)->run($admin, ['roles' => ['admin']]);
            $customers = [];
            foreach ($catalog['customers'] as $index => $name) {
                $customer = $this->createUser($name, 'customer'.($index + 1).'@shbkny.demo', $index + 7);
                $address = $customer->addresses()->create([
                    ...$catalog['address'], 'name' => $name, 'phone' => $customer->phone,
                    'region' => $catalog['areas'][$index % 6],
                ]);
                AuditService::log('user.address.create', $address, [], $address->toArray(), 'users');
                $customers[] = $customer;
            }

            $products = $stores = [];
            foreach ($catalog['stores'] as $index => $entry) {
                $merchant = $this->createUser($catalog['merchants'][$index], 'merchant'.($index + 1).'@shbkny.demo', $index + 1);
                $root = $this->createCategory($entry['category'], $entry['slug'], null, $entry['products'][0][1], $index);
                $categories = [];
                foreach (array_unique(array_column($entry['products'], 1)) as $group) {
                    $categories[$group] = $this->createCategory($catalog['groups'][$group][0], $entry['slug'].'-'.$group, $root->id, $group);
                }

                $store = app(CreateStoreAction::class)->run($merchant, [
                    'name' => $entry['name'], 'slug' => $entry['slug'], 'description' => $entry['description'],
                    'full_description' => $entry['description'], 'country' => 'KW', 'region' => $catalog['areas'][$index],
                    'contact_email' => $merchant->email, 'contact_phone' => $merchant->phone,
                    'shipping_policy' => $catalog['shipping_policy'],
                    'logo_path' => $this->storeImage(StoreStorage::class, ...$entry['logo']),
                    'cover_path' => $this->storeImage(StoreStorage::class, ...$entry['cover']),
                ], [$root->id, ...array_map(fn (Category $category) => $category->id, $categories)]);
                app(UpdateStoreStatusAction::class)->run($store, StoreStatus::Active);
                $stores[] = $store;

                // The store page's own banner slot, as MerchantBannerController creates it.
                $storeBanner = Banner::create([
                    'store_id' => $store->id, 'name_ar' => $entry['name'], 'link' => '/stores/'.$entry['slug'],
                    'image_desktop_path' => $this->storeImage(BannerStorage::class, ...$entry['banner']),
                    'is_active' => true, 'sort_order' => 0,
                ]);
                AuditService::log('merchant.banners.create', $storeBanner, [], $storeBanner->toArray(), 'content');

                $brands = [];
                foreach ($entry['brand'] === null ? array_unique(array_column($entry['products'], 4)) : [$entry['brand']] as $brandIndex => $name) {
                    // No brand logos: a stock photo must not stand in for a real (or invented) brand mark.
                    $brand = Brand::create([
                        'name' => $name, 'slug' => $entry['slug'].'-brand-'.$brandIndex,
                        'category_id' => $root->id, 'logo_path' => null, 'is_active' => true,
                    ]);
                    AuditService::log('admin.brand.create', $brand, [], $brand->toArray());
                    $brands[$name] = $brand->id;
                }

                foreach ($entry['products'] as $productIndex => $row) {
                    [$name, $group, $price, $imageIndexes] = $row;
                    $pricePrev = $productIndex % 3 === 0 ? Money::toMajor(Money::toMinor($price) + Money::toMinor($catalog['compare_at_extra'])) : null;
                    $variants = array_map(fn (array $variant) => [
                        ...$variant, 'price_prev' => Money::toMinor($variant['price']) === Money::toMinor($price) ? $pricePrev : null,
                    ], $this->variants($group, $price, $catalog['variants']));
                    $files = [];
                    foreach ($imageIndexes as $imageIndex) {
                        if ($file = $this->download($this->images[$group][$imageIndex]['url'])) {
                            $files[] = $file;
                        }
                    }
                    $product = app(CreateProductAction::class)->run($store, [
                        'name' => $name, 'slug' => $entry['slug'].'-'.($productIndex + 1),
                        'short_description' => $catalog['groups'][$group][1],
                        'full_description' => $catalog['groups'][$group][1],
                        'price' => $price,
                        'price_prev' => $pricePrev,
                        'stock' => $variants === [] ? ($productIndex === 9 ? 3 : 35) : array_sum(array_column($variants, 'stock')),
                        'stock_alert' => 5, 'category_id' => $categories[$group]->id,
                        'brand_id' => $brands[$row[4] ?? $entry['brand']] ?? null,
                        'shipping_info' => ['description' => $catalog['shipping_policy']],
                    ], $variants, $files, categoryIds: [$root->id, $categories[$group]->id]);
                    $this->imagesStored += count($files);
                    app(PublishProductAction::class)->run($product);
                    $products[] = $product;
                }
            }

            foreach ($customers as $index => $customer) {
                foreach ($catalog['follows_per_customer'] as $offset) {
                    if ($offset === 4 && $index % 2 === 1) {
                        continue; // every other customer follows a third store
                    }
                    StoreFollower::create(['user_id' => $customer->id, 'store_id' => $stores[($index + $offset) % count($stores)]->id]);
                }
            }

            $this->seedOrders($customers, $products, $catalog, $today);
            Carbon::setTestNow();
            $this->seedHome($catalog);
            // تقييمات تجريبية للمنتجات حتى تظهر إحصائيات التقييم في الواجهة.
            $this->call(ProductReviewSeeder::class);
            // وسائل تواصل وسياسات وشارة توثيق لعرض أقسام صفحة المتجر.
            $this->call(StoreProfileSeeder::class);
            $statuses = Order::query()->selectRaw('status, count(*) as aggregate')->groupBy('status')->get()
                ->map(fn (Order $order) => $order->status->value.': '.$order->aggregate)->implode(', ');
            $this->command?->info('Demo data: 27 users, 6 stores, '.count($products).' products; images stored: '.$this->imagesStored.', failed downloads: '.$this->imagesFailed.'; orders: '.$statuses);
        } finally {
            Carbon::setTestNow();
            config(['mail.default' => $mailer]);
            foreach ($this->temporaryFiles as $path) {
                if (is_file($path)) {
                    unlink($path);
                }
            }
            $this->downloads = $this->temporaryFiles = [];
        }
    }

    private function createUser(string $name, string $email, int $index): User
    {
        $consents = app(ConsentService::class)->activeMandatory()->map(fn ($page) => [
            'policy_key' => $page->key, 'policy_version' => (string) $page->version, 'consent_type' => 'agreement',
        ])->all();
        app(RegisterUserAction::class)->run([
            'name' => $name, 'email' => $email, 'phone' => '965'.(50012345 + $index),
            'password' => self::PASSWORD, 'locale' => 'ar', 'currency' => 'kwd', 'consents' => $consents,
        ]);
        // Read the actual issued OTP from the in-memory mail transport in every environment.
        $message = Mail::mailer('array')->getSymfonyTransport()->messages()->last()->getOriginalMessage();
        if (! preg_match('/\b[0-9]{'.(int) config('identity.otp.length').'}\b/u', $message->getTextBody(), $matches)) {
            throw new RuntimeException('Could not read the demo registration OTP.');
        }

        return app(VerifyOtpAction::class)->run('register', $email, $matches[0])['user'];
    }

    private function createCategory(string $name, string $slug, ?int $parentId, string $group, int $order = 0): Category
    {
        $category = Category::create([
            'name' => $name, 'slug' => str_replace('_', '-', $slug), 'parent_id' => $parentId, 'is_active' => true,
            'sort_order' => $order, 'image_path' => $this->storeImage(CategoryStorage::class, $group, 0),
        ]);
        AuditService::log('admin.category.create', $category, [], $category->toArray());

        return $category;
    }

    private function variants(string $group, string $price, array $options): array
    {
        $attributes = [];
        if (str_starts_with($group, 'men_') || $group === 'women_abaya') {
            foreach ($options['clothing_sizes'] as $size) {
                foreach ($options['colors'] as $color) {
                    $attributes[] = ['attributes' => ['size' => $size, 'color' => $color], 'price' => $price];
                }
            }
        } elseif ($group === 'women_hijab') {
            foreach ($options['colors'] as $color) {
                $attributes[] = ['attributes' => ['color' => $color], 'price' => $price];
            }
        } elseif (str_starts_with($group, 'shoe_')) {
            foreach ($options[$group === 'shoe_sandal_women' ? 'women_shoes' : 'men_shoes'] as $size) {
                $attributes[] = ['attributes' => ['size' => $size], 'price' => $price];
            }
        } elseif ($group === 'perfume' || in_array($group, ['phone_iphone', 'phone_samsung', 'phone_android'], true)) {
            foreach ($options[$group === 'perfume' ? 'perfume' : 'storage'] as $value => $extra) {
                $attributes[] = [
                    'attributes' => [$group === 'perfume' ? 'volume' : 'storage' => $value],
                    'price' => Money::toMajor(Money::toMinor($price) + Money::toMinor($extra)),
                ];
            }
        }

        return array_map(fn (array $variant, int $index) => [
            ...$variant, 'stock' => $index === count($attributes) - 1 ? 2 : 12, 'stock_alert' => 3,
        ], $attributes, array_keys($attributes));
    }

    private function seedOrders(array $customers, array $products, array $catalog, Carbon $today): void
    {
        foreach ($catalog['orders'] as $index => [$daysAgo, $status]) {
            $placedAt = $today->copy()->subDays($daysAgo);
            Carbon::setTestNow($placedAt);
            $customer = $customers[$index % count($customers)];
            $selected = [$products[($index * 7) % count($products)]];
            if ($index % 5 === 0) {
                $selected[] = $products[(($index * 7) + 10) % count($products)];
            }
            foreach ($selected as $product) {
                $product = $product->fresh();
                $variant = $product->variants()->where('is_active', true)->where('stock', '>', 0)->first();
                app(CartService::class)->add($customer, $product, 1, $variant?->id);
            }
            // Idempotency-Key is enforced by HTTP middleware, not an argument to this Action.
            // The empty-products guard makes this console operation deliberately single-use.
            //
            // S3: الطلبات النموذجية COD — يُحصَّل الدفع عند التسليم (لا بوابة
            // محاكاة في البذر)، ويُدفع الفرع يدويًا عند الخطوة Paid (آلة الحالات
            // تربط COD بالتحصيل عند Delivered/Completed، فتخطيها هنا مقصود
            // لضبط التاريخ).
            $order = app(PlaceOrderAction::class)->execute($customer, [
                'address_id' => $customer->addresses()->firstOrFail()->id,
                'payment_method' => 'cod', 'notes' => $catalog['order_note'],
            ])->order;
            AuditService::log('order.placed', $order, [], [
                'order_number' => $order->order_number, 'total_minor' => (int) $order->total_minor,
            ], 'checkout');

            $target = OrderStatus::from($status);
            $steps = $target === OrderStatus::Cancelled ? [OrderStatus::Cancelled] : [
                OrderStatus::Paid, OrderStatus::Processing, OrderStatus::Shipped, OrderStatus::Delivered,
                $target === OrderStatus::Disputed ? OrderStatus::Disputed : OrderStatus::Completed,
            ];
            if ($target === OrderStatus::PendingPayment) {
                continue;
            }
            foreach ($steps as $stepIndex => $status) {
                Carbon::setTestNow($placedAt->copy()->addHours(($stepIndex + 1) * 12));
                DB::transaction(function () use ($order, $status, $customer, $catalog): void {
                    foreach ($order->subOrders()->get() as $subOrder) {
                        if ($status === OrderStatus::Paid) {
                            /* دفع يدوي (نموذجي): payment_status فقط — التسوية تُقفل عبر مفتاح الفرع. */
                            /* دفع يدوي (نموذجي): فرعان (status + payment_status) —
                               التسوية تٌقفل بعدها يدويًا بمفتاح الفرع. */
                            $subOrder->forceFill([
                                'status' => OrderStatus::Paid,
                                'payment_status' => PaymentStatus::Paid,
                                'paid_at' => now(),
                            ])->save();

                            /* التسوية idempotent عبر مفتاح الفرع — تتكرر بأمان. */
                            LedgerService::settleSubOrder($subOrder, $customer);

                            continue;
                        }

                        $actor = in_array($status, [OrderStatus::Completed, OrderStatus::Cancelled, OrderStatus::Disputed], true)
                            ? $customer : $subOrder->store->owner;
                        OrderStatusMachine::transition($subOrder, $status, $catalog['transition_notes'][$status->value], $actor);
                    }
                });
                if ($status === $target) {
                    break;
                }
            }
        }
    }

    private function seedHome(array $catalog): void
    {
        foreach ($catalog['banners'] as $index => $entry) {
            $image = $entry['image'];
            unset($entry['image']);
            $banner = Banner::create([
                ...$entry, 'image_desktop_path' => $this->storeImage(BannerStorage::class, ...$image),
                'is_active' => true, 'sort_order' => $index,
            ]);
            AuditService::log('admin.home_banners.create', $banner, [], $banner->toArray(), 'admin');
        }
        foreach ($catalog['promo_strips'] as $index => $entry) {
            $strip = PromoStrip::create([...$entry, 'store_id' => null, 'is_active' => true, 'sort_order' => $index]);
            AuditService::log('admin.home_promo_strips.create', $strip, [], $strip->toArray(), 'admin');
        }
        foreach (HomeSection::all() as $section) {
            if ($section->type->value === 'features') {
                continue; // HomeSectionSeeder already supplies custom feature content.
            }
            [$type, $entities] = match ($section->type->value) {
                'categories' => ['category', Category::whereNull('parent_id')->orderBy('sort_order')->get()],
                'featured_stores' => ['store', Store::orderBy('id')->get()],
                'offers' => ['product', Product::where('discount_percent', '>', 0)->limit(12)->get()],
                'best_sellers', 'popular_products' => ['product', Product::orderByDesc('sold_count')->limit(12)->get()],
                'new_products' => ['product', Product::latest('id')->limit(12)->get()],
                default => ['product', Product::orderBy('id')->get()->filter(fn (Product $product, int $index) => $index % 5 === 0)->take(12)],
            };
            $section->items()->delete();
            foreach ($entities->values() as $index => $entity) {
                $section->items()->create(['type' => $type, 'entity_id' => $entity->id, 'order' => $index, 'content' => null]);
            }
            AuditService::log('admin.home_sections.update', $section, [], $section->load('items')->toArray(), 'admin');
        }
    }

    private function storeImage(string $storage, string $group, int $index): ?string
    {
        $file = $this->download($this->images[$group][$index]['url']);
        if ($file === null) {
            return null;
        }
        $path = app($storage)->store($file);
        $this->imagesStored++;

        return $path;
    }

    private function download(string $url): ?UploadedFile
    {
        if (! array_key_exists($url, $this->downloads)) {
            $this->downloads[$url] = null;
            try {
                $response = Http::timeout(30)->retry(3, 200)->get($url)->throw();
                $body = $response->body();
                if (@getimagesizefromstring($body) === false) {
                    throw new RuntimeException('Downloaded content is not an image.');
                }
                $path = $this->temporaryFile();
                if (file_put_contents($path, $body) === false) {
                    throw new RuntimeException('Could not write temporary image.');
                }
                $this->downloads[$url] = $path;
            } catch (Throwable $exception) {
                $this->imagesFailed++;
                Log::warning('Demo image download failed', ['url' => $url, 'error' => $exception->getMessage()]);
            }
        }
        $path = $this->downloads[$url];

        return $path === null ? null : new UploadedFile($path, 'demo.jpg', 'image/jpeg', null, true);
    }

    private function temporaryFile(): string
    {
        $path = tempnam(sys_get_temp_dir(), 'shbkny-demo-');
        if ($path === false) {
            throw new RuntimeException('Could not create temporary image.');
        }
        $this->temporaryFiles[] = $path;

        return $path;
    }
}
