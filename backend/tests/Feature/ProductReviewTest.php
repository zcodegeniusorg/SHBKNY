<?php

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\ProductReview;
use App\Models\Store;
use App\Models\SubOrder;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

function reviewTestStore(string $slug = 'review-store'): Store
{
    $owner = User::factory()->create();

    return Store::create([
        'user_id' => $owner->id,
        'name' => 'متجر الاختبار',
        'slug' => $slug,
        'status' => 'active',
    ]);
}

function reviewTestProduct(Store $store, string $slug = 'review-product'): Product
{
    return $store->products()->create([
        'name' => 'منتج الاختبار',
        'slug' => $slug,
        'description' => 'وصف',
        'price_minor' => 12_050,
        'stock' => 10,
        'status' => 'active',
    ]);
}

test('creating a review requires authentication', function () {
    $product = reviewTestProduct(reviewTestStore());

    $this->postJson("/api/v1/products/{$product->public_id}/reviews", ['rating' => 5])
        ->assertStatus(401);
});

test('rating must be between 1 and 5', function () {
    $user = User::factory()->create();
    $product = reviewTestProduct(reviewTestStore());

    $this->actingAs($user)
        ->postJson("/api/v1/products/{$product->public_id}/reviews", ['rating' => 6])
        ->assertStatus(422)
        ->assertJsonPath('errors.0.code', 'validation_error');
});

test('a user can create, edit and delete their review of a product', function () {
    $user = User::factory()->create();
    $store = reviewTestStore();
    $product = reviewTestProduct($store);

    // شراء: طلب مدفوع يحتوي المنتج (حتى يُسمح بالتقييم).
    $order = Order::create([
        'user_id' => $user->id,
        'order_number' => 'ORD-'.uniqid(),
        'status' => 'completed',
        'payment_status' => 'paid',
        'shipping_address' => [],
        'paid_at' => now(),
    ]);
    $sub = SubOrder::create([
        'order_id' => $order->id,
        'store_id' => $store->id,
        'status' => 'completed',
        'payment_status' => 'paid',
        'total_minor' => $product->price_minor,
    ]);
    OrderItem::create([
        'order_id' => $order->id,
        'sub_order_id' => $sub->id,
        'store_id' => $store->id,
        'product_id' => $product->id,
        'product_name' => $product->name,
        'unit_price_minor' => $product->price_minor,
        'quantity' => 1,
        'line_total_minor' => $product->price_minor,
    ]);

    $this->actingAs($user)
        ->postJson("/api/v1/products/{$product->public_id}/reviews", ['rating' => 5, 'comment' => 'ممتاز'])
        ->assertStatus(201)
        ->assertJsonPath('data.rating', 5)
        ->assertJsonPath('meta.rating', 5)
        ->assertJsonPath('meta.reviews_count', 1);

    // إعادة الإرسال تُعدّل التقييم نفسه بدل إنشاء آخر.
    $this->actingAs($user)
        ->postJson("/api/v1/products/{$product->public_id}/reviews", ['rating' => 4])
        ->assertStatus(200)
        ->assertJsonPath('data.rating', 4)
        ->assertJsonPath('meta.reviews_count', 1);

    expect(ProductReview::query()->count())->toBe(1);

    $this->actingAs($user)
        ->deleteJson("/api/v1/products/{$product->public_id}/reviews")
        ->assertOk()
        ->assertJsonPath('meta.reviews_count', 0);

    // الحذف مرة أخرى = لا يوجد تقييم.
    $this->actingAs($user)
        ->deleteJson("/api/v1/products/{$product->public_id}/reviews")
        ->assertNotFound();

    expect(ProductReview::query()->count())->toBe(0);
});

test('product list and show expose rating aggregates from real reviews', function () {
    $store = reviewTestStore();
    $product = reviewTestProduct($store);
    $alice = User::factory()->create();
    $bob = User::factory()->create();

    ProductReview::create(['product_id' => $product->id, 'user_id' => $alice->id, 'rating' => 5, 'status' => 'active']);
    ProductReview::create(['product_id' => $product->id, 'user_id' => $bob->id, 'rating' => 4, 'status' => 'active']);
    // تقييم غير معتمد لا يُحتسب.
    ProductReview::create([
        'product_id' => $product->id,
        'user_id' => User::factory()->create()->id,
        'rating' => 1,
        'status' => ProductReview::STATUS_PENDING,
    ]);

    $this->getJson('/api/v1/products?store_id='.$store->id)
        ->assertOk()
        ->assertJsonPath('data.0.rating', 4.5)
        ->assertJsonPath('data.0.reviews_count', 2);

    $this->getJson('/api/v1/products/'.$product->public_id)
        ->assertOk()
        ->assertJsonPath('data.rating', 4.5)
        ->assertJsonPath('data.reviews_count', 2);
});

test('store page exposes rating, completed orders and affiliate commission', function () {
    $store = reviewTestStore();
    $product = reviewTestProduct($store);

    ProductReview::create([
        'product_id' => $product->id,
        'user_id' => User::factory()->create()->id,
        'rating' => 4,
        'status' => 'active',
    ]);

    $this->getJson('/api/v1/stores/'.$store->slug)
        ->assertOk()
        ->assertJsonPath('data.rating', 4)
        ->assertJsonPath('data.reviews_count', 1)
        ->assertJsonPath('data.orders_count', 0)
        ->assertJsonPath('data.affiliate_commission_percent', 15);
});

test('store reviews endpoint lists store product reviews with summary', function () {
    $store = reviewTestStore();
    $product = reviewTestProduct($store);
    $user = User::factory()->create(['name' => 'محمد']);

    ProductReview::create([
        'product_id' => $product->id,
        'user_id' => $user->id,
        'rating' => 5,
        'comment' => 'رائع',
        'status' => 'active',
        'created_at' => now(),
    ]);

    $this->getJson('/api/v1/stores/'.$store->slug.'/reviews')
        ->assertOk()
        ->assertJsonPath('data.0.rating', 5)
        ->assertJsonPath('data.0.comment', 'رائع')
        ->assertJsonPath('data.0.user.name', 'محمد')
        ->assertJsonPath('data.0.product.public_id', $product->public_id)
        ->assertJsonPath('meta.rating', 5)
        ->assertJsonPath('meta.reviews_count', 1);
});

test('inactive stores and unknown slugs return 404 for reviews', function () {
    $store = reviewTestStore('suspended-review-store');
    $store->update(['status' => 'suspended']);

    $this->getJson('/api/v1/stores/suspended-review-store/reviews')->assertNotFound();
    $this->getJson('/api/v1/stores/no-such-store/reviews')->assertNotFound();
});
