<?php

use App\Domain\Finance\Services\LedgerService;
use App\Domain\Users\Models\UserAddress;
use App\Models\LedgerEntry;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\OrderStatusHistory;
use App\Models\Payment;
use App\Models\Product;
use App\Models\StockHold;
use App\Models\Store;
use App\Models\SubOrder;
use App\Models\User;
use App\Support\Commerce\LedgerAccount;
use App\Support\Commerce\LedgerEntryType;
use App\Support\Commerce\Money;
use App\Support\Commerce\OrderStatus;
use App\Support\Commerce\PaymentState;
use App\Support\Commerce\PaymentStatus;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Testing\TestResponse;

uses(RefreshDatabase::class);

/**
 * S3 — بوابة الدفع الوهمية + حجز المخزون + webhooks + المحفظة.
 *
 * - بطاقة: تحصيل فوري عبر البوابة داخل ترانزاكشن إنشاء الطلب → الفرع paid
 *   + تسوية الدفتر (عمولة المنصة + حصّة المتجر) + إغلاق الحجز `paid`.
 * - فشل المحاكاة (simulate_payment_failure): الفرع يُلغى + المخزون يُعاد +
 *   الحجز `failed` + الطلب ملغي + 402 للعميل.
 * - محفظة: فحص الرصيد قبل التحصيل — العجز = رَجيع كامل (لا طلب/لا حجز/المخزون سليم).
 * - انتهاء مهلة الحجز: `payments:release-expired` يلغي الفرع المعلق ويعيد المخزون.
 * - Webhook: توقيع HMAC إلزامي (فشل آمن بلا سر)، معالجة succeeded، idempotency.
 */
function paymentUser(): User
{
    return User::factory()->create();
}

function paymentAddress(User $user): UserAddress
{
    return $user->addresses()->create([
        'label' => 'home',
        'name' => $user->name,
        'phone' => '1000000000',
        'address_line1' => 'شارع التسليم',
        'city' => 'مدينة الدفع',
        'country' => 'EG',
        'is_default' => true,
    ]);
}

/**
 * @return array{0: User, 1: Store}
 */
function paymentMerchantWithStore(string $name): array
{
    $merchant = User::factory()->create();
    $store = Store::create([
        'user_id' => $merchant->id,
        'name' => $name,
        'slug' => str_replace(' ', '-', $name).'-'.uniqid(),
        'status' => 'active',
    ]);

    return [$merchant, $store];
}

function paymentProduct(Store $store, float $price, int $stock = 10): Product
{
    return $store->products()->create([
        'name' => 'بضاعة دفع',
        'slug' => 'pay-goods-'.uniqid(),
        'price_minor' => Money::toMinor($price),
        'stock' => $stock,
        'status' => 'active',
    ]);
}

function paymentAddToCart(User $user, Product $product, int $qty = 1): void
{
    test()->actingAs($user)->postJson('/api/v1/account/cart/items', ['product_id' => $product->id, 'quantity' => $qty])
        ->assertStatus(201);
}

/**
 * طلب فرعي معلق (pending) + سلعته — لتجربة webhooks/الانتهاء خارج الشراء.
 *
 * @return array{0: Order, 1: SubOrder}
 */
function paymentPendingFixture(Product $product, string $method = 'card'): array
{
    $customer = User::factory()->create();
    $store = $product->store;

    $order = Order::create([
        'user_id' => $customer->id,
        'order_number' => 'PAY-'.uniqid(),
        'status' => OrderStatus::PendingPayment->value,
        'payment_status' => PaymentStatus::Unpaid->value,
        'payment_method' => $method,
        'shipping_address' => [],
    ]);

    $subtotal = (int) $product->price_minor;

    $sub = SubOrder::create([
        'order_id' => $order->id,
        'store_id' => $store->id,
        'status' => OrderStatus::PendingPayment->value,
        'payment_status' => PaymentStatus::Unpaid->value,
        'subtotal_minor' => $subtotal,
        'shipping_fee_minor' => 0,
        'discount_minor' => 0,
        'total_minor' => $subtotal,
        'currency' => Money::code(),
    ]);

    OrderItem::create([
        'order_id' => $order->id,
        'sub_order_id' => $sub->id,
        'store_id' => $store->id,
        'product_id' => $product->id,
        'product_name' => $product->name,
        'unit_price_minor' => $product->price_minor,
        'quantity' => 1,
        'line_total_minor' => $subtotal,
        'currency' => Money::code(),
    ]);

    return [$order, $sub];
}

/**
 * POST خام بجسم JSON محكوم — ضروري حتى يساوي توقيع HMAC الـ raw body الفعلي.
 *
 * @param  array<string, mixed>  $data
 */
function paymentWebhook(string $gateway, array $data, string $signature, ?string $secret = null): TestResponse
{
    $body = json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

    $server = [
        'CONTENT_TYPE' => 'application/json',
        'HTTP_X_GATEWAY_SIGNATURE' => $signature,
    ];

    if ($secret !== null) {
        config(['payments.webhook_secret' => $secret]);
    } else {
        config(['payments.webhook_secret' => '']);
    }

    return test()->call('POST', '/api/v1/payments/webhooks/'.$gateway, [], [], [], $server, $body);
}

/* =========================================================================
 * 1) بطاقة: نجاح الدفع الفوري + تسوية الدفتر
 * ======================================================================= */

test('card payment settles instantly inside place-order: sub is paid, ledger settled, hold closed paid, stock kept', function () {
    $user = paymentUser();
    $address = paymentAddress($user);
    [, $store] = paymentMerchantWithStore('متجر البطاقة');
    $product = paymentProduct($store, 100, stock: 10);

    paymentAddToCart($user, $product, 2);

    $res = test()->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'card',
    ], ['Idempotency-Key' => 'pay-card-'.uniqid()])->assertStatus(201)
        ->assertJsonPath('data.payment_method', 'card')
        ->assertJsonPath('data.sub_orders.0.status', OrderStatus::Paid->value)
        ->assertJsonPath('data.sub_orders.0.payment_status', 'paid');

    $order = Order::find($res->json('data.id'));
    $sub = $order->subOrders()->withoutGlobalScopes()->first()->fresh();

    // الفرع مدفوع + الطابع الزمني
    expect($sub->status)->toBe(OrderStatus::Paid)
        ->and($sub->paid_at)->not->toBeNull();

    // المخزون بقي مخصومًا (لم يٌعاد) + عُدّ مبيعًا
    expect($product->fresh()->stock)->toBe(8)
        ->and($product->fresh()->sold_count)->toBe(2);

    // الحجز أٌغلق «paid»
    $hold = StockHold::query()->where('sub_order_id', $sub->id)->first();
    expect($hold)->not->toBeNull()
        ->and($hold->released_by)->toBe('paid');

    // معاملة البوابة نجحت
    $payment = Payment::query()->where('sub_order_id', $sub->id)->first();
    expect($payment)->not->toBeNull()
        ->and($payment->status)->toBe(PaymentState::Succeeded)
        ->and($payment->gateway)->toBe('simulated')
        ->and($payment->gateway_reference)->toMatch('/^sim_/');

    // تسوية الدفتر: عمولة المنصة + حصّة المتجر (10% افتراضي على 200)
    expect(LedgerEntry::where('sub_order_id', $sub->id)->count())->toBe(2)
        ->and(LedgerService::balance(LedgerAccount::Store, $store))->toBe(Money::toMinor(180));
    expect((int) LedgerEntry::where('account', 'platform')->sum('amount_minor'))->toBe(Money::toMinor(20));
});

/* =========================================================================
 * 2) فشل الدفع (محاكاة) — إلغاء الفرع + إعادة المخزون + 402
 * ======================================================================= */

test('simulated payment failure cancels the sub, restores stock, records failed payment and returns 402', function () {
    $user = paymentUser();
    $address = paymentAddress($user);
    [, $store] = paymentMerchantWithStore('متجر الفشل');
    $product = paymentProduct($store, 100, stock: 10);

    paymentAddToCart($user, $product, 2);

    test()->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'card',
        'simulate_payment_failure' => true,
    ], ['Idempotency-Key' => 'pay-fail-'.uniqid()])->assertStatus(402)
        ->assertJsonPath('errors.0.code', 'payment_failed');

    $order = Order::query()->first();
    $sub = $order->subOrders()->withoutGlobalScopes()->first()->fresh();

    // الفرع أُلغي + الطابع الزمني + الطلب الأب ملغي
    expect($sub->status)->toBe(OrderStatus::Cancelled)
        ->and($sub->payment_failed_at)->not->toBeNull()
        ->and($order->fresh()->status)->toBe(OrderStatus::Cancelled);

    // المخزون أٌعيد بالكامل (آلة الحالات: +stock و -sold_count)
    expect($product->fresh()->stock)->toBe(10)
        ->and($product->fresh()->sold_count)->toBe(0);

    // الحجز أٌغلق «failed»
    $hold = StockHold::query()->where('sub_order_id', $sub->id)->first();
    expect($hold)->not->toBeNull()
        ->and($hold->released_by)->toBe('failed');

    // معاملة البوابة فشلت
    $payment = Payment::query()->where('sub_order_id', $sub->id)->first();
    expect($payment)->not->toBeNull()
        ->and($payment->status)->toBe(PaymentState::Failed)
        ->and($payment->failure_reason)->not->toBeEmpty();
});

/* =========================================================================
 * 3) محفظة: عجز الرصيد = رَجيع كامل (لا طلب ولا حجز ولا خصم)
 * ======================================================================= */

test('wallet with insufficient balance rolls back the entire order cleanly', function () {
    $user = paymentUser();
    $address = paymentAddress($user);
    [, $store] = paymentMerchantWithStore('متجر المحفظة');
    $product = paymentProduct($store, 100, stock: 10);

    paymentAddToCart($user, $product, 1);

    test()->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'wallet',
    ], ['Idempotency-Key' => 'pay-wallet-fail-'.uniqid()])->assertStatus(402)
        ->assertJsonPath('errors.0.code', 'payment_failed');

    expect(Order::query()->count())->toBe(0)
        ->and(SubOrder::query()->count())->toBe(0)
        ->and(StockHold::query()->count())->toBe(0)
        ->and(Payment::query()->count())->toBe(0)
        ->and(LedgerEntry::query()->count())->toBe(0)
        ->and($product->fresh()->stock)->toBe(10)
        ->and($product->fresh()->sold_count)->toBe(0);

    // سلة المستخدم بقيت كما هي (الرجوع الكامل أعاد كل شيء)
    expect($user->fresh()->cart()->first())->not->toBeNull()
        ->and($user->fresh()->cart()->first()->items()->count())->toBe(1);
});

/* =========================================================================
 * 4) محفظة: نجاح الدفع يوقّع قيد order_paid ويُدفع الفرع
 * ======================================================================= */

test('wallet with sufficient balance debits the ledger and pays the sub', function () {
    $user = paymentUser();
    $address = paymentAddress($user);
    [, $store] = paymentMerchantWithStore('متجر محفظة ناجحة');
    $product = paymentProduct($store, 100, stock: 10);

    // إيداع 200 في المحفظة
    LedgerService::record(
        LedgerAccount::Customer,
        $user,
        LedgerEntryType::TopUp,
        Money::toMinor(200),
        'test:topup:'.uniqid(),
    );

    paymentAddToCart($user, $product, 1); // 100

    $res = test()->actingAs($user)->postJson('/api/v1/account/orders', [
        'address_id' => $address->id,
        'payment_method' => 'wallet',
    ], ['Idempotency-Key' => 'pay-wallet-ok-'.uniqid()])->assertStatus(201)
        ->assertJsonPath('data.sub_orders.0.status', OrderStatus::Paid->value)
        ->assertJsonPath('data.payment_method', 'wallet');

    $order = Order::find($res->json('data.id'));
    $sub = $order->subOrders()->withoutGlobalScopes()->first()->fresh();

    // قيد خصم المحفظة (سالب order_paid بمفتاح idempotent لكل فرع)
    $walletEntry = LedgerEntry::query()
        ->where('accountable_type', (new User)->getMorphClass())
        ->where('accountable_id', $user->id)
        ->where('type', LedgerEntryType::OrderPaid->value)
        ->first();

    expect($walletEntry)->not->toBeNull()
        ->and($walletEntry->amount_minor)->toBe(-Money::toMinor(100))
        ->and(LedgerService::balance(LedgerAccount::Customer, $user))->toBe(Money::toMinor(100));

    // معاملة توثيقية gateway = wallet (دفع داخلي بلا تحصيل خارجي)
    $payment = Payment::query()->where('sub_order_id', $sub->id)->first();
    expect($payment->gateway)->toBe('wallet')
        ->and($payment->status->value)->toBe(PaymentState::Succeeded->value);

    // الحجز أٌغلق «paid» + تسوية المتجر سارت
    $hold = StockHold::query()->where('sub_order_id', $sub->id)->first();
    expect($hold->released_by)->toBe('paid');
    expect(LedgerService::balance(LedgerAccount::Store, $store))->toBe(Money::toMinor(90));
});

/* =========================================================================
 * 5) انتهاء مهلة الحجز: إلغاء الفرع المعلق + إعادة المخزون
 * ======================================================================= */

test('expired hold command cancels the pending sub and restores its stock', function () {
    [, $store] = paymentMerchantWithStore('متجر انتهت مهلته');
    $product = paymentProduct($store, 100, stock: 10);
    $product->update(['stock' => 9]); // خصم مسبق يحاكي لحظة الإنشاء

    [$order, $sub] = paymentPendingFixture($product, 'card');

    // حجز حيّ منتهي
    StockHold::query()->create([
        'sub_order_id' => $sub->id,
        'order_item_id' => $sub->items()->first()->id,
        'product_id' => $product->id,
        'product_variant_id' => null,
        'quantity' => 1,
        'expires_at' => now()->subMinute(),
    ]);

    $this->artisan('payments:release-expired')->assertSuccessful();

    $sub = $sub->fresh();

    expect($sub->status)->toBe(OrderStatus::Cancelled);
    expect(OrderStatusHistory::where('sub_order_id', $sub->id)->where('to_status', OrderStatus::Cancelled->value)->count())->toBe(1);

    $hold = StockHold::query()->where('sub_order_id', $sub->id)->first();
    expect($hold->released_by)->toBe('expired');

    // المخزون أٌعيد مرة واحدة (9 + 1)
    expect($product->fresh()->stock)->toBe(10);
});

/* =========================================================================
 * 6) Webhook: التوقيع HMAC — فشل آمن + رفض التواقيع المٌزيَّفة
 * ======================================================================= */

test('webhook without a configured secret is always rejected (fail-closed)', function () {
    [, $store] = paymentMerchantWithStore('متجر web secret');
    $product = paymentProduct($store, 100);
    [$order, $sub] = paymentPendingFixture($product, 'card');

    $body = ['events' => [['type' => 'succeeded', 'payment_public_id' => 'px_unknown']]];

    paymentWebhook('simulated', $body, hash_hmac('sha256', 'ignored', 'whatever-secret'))->assertStatus(401);

    expect($sub->fresh()->status)->toBe(OrderStatus::PendingPayment);
});

test('webhook signed with the wrong secret is rejected', function () {
    [, $store] = paymentMerchantWithStore('متجر web fake');
    $product = paymentProduct($store, 100);
    [$order, $sub] = paymentPendingFixture($product, 'card');

    $body = ['events' => [['type' => 'succeeded', 'payment_public_id' => 'px_unknown']]];
    $raw = json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

    paymentWebhook('simulated', $body, hash_hmac('sha256', $raw, 'wrong-secret'), 'real-secret-123')
        ->assertStatus(401)
        ->assertJsonPath('errors.0.code', 'signature_invalid');

    expect($sub->fresh()->status)->toBe(OrderStatus::PendingPayment);
});

test('webhook with a valid signature settles a pending payment', function () {
    $secret = 'secret-abc';
    [, $store] = paymentMerchantWithStore('متجر web ok');
    $product = paymentProduct($store, 100);
    [$order, $sub] = paymentPendingFixture($product, 'card');

    // معاملة pending (بوابة خارجية توثّقت)
    $payment = Payment::query()->create([
        'user_id' => $order->user_id,
        'order_id' => $order->id,
        'sub_order_id' => $sub->id,
        'gateway' => 'simulated',
        'status' => PaymentState::Pending->value,
        'amount_minor' => (int) $sub->total_minor,
        'currency' => Money::code(),
        'pending_since' => now(),
    ]);

    $body = ['events' => [['type' => 'succeeded', 'payment_public_id' => $payment->public_id]]];
    $raw = json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

    paymentWebhook('simulated', $body, hash_hmac('sha256', $raw, $secret), $secret)
        ->assertStatus(200)
        ->assertJsonPath('data.processed', 1);

    expect($payment->fresh()->status)->toBe(PaymentState::Succeeded)
        ->and($sub->fresh()->status)->toBe(OrderStatus::Paid)
        ->and($sub->fresh()->paid_at)->not->toBeNull();

    // التسوية تحرّكت
    expect(LedgerService::balance(LedgerAccount::Store, $store))->toBe(Money::toMinor(90));
});

test('replayed webhook event on a terminal payment is idempotent', function () {
    $secret = 'secret-idem';
    [, $store] = paymentMerchantWithStore('متجر web idem');
    $product = paymentProduct($store, 100);
    [$order, $sub] = paymentPendingFixture($product, 'card');

    $payment = Payment::query()->create([
        'user_id' => $order->user_id,
        'order_id' => $order->id,
        'sub_order_id' => $sub->id,
        'gateway' => 'simulated',
        'status' => PaymentState::Pending->value,
        'amount_minor' => (int) $sub->total_minor,
        'currency' => Money::code(),
        'pending_since' => now(),
    ]);

    $body = ['events' => [['type' => 'succeeded', 'payment_public_id' => $payment->public_id]]];
    $raw = json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    $sig = hash_hmac('sha256', $raw, $secret);

    paymentWebhook('simulated', $body, $sig, $secret)->assertStatus(200)
        ->assertJsonPath('data.processed', 1);

    // إعادة نفس الحدث: الفرع أصبح paid — لا يٌعاد تسويته
    paymentWebhook('simulated', $body, $sig, $secret)->assertStatus(200)
        ->assertJsonPath('data.processed', 0);

    // القيدان (platform + store) مرة واحدة فقط
    expect(LedgerEntry::where('sub_order_id', $sub->id)->count())->toBe(2);
});
