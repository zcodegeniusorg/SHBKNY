<?php

namespace App\Domain\Cart\Http\Controllers;

use App\Domain\Cart\Http\Requests\ApplyCartCouponRequest;
use App\Domain\Cart\Http\Requests\AddCartItemRequest;
use App\Domain\Cart\Http\Requests\UpdateCartItemRequest;
use App\Domain\Cart\Http\Resources\CartResource;
use App\Domain\Cart\Services\CartCouponService;
use App\Domain\Cart\Services\CartService;
use App\Http\Controllers\Controller;
use App\Models\CartItem;
use App\Models\Product;
use App\Support\Analytics\Analytics;
use App\Support\Analytics\AnalyticsEventType;
use App\Support\Api\ApiResponse;
use App\Support\Audit\AuditService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CartController extends Controller
{
    public function __construct(
        private readonly CartService $service,
        private readonly CartCouponService $coupons,
    ) {}

    /**
     * @group Cart
     *
     * سلة المستخدم الحالي (تُنشأ تلقائيًا إن لم توجد) — مُقسَّمة بالمخازن.
     *
     * @authenticated
     *
     * @response 200 scenario="تم" {"data":{"id":1,"items_count":2,"total_minor":320000,"total":"320.000","currency":"KWD","stores":[{"id":3,"name":"المتجر","slug":"store","items_count":2,"total_minor":320000,"total":"320.000","items":[{"id":1,"product":{"id":1,"public_id":"01J","name":"منتج","slug":"product","main_image":null},"variant":null,"quantity":2,"unit_price_minor":160000,"unit_price":"160.000","line_total_minor":320000,"line_total":"320.000"}]}],"items":[{"id":1,"quantity":2}]},"meta":{},"errors":[]}
     */
    public function show(Request $request): JsonResponse
    {
        $cart = $this->service->cartFor($request->user());

        return ApiResponse::success(
            (new CartResource($cart->setRelation(
                'items',
                $this->service->loadCart($cart),
            )))->withCoupon($this->coupons->displayPayload($request->user(), $cart)),
        );
    }

    /**
     * @group Cart
     *
     * عدد عناصر سلة المستخدم الحالي (شارة الواجهة).
     *
     * @authenticated
     *
     * @response 200 scenario="تم" {"data":{"items_count":2},"meta":{},"errors":[]}
     */
    public function count(Request $request): JsonResponse
    {
        $cart = $this->service->cartFor($request->user());

        return ApiResponse::success([
            'items_count' => $cart->items()->sum('quantity'),
            'products_count' => $cart->items()->count(),
        ]);
    }

    /**
     * @group Cart
     *
     * معاينة كوبون على السلة الحالية (بلا تطبيق) — يعرض قيمة الخصم والشحن المجاني إن وُجد.
     *
     * @authenticated
     *
     * @queryParam code string required كود الكوبون.
     *
     * @response 200 scenario="صالح" {"data":{"coupon":{"code":"WELCOME10","type":"percentage","value":1000,"value_label":"10.00%"},"discount_minor":32000,"discount":"32.000","free_shipping":false,"free_shipping_stores":[]},"meta":{},"errors":[]}
     * @response 404 scenario="غير موجود" {"data":{},"meta":{},"errors":[{"code":"not_found","message":"الكوبون غير موجود."}]}
     * @response 422 scenario="غير صالح/لا يسري على السلة"
     */
    public function previewCoupon(Request $request): JsonResponse
    {
        $code = (string) $request->query('code', '');

        return ApiResponse::success($this->coupons->preview($request->user(), $code));
    }

    /**
     * @group Cart
     *
     * تطبيق كوبون على السلة — يُطبَّق تلقائيًا عند إتمام الطلب.
     *
     * @authenticated
     *
     * @bodyParam code string required كود الكوبون.
     *
     * @response 200 scenario="طُبِّق" {"data":{"id":1,"items_count":2,"total_minor":288000,"total":"288.000","currency":"KWD","stores":[],"items":[],"coupon":{"code":"WELCOME10","type":"percentage","value":1000,"value_label":"10.00%","discount_minor":32000,"discount":"32.000","invalid":false}},"meta":{},"errors":[]}
     * @response 404 scenario="كوبون غير موجود"
     * @response 422 scenario="غير صالح"
     */
    public function applyCoupon(ApplyCartCouponRequest $request): JsonResponse
    {
        $cart = $this->coupons->apply($request->user(), (string) $request->input('code'));

        return $this->cartResponse($cart, $request->user());
    }

    /**
     * @group Cart
     *
     * إزالة كوبون السلة المطبَّق.
     *
     * @authenticated
     *
     * @response 200 scenario="أُزيل" {"data":{"id":1,"items_count":2,"total_minor":320000,"total":"320.000","currency":"KWD","stores":[],"items":[],"coupon":null},"meta":{},"errors":[]}
     */
    public function removeCoupon(Request $request): JsonResponse
    {
        $cart = $this->coupons->remove($request->user());

        return $this->cartResponse($cart, $request->user());
    }

    /**
     * @group Cart
     *
     * إضافة منتج متوفر إلى السلة (يزيد الكمية عند التكرار). منتجٌ بالتركيبات يلزمه variant_id.
     *
     * @authenticated
     *
     * @bodyParam product_id int required معرف المنتج.
     * @bodyParam variant_id int nullable معرف التركيبة (إجباري لمنتج له تركيبات).
     * @bodyParam quantity integer الكمية (الافتراضي 1).
     *
     * @response 201 scenario="أُضيف" {"data":{"id":1,"items_count":2,"total_minor":320000,"total":"320.000","currency":"KWD","stores":[],"items":[]},"meta":{},"errors":[]}
     * @response 409 scenario="الكمية تتجاوز المخزون" {"data":{},"meta":{},"errors":[{"code":"insufficient_stock","message":"..."}]}
     * @response 422 scenario="منتج غير متوفر أو بيانات غير صحيحة"
     */
    public function add(AddCartItemRequest $request): JsonResponse
    {
        $product = Product::findOrFail($request->input('product_id'));

        [$cart, $item, $event] = $this->service->add(
            $request->user(),
            $product,
            (int) $request->input('quantity', 1),
            $request->input('variant_id') !== null && $request->input('variant_id') !== ''
                ? (int) $request->input('variant_id')
                : null,
        );

        AuditService::log("cart.item.{$event}", $item, [], [
            'product_id' => $item->product_id,
            'variant_id' => $item->variant_id,
            'quantity' => $item->quantity,
        ], 'cart');

        // تتبع إضافة إلى السلة (قسم 97) — خطوة «السلة» في قمع سلوك العملاء.
        Analytics::track(
            AnalyticsEventType::AddToCart->value,
            [
                'product_id' => $item->product_id,
                'store_id' => $product->store_id,
                'quantity' => $item->quantity,
            ],
            $request->header('X-Session-Id'),
            'web',
            $request->ip(),
            $request->user(),
        );

        return $this->cartResponse($cart, $request->user(), $event === 'added' ? 201 : 200);
    }

    /**
     * @group Cart
     *
     * تحديث كمية عنصر في سلة المستخدم الحالي.
     *
     * @authenticated
     *
     * @urlParam item int required معرف عنصر السلة.
     *
     * @bodyParam quantity integer required الكمية الجديدة (1 فأكثر).
     *
     * @response 200 scenario="تم" {"data":{"id":1,"items_count":3,"items":[]},"meta":{},"errors":[]}
     * @response 404 scenario="العنصر ليس لسلة المستخدم"
     * @response 409 scenario="الكمية تتجاوز المخزون"
     */
    public function updateQuantity(UpdateCartItemRequest $request, CartItem $item): JsonResponse
    {
        $cart = $this->service->cartFor($request->user());

        abort_unless($item->cart_id === $cart->id, 404);

        $this->service->updateQuantity($cart, $item->load(['product', 'variant']), (int) $request->input('quantity'));

        AuditService::log('cart.item.updated', $item, [], ['quantity' => $item->quantity], 'cart');

        return $this->cartResponse($cart, $request->user());
    }

    /**
     * @group Cart
     *
     * إزالة عنصر من سلة المستخدم الحالي.
     *
     * @authenticated
     *
     * @urlParam item int required معرف عنصر السلة.
     *
     * @response 200 scenario="تم" {"data":{"id":1,"items_count":0,"items":[]},"meta":{},"errors":[]}
     * @response 404 scenario="العنصر ليس لسلة المستخدم"
     */
    public function remove(Request $request, CartItem $item): JsonResponse
    {
        $cart = $this->service->cartFor($request->user());

        abort_unless($item->cart_id === $cart->id, 404);

        $this->service->remove($cart, $item);

        AuditService::log('cart.item.removed', $item, [], ['product_id' => $item->product_id], 'cart');

        return $this->cartResponse($cart, $request->user());
    }

    /**
     * @group Cart
     *
     * تفريغ سلة المستخدم الحالي.
     *
     * @authenticated
     *
     * @response 200 scenario="تم" {"data":{"id":1,"items_count":0,"total_minor":0,"total":"0.000","currency":"KWD","stores":[],"items":[]},"meta":{},"errors":[]}
     */
    public function clear(Request $request): JsonResponse
    {
        $cart = $this->service->cartFor($request->user());

        $this->service->clear($cart);

        AuditService::log('cart.cleared', $cart, [], ['items_count' => 0], 'cart');

        return ApiResponse::success(
            (new CartResource($cart->setRelation('items', collect())))->withCoupon(
                $this->coupons->displayPayload($request->user(), $cart),
            ),
        );
    }

    /**
     * @param  \App\Models\User  $owner  مالك السلة (للمعاينة الآمنة للكوبون على السلة).
     */
    private function cartResponse(mixed $cart, \App\Models\User $owner, int $status = 200): JsonResponse
    {
        return ApiResponse::success(
            (new CartResource($cart->setRelation(
                'items',
                $this->service->loadCart($cart),
            )))->withCoupon($this->coupons->displayPayload($owner, $cart)),
            [],
            $status,
        );
    }
}
