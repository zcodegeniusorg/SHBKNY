<?php

namespace App\Domain\Billing\Http\Controllers;

use App\Domain\Billing\Services\InvoicePdfService;
use App\Http\Controllers\Controller;
use App\Models\CreditNote;
use App\Models\Invoice;
use App\Support\Api\Pagination;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * S4 — فواتير وإشعارات الدائن (أدمن).
 */
class AdminInvoiceController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $invoices = Invoice::query()
            ->with('store:id,name,slug', 'order:id,order_number', 'creditNotes')
            ->latest('id')
            ->paginate(Pagination::perPage($request));

        return \App\Support\Api\ApiResponse::paginate(\App\Domain\Billing\Http\Resources\InvoiceResource::collection($invoices));
    }

    public function show(Invoice $invoice): JsonResponse
    {
        return \App\Support\Api\ApiResponse::success(new \App\Domain\Billing\Http\Resources\InvoiceResource($invoice->load('store', 'order', 'creditNotes')));
    }

    public function pdf(Invoice $invoice)
    {
        $pdf = InvoicePdfService::renderInvoice($invoice);

        return response($pdf, 200, [
            'Content-Type' => 'application/pdf',
            'Content-Disposition' => 'inline; filename="'.$invoice->number.'.pdf"',
        ]);
    }

    public function creditNotes(Request $request): JsonResponse
    {
        $notes = CreditNote::query()
            ->with('invoice:id,number', 'subOrder:id')
            ->latest('id')
            ->paginate(Pagination::perPage($request));

        return \App\Support\Api\ApiResponse::paginate(\App\Domain\Billing\Http\Resources\CreditNoteResource::collection($notes));
    }

    public function creditNotePdf(CreditNote $creditNote)
    {
        $pdf = InvoicePdfService::renderCreditNote($creditNote);

        return response($pdf, 200, [
            'Content-Type' => 'application/pdf',
            'Content-Disposition' => 'inline; filename="'.$creditNote->number.'.pdf"',
        ]);
    }
}
