<?php

namespace App\Domain\Checkout\Http\Controllers;

use App\Domain\Checkout\Http\Requests\SubOrderTransitionRequest;
use App\Domain\Checkout\Http\Resources\SubOrderResource;
use App\Http\Controllers\Controller;
use App\Models\SubOrder;
use App\Support\Api\ApiResponse;
use App\Support\Api\Pagination;
use App\Support\Commerce\OrderStatus;
use App\Support\Commerce\OrderStatusMachine;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * إدارة الطلبات من منظور التاجر (قسم 37). كل عملية مقصورة على متجر المستخدم ذاته.
 */
class MerchantOrderController extends Controller
{
    /**
     * @group Merchant Orders
     *
     * طلبات متاجر المستخدم (مملوكة أو بستاف).
     *
     * @authenticated
     *
     * @queryParam page int رقم الصفحة.
     * @queryParam per_page int عدد النتائج.
     *
     * @response 200 scenario="تم" {"data":[{"id":1,"public_id":"01ABC","status":"pending_payment","total_minor":100}],"meta":{"pagination":{}},"errors":[]}
     */
    public function index(Request $request): JsonResponse
    {
        $user = $request->user();

        $storeIds = $user->stores()
            ->pluck('stores.id')
            ->merge($user->storeMemberships()->pluck('store_members.store_id'))
            ->unique()
            ->values();

        $subOrders = SubOrder::query()
            ->whereIn('store_id', $storeIds)
            ->with(['store:id,name,slug,public_id', 'items', 'order'])
            ->latest('id')
            ->paginate(Pagination::perPage($request));

        return ApiResponse::paginate(SubOrderResource::collection($subOrders));
    }

    /**
     * @group Merchant Orders
     *
     * عرض تفاصيل طلب فرعي خاص بمتجر المستخدم.
     *
     * @authenticated
     *
     * @urlParam sub_order int required معرف الطلب الفرعي.
     *
     * يتضمن `status_history` لهذا الطلب الفرعي فقط (من الأقدم): الفاعل يظهر كدور فقط (customer|merchant|admin|system).
     *
     * @response 200 scenario="تم" {"data":{"id":1,"status":"pending_payment","items":[],"status_history":[{"id":1,"sub_order_id":1,"from_status":null,"to_status":"pending_payment","actor":"system","note":null,"created_at":"2026-09-29T10:00:00+00:00"},{"id":2,"sub_order_id":1,"from_status":"pending_payment","to_status":"paid","actor":"merchant","note":"تم استلام الدفعة","created_at":"2026-09-29T10:05:00+00:00"}]},"meta":{},"errors":[]}
     * @response 403 scenario="طلب من متجر آخر"
     */
    public function show(Request $request, SubOrder $subOrder): JsonResponse
    {
        $this->authorize('manage', $subOrder);

        return ApiResponse::success(new SubOrderResource($subOrder->load(['store.members', 'items', 'order', 'statusHistory'])));
    }

    /**
     * @group Merchant Orders
     *
     * انتقال حالة طلب فرعي (يُكتب في السجل + Audit) — [2.8].
     *
     * @authenticated
     *
     * @urlParam sub_order int required معرف الطلب الفرعي.
     *
     * @bodyParam status string required الحالة الجديدة (paid|cancelled|processing|shipped|delivered|completed|refunded|disputed).
     * @bodyParam note string|null ملاحظة الانتقال.
     *
     * @response 200 scenario="تم" {"data":{"id":1,"status":"shipped"},"meta":{},"errors":[]}
     * @response 409 scenario="انتقال غير مسموح" {"data":{},"meta":{},"errors":[{"code":"conflict","message":"..."}]}
     */
    public function transition(SubOrderTransitionRequest $request, SubOrder $subOrder): JsonResponse
    {
        $this->authorize('manage', $subOrder);

        OrderStatusMachine::transition(
            $subOrder,
            OrderStatus::from($request->validated('status')),
            $request->input('note'),
        );

        return ApiResponse::success(new SubOrderResource($subOrder->load(['store', 'items', 'order'])));
    }

    /**
     * @group Merchant Orders
     *
     * تسجيل استلام الكاش لطلب بالدفع عند الاستلام بعد الشحن/التسليم.
     *
     * @authenticated
     *
     * @urlParam sub_order int required معرف الطلب الفرعي.
     */
    public function collectCod(Request $request, SubOrder $subOrder): JsonResponse
    {
        $this->authorize('manage', $subOrder);

        OrderStatusMachine::collectCod($subOrder, $request->user(), $request->input('note'));

        return ApiResponse::success(new SubOrderResource($subOrder->load(['store', 'items', 'order'])));
    }
}
