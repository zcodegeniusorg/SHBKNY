<?php

use App\Domain\Analytics\Jobs\RecordAnalyticsEvent;
use App\Support\Analytics\Analytics;
use App\Support\Analytics\AnalyticsEventType;
use Illuminate\Support\Facades\Queue;
use InvalidArgumentException;

test('Analytics::track queues a RecordAnalyticsEvent job with full context', function () {
    Queue::fake();

    Analytics::track('product_view', ['product_slug' => 'x'], 'sess-9', 'web', '127.0.0.1');

    Queue::assertPushed(RecordAnalyticsEvent::class, function (RecordAnalyticsEvent $job) {
        return $job->type === 'product_view'
            && $job->payload === ['product_slug' => 'x']
            && $job->sessionId === 'sess-9'
            && $job->device === 'web'
            && $job->ip === '127.0.0.1'
            && $job->userId === null;
    });
});

test('Analytics::track rejects unknown event types', function () {
    expect(fn () => Analytics::track('made_up_event'))
        ->toThrow(InvalidArgumentException::class);
});

test('every declared event type is accepted by Analytics::track', function () {
    Queue::fake();

    /*
     * القائمة تُشتقّ من الـenum لا تُكتب يدويًا: نسخُها يدويًا هو ما سمح
     * بـ`marketer_view` أن ينحرف عن `AnalyticsEventType` بصمت.
     */
    $types = array_map(
        static fn (AnalyticsEventType $case): string => $case->value,
        AnalyticsEventType::cases(),
    );

    foreach ($types as $type) {
        Analytics::track($type);
    }

    Queue::assertPushed(RecordAnalyticsEvent::class, count($types));
});
