<?php

namespace Database\Seeders;

use App\Models\Influencer;
use App\Models\Store;
use App\Support\Commerce\LedgerAccount;
use App\Support\Commerce\LedgerEntryType;
use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

/**
 * سيدر البيانات المالية — يكمل لوحة البيانات على طلبات `BULK-` التي أنشأها
 * BulkDataSeeder، إذ لا تملك هذه الطلبات فواتير ولا قيود دفتر ولا سجل حالات:
 *
 * - فواتير (invoices) لكل طلب فرعي مدفوع بأرقام متسلسلة
 *   (`INV-YYYY-000001…`) مع ترحيل `document_sequences`.
 * - إشعارات دائن (credit_notes) لمرتجعات الحالة `completed`.
 * - قيود الدفتر الموحّد (ledger_entries): تسوية كل طلب فرعي مدفوع
 *   (عمولة المنصة + حصّة المتجر)، عكس التسوية للمرتجعات المكتملة،
 *   اعتماد عمولات المسوقين، وقيود السحب/رفض السحب.
 * - سجل تغيّر حالة الطلبات (order_status_history) بسلسلة منطقية لكل طلب.
 * - كوبونات (coupons) بأنواعها الثلاثة ونطاقها (عام/متجر/فئة/منتج/شخصي).
 * - نقرات روابط المسوقين (tracking_clicks)، ومتابعات متاجر
 *   (store_followers)، وعناوات للعملاء بلا عنوان.
 *
 * **يعمل فوق BulkDataSeeder** — يمتنع إن لم توجد طلبات BULK-، وإعادة
 * التشغيل آمنة: يمتنع إذا وجدت قيود بعلامة `bulk:` في الدفتر.
 *
 * التشغيل: DEMO_DATA_ALLOWED=true php artisan db:seed --class=FinanceDataSeeder
 */
final class FinanceDataSeeder extends Seeder
{
    /** عمولة المنصة الافتراضية بـ bps عند غياب صف store_platform_commissions. */
    private const int DEFAULT_COMMISSION_BPS = 1000;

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
        // ── 0) الحراسة: بيئة تجريب + وجود طلبات BULK- + عدم التكرار ──
        if (! config('app.demo_data_allowed')) {
            throw new \RuntimeException(
                'السيدر المالي يعمل فقط في بيئة تجريب — فعّل DEMO_DATA_ALLOWED=true في .env أولًا.'
            );
        }

        $bulkOrderIds = DB::table('orders')->where('order_number', 'like', 'BULK-%')->pluck('id');
        if ($bulkOrderIds->isEmpty()) {
            $this->command?->info('⏭️  لا توجد طلبات BULK- — شغّل BulkDataSeeder أولًا.');

            return;
        }

        if (DB::table('ledger_entries')->where('idempotency_key', 'like', 'bulk:%')->exists()) {
            $this->command?->info('⏭️  تم تشغيل السيدر المالي من قبل (قيود bulk:) — لا شيء للتبذير.');

            return;
        }

        $now = Carbon::now();
        $year = (int) $now->format('Y');
        $adminId = (int) (DB::table('users')->where('email', 'admin@shbkny.com')->value('id') ?? 1);

        $bulkSubRows = DB::table('sub_orders')
            ->whereIn('order_id', $bulkOrderIds)
            ->orderBy('id')
            ->get(['id', 'order_id', 'store_id', 'status', 'payment_status', 'paid_at',
                'currency', 'subtotal_minor', 'shipping_fee_minor', 'discount_minor', 'total_minor', 'created_at']);
        $paidSubRows = $bulkSubRows->where('payment_status', 'paid')->values();

        $stores = Store::query()->get(['id', 'name', 'slug', 'commercial_registration']);

        // عمولة المنصة لكل متجر (غياب الصف → الافتراضي).
        $storePlatformBps = DB::table('store_platform_commissions')
            ->pluck('percent_bps', 'store_id')->all();

        // تهيئة ترقيم المستندات إن غاب (بيئة تجريب أحادية — لا سباق).
        DB::table('document_sequences')->insertOrIgnore([
            ['document' => 'invoice', 'year' => $year, 'last_number' => 0, 'created_at' => $now, 'updated_at' => $now],
            ['document' => 'credit_note', 'year' => $year, 'last_number' => 0, 'created_at' => $now, 'updated_at' => $now],
        ]);

        $this->command?->info('بدء بذر البيانات المالية ('.$paidSubRows->count().' طلبًا فرعيًا مدفوعًا)…');

        $c = new \stdClass; // حاسبة العدّادات عبر الإغلاق
        $c->invoices = 0;
        $c->creditNotes = 0;
        $c->ledger = 0;
        $c->history = 0;
        $c->coupons = 0;
        $c->clicks = 0;
        $c->followers = 0;
        $c->addresses = 0;

        DB::transaction(function () use (
            $bulkOrderIds, $bulkSubRows, $paidSubRows, $stores, $storePlatformBps, $adminId, $now, $year, $c
        ): void {
            // ── 1) الفواتير لكل طلب فرعي مدفوع (ترقيم زمني متسلسل) ──
            $invoiceSeq = (int) DB::table('document_sequences')
                ->where('document', 'invoice')->where('year', $year)->value('last_number');

            $invoiceRows = [];
            $invoiceFlush = function () use (&$invoiceRows): void {
                if (count($invoiceRows) >= 100) {
                    DB::table('invoices')->insert($invoiceRows);
                    $invoiceRows = [];
                }
            };

            foreach ($paidSubRows as $sub) {
                $store = $stores->firstWhere('id', $sub->store_id);
                if ($store === null) {
                    continue;
                }

                $order = DB::table('orders')->where('id', $sub->order_id)
                    ->first(['user_id', 'paid_at', 'coupon_code', 'payment_method', 'shipping_address']);
                if ($order === null) {
                    continue;
                }

                $shipAddr = is_array($order->shipping_address)
                    ? $order->shipping_address
                    : (json_decode((string) $order->shipping_address, true) ?? []);

                $items = DB::table('order_items')
                    ->where('sub_order_id', $sub->id)
                    ->get(['product_id', 'product_name', 'variant_attributes', 'quantity', 'unit_price_minor', 'line_total_minor', 'currency'])
                    ->map(fn ($it) => [
                        'product_id' => (int) $it->product_id,
                        'product_name' => (string) $it->product_name,
                        'variant_attributes' => $it->variant_attributes,
                        'quantity' => (int) $it->quantity,
                        'unit_price_minor' => (int) $it->unit_price_minor,
                        'line_total_minor' => (int) $it->line_total_minor,
                        'currency' => (string) $it->currency,
                    ])->values()->all();

                if ($items === []) {
                    continue; // لا فاتورة لطلب بلا أسطر (يتطابق مع InvoiceService)
                }
                $itemsJson = json_encode($items, JSON_UNESCAPED_UNICODE);

                $invoiceSeq++;
                $issuedAt = $order->paid_at !== null ? Carbon::parse($order->paid_at) : $now;

                $invoiceRows[] = [
                    'number' => sprintf('INV-%d-%06d', $year, $invoiceSeq),
                    'order_id' => (int) $sub->order_id,
                    'sub_order_id' => (int) $sub->id,
                    'store_id' => (int) $sub->store_id,
                    'seller_name' => (string) $store->name,
                    'seller_slug' => (string) $store->slug,
                    'seller_commercial_registration' => $store->commercial_registration,
                    'buyer_name' => $order->user_id !== null
                        ? (string) DB::table('users')->where('id', $order->user_id)->value('name')
                        : null,
                    'buyer_phone' => $shipAddr['phone'] ?? null,
                    'buyer_address' => json_encode($shipAddr, JSON_UNESCAPED_UNICODE),
                    'items' => $itemsJson,
                    'subtotal_minor' => (int) $sub->subtotal_minor,
                    'shipping_fee_minor' => (int) $sub->shipping_fee_minor,
                    'discount_minor' => (int) $sub->discount_minor,
                    'coupon_code' => $order->coupon_code,
                    'total_minor' => (int) $sub->total_minor,
                    'currency' => (string) $sub->currency,
                    'payment_method' => (string) $order->payment_method,
                    'issued_at' => $issuedAt,
                    'created_at' => $issuedAt,
                    'updated_at' => $issuedAt,
                ];

                $c->invoices++;
                $invoiceFlush();
            }

            if (count($invoiceRows) > 0) {
                DB::table('invoices')->insert($invoiceRows);
            }
            DB::table('document_sequences')
                ->where('document', 'invoice')->where('year', $year)
                ->update(['last_number' => $invoiceSeq, 'updated_at' => $now]);

            // ── 2) قيود الدفتر الموحّد ──
            $ledgerRows = [];
            $ledgerFlush = function (array $rows) use (&$ledgerRows): void {
                $ledgerRows = array_merge($ledgerRows, $rows);
                if (count($ledgerRows) >= 300) {
                    DB::table('ledger_entries')->insert($ledgerRows);
                    $ledgerRows = [];
                }
            };
            $ledgerEntry = function (
                string $key, string $account, ?string $aType, ?int $aId,
                string $type, int $amount, string $currency,
                ?int $orderId, ?int $subId, ?int $actor, ?string $note, Carbon $at
            ): array {
                return [
                    'idempotency_key' => $key,
                    'account' => $account,
                    'accountable_type' => $aType,
                    'accountable_id' => $aId,
                    'type' => $type,
                    'amount_minor' => $amount,
                    'currency' => $currency,
                    'order_id' => $orderId,
                    'sub_order_id' => $subId,
                    'created_by' => $actor,
                    'note' => $note,
                    'created_at' => $at,
                ];
            };

            // 2.1) تسوية كل طلب فرعي مدفوع: عمولة المنصة + حصّة المتجر الصافية.
            foreach ($paidSubRows as $sub) {
                $bps = (int) ($storePlatformBps[(int) $sub->store_id] ?? self::DEFAULT_COMMISSION_BPS);
                $platform = (int) round($sub->total_minor * $bps / 10000);
                $merchant = (int) $sub->total_minor - $platform;
                $at = $sub->paid_at !== null ? Carbon::parse($sub->paid_at) : Carbon::parse($sub->created_at);

                $ledgerFlush([
                    $ledgerEntry('bulk:settle:'.$sub->id.':platform', LedgerAccount::Platform->value,
                        null, null, LedgerEntryType::PlatformCommission->value, $platform,
                        (string) $sub->currency, (int) $sub->order_id, (int) $sub->id, null,
                        'عمولة المنصة ('.$bps.' bps) على الطلب الفرعي #'.$sub->id, $at),
                    $ledgerEntry('bulk:settle:'.$sub->id.':merchant', LedgerAccount::Store->value,
                        Store::class, (int) $sub->store_id, LedgerEntryType::MerchantPayout->value, $merchant,
                        (string) $sub->currency, (int) $sub->order_id, (int) $sub->id, null,
                        'حصّة المتجر الصافية — الطلب الفرعي #'.$sub->id, $at),
                ]);
                $c->ledger += 2;
            }

            // 2.2) عكس تسوية المرتجعات المكتملة (استرداد).
            $completedReturns = DB::table('return_requests')
                ->whereIn('order_id', $bulkOrderIds)
                ->where('status', 'completed')
                ->where('refund_amount_minor', '>', 0)
                ->get(['id', 'order_id', 'sub_order_id', 'refund_amount_minor', 'currency', 'resolved_at']);

            foreach ($completedReturns as $rr) {
                $sub = DB::table('sub_orders')
                    ->where('id', $rr->sub_order_id)
                    ->first(['store_id', 'total_minor', 'currency']);
                if ($sub === null) {
                    continue;
                }

                $bps = (int) ($storePlatformBps[(int) $sub->store_id] ?? self::DEFAULT_COMMISSION_BPS);
                $platform = (int) round($sub->total_minor * $bps / 10000);
                $merchant = (int) $sub->total_minor - $platform;
                $at = $rr->resolved_at !== null ? Carbon::parse($rr->resolved_at) : $now;
                $note = 'استرداد — عكس تسوية الطلب الفرعي #'.$rr->sub_order_id;

                $ledgerFlush([
                    $ledgerEntry('bulk:reversal:settle:'.$rr->sub_order_id.':platform', LedgerAccount::Platform->value,
                        null, null, LedgerEntryType::Refund->value, -$platform,
                        (string) $sub->currency, (int) $rr->order_id, (int) $rr->sub_order_id, $adminId, $note, $at),
                    $ledgerEntry('bulk:reversal:settle:'.$rr->sub_order_id.':merchant', LedgerAccount::Store->value,
                        Store::class, (int) $sub->store_id, LedgerEntryType::Refund->value, -$merchant,
                        (string) $sub->currency, (int) $rr->order_id, (int) $rr->sub_order_id, $adminId, $note, $at),
                ]);
                $c->ledger += 2;
            }

            // 2.3) اعتماد عمولات المسوّقين (مع إيراد إيجابي للمنصة يغطّي المصدر).
            $commissions = DB::table('commissions')
                ->whereIn('sub_order_id', $bulkSubRows->pluck('id'))
                ->whereIn('status', ['approved', 'payable', 'paid'])
                ->get(['id', 'influencer_id', 'sub_order_id', 'value_minor', 'created_at']);

            $affCredit = []; // influencer_id => إجمالي ما أُودع محفظته
            foreach ($commissions as $cm) {
                $at = $cm->created_at !== null ? Carbon::parse($cm->created_at) : $now;
                $value = (int) $cm->value_minor;

                $ledgerFlush([
                    $ledgerEntry('bulk:boost:affiliate:'.$cm->id, LedgerAccount::Platform->value,
                        null, null, LedgerEntryType::Adjustment->value, $value, 'KWD',
                        null, (int) $cm->sub_order_id, null,
                        'إيراد تشغيلي يغطّي عمولة مسوّق (تبذير)', $at),
                    $ledgerEntry('bulk:affiliate:'.$cm->influencer_id.':'.$cm->sub_order_id.':credit',
                        LedgerAccount::Influencer->value, Influencer::class, (int) $cm->influencer_id,
                        LedgerEntryType::AffiliateCommission->value, $value, 'KWD',
                        null, (int) $cm->sub_order_id, null,
                        'عمولة مسوّق مُعتمدة (طلب فرعي #'.$cm->sub_order_id.')', $at),
                ]);
                $affCredit[(int) $cm->influencer_id] = ($affCredit[(int) $cm->influencer_id] ?? 0) + $value;
                $c->ledger += 2;
            }

            // 2.4) قيود السحب: حجز سالب، عكس موجب للمرفوض، وإيراد يغطّي أي
            //      سحب معتمد (paid) يتجاوز صافي الحساب حتى لا يظهر رصيد سالب.
            $withdrawals = DB::table('withdrawal_requests')->get([
                'id', 'account', 'accountable_id', 'requested_by', 'amount_minor', 'currency', 'status', 'created_at',
            ]);

            $storePaidOut = [];
            $affPaidOut = [];
            foreach ($withdrawals as $w) {
                if ($w->status === 'paid') {
                    if ($w->account === 'influencer') {
                        $affPaidOut[(int) $w->accountable_id] = ($affPaidOut[(int) $w->accountable_id] ?? 0) + (int) $w->amount_minor;
                    } else {
                        $storePaidOut[(int) $w->accountable_id] = ($storePaidOut[(int) $w->accountable_id] ?? 0) + (int) $w->amount_minor;
                    }
                }
            }

            // صافي ما كسبه كل متجر من التسويات (كل الدفتر — بيئة تجريب).
            $storeGross = DB::table('ledger_entries')
                ->where('account', 'store')
                ->where('accountable_type', Store::class)
                ->where('type', LedgerEntryType::MerchantPayout->value)
                ->groupBy('accountable_id')
                ->selectRaw('accountable_id, SUM(amount_minor) as gross')
                ->get()
                ->pluck('gross', 'accountable_id')->all();

            $boostRows = [];
            foreach ($storePaidOut as $sid => $paid) {
                $short = $paid - (int) ($storeGross[$sid] ?? 0);
                if ($short > 0) {
                    $boostRows[] = $ledgerEntry('bulk:boost:store_withdrawal:'.$sid, LedgerAccount::Platform->value,
                        null, null, LedgerEntryType::Adjustment->value, $short, 'KWD',
                        null, null, null,
                        'إيراد تشغيلي لضمان رصيد مستحقات متاجر (تبذير)', $now);
                    $c->ledger++;
                }
            }
            foreach ($affPaidOut as $iid => $paid) {
                $short = $paid - (int) ($affCredit[$iid] ?? 0);
                if ($short > 0) {
                    $boostRows[] = $ledgerEntry('bulk:boost:influencer_withdrawal:'.$iid, LedgerAccount::Platform->value,
                        null, null, LedgerEntryType::Adjustment->value, $short, 'KWD',
                        null, null, null,
                        'إيراد تشغيلي لضمان رصيد مسوّقين (تبذير)', $now);
                    $c->ledger++;
                }
            }
            if (count($boostRows) > 0) {
                $ledgerFlush($boostRows);
            }

            $withdrawalRows = [];
            foreach ($withdrawals as $w) {
                $at = Carbon::parse($w->created_at);
                $aType = $w->account === 'influencer' ? Influencer::class : Store::class;
                $aId = (int) $w->accountable_id;

                if ($w->status === 'rejected') {
                    $withdrawalRows[] = $ledgerEntry('bulk:reversal:withdrawal:'.$w->id, $w->account,
                        $aType, $aId, LedgerEntryType::WithdrawalReversed->value,
                        (int) $w->amount_minor, (string) $w->currency, null, null, $adminId,
                        'رفض طلب سحب — إعادة المبلغ للمحفظة', $at);
                } else {
                    $withdrawalRows[] = $ledgerEntry('bulk:withdrawal:'.$w->id, $w->account,
                        $aType, $aId, LedgerEntryType::Withdrawal->value,
                        -(int) $w->amount_minor, (string) $w->currency, null, null,
                        (int) $w->requested_by, 'حجز طلب سحب', $at);
                }
                $c->ledger++;
            }
            $ledgerFlush($withdrawalRows);
            if (count($ledgerRows) > 0) {
                DB::table('ledger_entries')->insert($ledgerRows);
                $ledgerRows = [];
            }

            // ── 3) إشعارات دائن على المرتجعات المكتملة ──
            $cnSeq = (int) DB::table('document_sequences')
                ->where('document', 'credit_note')->where('year', $year)->value('last_number');
            $completedReturns = DB::table('return_requests')
                ->whereIn('order_id', $bulkOrderIds)
                ->where('status', 'completed')
                ->where('refund_amount_minor', '>', 0)
                ->get(['id', 'order_id', 'sub_order_id', 'refund_amount_minor', 'currency', 'resolved_at', 'type']);

            foreach ($completedReturns as $rr) {
                $invoice = DB::table('invoices')
                    ->where('sub_order_id', $rr->sub_order_id)->first(['id']);
                if ($invoice === null) {
                    continue;
                }
                $cnSeq++;
                $at = $rr->resolved_at !== null ? Carbon::parse($rr->resolved_at) : $now;

                DB::table('credit_notes')->insert([
                    'number' => sprintf('CN-%d-%06d', $year, $cnSeq),
                    'invoice_id' => (int) $invoice->id,
                    'sub_order_id' => (int) $rr->sub_order_id,
                    'idempotency_key' => 'bulk:return_'.$rr->id,
                    'amount_minor' => (int) $rr->refund_amount_minor,
                    'currency' => (string) $rr->currency,
                    'reason' => 'مرتجع #'.$rr->id.' ('.$rr->type.')',
                    'issued_at' => $at,
                    'created_by' => $adminId,
                    'created_at' => $at,
                    'updated_at' => $at,
                ]);
                $c->creditNotes++;
            }
            DB::table('document_sequences')
                ->where('document', 'credit_note')->where('year', $year)
                ->update(['last_number' => $cnSeq, 'updated_at' => $now]);
            // ── 4) سجل تغيّر حالة الطلبات (سلسلة منطقية لكل طلب فرعي) ──
            $chains = [
                'pending_payment'    => ['pending_payment'],
                'cancelled'          => ['pending_payment', 'cancelled'],
                'paid'               => ['pending_payment', 'paid'],
                'processing'         => ['pending_payment', 'paid', 'processing'],
                'shipped'            => ['pending_payment', 'paid', 'processing', 'shipped'],
                'delivered'          => ['pending_payment', 'paid', 'processing', 'shipped', 'delivered'],
                'completed'          => ['pending_payment', 'paid', 'processing', 'shipped', 'delivered', 'completed'],
                'partially_refunded' => ['pending_payment', 'paid', 'processing', 'shipped', 'delivered', 'partially_refunded'],
                'disputed'           => ['pending_payment', 'paid', 'processing', 'disputed'],
            ];
            $historyRows = [];
            $historyFlush = function (array $rows) use (&$historyRows): void {
                $historyRows = array_merge($historyRows, $rows);
                if (count($historyRows) >= 300) {
                    DB::table('order_status_history')->insert($historyRows);
                    $historyRows = [];
                }
            };

            foreach ($bulkSubRows as $sub) {
                $historyFlush([]);
                $steps = $chains[$sub->status] ?? ['pending_payment'];
                $base = Carbon::parse($sub->created_at);
                $prev = null;

                foreach ($steps as $i => $st) {
                    $stepAt = $base->copy()->addMinutes((int) ($i + 1) * random_int(20, 180));
                    if ($stepAt->gt($now)) {
                        $stepAt = $now->copy()->subMinutes(random_int(1, 30));
                    }

                    $historyRows[] = [
                        'order_id' => (int) $sub->order_id,
                        'sub_order_id' => (int) $sub->id,
                        'from_status' => $prev,
                        'to_status' => $st,
                        'actor_type' => null,
                        'actor_id' => null,
                        'note' => null,
                        'created_at' => $stepAt,
                        'updated_at' => $stepAt,
                    ];
                    $prev = $st;
                }
                $c->history += count($steps);
            }
            if (count($historyRows) > 0) {
                DB::table('order_status_history')->insert($historyRows);
            }

            // ── 5) الكوبونات (أنواع وثلاثة نطاقات + شخصي) ──
            $storeIds = $stores->pluck('id')->all();
            $categoryIds = DB::table('categories')->pluck('id')->all();
            $productIds = DB::table('products')->whereNull('deleted_at')->pluck('id')->all();
            $customerIds = DB::table('users')->where('email', 'like', 'customer%@shbkny.demo')->pluck('id')->all();
            $couponWords = ['عروض', 'التخفيض', 'الفرصة', 'هدية', 'توفير', 'التسوق'];

            for ($i = 0; $i < 32; $i++) {
                $scope = $this->weightedPick(['global' => 30, 'store' => 30, 'category' => 12, 'product' => 12, 'personal' => 16]);
                $type = $this->weightedPick(['percentage' => 45, 'fixed' => 35, 'free_shipping' => 20]);
                $maxUses = random_int(50, 500);

                DB::table('coupons')->insert([
                    'code' => 'BULK'.strtoupper(substr(Str::random(4), 0, 4)).'-'.($i + 1),
                    'type' => $type,
                    'value_bps' => $type === 'percentage' ? random_int(500, 2500) : null, // 5%–25%
                    'value_minor' => $type === 'fixed' ? random_int(100, 2000) : null,    // 0.100–2.000
                    'min_subtotal_minor' => random_int(1, 5) * 500,                       // 0.500–2.500
                    'max_uses' => $maxUses,
                    'uses_per_user' => random_int(1, 3),
                    'used_count' => (int) floor(random_int(0, 100) / 100 * $maxUses),
                    'store_id' => $scope === 'store' && $storeIds !== [] ? $storeIds[array_rand($storeIds)] : null,
                    'category_id' => $scope === 'category' && $categoryIds !== [] ? $categoryIds[array_rand($categoryIds)] : null,
                    'product_id' => $scope === 'product' && $productIds !== [] ? $productIds[array_rand($productIds)] : null,
                    'user_id' => $scope === 'personal' && $customerIds !== [] ? $customerIds[array_rand($customerIds)] : null,
                    'starts_at' => $now->copy()->subDays(random_int(5, 20))->startOfDay(),
                    'ends_at' => $now->copy()->addDays(random_int(10, 60))->endOfDay(),
                    'description' => 'كوبون '.$couponWords[$i % count($couponWords)].' من العروض المُولّدة.',
                    'is_active' => random_int(1, 100) <= 85 ? 1 : 0,
                    'created_at' => $now->copy()->subDays(random_int(5, 20)),
                    'updated_at' => $now,
                ]);
                $c->coupons++;
            }

            // ── 6) نقرات روابط المسوّقين ──
            $linkIds = DB::table('tracking_links')->pluck('id')->all();
            $uaPool = [
                'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0 Safari/537.36',
                'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15',
                'Mozilla/5.0 (Linux; Android 14; SM-S918B) AppleWebKit/537.36 Chrome/120.0',
            ];
            $refPool = ['https://www.instagram.com/', 'https://www.tiktok.com/', 'https://x.com/', 'https://www.snapchat.com/'];
            $clickRows = [];
            foreach (range(0, random_int(180, 220)) as $_) {
                if ($linkIds === [] || $customerIds === []) {
                    break;
                }
                $at = $now->copy()->subDays(random_int(0, 55))->setTime(random_int(6, 23), random_int(0, 59));
                $clickRows[] = [
                    'tracking_link_id' => $linkIds[array_rand($linkIds)],
                    'session_id' => (string) Str::ulid(),
                    'user_id' => random_int(1, 100) <= 60 ? $customerIds[array_rand($customerIds)] : null,
                    'ip_address' => random_int(41, 200) . '.' . random_int(0, 255) . '.' . random_int(0, 255) . '.' . random_int(2, 254),
                    'user_agent' => $uaPool[array_rand($uaPool)],
                    'referer' => $refPool[array_rand($refPool)],
                    'created_at' => $at,
                    'updated_at' => $at,
                ];
                $c->clicks++;
            }
            if (count($clickRows) > 0) {
                DB::table('tracking_clicks')->insert($clickRows);
            }

            // ── 7) متابعات متاجر جديدة (من دون تكرار الأزواج) ──
            $existingPairs = DB::table('store_followers')
                ->get(['user_id', 'store_id'])
                ->map(fn ($f) => $f->user_id.'-'.$f->store_id)
                ->all();
            $followerRows = [];
            foreach ($customerIds as $uid) {
                $targets = random_int(1, 3);
                $tried = 0;
                for ($k = 0; $k < $targets && $tried < 6 && $storeIds !== []; $k++) {
                    $tried++;
                    $sid = $storeIds[array_rand($storeIds)];
                    $pair = $uid.'-'.$sid;
                    if (in_array($pair, $existingPairs, true)) {
                        continue;
                    }
                    $existingPairs[] = $pair;
                    $followerRows[] = [
                        'user_id' => (int) $uid,
                        'store_id' => (int) $sid,
                        'created_at' => $now->copy()->subDays(random_int(0, 50)),
                    ];
                    $c->followers++;
                }
            }
            if (count($followerRows) > 0) {
                DB::table('store_followers')->insert($followerRows);
            }

            // ── 8) عناوين للمستخدمين بلا عنوان ──
            $usersNoAddr = DB::table('users')
                ->whereNotIn('id', DB::table('user_addresses')->select('user_id'))
                ->pluck('id')->all();
            $areas = ['السالمية', 'حولي', 'الفروانية', 'الجابرية', 'الفحيحيل', 'صباح السالم'];
            foreach ($usersNoAddr as $uid) {
                DB::table('user_addresses')->insert([
                    'user_id' => (int) $uid,
                    'label' => 'home',
                    'name' => (string) DB::table('users')->where('id', $uid)->value('name'),
                    'phone' => '+965'.random_int(50000000, 99999999),
                    'address_line1' => 'قطعة '.random_int(1, 60).', شارع '.random_int(1, 40),
                    'address_line2' => null,
                    'city' => $areas[array_rand($areas)],
                    'region' => 'الكويت',
                    'country' => 'KW',
                    'postal_code' => null,
                    'latitude' => null,
                    'longitude' => null,
                    'is_default' => 1,
                    'created_at' => $now->copy()->subDays(random_int(0, 50)),
                    'updated_at' => $now,
                ]);
                $c->addresses++;
            }
        });

        // ── الخلاصة ──
        $this->command?->info('──────────────────────────────────────────────');
        $this->command?->info('✅ اكتمل بذر البيانات المالية:');
        $this->command?->info('   الفواتير:         '.$c->invoices);
        $this->command?->info('   إشعارات دائن:     '.$c->creditNotes);
        $this->command?->info('   قيود الدفتر:      '.$c->ledger);
        $this->command?->info('   سجل الحالات:     '.$c->history);
        $this->command?->info('   الكوبونات:       '.$c->coupons);
        $this->command?->info('   نقرات المسوّقين: '.$c->clicks);
        $this->command?->info('   متابعات جديدة:    '.$c->followers);
        $this->command?->info('   عناوين جديدة:    '.$c->addresses);
        $this->command?->info('⚠️  إعادة التشغيل آمنة — يمتنع تلقائيًا عند وجود قيود bulk: في الدفتر.');
    }
}