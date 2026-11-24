<?php

namespace Database\Seeders;

use App\Models\Commission;
use App\Models\Influencer;
use App\Models\Order;
use App\Models\Store;
use App\Models\SubOrder;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

/**
 * سيدر بيانات كبيرة — يملأ المنصة بحجم واقعي من الطلبات والتحاليل والعمولات
 * حتى تظهر لوحات الإحصائيات (إحصائيات المتجر + إحصائيات المنصة) ممتلئة:
 * بطاقات، رسم خطي يومي، دونات مصادر الزيارات، قمع سلوك العملاء، الدول،
 * جداول المسوقين والمنتجات.
 *
 * **يعمل فوق البيانات الموجودة** (DemoDataSeeder/InfluencerDemoSeeder) —
 * يستخرج المتاجر النشطة والمنتجات والعُرفاء من قاعدة البيانات ولا يضيف
 * حسابات جديدة.
 *
 * **idempotent بعلامة مميزة**: جميع الطلبات المُنشأة تحمل رقمًا يبدأ بـ
 * `BULK-`؛ إذا وُجد طلب بهذه العلامة يمتنع السيدر عن التكرار تلقائيًا.
 *
 * التشغيل: DEMO_DATA_ALLOWED=true php artisan db:seed --class=BulkDataSeeder
 */
final class BulkDataSeeder extends Seeder
{
    /** عدد الطلبات الجذرية (كل واحد 1–2 متجر → ~1.3 sub-order في المتوسط). */
    private const int ORDERS = 420;

    /** مدى الانتشار الزمني بالأيام (يبقى جزء في الفترة السابقة → اتجاهات صاعدة). */
    private const int DAYS = 60;

    /** حالات الطلب الفرعي (مفتاح = الحالة، قيمة = وزن الاحتمال) — أغلبها بعد الدفع. */
    private const array ORDER_STATUS_POOL = [
        'delivered' => 25,
        'completed' => 20,
        'processing' => 15,
        'shipped' => 12,
        'paid' => 12,
        'partially_refunded' => 4,
        'pending_payment' => 7,
        'cancelled' => 5,
    ];

    /** أوزان الدول (مفتاح = رمز الدولة، قيمة = وزن الاحتمال). */
    private const array COUNTRIES = [
        'KW' => 55,
        'SA' => 14,
        'AE' => 9,
        'QA' => 6,
        'BH' => 5,
        'OM' => 5,
        'EG' => 4,
        'JO' => 2,
    ];

    private const array CITIES = [
        'KW' => ['مدينة الكويت', 'حولي', 'سلمان بن عمر', 'المباركية', 'السالمية', 'أحمدي'],
        'SA' => ['الرياض', 'جدة', 'الدمام', 'مكة المكرمة', 'المدينة المنورة'],
        'AE' => ['دبي', 'أبوظبي', 'الشارقة', 'عجمان'],
        'QA' => ['الدوحة', 'الوكرة', 'الريان'],
        'BH' => ['المنامة', 'المحرق', 'المعدان'],
        'OM' => ['مسقط', 'صلالة', 'صحار'],
        'EG' => ['القاهرة', 'الجيزة', 'الإسكندرية'],
        'JO' => ['عمّان', 'إربد', 'الزرقاء'],
    ];

    private const array EVENTS = [
        // type => [عدد نِسبي لكل زائر/يوم تقريبي، احتمالات الـ payload]
        'store_view' => [1.15],
        'product_view' => [2.4],
        'add_to_cart' => [0.42],
        'checkout_started' => [0.22],
        'affiliate_click' => [0.06],
        'banner_click' => [0.05],
        'banner_impression' => [0.09],
        'search' => [0.05],
    ];

    private const array SEARCH_QUERIES = [
        'قميص', 'عباية', 'عطر', 'ساعة', 'سكينة', 'حزام', 'عبايات شتوي', 'هدايا',
    ];

    private const array RETURN_REASONS = [
        'المنتج وصل متضررًا',
        'مقاس غير مناسب',
        'لا يطابق الوصف',
        'تأخر التوصيل أكثر من المتوقع',
        'اللون مختلف عن الصورة',
    ];

    /**
     * اختيار مرجّح: `['key' => weight, ...]` → أحد المفاتيح.
     */
    private function weightedPick(array $weights): string
    {
        $total = array_sum(array_map('intval', $weights));
        $roll = random_int(1, $total);
        foreach ($weights as $key => $w) {
            $roll -= (int) $w;
            if ($roll <= 0) {
                return (string) $key;
            }
        }

        return (string) array_key_last($weights);
    }

    public function run(): void
    {
        if (! config('app.demo_data_allowed')) {
            throw new \RuntimeException(
                'سيدر البيانات الكبير يعمل فقط في بيئة تجريب — فعّل DEMO_DATA_ALLOWED=true في .env أولًا.'
            );
        }

        // idempotency: إذا سبق التشغيل فمتاح.
        if (DB::table('orders')->where('order_number', 'like', 'BULK-%')->exists()) {
            $this->command?->info('⏭️  تم تشغيل السيدر من قبل (وجدت طلبات BULK-) — لا شيء للتبذير.');

            return;
        }

        $stores = Store::query()->where('status', 'active')->get(['id', 'name', 'user_id']);
        $products = DB::table('products')
            ->where('status', 'active')
            ->whereNull('deleted_at')
            ->where('price_minor', '>', 0)
            ->get(['id', 'store_id', 'name', 'price_minor']);
        $customers = User::query()->whereNotNull('email')
            ->where('email', 'like', 'customer%@shbkny.demo')
            ->get(['id']);
        $influencers = Influencer::query()->where('status', 'active')->get(['id']);
        $campaignsByStore = DB::table('influencer_campaigns')
            ->where('status', 'active')
            ->get(['store_id', 'commission_type', 'commission_value_minor'])
            ->groupBy('store_id');
        $admin = User::query()->where('email', 'admin@shbkny.com')->first();

        if ($stores->count() < 2 || $products->count() < 5 || $customers->count() < 1) {
            throw new \RuntimeException(
                'السيدر يحتاج بيانات أساس أولًا: شغّل DemoDataSeeder (ويفضّل InfluencerDemoSeeder) قبل BulkDataSeeder.'
            );
        }

        if ($influencers->isEmpty()) {
            $this->command?->warn('لا توجد حسابات مشاهير نشطة → سيتم تخطي العمولات.');
        }

        $this->command?->info('بدء بذر البيانات الكبيرة…');

        // معاملة واحدة: أي فشل → تراجع كامل فلا تُترك بيانات ناقصة.
        DB::transaction(function () use ($stores, $products, $customers, $influencers, $campaignsByStore, $admin): void {
            $now = Carbon::now();
            $start = $now->copy()->subDays(self::DAYS - 1)->startOfDay();
            $range = $start->startOfDay()->copy()->startOfDay()->diffInSeconds($now);

            /** @var array<int, array{sub: SubOrder, order: Order}> $salesRows */
            $salesRows = [];

            // ── 1) الطلبات + الفرعية + البندية ──
            for ($i = 0; $i < self::ORDERS; $i++) {
                // انحياز زمني صاعد حديثًا (ينمو الطلب مع الوقت → اتجاهات صاعدة).
                $age = (int) (pow(random_int(0, 100) / 100, 1.35) * $range);
                $createdAt = $now->copy()->subSeconds($age);
                if ($createdAt->gt($now)) {
                    $createdAt = $now->copy()->subMinutes(random_int(1, 90));
                }

                $customer = $customers[random_int(0, $customers->count() - 1)];
                $country = $this->weightedPick(self::COUNTRIES);
                $cities = self::CITIES[$country] ?? ['—'];
                $status = $this->weightedPick(self::ORDER_STATUS_POOL);
                $paid = $status !== 'pending_payment' && $status !== 'cancelled';

                $order = Order::create([
                    'order_number' => 'BULK-'.str_pad((string) ($i + 1), 5, '0', STR_PAD_LEFT),
                    'user_id' => $customer->id,
                    'status' => $status,
                    'payment_status' => $paid ? 'paid' : 'unpaid',
                    'paid_at' => $paid ? $createdAt->copy()->addMinutes(random_int(1, 60)) : null,
                    'delivered_at' => in_array($status, ['delivered', 'completed'], true)
                        ? $createdAt->copy()->addDays(random_int(1, 4))->addHours(random_int(0, 12))
                        : null,
                    'payment_method' => $this->weightedPick(['cod' => 45, 'card' => 45, 'wallet' => 10]),
                    'currency' => 'KWD',
                    'subtotal_minor' => 0, // يُحسب بعد الفرعية
                    'shipping_fee_minor' => 0,
                    'discount_minor' => 0,
                    'total_minor' => 0,
                    'shipping_address' => [
                        'label' => 'المنزل',
                        'name' => $customer->name ?? 'عميل',
                        'phone' => '+965'.random_int(50000000, 99999999),
                        'address_line1' => 'شارع '.random_int(1, 90).'، '.$cities[random_int(0, count($cities) - 1)],
                        'address_line2' => null,
                        'city' => $cities[random_int(0, count($cities) - 1)],
                        'region' => $country === 'KW' ? 'الكويت' : null,
                        'country' => $country,
                        'postal_code' => null,
                    ],
                    'created_at' => $createdAt,
                    'updated_at' => $createdAt->copy()->addHours(random_int(1, 72)),
                ]);

                // 1 متجر دائمًا، واثنين في بعض الطلبات (تجربة checkout متعددة المتاجر).
                $storeIds = collect([$stores[random_int(0, $stores->count() - 1)]->id]);
                if (random_int(1, 100) <= 25) {
                    $other = $stores[random_int(0, $stores->count() - 1)]->id;
                    if (! $storeIds->contains($other)) {
                        $storeIds->push($other);
                    }
                }

                $orderSubtotal = 0;
                $orderShipping = 0;
                $orderTotal = 0;

                foreach ($storeIds as $storeId) {
                    $store = $stores->firstWhere('id', $storeId);
                    $storeProducts = $products->where('store_id', $storeId);
                    if ($storeProducts->isEmpty()) {
                        continue;
                    }

                    $itemCount = random_int(1, 3);
                    $lines = $storeProducts
                        ->random(min($itemCount, $storeProducts->count()))
                        ->map(function ($p) {
                            $qty = random_int(1, 3);

                            return [
                                'product' => $p,
                                'qty' => $qty,
                                'unit' => (int) $p->price_minor,
                                'line' => (int) $p->price_minor * $qty,
                            ];
                        });

                    $subtotal = $lines->sum('line');
                    $discount = random_int(1, 100) <= 15
                        ? (int) round($subtotal * random_int(5, 20) / 100)
                        : 0;
                    $shipping = random_int(1, 100) <= 80 ? 150 : 0; // 0.150 ك.و.د غالبًا
                    $total = $subtotal + $shipping - $discount;

                    $sub = SubOrder::create([
                        'order_id' => $order->id,
                        'store_id' => $storeId,
                        'status' => $status,
                        'payment_status' => $paid ? 'paid' : 'unpaid',
                        'paid_at' => $paid ? $createdAt->copy()->addMinutes(random_int(1, 60)) : null,
                        'currency' => 'KWD',
                        'subtotal_minor' => $subtotal,
                        'shipping_fee_minor' => $shipping,
                        'discount_minor' => $discount,
                        'total_minor' => max(0, $total),
                        'refunded_minor' => 0,
                        'created_at' => $createdAt,
                        'updated_at' => $createdAt->copy()->addHours(random_int(1, 72)),
                    ]);

                    $createdItemKeys = [];
                    foreach ($lines as $line) {
                        // حماية UNIQUE(order_id, product_id, variant_id=null)
                        $key = $line['product']->id.'-null';
                        if (in_array($key, $createdItemKeys, true)) {
                            continue;
                        }
                        $createdItemKeys[] = $key;

                        DB::table('order_items')->insert([
                            'order_id' => $order->id,
                            'sub_order_id' => $sub->id,
                            'store_id' => $storeId,
                            'product_id' => $line['product']->id,
                            'product_variant_id' => null,
                            'product_name' => $line['product']->name,
                            'variant_attributes' => null,
                            'unit_price_minor' => $line['unit'],
                            'line_total_minor' => $line['line'],
                            'currency' => 'KWD',
                            'quantity' => $line['qty'],
                        ]);
                    }

                    $orderSubtotal += $subtotal;
                    $orderShipping += $shipping;
                    $orderTotal += max(0, $total);

                    if (in_array($status, ['paid', 'processing', 'shipped', 'delivered', 'completed', 'partially_refunded'], true)) {
                        $salesRows[] = ['sub' => $sub, 'order' => $order];
                    }
                }

                Order::query()->whereKey($order->id)->update([
                    'subtotal_minor' => $orderSubtotal,
                    'shipping_fee_minor' => $orderShipping,
                    'discount_minor' => 0,
                    'total_minor' => $orderTotal,
                ]);
            }

            // ── 2) العمولات على الطلبات المدفوعة ──
            $commissionCount = 0;
            if ($influencers->isNotEmpty()) {
                $campaignRows = $campaignsByStore->map(fn ($c) => $c->first());
                $commissionStatuses = ['paid' => 55, 'approved' => 20, 'payable' => 15, 'pending' => 5, 'rejected' => 5];

                foreach ($salesRows as $idx => $row) {
                    // ~65% من الطلبات المدفوعة تمت عبر مسوقين.
                    if (random_int(1, 100) > 65) {
                        continue;
                    }

                    $influencer = $influencers[random_int(0, $influencers->count() - 1)];
                    $campaign = $campaignRows->get($row['sub']->store_id);
                    $type = $campaign?->commission_type ?? 'percentage';
                    $rate = (int) ($campaign?->commission_value_minor ?? 800); // bps

                    $value = $type === 'percentage'
                        ? (int) round($row['sub']->subtotal_minor * $rate / 10000)
                        : min($row['sub']->subtotal_minor, $rate);

                    if ($value < 25) { // 0.025 ك.و.د حد أدنى معقول
                        $value = 25;
                    }

                    Commission::create([
                        'influencer_id' => $influencer->id,
                        'order_id' => $row['order']->id,
                        'sub_order_id' => $row['sub']->id,
                        'influencer_campaign_id' => $campaign?->id ?? null,
                        'status' => $this->weightedPick($commissionStatuses),
                        'type' => $type,
                        'value_minor' => $value,
                        'notes' => null,
                        'created_at' => $row['sub']->created_at,
                        'updated_at' => $row['sub']->created_at,
                    ]);
                    $commissionCount++;
                }
            }

            $ordersCreated = self::ORDERS;

            // ── 3) أحداث التحليلات (أكبر مُملِّئ — تغذي البطاقات والتشكيل والقمع) ──
            $devices = ['android', 'ios', 'web-chrome', 'web-safari', 'web-firefox'];
            $ip = fn () => random_int(41, 200).'.'.random_int(0, 255).'.'.random_int(0, 255).'.'.random_int(2, 254);
            $eventRows = [];
            $eventCount = 0;

            $flushEvents = function () use (&$eventRows): void {
                if (count($eventRows) >= 500) {
                    DB::table('analytics_events')->insert($eventRows);
                    $eventRows = [];
                }
            };

            for ($day = self::DAYS - 1; $day >= 0; $day--) {
                // نمو صاعد للزوار عبر الوقت (أحدث الأيام أكثر حركة).
                $t = (self::DAYS - $day) / self::DAYS;
                $visitorCount = (int) (18 + 40 * pow($t, 1.35)) + random_int(-2, 3);
                $dayStart = $now->copy()->subDays($day)->startOfDay();

                for ($v = 0; $v < $visitorCount; $v++) {
                    $session = (string) Str::ulid();
                    $ipAddr = $ip();
                    $device = $devices[random_int(0, count($devices) - 1)];
                    $userId = random_int(1, 100) <= 55
                        ? $customers[random_int(0, $customers->count() - 1)]->id
                        : null;

                    $at = $dayStart->copy()->addSeconds(random_int(0, 86399));
                    if ($at->gt($now)) {
                        $at = $now->copy()->subSeconds(random_int(0, 86400));
                    }

                    $push = function (string $type, ?array $payload) use (&$eventRows, &$eventCount, $flushEvents, $at, $session, $ipAddr, $device, $userId): void {
                        $eventRows[] = [
                            'user_id' => $userId,
                            'session_id' => $session,
                            'device' => $device,
                            'type' => $type,
                            'payload' => $payload === null ? null : json_encode($payload, JSON_UNESCAPED_UNICODE),
                            'ip' => $ipAddr,
                            'created_at' => $at->copy()->addSeconds(random_int(0, 300)),
                            'updated_at' => $at,
                        ];
                        $eventCount++;
                        $flushEvents();
                    };

                    // زيارة متجر (مع نسبة قادمة من التواصل الاجتماعي → شريحة الدونات).
                    $push('store_view', random_int(1, 100) <= 15 ? ['source' => 'social'] : null);

                    // مشاهدات منتجات (1–4 لكل زائر).
                    for ($pv = 0; $pv < random_int(1, 4); $pv++) {
                        $push('product_view', null);
                    }

                    if (random_int(1, 100) <= 42) {
                        $push('add_to_cart', null);
                    }

                    if (random_int(1, 100) <= 22) {
                        $push('checkout_started', null);
                    }
                }

                // أحداث يومية مستقلة (نقرات مسوقين/إعلانات/بحث).
                for ($n = 0; $n < random_int(1, 4); $n++) {
                    $eventRows[] = $this->standaloneEventRow($dayStart, $now, 'affiliate_click');
                    $eventCount++;
                }
                for ($n = 0; $n < random_int(1, 3); $n++) {
                    $eventRows[] = $this->standaloneEventRow($dayStart, $now, 'banner_click');
                    $eventCount++;
                }
                for ($n = 0; $n < random_int(4, 10); $n++) {
                    $eventRows[] = $this->standaloneEventRow($dayStart, $now, 'banner_impression');
                    $eventCount++;
                }
                for ($n = 0; $n < random_int(1, 3); $n++) {
                    $eventRows[] = $this->standaloneEventRow($dayStart, $now, 'search', [
                        'query' => self::SEARCH_QUERIES[random_int(0, count(self::SEARCH_QUERIES) - 1)],
                    ]);
                    $eventCount++;
                }
                $flushEvents();
            }

            if (count($eventRows) > 0) {
                DB::table('analytics_events')->insert($eventRows);
            }

            // ── 4) طلبات الاسترجاع (~8% من الطلبات المكتملة/المُسلَّمة) ──
            $adminId = $admin?->id;
            $returnStatuses = ['requested' => 40, 'approved' => 25, 'rejected' => 20, 'completed' => 15];
            $returnCount = 0;

            foreach ($salesRows as $row) {
                if (! in_array($row['sub']->status->value, ['delivered', 'completed'], true)) {
                    continue;
                }
                if (random_int(1, 100) > 8) {
                    continue;
                }

                $items = DB::table('order_items')
                    ->where('sub_order_id', $row['sub']->id)
                    ->get(['id', 'product_id', 'quantity', 'unit_price_minor', 'line_total_minor']);
                if ($items->isEmpty()) {
                    continue;
                }

                $first = $items->first();
                $status = $this->weightedPick($returnStatuses);
                $resolved = in_array($status, ['completed', 'rejected'], true);
                $requestAt = $row['sub']->created_at->copy()->addDays(random_int(1, 4));
                if ($requestAt->gt($now)) {
                    $requestAt = $now->copy()->subHours(random_int(1, 72));
                }

                DB::table('return_requests')->insert([
                    'public_id' => (string) Str::ulid(),
                    'order_id' => $row['order']->id,
                    'sub_order_id' => $row['sub']->id,
                    'user_id' => $row['order']->user_id,
                    'type' => 'return',
                    'status' => $status,
                    'reason' => self::RETURN_REASONS[random_int(0, count(self::RETURN_REASONS) - 1)],
                    'items' => json_encode($items->map(fn ($it) => [
                        'order_item_id' => $it->id,
                        'product_id' => $it->product_id,
                        'quantity' => $it->quantity,
                        'unit_price_minor' => $it->unit_price_minor,
                        'line_total_minor' => $it->line_total_minor,
                    ])->values()->all(), JSON_UNESCAPED_UNICODE),
                    'refund_amount_minor' => $status === 'completed' ? (int) $first->line_total_minor : 0,
                    'currency' => 'KWD',
                    'resolved_at' => $resolved ? $requestAt->copy()->addDays(random_int(1, 2)) : null,
                    'resolved_by' => $resolved ? $adminId : null,
                    'resolution_note' => $status === 'rejected' ? 'خارج فترة الاسترجاع' : null,
                    'created_at' => $requestAt,
                    'updated_at' => $resolved ? $requestAt->copy()->addDays(2) : $requestAt,
                ]);

                if ($status === 'completed') {
                    DB::table('sub_orders')
                        ->where('id', $row['sub']->id)
                        ->update(['refunded_minor' => (int) $first->line_total_minor]);
                }

                $returnCount++;
            }

            // ── 5) طلبات السحب (حسابات المتاجر + المسوقين) ──
            $withdrawalStatuses = ['pending' => 30, 'approved' => 20, 'paid' => 35, 'rejected' => 15];
            $withdrawalCount = 0;
            Store::query()
                ->where('status', 'active')
                ->get(['id', 'user_id'])
                ->each(function (Store $store) use (&$withdrawalCount, $adminId, $now, $withdrawalStatuses): void {
                    foreach (range(1, random_int(1, 3)) as $i) {
                        $withdrawalCount++;
                        $createdAt = $now->copy()->subDays(random_int(2, 45))->setTime(random_int(8, 20), random_int(0, 59));
                        $status = $this->weightedPick($withdrawalStatuses);
                        $amount = random_int(50000, 500000); // 50–500 ك.و.د
                        $resolved = $status !== 'pending';

                        DB::table('withdrawal_requests')->insert([
                            'public_id' => (string) Str::ulid(),
                            'account' => 'store',
                            'accountable_type' => Store::class,
                            'accountable_id' => $store->id,
                            'requested_by' => $store->user_id,
                            'amount_minor' => $amount,
                            'currency' => 'KWD',
                            'method' => random_int(1, 100) <= 70 ? 'bank' : 'wallet',
                            'status' => $status,
                            'notes' => null,
                            'approved_by' => $resolved ? $adminId : null,
                            'approved_at' => $resolved ? $createdAt->copy()->addDays(random_int(1, 2)) : null,
                            'paid_at' => $status === 'paid' ? $createdAt->copy()->addDays(random_int(3, 5)) : null,
                            'rejected_at' => $status === 'rejected' ? $createdAt->copy()->addDays(1) : null,
                            'rejection_reason' => $status === 'rejected' ? 'رقم الحساب البنكي غير صحيح' : null,
                            'created_at' => $createdAt,
                            'updated_at' => $createdAt->copy()->addDays(5),
                        ]);
                    }
                });

            $influencers->each(function (Influencer $influencer) use (&$withdrawalCount, $adminId, $now, $withdrawalStatuses): void {
                if ($influencer->user_id === null) {
                    return; // الملف غير مرتبط بحساب مستخدم — لا يمكنه الطلب
                }
                if (random_int(1, 100) > 50) {
                    return;
                }
                $createdAt = $now->copy()->subDays(random_int(5, 50))->setTime(random_int(8, 20), random_int(0, 59));
                $status = $this->weightedPick($withdrawalStatuses);
                $resolved = $status !== 'pending';

                DB::table('withdrawal_requests')->insert([
                    'public_id' => (string) Str::ulid(),
                    'account' => 'influencer',
                    'accountable_type' => Influencer::class,
                    'accountable_id' => $influencer->id,
                    'requested_by' => $influencer->user_id,
                    'amount_minor' => random_int(5000, 40000),
                    'currency' => 'KWD',
                    'method' => 'wallet',
                    'status' => $status,
                    'notes' => null,
                    'approved_by' => $resolved ? $adminId : null,
                    'approved_at' => $resolved ? $createdAt->copy()->addDays(random_int(1, 2)) : null,
                    'paid_at' => $status === 'paid' ? $createdAt->copy()->addDays(random_int(3, 5)) : null,
                    'rejected_at' => $status === 'rejected' ? $createdAt->copy()->addDays(1) : null,
                    'rejection_reason' => $status === 'rejected' ? 'المبلغ أقل من الحد الأدنى للسحب' : null,
                    'created_at' => $createdAt,
                    'updated_at' => $createdAt->copy()->addDays(5),
                ]);
                $withdrawalCount++;
            });

            // ── 6) البلاغات (تغذي /admin/reports) ──
            $reportCategories = ['spam' => 35, 'fraud' => 25, 'abuse' => 15, 'illegal' => 10, 'other' => 15];
            $reportStatuses = ['open' => 35, 'under_review' => 20, 'resolved' => 30, 'dismissed' => 15];
            $reportTexts = [
                'spam' => 'ترويج خارج عن الموضوع وروابط غير مرغوبة في التعليقات.',
                'fraud' => 'اشتباه بانتحال هوية أو طلب دفع خارج المنصة.',
                'abuse' => 'لغة غير مناسبة أو سلوك غير لائق في صفحة المنتج.',
                'illegal' => 'اشتباه أن المنتج مخالف لشروط المنصة أو غير أصلي.',
                'other' => 'المنتج لا يطابق الصور والأوصاف الموضحة.',
            ];
            $reportCount = 0;

            for ($i = 0; $i < 40; $i++) {
                $entityType = $this->weightedPick(['product' => 50, 'store' => 30, 'user' => 20]);
                $entity = match ($entityType) {
                    'product' => $products->random()->id,
                    'store' => $stores->random()->id,
                    default => $customers->random()->id,
                };

                $category = $this->weightedPick($reportCategories);
                $status = $this->weightedPick($reportStatuses);
                $createdAt = $now->copy()->subDays(random_int(0, 45))->setTime(random_int(7, 23), random_int(0, 59));
                $resolved = in_array($status, ['resolved', 'dismissed'], true);
                $reporter = $customers->random();

                // بلاغ المستخدم عن نفسه ليس له معنى — نبدّل المبلَّغ إن اتفق.
                if ($entityType === 'user' && $entity === $reporter->id) {
                    $entity = $customers->get(random_int(1, $customers->count() - 1))->id;
                }

                DB::table('reports')->insert([
                    'user_id' => $reporter->id,
                    'entity_type' => $entityType,
                    'entity_id' => $entity,
                    'category' => $category,
                    'description' => $reportTexts[$category],
                    'status' => $status,
                    'moderation_note' => $status === 'resolved' ? 'تمت المعالجة والتواصل مع المسؤول.' : null,
                    'resolved_by' => $resolved ? $adminId : null,
                    'created_at' => $createdAt,
                    'updated_at' => $resolved ? $createdAt->copy()->addDays(random_int(1, 3)) : $createdAt,
                ]);
                $reportCount++;
            }

            // ── الخلاصة ──
            $subOrdersCreated = (int) DB::table('sub_orders')
                ->join('orders', 'orders.id', '=', 'sub_orders.order_id')
                ->where('orders.order_number', 'like', 'BULK-%')
                ->count();
            $this->command?->info('──────────────────────────────────────────────');
            $this->command?->info('✅ اكتمل بذر البيانات الكبيرة:');
            $this->command?->info('   الطلبات:            '.$ordersCreated.'  (BULK-…)');
            $this->command?->info('   الطلبات الفرعية:   '.$subOrdersCreated);
            $this->command?->info('   أحداث التحليلات:   '.$eventCount);
            $this->command?->info('   العمولات:          '.$commissionCount);
            $this->command?->info('   المرتجعات:         '.$returnCount);
            $this->command?->info('   طلبات السحب:       '.$withdrawalCount);
            $this->command?->info('   البلاغات:          '.$reportCount);
            $this->command?->info('⚠️  أعد التشغيل آمن — السيدر يمتنع تلقائيًا إذا وُجدت طلبات BULK-.');
        });
    }

    /**
     * صف حدث تحليلي مستقل (بدون جلسة زائر محددة) لأحداث النقر/البحث.
     *
     * @return array<string, mixed>
     */
    private function standaloneEventRow(Carbon $dayStart, Carbon $now, string $type, ?array $payload = null): array
    {
        $at = $dayStart->copy()->addSeconds(random_int(0, 86399));
        if ($at->gt($now)) {
            $at = $now->copy()->subSeconds(random_int(0, 86400));
        }

        return [
            'user_id' => null,
            'session_id' => (string) Str::ulid(),
            'device' => ['android', 'ios', 'web-chrome', 'web-safari'][random_int(0, 3)],
            'type' => $type,
            'payload' => $payload === null ? null : json_encode($payload, JSON_UNESCAPED_UNICODE),
            'ip' => random_int(41, 200).'.'.random_int(0, 255).'.'.random_int(0, 255).'.'.random_int(2, 254),
            'created_at' => $at,
            'updated_at' => $at,
        ];
    }
}
