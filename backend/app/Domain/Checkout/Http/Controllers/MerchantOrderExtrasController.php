<?php

namespace App\Domain\Checkout\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\OrderNote;
use App\Models\SubOrder;
use App\Support\Api\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/** تتبع الشحنة وملاحظات التاجر على طلبه الفرعي. ملاحظات الأدمن الداخلية لا تظهر للتاجر. */
class MerchantOrderExtrasController extends Controller
{
    public function tracking(Request $request, SubOrder $subOrder): JsonResponse
    {
        $this->authorize('manage', $subOrder);

        $data = $request->validate([
            'carrier_name' => ['nullable', 'string', 'max:80'],
            'tracking_number' => ['nullable', 'string', 'max:80'],
            'tracking_url' => ['nullable', 'url:https,http', 'max:500'],
        ]);
        $subOrder->update($data);

        return ApiResponse::success($subOrder->only(['id', 'carrier_name', 'tracking_number', 'tracking_url']));
    }

    public function notes(SubOrder $subOrder): JsonResponse
    {
        $this->authorize('manage', $subOrder);

        $rows = OrderNote::query()->where('sub_order_id', $subOrder->id)->where('store_id', $subOrder->store_id)
            ->with('author:id,name')->latest('id')->get()
            ->map(fn (OrderNote $n) => ['id' => $n->id, 'body' => $n->body, 'author' => $n->author?->name, 'created_at' => $n->created_at?->toIso8601String()]);

        return ApiResponse::success($rows);
    }

    public function addNote(Request $request, SubOrder $subOrder): JsonResponse
    {
        $this->authorize('manage', $subOrder);
        $data = $request->validate(['body' => ['required', 'string', 'min:1', 'max:2000']]);

        $note = OrderNote::create([
            'order_id' => $subOrder->order_id,
            'sub_order_id' => $subOrder->id,
            'store_id' => $subOrder->store_id,
            'user_id' => $request->user()->id,
            'body' => $data['body'],
        ]);

        return ApiResponse::success(['id' => $note->id], [], 201);
    }
}
