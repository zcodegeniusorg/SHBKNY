<?php

namespace App\Domain\Billing\Http\Controllers;

use App\Domain\Billing\Http\Resources\CreditNoteResource;
use App\Domain\Billing\Http\Resources\InvoiceResource;
use App\Domain\Billing\Services\InvoicePdfService;
use App\Http\Controllers\Controller;
use App\Models\CreditNote;
use App\Models\Invoice;
use App\Support\Api\ApiException;
use App\Support\Api\ApiResponse;
use App\Support\Api\ErrorCode;
use App\Support\Api\Pagination;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * S4 — فواتير العميل وإشعارات الدائن (عرض + تنزيل PDF).
 */
class InvoiceController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $invoices = Invoice::query()
            ->whereHas('order', fn ($q) => $q->where('user_id', $request->user()->id))
            ->with('store:id,name,slug', 'creditNotes')
            ->latest('id')
            ->paginate(Pagination::perPage($request));

        return ApiResponse::paginate(InvoiceResource::collection($invoices));
    }

    public function show(Request $request, Invoice $invoice): JsonResponse
    {
        $this->authorizeOwner($request, $invoice);

        return ApiResponse::success(new InvoiceResource($invoice->load('store', 'creditNotes')));
    }

    public function pdf(Request $request, Invoice $invoice)
    {
        $this->authorizeOwner($request, $invoice);

        $pdf = InvoicePdfService::renderInvoice($invoice);

        return response($pdf, 200, [
            'Content-Type' => 'application/pdf',
            'Content-Disposition' => 'inline; filename="'.$invoice->number.'.pdf"',
        ]);
    }

    public function creditNotes(Request $request): JsonResponse
    {
        $notes = CreditNote::query()
            ->whereHas('invoice.order', fn ($q) => $q->where('user_id', $request->user()->id))
            ->with('invoice:id,number')
            ->latest('id')
            ->paginate(Pagination::perPage($request));

        return ApiResponse::paginate(CreditNoteResource::collection($notes));
    }

    public function creditNotePdf(Request $request, CreditNote $creditNote)
    {
        $this->authorizeCreditNoteOwner($request, $creditNote);

        $pdf = InvoicePdfService::renderCreditNote($creditNote);

        return response($pdf, 200, [
            'Content-Type' => 'application/pdf',
            'Content-Disposition' => 'inline; filename="'.$creditNote->number.'.pdf"',
        ]);
    }

    private function authorizeOwner(Request $request, Invoice $invoice): void
    {
        if ((int) $invoice->order->user_id !== (int) $request->user()->id) {
            throw new ApiException(ErrorCode::FORBIDDEN, 'لا يمكنك الوصول لهذه الفاتورة.');
        }
    }

    private function authorizeCreditNoteOwner(Request $request, CreditNote $creditNote): void
    {
        $userId = $creditNote->invoice?->order?->user_id;
        if ((int) $userId !== (int) $request->user()->id) {
            throw new ApiException(ErrorCode::FORBIDDEN, 'لا يمكنك الوصول لهذا الإشعار.');
        }
    }
}
