<?php

use App\Domain\Analytics\Jobs\RecordAnalyticsEvent;
use App\Models\AnalyticsEvent;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Queue;
use Tests\Support\ApiContract;

uses(RefreshDatabase::class);

test('public collector persists a valid event and returns 202', function () {
    $response = $this->postJson('/api/v1/analytics/collect', [
        'type' => 'product_view',
        'session_id' => 'sess-1',
        'device' => 'web',
        'payload' => ['product_slug' => 'macbook-air', 'qty' => 1],
    ]);

    $response->assertStatus(202)->assertJsonPath('data', []);

    $event = AnalyticsEvent::query()->first();

    expect($event)->not->toBeNull()
        ->and($event->type)->toBe('product_view')
        ->and($event->session_id)->toBe('sess-1')
        ->and($event->device)->toBe('web')
        ->and($event->payload)->toBe(['product_slug' => 'macbook-air', 'qty' => 1])
        ->and($event->user_id)->toBeNull();
});

test('collector records the authenticated user on the event', function () {
    $user = User::factory()->create();

    $this->actingAs($user)->postJson('/api/v1/analytics/collect', [
        'type' => 'favorite',
    ])->assertStatus(202);

    expect(AnalyticsEvent::query()->first()->user_id)->toBe($user->id);
});

test('collector accepts a minimal payload with only the type', function () {
    $this->postJson('/api/v1/analytics/collect', ['type' => 'search'])
        ->assertStatus(202);

    $event = AnalyticsEvent::query()->first();

    expect($event)->not->toBeNull()
        ->and($event->type)->toBe('search')
        ->and($event->payload)->toBeNull();
});

test('collector rejects unknown event types with a validation error', function () {
    $this->postJson('/api/v1/analytics/collect', ['type' => 'made_up_event'])
        ->assertStatus(422)
        ->assertJsonPath('errors.0.code', 'validation_error');
});

test('collector queues the event asynchronously instead of writing synchronously', function () {
    Queue::fake();

    $this->postJson('/api/v1/analytics/collect', [
        'type' => 'search',
        'payload' => ['q' => 'x'],
    ])->assertStatus(202);

    Queue::assertPushed(RecordAnalyticsEvent::class, function (RecordAnalyticsEvent $job) {
        return $job->type === 'search' && $job->payload === ['q' => 'x'];
    });

    expect(AnalyticsEvent::query()->count())->toBe(0);
});

test('collector is rate limited by the analytics limiter', function () {
    config(['rate_limits.analytics.per_minute' => 1]);

    $this->postJson('/api/v1/analytics/collect', ['type' => 'search'])->assertStatus(202);

    $this->postJson('/api/v1/analytics/collect', ['type' => 'search'])
        ->assertStatus(429)
        ->assertJsonPath('errors.0.code', 'rate_limited');
});

test('collect response satisfies the OpenAPI contract', function () {
    ApiContract::assertValid(
        $this->postJson('/api/v1/analytics/collect', [
            'type' => 'banner_impression',
            'session_id' => 'sess-42',
            'payload' => ['banner_id' => 7, 'position' => 'top'],
        ]),
    );
});
