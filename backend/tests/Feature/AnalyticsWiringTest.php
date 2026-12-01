<?php

use App\Models\AnalyticsEvent;
use App\Support\Commerce\OrderStatus;
use App\Support\Commerce\OrderStatusMachine;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

test('payment records a purchase event and refund records a refund event', function () {
    $sub = acctSub('card');
    OrderStatusMachine::transition($sub, OrderStatus::Paid);
    expect(AnalyticsEvent::query()->where('type', 'purchase')->count())->toBe(1);

    OrderStatusMachine::transition($sub->refresh(), OrderStatus::Processing);
    OrderStatusMachine::transition($sub->refresh(), OrderStatus::Shipped);
    OrderStatusMachine::transition($sub->refresh(), OrderStatus::Delivered);
    OrderStatusMachine::transition($sub->refresh(), OrderStatus::Refunded);
    expect(AnalyticsEvent::query()->where('type', 'refund')->count())->toBe(1);
});
