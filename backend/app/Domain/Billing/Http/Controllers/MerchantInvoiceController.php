<?php

namespace App\Domain\Billing\Http\Controllers;

use App\Domain\Billing\Services\InvoicePdfService;
use App\Http\Controllers\Controller;
use App\Models\Invoice;
use App\Support\Api\ApiException;
use App\Support\Api\ErrorCode;
use App\Support\Api\Pagination;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * S4 — فواتير متاجر المستخدم (تاجر/موظف).
 */
class MerchantInvoiceController extends Controller
{
    private function storeIds(Request $request): array
    {
        $user = $request->user();

        return $user->stores()
            ->pluck('stores.id')
            ->merge($user->storeMemberships()->pluck('store_members.store_id'))
            ->unique()
            ->values()
            ->all();
    }

    public function index(Request $request): JsonResponse
    {
        $invoices = Invoice::query()
            ->whereIn('store_id', $this->storeIds($request))
            ->with('store:id,name,slug')
            ->latest('id')
            ->paginate(Pagination::perPage($request));

        return \App\Support\Api\ApiResponse::paginate(\App\Domain\Billing\Http\Resources\InvoiceResource::collection($invoices));
    }

    public function show(Request $request, Invoice $invoice): JsonResponse
    {
        $this->authorizeStore($request, $invoice);

        return \App\Support\Api\ApiResponse::success(new \App\Domain\Billing\Http\Resources\InvoiceResource($invoice->load('store', 'creditNotes')));
    }

    public function pdf(Request $request, Invoice $invoice)
    {
        $this->authorizeStore($request, $invoice);

        $pdf = InvoicePdfService::renderInvoice($invoice);

        return response($pdf, 200, [
            'Content-Type' => 'application/pdf',
            'Content-Disposition' => 'inline; filename="'.$invoice->number.'.pdf"',
        ]);
    }

    private function authorizeStore(Request $request, Invoice $invoice): void
    {
        if (! in_array((int) $invoice->store_id, $this->storeIds($request), true)) {
            throw new ApiException(ErrorCode::FORBIDDEN, 'لا يمكنك الوصول لهذه الفاتورة.');
        }
    }
}
