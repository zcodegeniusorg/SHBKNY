<?php

namespace App\Domain\Checkout\Actions;

use App\Domain\Checkout\Data\CheckoutGroup;
use App\Domain\Checkout\Data\CheckoutLine;
use App\Domain\Checkout\Data\PaymentOutcome;
use App\Domain\Checkout\Services\CouponService;
use App\Domain\Loyalty\Services\LoyaltyService;
use App\Domain\Payments\Services\PaymentService;
use App\Domain\Payments\Services\StockHoldService;
use App\Domain\Users\Models\UserAddress;
use App\Domain\Billing\Services\InvoiceService;
use App\Models\Coupon;
use App\Models\CouponUsage;
use App\Models\InfluencerCampaign;
use App\Models\Order;
use App\Models\OrderStatusHistory;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\Store;
use App\Models\SubOrder;
use App\Models\TrackingLink;
use App\Models\User;
use App\Support\Api\ApiException;
use App\Support\Api\ErrorCode;
use App\Support\Commerce\Money;
use App\Support\Commerce\OrderStatus;
use App\Support\Commerce\PaymentMethod;
use App\Support\Commerce\PaymentStatus;
use App\Support\Notifications\NotificationService;
use App\Support\Notifications\NotificationType;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

/**
 * إنشاء الطلب (قسم 36) — Action الحاسم.
 *
 * - ينفَّذ داخل ترانزاكشن واحدة.
 * - أقفال صفوف بترتيب تصاعدي (products ثم variants ثم stores) لمنع Deadlock [2.2.4].
 * - يُعاد التحقق بعد القفل (توفر/مخزون) ثم يخصم المخزون ويزيد المبيعات.
 * - يُنشئ الطلب + طلبات فرعية لكل متجر + السجل الافتتاحي + يُفرّغ السلة.
 */
final class PlaceOrderAction
{
    public function __construct(
        private readonly ValidateCheckoutAction $validate,
        private readonly CalculateTotalsAction $totals,
        private readonly CouponService $coupons,
        private readonly PaymentService $payments,
        private readonly StockHoldService $stockHolds,
    ) {}

    /**
     * مرجع الإسناد للطلب: كوكي التتبع أولاً ثم جسم الطلب.
     *
     * الكوكي هو الموثوق في الإنتاج، لأنه يكتبه الخادم نفسه في
     * `GET /track/{code}` من متصفح الزائر. `tracking_ref` في جسم الطلب
     * fallback للاختبارات وللعمل من خارج المتصفح.
     */
    private function resolveTrackingRef(array $data, Request $request): ?string
    {
        $fromBody = $data['tracking_ref'] ?? null;
        $fromCookie = $request->cookie(config('influencers.attribution.cookie_name'));

        return $fromCookie ?: ($fromBody ?: null);
    }

    /**
     * @param  array{address_id: int, payment_method: string, notes?: ?string, coupon_code?: ?string}  $data
     *
     * S3 — يُرجع `PaymentOutcome` لا `Order`: داخل نفس الترانزاكشن
     * (1) يُفتح حجز مخزون لكل فرع، (2) تُستدعى البوابة، (3) حسب النتيجة
     * يُمسك الفرع/يُلغى (المخزون يُعاد عبر آلة الحالات)، (4) COD بلا معاملة.
     */
    public function execute(User $user, array $data, ?Request $request = null): PaymentOutcome
    {
        $request ??= app(Request::class);

        $ref = $this->resolveTrackingRef($data, $request);

        return DB::transaction(function () use ($user, $data, $ref): PaymentOutcome {
            $cart = $user->cart()->first();

            if ($cart === null || $cart->items()->count() === 0) {
                throw new ApiException(ErrorCode::VALIDATION_ERROR, 'سلة التسوق فارغة.');
            }

            $address = UserAddress::query()->whereKey($data['address_id'])->first();

            if ($address === null || $address->user_id !== $user->id) {
                throw new ApiException(ErrorCode::VALIDATION_ERROR, 'عنوان الشحن غير صحيح.');
            }

            $items = $cart->items()->get();

            $productIds = $items->pluck('product_id')->filter()->all();
            $variantIds = $items->pluck('variant_id')->filter()->all();

            // قفل صفوف بترتيب تصاعدي ثابت [2.2.4] — ثم إعادة التحقق ضد القيم المقفلة.
            $products = Product::query()
                ->whereIn('id', $productIds)
                ->orderBy('id')
                ->lockForUpdate()
                ->get()
                ->keyBy('id');

            $variants = $variantIds === []
                ? collect()
                : ProductVariant::query()
                    ->whereIn('id', $variantIds)
                    ->orderBy('id')
                    ->lockForUpdate()
                    ->get()
                    ->keyBy('id');

            $storeIds = $products->pluck('store_id')->filter()->all();
            $stores = Store::query()
                ->whereIn('id', $storeIds)
                ->orderBy('id')
                ->lockForUpdate()
                ->get()
                ->keyBy('id');

            $groups = $this->validate->buildGroups($items, $products, $variants, $stores);

            if ($groups === []) {
                throw new ApiException(ErrorCode::VALIDATION_ERROR, 'سلة التسوق فارغة.');
            }

            if (($data['payment_method'] ?? null) === PaymentMethod::COD->value) {
                foreach ($groups as $group) {
                    if (! $group['store']->acceptsCod()) {
                        throw new ApiException(
                            ErrorCode::VALIDATION_ERROR,
                            'المتجر «'.$group['store']->name.'» لا يقبل الدفع عند الاستلام. اختر طريقة دفع أخرى.',
                        );
                    }
                }
            }

            // مجموع كل متجر (قبل أي خصم) — أساس حساب الكوبون والتسوية.
            $checkoutGroups = array_map(
                fn (array $group) => $this->totals->apply($group['store'], $group['lines'], $this->totals->shippingFeeFor($group['store'], $group['lines'])),
                $groups,
            );

            $coupon = $this->resolveAppliedCoupon($user, $data, $checkoutGroups);

            if ($coupon !== null) {
                $checkoutGroups = $this->coupons->apply($coupon, $checkoutGroups)['groups'];
            }

            /*
             * S9 — استرداد نقاط الولاء: يُوزَّع الخصم على الطلبات الفرعية قبل إنشائها،
             * حتى يرى الدفتر/الفاتورة المبلغ المحصَّل فعليًا (لا المبلغ قبل الخصم).
             */
            $totalBeforeLoyalty = array_sum(array_map(
                fn (CheckoutGroup $group) => $group->totalMinor,
                $checkoutGroups,
            ));
            $pointsToRedeem = (int) ($data['points_to_redeem'] ?? 0);
            $loyaltyPoints = 0;
            $loyaltyDiscount = 0;

            if ($pointsToRedeem > 0) {
                $redeemed = LoyaltyService::redeem($user, $pointsToRedeem, $totalBeforeLoyalty);
                $loyaltyPoints = $redeemed['points'];
                $loyaltyDiscount = $redeemed['discount'];

                if ($loyaltyDiscount > 0) {
                    $checkoutGroups = $this->applyLoyaltyDiscount($checkoutGroups, $loyaltyDiscount);
                }
            }

            $order = $this->createOrder($user, $address, $data, $checkoutGroups, $ref, $coupon, $loyaltyPoints, $loyaltyDiscount);

            /*
             * S3 — الدفع (card/wallet) يتم داخل هذا الترانزاكشن نفسه:
             * 1) حجز مخزون مؤقت لكل فرع (يثبّت الخصم أثناء «الدفع المعلق»).
             * 2) تحصيل عبر البوابة لكل طلب فرعي.
             * 3) نجاح → الفرع paid (آلة الحالات تُسوّي الدفتر تلقائيًا) + إغلاق الحجز.
             *    فشل → الفرع يُلغى (آلة الحالات تعيد المخزون) + توثيق payment failed.
             * COD بلا معاملة ولا حجز (يُحصَّل عند التسليم).
             */
            if ($order->payment_method !== PaymentMethod::COD) {
                $order->subOrders()->withoutGlobalScopes()->get()
                    ->each(fn (SubOrder $sub) => $this->stockHolds->holdSubOrder($sub));

                $context = ($data['simulate_payment_failure'] ?? false) ? ['simulate_failure' => true] : [];

                $result = $this->payments->payOrder($order, $user, $context);

                /*
                 * فشل الدفع يُلغي الفروع، وآلة الحالات تعيد النقاط المستردة لكل فرع ملغى
                 * (`restoreRedemptionForSubOrder`) — فلا إعادة ثانية هنا.
                 */
                return $result['failed']
                    ? PaymentOutcome::failed($result['order'], (string) ($result['failure'] ?? 'فشل الدفع.'))
                    : PaymentOutcome::ok($result['order']);
            }

            return PaymentOutcome::ok($order);
        });
    }

    /**
     * S2 — الكوبون النهائي المطبَّق: جسم الطلب أولًا ثم كوبون السلة (إن وُجد).
     * يُعاد التحقق بالكامل هنا — داخل الترانزاكشن — من البيانات المقفلة:
     * النطاقات/الحد الأدنى/القيود الزمنية وقيود الاستخدام (بلا اعتماد على
     * طبقة المعاينة السابقة). `null` = بلا كوبون.
     */
    private function resolveAppliedCoupon(User $user, array $data, array $groups): ?Coupon
    {
        $code = $data['coupon_code'] ?? null;

        if (($code === null || trim((string) $code) === '')
            && ($cart = $user->cart()->first()) !== null
            && $cart->coupon_code !== null) {
            $code = $cart->coupon_code;
        }

        if ($code === null || trim((string) $code) === '') {
            return null;
        }

        try {
            /* قفل الصف هنا (لا في المعاينة) — يمنع تجاوز max_uses/uses_per_user بالتوازي. */
            return $this->coupons->validateCode((string) $code, $user, $groups, locked: true);
        } catch (ApiException $e) {
            if ($e->error !== ErrorCode::NOT_FOUND) {
                throw $e;
            }

            // كوبون السلة قديم/محذوف: نبطله ونكمل الطلب بلا خصم (لا نُسقط الطلب).
            $cart = $user->cart()->first();

            if ($cart !== null && $cart->coupon_code !== null && strtoupper($cart->coupon_code) === strtoupper(trim((string) $code))) {
                $cart->update(['coupon_code' => null]);
            }

            return null;
        }
    }

    /**
     * S9 — توزيع خصم النقاط على مجموعة المتاجر بنسبة إجمالي كل فرع،
     * مع إسناد الباقي للفرع الأخير حتى مجموع الخصم دقيق.
     *
     * @param  array<int, CheckoutGroup>  $groups
     * @return array<int, CheckoutGroup>
     */
    private function applyLoyaltyDiscount(array $groups, int $discountMinor): array
    {
        $total = array_sum(array_map(fn (CheckoutGroup $group) => $group->totalMinor, $groups));

        if ($total <= 0 || $groups === []) {
            return $groups;
        }

        $remaining = $discountMinor;
        $lastIndex = array_key_last($groups);
        $result = [];

        foreach ($groups as $index => $group) {
            $share = $index === $lastIndex
                ? $remaining
                : (int) floor($discountMinor * $group->totalMinor / $total);
            $share = max(0, min($share, $group->totalMinor, $remaining));
            $remaining -= $share;

            $result[] = new CheckoutGroup(
                $group->store,
                $group->lines,
                $group->subtotalMinor,
                $group->shippingFeeMinor,
                $group->discountMinor + $share,
                $group->totalMinor - $share,
                $group->currency,
            );
        }

        return $result;
    }

    /**
     * @param  array<int, CheckoutGroup>  $groups  مجموع كل متجر — بالخصم المطوَّب إن وُجد.
     * @param  string|null  $ref  كود رابط التتبع للإسناد، أو `null` بلا إسناد.
     */
    private function createOrder(
        User $user,
        UserAddress $address,
        array $data,
        array $groups,
        ?string $ref = null,
        ?Coupon $coupon = null,
        int $loyaltyPoints = 0,
        int $loyaltyDiscount = 0,
    ): Order {
        $method = PaymentMethod::from($data['payment_method']);

        $order = $user->orders()->create([
            'order_number' => 'SHK-'.Str::random(12),
            'status' => OrderStatus::PendingPayment,
            'payment_status' => PaymentStatus::Unpaid,
            'payment_method' => $method,
            'currency' => Money::code(),
            'subtotal_minor' => 0,
            'shipping_fee_minor' => 0,
            'cod_fee_minor' => 0,
            'discount_minor' => 0,
            'total_minor' => 0,
            'coupon_id' => $coupon?->id,
            'coupon_code' => $coupon?->code,
            'coupon_discount_minor' => 0,
            'discount_breakdown' => null,
            'loyalty_points_redeemed' => $loyaltyPoints,
            'loyalty_discount_minor' => $loyaltyDiscount,
            'shipping_address' => $address->only([
                'label', 'name', 'phone', 'address_line1', 'address_line2',
                'city', 'region', 'country', 'postal_code',
            ]),
            'notes' => $data['notes'] ?? null,
        ]);

        $orderInternalIds = [];
        $breakdown = [];

        foreach ($groups as $calculated) {
            /*
             * رسم COD لكل تاجر: يُضاف بعد الكوبون (فلا يلغيه كوبون الشحن المجاني)
             * ويدخل في shipping_fee_minor والإجمالي حتى تبقى الفواتير والدفاتر متوازنة.
             */
            $codFee = $method === PaymentMethod::COD ? $calculated->store->codFeeMinor() : 0;

            $subOrder = $order->subOrders()->create([
                'store_id' => $calculated->store->id,
                'status' => OrderStatus::PendingPayment,
                'payment_status' => PaymentStatus::Unpaid,
                'currency' => $calculated->currency,
                'subtotal_minor' => $calculated->subtotalMinor,
                'shipping_fee_minor' => $calculated->shippingFeeMinor + $codFee,
                'cod_fee_minor' => $codFee,
                'discount_minor' => $calculated->discountMinor,
                'total_minor' => $calculated->totalMinor + $codFee,
                'notes' => $data['notes'] ?? null,
            ]);

            $subItems = [];

            foreach ($calculated->lines as $line) {
                $this->consumeStock($line);

                $subItems[] = [
                    'order_id' => $order->id,
                    'store_id' => $line->product->store_id,
                    'product_id' => $line->product->id,
                    'product_variant_id' => $line->variant?->id,
                    'product_name' => $line->product->name,
                    'variant_attributes' => $line->variant?->attributes,
                    'unit_price_minor' => $line->unitPriceMinor,
                    'unit_cost_minor' => $line->product->cost_price_minor,
                    'quantity' => $line->quantity,
                    'line_total_minor' => $line->unitPriceMinor * $line->quantity,
                    'currency' => $calculated->currency,
                ];
            }

            $subOrder->items()->createMany($subItems);

            /* COD: الفاتورة تصدر لحظة الطلب (غير مدفوعة) وتتحول لمدفوعة عند استلام الكاش. */
            if ($method === PaymentMethod::COD) {
                InvoiceService::issueForSubOrder($subOrder->refresh());
            }

            OrderStatusHistory::create([
                'order_id' => $order->id,
                'sub_order_id' => $subOrder->id,
                'from_status' => null,
                'to_status' => OrderStatus::PendingPayment->value,
            ]);

            $orderInternalIds[] = $subOrder->id;

            $order->subtotal_minor += $calculated->subtotalMinor;
            $order->shipping_fee_minor += $calculated->shippingFeeMinor + $codFee;
            $order->cod_fee_minor += $codFee;
            $order->discount_minor += $calculated->discountMinor;
            $order->total_minor += $calculated->totalMinor + $codFee;

            $breakdown[] = [
                'sub_order_id' => $subOrder->id,
                'store_id' => $calculated->store->id,
                'store_name' => $calculated->store->name,
                'subtotal_minor' => $calculated->subtotalMinor,
                'shipping_fee_minor' => $calculated->shippingFeeMinor + $codFee,
                'discount_minor' => $calculated->discountMinor,
                'total_minor' => $calculated->totalMinor + $codFee,
            ];

            /*
             * الإسناد: كوكي `shbkny_inf_ref` الذي يكتبه `GET /track/{code}`
             * هو المصدر الموثوق — الطلب المُرسَل من متصفح الزائر نفسه.
             * `tracking_ref` في جسم الطلب fallback للاختبارات/APIs، وهو
             * ما كان relied-upon وحده قبل الربط، فلم تكن أي عمولة تُنتج.
             */
            if ($ref !== null) {
                $link = TrackingLink::where('code', $ref)->first();
                if ($link) {
                    // Check if campaign applies to this store
                    // Just simple logic for now: campaign store == subOrder store
                    $campaign = $link->influencer_campaign_id ? InfluencerCampaign::find($link->influencer_campaign_id) : null;
                    if ($campaign && $campaign->store_id === $subOrder->store_id && $campaign->status === 'active') {
                        $commissionValue = 0;
                        if ($campaign->commission_type === 'percentage') {
                            /*
                             * النسبة مُدخلة ×100 (نقاط أساس): 1000 = 10%. وهو
                             * ما تعرضه الواجهة (`value / 100%`) وما تصفه
                             * حقلها «نسبة×100». القسمة على 100 هنا كانت
                             * تضاعف العمولة 100 ضعف.
                             */
                            $commissionValue = (int) round($subOrder->subtotal_minor * ($campaign->commission_value_minor / 10000));
                        } else {
                            $commissionValue = $campaign->commission_value_minor;
                        }

                        $subOrder->commissions()->create([
                            'influencer_id' => $link->influencer_id,
                            'order_id' => $order->id,
                            'influencer_campaign_id' => $campaign->id,
                            'status' => 'pending',
                            'type' => $campaign->commission_type,
                            'value_minor' => $commissionValue,
                        ]);
                    }
                }
            }
        }

        if ($coupon !== null) {
            $order->coupon_discount_minor = $order->discount_minor;
            $order->discount_breakdown = $breakdown;

            /*
             * قيد الاستخدام داخل نفس الترانزاكشن (append-only). المفتاح
             * الفريد (coupon, order) يضمن عدم تكرار القيد حتى مع إعادة
             * محاولة عبر Idempotency-Key.
             */
            CouponUsage::create([
                'coupon_id' => $coupon->id,
                'user_id' => $user->id,
                'order_id' => $order->id,
                'discount_minor' => $order->discount_minor,
            ]);

            $coupon->increment('used_count');
        }

        $order->forceFill([
            'order_number' => 'SHK-'.str_pad((string) $order->id, 8, '0', STR_PAD_LEFT),
            'subtotal_minor' => $order->subtotal_minor,
            'shipping_fee_minor' => $order->shipping_fee_minor,
            'discount_minor' => $order->discount_minor,
            'total_minor' => $order->total_minor,
        ]);
        $order->save();

        OrderStatusHistory::create([
            'order_id' => $order->id,
            'from_status' => null,
            'to_status' => OrderStatus::PendingPayment->value,
        ]);

        if ($user->cart()->exists()) {
            $user->cart()->delete();
        }

        return $order->fresh()->loadMissing(['subOrders.items', 'items']);
    }

    private function consumeStock(CheckoutLine $line): void
    {
        $product = $line->product;
        $before = (int) $product->stock;

        $product->decrement('stock', $line->quantity);
        $product->increment('sold_count', $line->quantity);
        $product->refresh();

        if ($line->variant !== null) {
            $line->variant->decrement('stock', $line->quantity);
        }

        // Low-stock notification to store owner (fires once when crossing threshold).
        $threshold = 5;
        if ($before > $threshold && (int) $product->stock <= $threshold) {
            $owner = $product->store?->owner;
            if ($owner instanceof User) {
                NotificationService::send(
                    $owner,
                    NotificationType::LOW_STOCK,
                    'مخزون منخفض',
                    'المنتج «'.$product->name.'» وصل إلى '.(int) $product->stock.' وحدة.',
                    ['product_id' => $product->id, 'stock' => (int) $product->stock],
                );
            }
        }
    }
}
