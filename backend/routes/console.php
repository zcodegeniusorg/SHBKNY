<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

/*
|--------------------------------------------------------------------------
| Scheduled Tasks (الجدولة المركزية) — [2.5]
|--------------------------------------------------------------------------
| هذا الملف هو المكان الوحيد لتعريف المهام المجدولة مع توثيق الغرض:
| - تنبيهات انتهاء الباقات (النطاق 6.1)
| - تجميع Rollups اليومية للتحليلات (النطاق 7.4)
| - النسخ الاحتياطي اليومي DB + Files (النطاق 1.1)
| أي مهمة مجدولة تُضاف هنا بربطها بغرضها صراحة.
| ملاحظة: لا تتوفر الخاصية ->purpose() على واجهة الجدولة؛ التوثيق هنا كتعليق.
*/

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Schedule::command('search:purge-logs')
    ->monthly()
    ->onOneServer()
    ->withoutOverlapping();

Schedule::command('analytics:purge-events')
    ->monthly()
    ->onOneServer()
    ->withoutOverlapping();

/*
| S3 — إفراج عن حجوزات المخزون المنتهية (دفع معلق تجاوز
| `payments.payment_hold_minutes`): إلغاء الفرع المعلق + إعادة مخزونه.
*/
Schedule::command('payments:release-expired')
    ->everyFiveMinutes()
    ->onOneServer()
    ->withoutOverlapping();

/*
| S10 — إنهاء اشتراكات الباقات المنتهية + تنبيهات 30/7/3/1 يومًا.
*/
Schedule::command('subscriptions:expire')
    ->daily()
    ->onOneServer()
    ->withoutOverlapping();

Schedule::command('subscriptions:notify-expiry')
    ->daily()
    ->onOneServer()
    ->withoutOverlapping();

/*
| مُعالِج الطابور عبر الجدولة: للاستضافة التي لا تسمح بعملية دائمة (queue:work).
| يعمل فقط عند ضبط QUEUE_SCHEDULER=true، ويكفيه cron واحد لـ schedule:run كل دقيقة.
| على VPS استخدم عملية دائمة (Supervisor/systemd) واترك هذا معطلاً.
*/
if (env('QUEUE_SCHEDULER', false)) {
    Schedule::command('queue:work --stop-when-empty --max-time=55 --tries=3')
        ->everyMinute()
        ->withoutOverlapping();
}
