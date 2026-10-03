<?php

namespace App\Domain\Checkout\Actions;

use App\Domain\Checkout\Data\CheckoutLine;
use App\Domain\Users\Models\UserAddress;
use App\Models\InfluencerCampaign;
use App\Models\Order;
use App\Models\OrderStatusHistory;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\Store;
use App\Models\TrackingLink;
use App\Models\User;
use App\Support\Api\ApiException;
use App\Support\Api\ErrorCode;
use App\Support\Commerce\Money;
use App\Support\Commerce\OrderStatus;
use App\Support\Commerce\PaymentMethod;
use App\Support\Commerce\PaymentStatus;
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
     * @param  array{address_id: int, payment_method: string, notes?: ?string}  $data
     */
    public function execute(User $user, array $data, ?Request $request = null): Order
    {
        $request ??= app(Request::class);

        $ref = $this->resolveTrackingRef($data, $request);

        return DB::transaction(function () use ($user, $data, $ref): Order {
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

            return $this->createOrder($user, $address, $data, $groups, $ref);
        });
    }

    /**
     * @param  array<int, array{store: Store, lines: array<int, CheckoutLine>}>  $groups
     * @param  string|null  $ref  كود رابط التتبع للإسناد، أو `null` بلا إسناد.
     */
    private function createOrder(
        User $user,
        UserAddress $address,
        array $data,
        array $groups,
        ?string $ref = null,
    ): Order {
        $method = PaymentMethod::from($data['payment_method']);
        $shippingFeeMinor = $this->totals->shippingFeeMinor();

        $order = $user->orders()->create([
            'order_number' => 'SHK-'.Str::random(12),
            'status' => OrderStatus::PendingPayment,
            'payment_status' => PaymentStatus::Unpaid,
            'payment_method' => $method,
            'currency' => Money::code(),
            'subtotal_minor' => 0,
            'shipping_fee_minor' => 0,
            'discount_minor' => 0,
            'total_minor' => 0,
            'shipping_address' => $address->only([
                'label', 'name', 'phone', 'address_line1', 'address_line2',
                'city', 'region', 'country', 'postal_code',
            ]),
            'notes' => $data['notes'] ?? null,
        ]);

        $orderInternalIds = [];

        foreach ($groups as $group) {
            $calculated = $this->totals->apply($group['store'], $group['lines'], $shippingFeeMinor);

            $subOrder = $order->subOrders()->create([
                'store_id' => $group['store']->id,
                'status' => OrderStatus::PendingPayment,
                'payment_status' => PaymentStatus::Unpaid,
                'currency' => $calculated->currency,
                'subtotal_minor' => $calculated->subtotalMinor,
                'shipping_fee_minor' => $calculated->shippingFeeMinor,
                'discount_minor' => $calculated->discountMinor,
                'total_minor' => $calculated->totalMinor,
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
                    'quantity' => $line->quantity,
                    'line_total_minor' => $line->unitPriceMinor * $line->quantity,
                    'currency' => $calculated->currency,
                ];
            }

            $subOrder->items()->createMany($subItems);

            OrderStatusHistory::create([
                'order_id' => $order->id,
                'sub_order_id' => $subOrder->id,
                'from_status' => null,
                'to_status' => OrderStatus::PendingPayment->value,
            ]);

            $orderInternalIds[] = $subOrder->id;

            $order->subtotal_minor += $calculated->subtotalMinor;
            $order->shipping_fee_minor += $calculated->shippingFeeMinor;
            $order->discount_minor += $calculated->discountMinor;
            $order->total_minor += $calculated->totalMinor;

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
        $line->product->decrement('stock', $line->quantity);
        $line->product->increment('sold_count', $line->quantity);

        if ($line->variant !== null) {
            $line->variant->decrement('stock', $line->quantity);
        }
    }
}
