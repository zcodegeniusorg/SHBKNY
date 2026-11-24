<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
    <meta charset="utf-8">
    <title>إشعار دائن — {{ $doc->number }}</title>
    <style>
        body { font-family: 'XB Riyaz', sans-serif; color: #1f2937; font-size: 11pt; }
        .header { border-bottom: 2px solid #ef4444; padding-bottom: 8px; margin-bottom: 12px; }
        .brand { font-size: 16pt; font-weight: bold; color: #ef4444; }
        .meta { text-align: left; font-size: 10pt; }
        .section { margin: 10px 0; }
        .label { font-weight: bold; color: #374151; }
        table { width: 100%; border-collapse: collapse; margin: 8px 0; }
        th, td { border: 1px solid #e5e7eb; padding: 6px 8px; }
        th { background: #f3f4f6; font-weight: bold; }
        .totals { width: 40%; margin-right: auto; }
        .totals td { border: none; padding: 4px 8px; }
        .grand { font-weight: bold; font-size: 12pt; border-top: 1px solid #9ca3af; }
        .footer { margin-top: 16px; font-size: 9pt; color: #6b7280; border-top: 1px solid #e5e7eb; padding-top: 6px; }
    </style>
</head>
<body>
    <div class="header">
        <div class="brand">{{ \App\Models\Setting::get('site.name', config('app.name')) }}</div>
        <div class="meta">
            <div><span class="label">رقم الإشعار:</span> <span dir="ltr">{{ $doc->number }}</span></div>
            <div><span class="label">تاريخ الإصدار:</span> {{ $doc->issued_at?->format('Y-m-d H:i') }}</div>
            <div><span class="label">الفاتورة الأصلية:</span> <span dir="ltr">{{ $invoice?->number }}</span></div>
            <div><span class="label">الطلب:</span> <span dir="ltr">{{ $invoice?->order->order_number }}</span></div>
        </div>
    </div>

    <div class="section">
        <span class="label">السبب:</span> {{ $doc->reason ?: 'استرداد' }}
    </div>

    <div class="section">
        <table class="totals">
            <tr class="grand">
                <td>مبلغ الاسترداد</td>
                <td class="text-left" dir="ltr">{{ \App\Support\Commerce\Money::toMajor((int) $doc->amount_minor) }} {{ $doc->currency }}</td>
            </tr>
        </table>
    </div>

    <div class="footer">
        إشعار دائن صادر إلكترونيًا. يُعدّل رصيد الفاتورة الأصلية وفق هذا الإشعار.
    </div>
</body>
</html>
