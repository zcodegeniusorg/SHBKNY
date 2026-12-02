<?php

namespace App\Domain\Checkout\Http\Controllers;

use App\Domain\Cart\Services\CartService;
use App\Domain\Checkout\Actions\PlaceOrderAction;
use App\Domain\Checkout\Http\Requests\PlaceOrderRequest;
use App\Domain\Checkout\Http\Resources\OrderResource;
use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use App\Models\SubOrder;
use App\Models\User;
use App\Support\Analytics\Analytics;
use App\Support\Analytics\AnalyticsEventType;
use App\Support\Api\ApiException;
use App\Support\Api\ApiResponse;
use App\Support\Api\ErrorCode;
use App\Support\Api\Pagination;
use App\Support\Audit\AuditService;
use App\Support\Commerce\Money;
use App\Support\Commerce\OrderStatus;
use App\Support\Commerce\OrderStatusMachine;
use App\Support\Commerce\StoreScope;
use App\Support\Notifications\NotificationService;
use App\Support\Notifications\NotificationType;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Knuckles\Scribe\Attributes\ResponseField;

class OrderController extends Controller
{
    public function __construct(private readonly PlaceOrderAction $placeOrder) {}

    /**
     * @group Orders
     *
     * إنشاء طلب من سلة المستخدم الحالي (يخصم المخزون ويُفرّغ السلة، ويقسّم الطلبات الفرعية لكل متجر).
     *
     * @authenticated
     *
     * @bodyParam address_id int required معرف عنوان الشحن (يجب أن يخص المستخدم).
     * @bodyParam payment_method string required طريقة الدفع (card|cod|wallet).
     * @bodyParam notes string|null ملاحظات الطلب.
     *
     * S3: card/wallet يُحصَّلان فورًا عبر بوابة الدفع (محاكاة حاليًا) داخل
     * إنشاء الطلب نفسه: نجاح → الفرع `paid` (تسوية الدفتر تلقائيًا)؛ فشل →
     * الفرع المرفوض يُلغى مع إعادة مخزونه (201 إن بقي أي فرع فعّال).
     *
     * @response 201 scenario="تم" {"data":{"id":1,"order_number":"SHK-00000001","status":"pending_payment","payment_method":"cod","total_minor":100,"sub_orders":[]},"meta":{},"errors":[]}
     * @response 402 scenario="فشل الدفع (البوابة/رصيد غير كافٍ)" {"data":{},"meta":{},"errors":[{"code":"payment_failed","message":"..."}]}
     * @response 409 scenario="المخزون غير كافٍ" {"data":{},"meta":{},"errors":[{"code":"insufficient_stock","message":"..."}]}
     * @response 422 scenario="سلة فارغة أو عنوان غير صالح"
     */
    public function store(PlaceOrderRequest $request): JsonResponse
    {
        $outcome = $this->placeOrder->execute($request->user(), $request->validated());

        $order = $outcome->order;

        if ($outcome->paymentFailed && $order->status === OrderStatus::Cancelled) {
            /*
             * فشل الدفع أُلغى كل الفروع (المخزون أُعيد والسلة فرّغت).
             * الـ 402 رسالة نظيفة للعميل؛ الطلب الملغى يبقى مرئيًا في
             * سجل الطلبات كملغي بسبب «فشل الدفع».
             */
            throw new ApiException(ErrorCode::PAYMENT_FAILED, (string) $outcome->failure);
        }

        AuditService::log('order.placed', $order, [], [
            'order_number' => $order->order_number,
            'total_minor' => (int) $order->total_minor,
        ], 'checkout');

        // تتبع بدء الشراء + الإتمام لكل متجر **فعّال** في الطلب (قسم 97) —
        // خطوة «بدء الشراء» و«الشراء» في قمع سلوك العملاء لكل متجر.
        $order->loadMissing('subOrders');
        $active = $order->subOrders->reject(
            fn ($subOrder) => in_array($subOrder->status->value, [
                OrderStatus::Cancelled->value,
                OrderStatus::Refunded->value,
                OrderStatus::PartiallyRefunded->value,
            ], true),
        );

        if ($active->isNotEmpty()) {
            foreach ($active as $subOrder) {
                Analytics::track(
                    AnalyticsEventType::CheckoutStarted->value,
                    ['order_id' => $order->id, 'store_id' => $subOrder->store_id],
                    $request->header('X-Session-Id'),
                    'web',
                    $request->ip(),
                    $request->user(),
                );
            }

            Analytics::track(
                AnalyticsEventType::Purchase->value,
                [
                    'order_id' => $order->id,
                    'order_number' => $order->order_number,
                    'store_ids' => $active->pluck('store_id')->unique()->values()->all(),
                    'total_minor' => (int) $order->total_minor,
                ],
                $request->header('X-Session-Id'),
                'web',
                $request->ip(),
                $request->user(),
            );
        }

        // إشعار كل متجر بطلب جديد (S8).
        foreach ($active as $subOrder) {
            $owner = $subOrder->store?->owner;
            if ($owner instanceof User) {
                NotificationService::send(
                    $owner,
                    NotificationType::ORDER_PLACED,
                    'طلب جديد',
                    'طلب جديد #'.$order->order_number.' بقيمة '.Money::toMajor((int) $subOrder->total_minor).' '.$subOrder->currency,
                    ['order_id' => $order->id, 'sub_order_id' => $subOrder->id],
                );
            }
        }

        // تأكيد استلام الطلب للعميل.
        if ($request->user() instanceof User) {
            NotificationService::send(
                $request->user(),
                NotificationType::ORDER_PLACED,
                'تم استلام طلبك',
                'تم استلام طلبك #'.$order->order_number.' بإجمالي '.Money::toMajor((int) $order->total_minor).' '.$order->currency,
                ['order_id' => $order->id],
            );
        }

        return ApiResponse::success(new OrderResource($order->refresh()->load('subOrders.items')), [], 201);
    }

    /**
     * @group Orders
     *
     * طلبات المستخدم الحالي.
     *
     * @authenticated
     *
     * @queryParam page int رقم الصفحة.
     * @queryParam per_page int عدد النتائج.
     *
     * @response 200 scenario="تم" {"data":[{"id":1,"order_number":"SHK-00000001","status":"pending_payment","total_minor":100}],"meta":{"pagination":{}},"errors":[]}
     */
    public function index(Request $request): JsonResponse
    {
        $orders = $request->user()->orders()
            ->with('subOrders.store')
            ->latest('id')
            ->paginate(Pagination::perPage($request));

        return ApiResponse::paginate(OrderResource::collection($orders));
    }

    /**
     * @group Orders
     *
     * عرض تفاصيل طلب من طلبات المستخدم الحالي.
     *
     * @authenticated
     *
     * @urlParam order int required معرف الطلب.
     *
     * يتضمن `status_history` (سجل الحالة مرتبًا من الأقدم): الفاعل يظهر كدور فقط (customer|merchant|admin|system).
     *
     * @response 200 scenario="تم" {"data":{"id":1,"order_number":"SHK-00000001","items":[],"sub_orders":[],"status_history":[{"id":1,"sub_order_id":1,"from_status":null,"to_status":"pending_payment","actor":"system","note":null,"created_at":"2026-09-29T10:00:00+00:00"},{"id":2,"sub_order_id":null,"from_status":null,"to_status":"pending_payment","actor":"system","note":null,"created_at":"2026-09-29T10:00:00+00:00"},{"id":3,"sub_order_id":1,"from_status":"pending_payment","to_status":"paid","actor":"merchant","note":"تم استلام الدفعة","created_at":"2026-09-29T10:05:00+00:00"}]},"meta":{},"errors":[]}
     * @response 403 scenario="طلب يخص مستخدمًا آخر"
     */
    #[ResponseField('data.status_history.sub_order_id', 'integer', 'معرف الطلب الفرعي، وnull لسجل الطلب الأب.', nullable: true)]
    public function show(Request $request, Order $order): JsonResponse
    {
        $this->authorize('view', $order);

        return ApiResponse::success(new OrderResource($order->load([
            'subOrders.items',
            'subOrders.store.members',
            'subOrders.invoice',
            'statusHistory',
        ])));
    }

    /**
     * @group Orders
     *
     * إلغاء طلب معلّق من العميل (كل الطلبات الفرعية النشطة يجب أن تكون pending_payment).
     *
     * @authenticated
     *
     * @urlParam order int required معرف الطلب.
     *
     * @response 200 scenario="تم" {"data":{"id":1,"status":"cancelled"},"meta":{},"errors":[]}
     * @response 409 scenario="بدأ التنفيذ لدى متجر" {"data":{},"meta":{},"errors":[{"code":"conflict","message":"..."}]}
     */
    /**
     * S6 — إعادة الطلب: إعادة أصناف الطلب (التي لا تزال متوفرة) إلى السلة.
     *
     * @authenticated
     *
     * @urlParam order int required معرف الطلب.
     *
     * @response 200 scenario="تم" {"data":{"added":[{"product_id":1,"product_name":"...","quantity":1}],"skipped":[]},"meta":{},"errors":[]}
     */
    public function reorder(Request $request, Order $order): JsonResponse
    {
        $this->authorize('view', $order);

        $cartService = app(CartService::class);
        $added = [];
        $skipped = [];

        foreach ($order->items()->get() as $item) {
            if ($item->product_id === null) {
                $skipped[] = [
                    'product_id' => null,
                    'product_name' => $item->product_name,
                    'reason' => 'unavailable',
                ];

                continue;
            }

            $product = Product::withoutGlobalScope(StoreScope::class)->find($item->product_id);

            if ($product === null || $product->status->value !== 'active' || (int) $product->stock < 1) {
                $skipped[] = [
                    'product_id' => $item->product_id,
                    'product_name' => $item->product_name,
                    'reason' => 'unavailable (found='.($product ? 'yes' : 'no').', status='.($product?->status?->value ?? 'n/a').', stock='.($product?->stock ?? 'n/a').')',
                ];

                continue;
            }

            $qty = min((int) $item->quantity, (int) $product->stock);

            try {
                $cartService->add($request->user(), $product, $qty, $item->product_variant_id);
                $added[] = [
                    'product_id' => $item->product_id,
                    'product_name' => $item->product_name,
                    'quantity' => $qty,
                ];
            } catch (\Throwable $e) {
                $skipped[] = [
                    'product_id' => $item->product_id,
                    'product_name' => $item->product_name,
                    'reason' => 'failed',
                ];
            }
        }

        return ApiResponse::success(['added' => $added, 'skipped' => $skipped]);
    }

    public function cancel(Request $request, Order $order): JsonResponse
    {
        $this->authorize('cancel', $order);

        DB::transaction(function () use ($request, $order): void {
            $subs = $order->subOrders()->withoutGlobalScopes()->lockForUpdate()->get();

            $active = $subs->filter(fn (SubOrder $subOrder): bool => ! in_array($subOrder->status->value, [
                OrderStatus::Cancelled->value,
                OrderStatus::Refunded->value,
                OrderStatus::PartiallyRefunded->value,
                OrderStatus::Completed->value,
                OrderStatus::Disputed->value,
            ], true));

            if ($active->contains(fn (SubOrder $subOrder): bool => $subOrder->status->value !== OrderStatus::PendingPayment->value)) {
                throw new ApiException(ErrorCode::CONFLICT, 'تعذّر إلغاء الطلب — بدأ تنفيذه لدى أحد المتاجر.');
            }

            $active->each(fn (SubOrder $subOrder) => OrderStatusMachine::transition(
                $subOrder,
                OrderStatus::Cancelled,
                'أُلغي بطلب العميل',
                $request->user(),
            ));
        });

        return ApiResponse::success(new OrderResource($order->fresh()->load('subOrders.items')));
    }

    /**
     * @group Orders
     *
     * تأكيد الاستلام من العميل — يكمل كل الطلبات الفرعية المسلَّمة (delivered → completed).
     *
     * @authenticated
     *
     * @urlParam order int required معرف الطلب.
     *
     * @response 200 scenario="تم" {"data":{"id":1,"status":"completed"},"meta":{},"errors":[]}
     * @response 409 scenario="الطلب لم يصل للتسليم بعد"
     */
    public function complete(Request $request, Order $order): JsonResponse
    {
        $this->authorize('complete', $order);

        DB::transaction(function () use ($request, $order): void {
            $subs = $order->subOrders()->withoutGlobalScopes()->where('status', OrderStatus::Delivered->value)->get();

            if ($subs->isEmpty()) {
                throw new ApiException(ErrorCode::CONFLICT, 'الطلب غير جاهز للتأكيد بعد.');
            }

            $subs->each(fn (SubOrder $subOrder) => OrderStatusMachine::transition(
                $subOrder,
                OrderStatus::Completed,
                null,
                $request->user(),
            ));
        });

        return ApiResponse::success(new OrderResource($order->fresh()->load('subOrders.items')));
    }

    /**
     * @group Orders
     *
     * فتح نزاع من العميل على الطلب المسلَّم (delivered → disputed) مع ملاحظة اختيارية.
     *
     * @authenticated
     *
     * @urlParam order int required معرف الطلب.
     *
     * @bodyParam note string|null وصف المشكلة (اختياري، بحد 500 حرف).
     *
     * @response 200 scenario="تم" {"data":{"id":1,"status":"disputed"},"meta":{},"errors":[]}
     * @response 409 scenario="الطلب لم يصل للتسليم بعد"
     */
    public function dispute(Request $request, Order $order): JsonResponse
    {
        $this->authorize('dispute', $order);

        $request->validate(['note' => ['nullable', 'string', 'max:500']]);

        DB::transaction(function () use ($request, $order): void {
            $subs = $order->subOrders()->withoutGlobalScopes()->where('status', OrderStatus::Delivered->value)->get();

            if ($subs->isEmpty()) {
                throw new ApiException(ErrorCode::CONFLICT, 'الطلب غير جاهز لفتح نزاع.');
            }

            $subs->each(fn (SubOrder $subOrder) => OrderStatusMachine::transition(
                $subOrder,
                OrderStatus::Disputed,
                $request->input('note'),
                $request->user(),
            ));
        });

        return ApiResponse::success(new OrderResource($order->fresh()->load('subOrders.items')));
    }
}
