<?php

use Tests\TestCase;

uses(TestCase::class)->in('Feature', 'Unit');

if (! function_exists('makeTestStore')) {
    /** متجر نشط بمالك جديد (لا يوجد Store factory في المشروع). */
    function makeTestStore(array $overrides = []): App\Models\Store
    {
        return App\Models\Store::create(array_merge([
            'user_id' => App\Models\User::factory()->create()->id,
            'name' => 'متجر '.uniqid(),
            'slug' => 'store-'.uniqid(),
            'status' => 'active',
        ], $overrides));
    }
}

if (! function_exists('acctSub')) {
function acctSub(string $method = 'card', int $total = 10000, ?int $cost = 4000): \App\Models\SubOrder
{
    $customer = \App\Models\User::factory()->create();
    $store = makeTestStore();
    $order = \App\Models\Order::create([
        'user_id' => $customer->id, 'order_number' => 'ORD-'.uniqid(), 'status' => 'pending_payment',
        'payment_status' => 'unpaid', 'payment_method' => $method, 'shipping_address' => ['name' => 'x', 'phone' => '1'],
    ]);
    $sub = \App\Models\SubOrder::create([
        'order_id' => $order->id, 'store_id' => $store->id, 'status' => 'pending_payment', 'payment_status' => 'unpaid',
        'currency' => 'KWD', 'subtotal_minor' => $total, 'total_minor' => $total,
    ]);
    \App\Models\OrderItem::create([
        'order_id' => $order->id, 'sub_order_id' => $sub->id, 'store_id' => $store->id, 'product_name' => 'منتج',
        'unit_price_minor' => $total, 'unit_cost_minor' => $cost, 'quantity' => 1, 'line_total_minor' => $total, 'currency' => 'KWD',
    ]);

    return $sub;
}
}
