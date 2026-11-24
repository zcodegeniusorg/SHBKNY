<?php

use App\Models\Order;
use App\Models\Store;
use App\Models\SubOrder;
use App\Models\User;
use App\Support\Commerce\OrderStatus;
use App\Support\Commerce\OrderStatusMachine;
use App\Support\Commerce\PaymentMethod;
use App\Support\Commerce\PaymentStatus;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

function timestampedOrder(string $paymentMethod = 'card'): Order
{
    return Order::create([
        'user_id' => User::factory()->create()->id,
        'order_number' => 'ORD-TS-'.uniqid(),
        'status' => OrderStatus::PendingPayment->value,
        'payment_status' => PaymentStatus::Unpaid->value,
        'payment_method' => $paymentMethod,
        'shipping_address' => [],
    ]);
}

function timestampedSubOrder(Order $order): SubOrder
{
    return SubOrder::create([
        'order_id' => $order->id,
        'store_id' => timestampedStore()->id,
        'status' => OrderStatus::PendingPayment->value,
        'payment_status' => PaymentStatus::Unpaid->value,
    ]);
}

function timestampedStore(): Store
{
    return Store::create([
        'user_id' => User::factory()->create()->id,
        'name' => 'متجر التوقيت',
        'slug' => 'timestamp-store-'.uniqid(),
        'status' => 'active',
    ]);
}

test('transitioning a sub order to paid stamps the parent paid_at once', function () {
    $order = timestampedOrder();
    $sub = timestampedSubOrder($order);

    OrderStatusMachine::transition($sub, OrderStatus::Paid);

    $order->refresh();
    expect($order->paid_at)->not->toBeNull();

    $first = $order->paid_at;

    /* انتقال لاحق لا يعيد ضبط التاريخ. */
    OrderStatusMachine::transition($sub, OrderStatus::Processing);
    $order->refresh();

    expect($order->paid_at?->toIso8601String())->toBe($first?->toIso8601String());
});

test('transitioning to delivered stamps the parent delivered_at once', function () {
    $order = timestampedOrder();
    $sub = timestampedSubOrder($order);

    foreach ([OrderStatus::Paid, OrderStatus::Processing, OrderStatus::Shipped, OrderStatus::Delivered] as $status) {
        OrderStatusMachine::transition($sub, $status);
    }

    $order->refresh();
    expect($order->delivered_at)->not->toBeNull();

    $first = $order->delivered_at;

    OrderStatusMachine::transition($sub, OrderStatus::Completed);
    $order->refresh();

    expect($order->delivered_at?->toIso8601String())->toBe($first?->toIso8601String());
});

test('cod orders collect payment at delivery when the paid status was skipped', function () {
    $order = timestampedOrder(PaymentMethod::COD->value);
    $sub = timestampedSubOrder($order);

    /* وصول مباشر إلى shipped بلا دفع (حالة COD عند الاستلام). */
    $sub->update(['status' => OrderStatus::Shipped->value, 'payment_status' => PaymentStatus::Unpaid->value]);

    OrderStatusMachine::transition($sub, OrderStatus::Delivered);

    $order->refresh();
    expect($order->paid_at)->not->toBeNull()
        ->and($order->delivered_at)->not->toBeNull();
});

test('unpaid transitions never stamp paid_at', function () {
    $order = timestampedOrder();
    $sub = timestampedSubOrder($order);

    OrderStatusMachine::transition($sub, OrderStatus::Cancelled);

    $order->refresh();
    expect($order->paid_at)->toBeNull()
        ->and($order->delivered_at)->toBeNull();
});

test('a direct parent order transition stamps delivered_at', function () {
    $order = timestampedOrder();

    foreach ([OrderStatus::Paid, OrderStatus::Processing, OrderStatus::Shipped, OrderStatus::Delivered] as $status) {
        OrderStatusMachine::transition($order, $status);
    }

    $order->refresh();
    expect($order->delivered_at)->not->toBeNull();
});
