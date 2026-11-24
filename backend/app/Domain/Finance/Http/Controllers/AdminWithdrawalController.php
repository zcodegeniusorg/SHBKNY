<?php

namespace App\Domain\Finance\Http\Controllers;

use App\Domain\Finance\Http\Requests\RequestWithdrawalRequest;
use App\Domain\Finance\Http\Resources\WithdrawalResource;
use App\Domain\Finance\Services\LedgerService;
use App\Http\Controllers\Controller;
use App\Models\WithdrawalRequest;
use App\Support\Api\ApiResponse;
use App\Support\Api\Pagination;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

/**
 * إدارة طلبات السحب من الأدمن (S1) — موافقة/دفع/رفض مع أثرها الدفتری.
 */
class AdminWithdrawalController extends Controller
{
    /**
     * @group Admin Finance
     *
     * جميع طلبات السحب (فلاتر: حالة، حساب).
     *
     * @authenticated
     *
     * @queryParam status string nullable pending|approved|paid|rejected.
     * @queryParam account string nullable store|influencer.
     * @queryParam page int رقم الصفحة.
     * @queryParam per_page int عدد النتائج.
     *
     * @response 200 scenario="تم" {"data":[],"meta":{"pagination":{}},"errors":[]}
     */
    public function index(Request $request): JsonResponse
    {
        $request->validate([
            'status' => ['nullable', 'string', Rule::in(['pending', 'approved', 'paid', 'rejected'])],
            'account' => ['nullable', 'string', Rule::in(['store', 'influencer'])],
        ]);

        $withdrawals = WithdrawalRequest::query()
            ->when($request->query('status'), fn ($q, $s) => $q->where('status', $s))
            ->when($request->query('account'), fn ($q, $a) => $q->where('account', $a))
            ->with(['accountable:id', 'requester:id,name', 'approver:id,name'])
            ->latest('id')
            ->paginate(Pagination::perPage($request));

        return ApiResponse::paginate(WithdrawalResource::collection($withdrawals));
    }

    /**
     * @group Admin Finance
     *
     * موافقة على طلب سحب + دفعه فورًا (حالة واحدة موثّقة: approved → paid).
     *
     * @authenticated
     *
     * @urlParam withdrawal int required معرف طلب السحب.
     * @bodyParam note string nullable ملاحظة.
     *
     * @response 200 scenario="دُفع" {"data":{"id":1,"status":"paid"},"meta":{},"errors":[]}
     * @response 409 scenario="معالج مسبقًا"
     */
    public function approve(Request $request, WithdrawalRequest $withdrawal): JsonResponse
    {
        $data = $request->validate(['note' => ['nullable', 'string', 'max:500']]);

        $updated = LedgerService::approveWithdrawal(
            $withdrawal,
            $request->user(),
            $data['note'] ?? null,
        );

        return ApiResponse::success(new WithdrawalResource($updated->fresh()->load(['requester', 'approver'])));
    }

    /**
     * @group Admin Finance
     *
     * رفض طلب سحب — يعيد المبلغ المحجوز إلى رصيد المحفظة (قيد عكسي).
     *
     * @authenticated
     *
     * @urlParam withdrawal int required معرف طلب السحب.
     * @bodyParam reason string required سبب الرفض.
     *
     * @response 200 scenario="رُفض" {"data":{"id":1,"status":"rejected"},"meta":{},"errors":[]}
     * @response 409 scenario="معالج مسبقًا"
     */
    public function reject(Request $request, WithdrawalRequest $withdrawal): JsonResponse
    {
        $data = $request->validate(['reason' => ['required', 'string', 'max:500']]);

        $updated = LedgerService::rejectWithdrawal($withdrawal, $request->user(), $data['reason']);

        return ApiResponse::success(new WithdrawalResource($updated->fresh()->load(['requester', 'approver'])));
    }
}
