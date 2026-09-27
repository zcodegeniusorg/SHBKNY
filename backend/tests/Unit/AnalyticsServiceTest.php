<?php

use App\Domain\Analytics\Jobs\RecordAnalyticsEvent;
use App\Support\Analytics\Analytics;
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

test('every documented event type is accepted by Analytics::track', function () {
    Queue::fake();

    $types = [
        'product_view', 'store_view', 'marketer_view', 'search',
        'banner_impression', 'banner_click', 'add_to_cart', 'remove_from_cart',
        'checkout_started', 'purchase', 'refund', 'affiliate_click',
        'follow', 'unfollow', 'favorite', 'review',
    ];

    foreach ($types as $type) {
        Analytics::track($type);
    }

    Queue::assertPushed(RecordAnalyticsEvent::class, 16);
});
