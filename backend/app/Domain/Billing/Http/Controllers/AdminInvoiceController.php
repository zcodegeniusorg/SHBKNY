<?php

namespace App\Domain\Billing\Http\Controllers;

use App\Domain\Billing\Http\Resources\CreditNoteResource;
use App\Domain\Billing\Http\Resources\InvoiceResource;
use App\Domain\Billing\Services\InvoicePdfService;
use App\Http\Controllers\Controller;
use App\Models\CreditNote;
use App\Models\Invoice;
use App\Support\Api\ApiResponse;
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
        $query = Invoice::query()->with('store:id,name,slug', 'order:id,order_number', 'creditNotes');

        if ($request->filled('store_id')) {
            $query->where('store_id', (int) $request->query('store_id'));
        }
        if ($request->filled('from')) {
            $query->whereDate('created_at', '>=', $request->query('from'));
        }
        if ($request->filled('to')) {
            $query->whereDate('created_at', '<=', $request->query('to'));
        }
        if ($request->filled('search')) {
            $term = trim((string) $request->query('search'));
            $query->where(fn ($q) => $q->where('number', 'like', "%{$term}%")
                ->orWhere('buyer_name', 'like', "%{$term}%")
                ->orWhere('seller_name', 'like', "%{$term}%"));
        }

        $invoices = $query->latest('id')->paginate(Pagination::perPage($request));

        return ApiResponse::paginate(InvoiceResource::collection($invoices));
    }

    public function show(Invoice $invoice): JsonResponse
    {
        return ApiResponse::success(new InvoiceResource($invoice->load('store', 'order', 'creditNotes')));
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

        return ApiResponse::paginate(CreditNoteResource::collection($notes));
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
