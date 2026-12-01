<?php

namespace App\Domain\Checkout\Http\Controllers;

use App\Domain\Admin\Support\AdminFilters;
use App\Domain\Checkout\Http\Resources\AdminOrderResource;
use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderNote;
use App\Models\SubOrder;
use App\Support\Api\ApiResponse;
use App\Support\Api\Pagination;
use App\Support\Audit\AuditService;
use App\Support\Commerce\OrderStatus;
use App\Support\Commerce\OrderStatusMachine;
use App\Support\Commerce\PaymentMethod;
use App\Support\Commerce\PaymentStatus;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

/**
 * إدارة الطلبات للأدمن. الانتقالات كلها عبر OrderStatusMachine حتى تبقى
 * قيود الدفتر والفواتير وإشعارات الدائن والمخزون متسقة.
 */
class AdminOrderController extends Controller
{
    private const array WITH = ['user:id,name,email,phone', 'subOrders.store', 'subOrders.items', 'subOrders.invoice', 'subOrders.statusHistory', 'items', 'statusHistory', 'notesLog.author'];

    /**
     * @group Admin
     *
     * قائمة الطلبات مع فلاتر.
     *
     * @queryParam status string حالة الطلب.
     * @queryParam payment_status string حالة الدفع.
     * @queryParam payment_method string card|cod|wallet.
     * @queryParam store_id int متجر له طلب فرعي ضمن الطلب.
     * @queryParam from date من تاريخ (Y-m-d).
     * @queryParam to date إلى تاريخ (Y-m-d).
     * @queryParam search string رقم الطلب أو اسم/بريد/هاتف العميل.
     */
    public function index(Request $request): JsonResponse
    {
        $query = Order::query()->with(['user:id,name,email,phone', 'subOrders.store:id,name,slug']);

        AdminFilters::inList($query, $request->query('status'), OrderStatus::values(), 'status');
        AdminFilters::inList($query, $request->query('payment_status'), PaymentStatus::values(), 'payment_status');
        AdminFilters::inList($query, $request->query('payment_method'), PaymentMethod::values(), 'payment_method');

        if ($request->filled('store_id')) {
            $storeId = (int) $request->query('store_id');
            $query->whereHas('subOrders', fn ($q) => $q->where('store_id', $storeId));
        }

        if ($request->filled('from')) {
            $query->whereDate('created_at', '>=', $request->query('from'));
        }
        if ($request->filled('to')) {
            $query->whereDate('created_at', '<=', $request->query('to'));
        }

        if ($request->filled('search')) {
            $term = trim((string) $request->query('search'));
            $query->where(function ($q) use ($term): void {
                $q->where('order_number', 'like', "%{$term}%")
                    ->orWhere('public_id', $term)
                    ->orWhereHas('user', fn ($u) => $u->where('name', 'like', "%{$term}%")
                        ->orWhere('email', 'like', "%{$term}%")
                        ->orWhere('phone', 'like', "%{$term}%"));
            });
        }

        $orders = $query->latest('id')->paginate(Pagination::perPage($request));

        return ApiResponse::paginate(AdminOrderResource::collection($orders));
    }

    /**
     * @group Admin
     *
     * تفاصيل طلب كاملة (فروع، أسطر، فواتير، سجل الحالات، ملاحظات داخلية).
     *
     * @urlParam order int required معرف الطلب.
     */
    public function show(int $order): JsonResponse
    {
        $model = Order::query()->with(self::WITH)->findOrFail($order);

        return ApiResponse::success(new AdminOrderResource($model));
    }

    /**
     * @group Admin
     *
     * تغيير حالة طلب فرعي (عبر آلة الحالات).
     *
     * @urlParam sub_order int required معرف الطلب الفرعي.
     *
     * @bodyParam status string required الحالة الجديدة.
     * @bodyParam note string سبب/ملاحظة تظهر في سجل الحالات.
     */
    public function transition(Request $request, int $subOrder): JsonResponse
    {
        $data = $request->validate([
            'status' => ['required', 'string', Rule::in(OrderStatus::values())],
            'note' => ['sometimes', 'nullable', 'string', 'max:2000'],
        ]);

        return $this->apply($request, $subOrder, OrderStatus::from($data['status']), $data['note'] ?? null);
    }

    /**
     * @group Admin
     *
     * إلغاء طلب فرعي بسبب.
     *
     * @bodyParam reason string required سبب الإلغاء.
     */
    public function cancel(Request $request, int $subOrder): JsonResponse
    {
        $data = $request->validate(['reason' => ['required', 'string', 'min:3', 'max:2000']]);

        return $this->apply($request, $subOrder, OrderStatus::Cancelled, $data['reason']);
    }

    /**
     * @group Admin
     *
     * استرداد كامل لطلب فرعي بسبب (عكس الدفتر وإشعار دائن وإعادة المخزون).
     *
     * @bodyParam reason string required سبب الاسترداد.
     */
    public function refund(Request $request, int $subOrder): JsonResponse
    {
        $data = $request->validate(['reason' => ['required', 'string', 'min:3', 'max:2000']]);

        return $this->apply($request, $subOrder, OrderStatus::Refunded, $data['reason']);
    }

    /**
     * @group Admin
     *
     * إضافة ملاحظة داخلية على الطلب (لا تظهر للعميل ولا للتاجر).
     *
     * @bodyParam body string required نص الملاحظة.
     * @bodyParam sub_order_id int طلب فرعي ضمن نفس الطلب.
     */
    public function addNote(Request $request, int $order): JsonResponse
    {
        $model = Order::query()->findOrFail($order);

        $data = $request->validate([
            'body' => ['required', 'string', 'min:1', 'max:2000'],
            'sub_order_id' => [
                'sometimes', 'nullable', 'integer',
                Rule::exists('sub_orders', 'id')->where('order_id', $model->id),
            ],
        ]);

        OrderNote::create([
            'order_id' => $model->id,
            'sub_order_id' => $data['sub_order_id'] ?? null,
            'user_id' => $request->user()->id,
            'body' => $data['body'],
        ]);

        AuditService::log('admin.order.note', $model, [], ['sub_order_id' => $data['sub_order_id'] ?? null], 'admin');

        return ApiResponse::success(new AdminOrderResource($model->load(self::WITH)), [], 201);
    }

    /**
     * @group Admin
     *
     * تسجيل استلام الكاش لطلب فرعي بالدفع عند الاستلام (يسوّي الدفتر ويحوّل الفاتورة إلى مدفوعة).
     *
     * @bodyParam note string ملاحظة.
     */
    public function collectCod(Request $request, int $subOrder): JsonResponse
    {
        $data = $request->validate(['note' => ['sometimes', 'nullable', 'string', 'max:2000']]);
        $sub = SubOrder::query()->findOrFail($subOrder);

        OrderStatusMachine::collectCod($sub, $request->user(), $data['note'] ?? null);

        $order = Order::query()->with(self::WITH)->findOrFail($sub->order_id);

        return ApiResponse::success(new AdminOrderResource($order));
    }

    private function apply(Request $request, int $subOrderId, OrderStatus $to, ?string $note): JsonResponse
    {
        $sub = SubOrder::query()->findOrFail($subOrderId);

        OrderStatusMachine::transition($sub, $to, $note, $request->user());

        AuditService::log('admin.order.transition', $sub, [], ['status' => $to->value, 'note' => $note], 'admin');

        $order = Order::query()->with(self::WITH)->findOrFail($sub->order_id);

        return ApiResponse::success(new AdminOrderResource($order));
    }
}
