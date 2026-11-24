<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
    <meta charset="utf-8">
    <title>{{ $title }} — {{ $doc->number }}</title>
    <style>
        body { font-family: 'XB Riyaz', sans-serif; color: #1f2937; font-size: 11pt; }
        .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #0ea5e9; padding-bottom: 8px; margin-bottom: 12px; }
        .brand { font-size: 16pt; font-weight: bold; color: #0ea5e9; }
        .meta { text-align: left; font-size: 10pt; }
        .section { margin: 10px 0; }
        .label { font-weight: bold; color: #374151; }
        table { width: 100%; border-collapse: collapse; margin: 8px 0; }
        th, td { border: 1px solid #e5e7eb; padding: 6px 8px; }
        th { background: #f3f4f6; font-weight: bold; }
        .text-left { text-align: left; }
        .text-right { text-align: right; }
        .totals { width: 40%; margin-right: auto; }
        .totals td { border: none; padding: 4px 8px; }
        .totals .grand { font-weight: bold; font-size: 12pt; border-top: 1px solid #9ca3af; }
        .footer { margin-top: 16px; font-size: 9pt; color: #6b7280; border-top: 1px solid #e5e7eb; padding-top: 6px; }
    </style>
</head>
<body>
    <div class="header">
        <div class="brand">{{ \App\Models\Setting::get('site.name', config('app.name')) }}</div>
        <div class="meta">
            <div><span class="label">رقم الفاتورة:</span> <span dir="ltr">{{ $doc->number }}</span></div>
            <div><span class="label">تاريخ الإصدار:</span> {{ $doc->issued_at?->format('Y-m-d H:i') }}</div>
            <div><span class="label">رقم الطلب:</span> <span dir="ltr">{{ $doc->order->order_number ?? '' }}</span></div>
        </div>
    </div>

    <div class="section">
        <table>
            <tr>
                <td style="width:50%; vertical-align:top;">
                    <div class="label">البائع</div>
                    <div>{{ $doc->seller_name }}</div>
                    @if($doc->seller_commercial_registration)
                        <div>السجل التجاري: <span dir="ltr">{{ $doc->seller_commercial_registration }}</span></div>
                    @endif
                </td>
                <td style="width:50%; vertical-align:top;">
                    <div class="label">المشتري</div>
                    <div>{{ $doc->buyer_name ?: '—' }}</div>
                    @if($doc->buyer_phone)
                        <div>الهاتف: <span dir="ltr">{{ $doc->buyer_phone }}</span></div>
                    @endif
                    @if(is_array($doc->buyer_address))
                        <div>{{ $doc->buyer_address['address_line1'] ?? '' }}</div>
                        <div>{{ $doc->buyer_address['city'] ?? '' }} {{ $doc->buyer_address['country'] ?? '' }}</div>
                    @endif
                </td>
            </tr>
        </table>
    </div>

    <div class="section">
        <table>
            <thead>
                <tr>
                    <th style="width:45%">المنتج</th>
                    <th style="width:10%">الكمية</th>
                    <th style="width:20%">سعر الوحدة</th>
                    <th style="width:25%">الإجمالي</th>
                </tr>
            </thead>
            <tbody>
                @foreach(($doc->items ?? []) as $line)
                    <tr>
                        <td>
                            {{ $line['product_name'] ?? '—' }}
                            @if(!empty($line['variant_attributes']))
                                <br><span style="font-size:9pt;color:#6b7280;">{{ collect($line['variant_attributes'])->map(fn($v,$k)=>$k.': '.$v)->implode(' — ') }}</span>
                            @endif
                        </td>
                        <td class="text-center">{{ $line['quantity'] ?? 0 }}</td>
                        <td class="text-left" dir="ltr">{{ \App\Support\Commerce\Money::toMajor((int) ($line['unit_price_minor'] ?? 0)) }}</td>
                        <td class="text-left" dir="ltr">{{ \App\Support\Commerce\Money::toMajor((int) ($line['line_total_minor'] ?? 0)) }}</td>
                    </tr>
                @endforeach
            </tbody>
        </table>
    </div>

    <div class="section">
        <table class="totals">
            <tr>
                <td>المجموع الفرعي</td>
                <td class="text-left" dir="ltr">{{ \App\Support\Commerce\Money::toMajor((int) $doc->subtotal_minor) }}</td>
            </tr>
            <tr>
                <td>الشحن</td>
                <td class="text-left" dir="ltr">{{ \App\Support\Commerce\Money::toMajor((int) $doc->shipping_fee_minor) }}</td>
            </tr>
            @if((int) $doc->discount_minor > 0)
            <tr>
                <td>الخصم{{ $doc->coupon_code ? ' ('.$doc->coupon_code.')' : '' }}</td>
                <td class="text-left" dir="ltr">−{{ \App\Support\Commerce\Money::toMajor((int) $doc->discount_minor) }}</td>
            </tr>
            @endif
            <tr class="grand">
                <td>الإجمالي</td>
                <td class="text-left" dir="ltr">{{ \App\Support\Commerce\Money::toMajor((int) $doc->total_minor) }} {{ $doc->currency }}</td>
            </tr>
        </table>
    </div>

    <div class="section">
        <span class="label">طريقة الدفع:</span> {{ \App\Support\Commerce\PaymentMethod::tryFrom((string) $doc->payment_method)?->name ?? $doc->payment_method }}
    </div>

    <div class="footer">
        هذه الفاتورة صادرة إلكترونيًا ولا تتطلب توقيعًا. للأسئلة تواصل مع المتجر.
    </div>
</body>
</html>
