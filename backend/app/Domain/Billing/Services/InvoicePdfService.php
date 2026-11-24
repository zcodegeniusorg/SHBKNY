<?php

namespace App\Domain\Billing\Services;

use App\Models\CreditNote;
use App\Models\Invoice;
use Illuminate\Support\Facades\File;
use Mpdf\Mpdf;
use Mpdf\Output\Destination;

/**
 * S4 — توليد PDF للفواتير وإشعارات الدائن (mPDF، Arabic RTL).
 *
 * يُرجع bytes raw (string) — الـ controller يُرسلها كـ streamDownload.
 */
final class InvoicePdfService
{
    public static function renderInvoice(Invoice $invoice): string
    {
        return self::render('billing.invoice', [
            'doc' => $invoice,
            'kind' => 'invoice',
            'title' => 'فاتورة',
        ]);
    }

    public static function renderCreditNote(CreditNote $note): string
    {
        $invoice = $note->invoice;

        return self::render('billing.credit-note', [
            'doc' => $note,
            'invoice' => $invoice,
            'title' => 'إشعار دائن',
        ]);
    }

    private static function render(string $view, array $data): string
    {
        $tempDir = storage_path('app/mpdf');
        File::ensureDirectoryExists($tempDir);

        $mpdf = new Mpdf([
            'mode' => 'utf-8',
            'format' => 'A4',
            'directionality' => 'rtl',
            'default_font' => 'xbriyaz',
            'default_font_size' => 11,
            'margin_left' => 12,
            'margin_right' => 12,
            'margin_top' => 14,
            'margin_bottom' => 14,
            'tempDir' => $tempDir,
        ]);

        $mpdf->autoScriptToLang = true;
        $mpdf->autoLangToFont = true;
        $mpdf->SetDirectionality('rtl');

        $html = view($view, $data)->render();
        $mpdf->WriteHTML($html);

        return $mpdf->Output('', Destination::STRING_RETURN);
    }
}
