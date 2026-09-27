<?php

use App\Models\User;
use App\Support\Api\ApiException;
use App\Support\Api\ApiResponse;
use App\Support\Api\ErrorCode;
use App\Support\Api\Pagination;
use App\Support\Audit\AuditService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Route;
use Tests\Support\ApiContract;
use Tests\Support\ApiContractViolation;

uses(RefreshDatabase::class);

test('unknown api route returns NOT_FOUND with unified error shape', function () {
    $this->getJson('/api/v1/unknown-route')
        ->assertNotFound()
        ->assertJsonPath('errors.0.code', 'not_found')
        ->assertJsonPath('errors.0.message', 'Resource not found.')
        ->assertJsonStructure(['data', 'meta', 'errors' => [['code', 'message']]]);
});

test('validation failures return VALIDATION_ERROR with field details', function () {
    Route::post('/api/v1/test-validation', fn () => request()->validate([
        'email' => 'required|email',
    ]));

    $this->postJson('/api/v1/test-validation', ['email' => 'not-an-email'])
        ->assertStatus(422)
        ->assertJsonPath('errors.0.code', 'validation_error')
        ->assertJsonPath('errors.0.details.email.0', 'The email field must be a valid email address.')
        ->assertJsonStructure(['data', 'meta', 'errors' => [['code', 'message', 'details']]]);
});

test('ApiException carries its fixed status and code', function () {
    Route::post('/api/v1/test-forbidden', fn () => throw new ApiException(ErrorCode::FORBIDDEN, 'No.'));

    $this->postJson('/api/v1/test-forbidden')
        ->assertForbidden()
        ->assertJsonPath('errors.0.code', 'forbidden')
        ->assertJsonPath('errors.0.message', 'No.');
});

test('insufficient stock maps to a 409 conflict', function () {
    Route::post('/api/v1/test-stock', fn () => throw new ApiException(ErrorCode::INSUFFICIENT_STOCK, 'Stock too low.'));

    $this->postJson('/api/v1/test-stock')
        ->assertStatus(409)
        ->assertJsonPath('errors.0.code', 'insufficient_stock');
});

test('locale middleware honours X-Locale and falls back to the default', function () {
    $this->getJson('/api/v1/health', ['X-Locale' => 'en']);
    expect(app()->getLocale())->toBe('en');

    $this->getJson('/api/v1/health', ['Accept-Language' => 'fr-FR,fr;q=0.9']);
    expect(app()->getLocale())->toBe('ar');

    $this->getJson('/api/v1/health');
    expect(app()->getLocale())->toBe('ar');
});

test('currency middleware resolves to the default for missing or unknown currencies', function () {
    $this->getJson('/api/v1/health', ['X-Currency' => 'USD']);
    expect(request()->attributes->get('currency'))->toBe('USD');

    $this->getJson('/api/v1/health', ['X-Currency' => 'JPY']);
    expect(request()->attributes->get('currency'))->toBe('EGP');

    $this->getJson('/api/v1/health');
    expect(request()->attributes->get('currency'))->toBe('EGP');
});

test('version middleware resolves default and custom versions', function () {
    $this->getJson('/api/v1/health');
    expect(request()->attributes->get('api_version'))->toBe('v1');

    $this->getJson('/api/v1/health', ['X-Api-Version' => 'v2']);
    expect(request()->attributes->get('api_version'))->toBe('v2');
});

test('paginate() renders unified meta.pagination', function () {
    Route::get('/api/v1/test-paginate', function () {
        $items = collect(range(1, 25));
        $perPage = Pagination::perPage();

        return ApiResponse::paginate(new LengthAwarePaginator(
            $items->forPage(Pagination::page(), $perPage),
            $items->count(),
            $perPage,
            Pagination::page(),
        ));
    });

    $this->getJson('/api/v1/test-paginate?per_page=10')
        ->assertOk()
        ->assertJsonStructure([
            'data',
            'meta' => [
                'pagination' => ['current_page', 'per_page', 'total', 'last_page', 'from', 'to'],
            ],
            'errors',
        ])
        ->assertJsonPath('meta.pagination.per_page', 10)
        ->assertJsonPath('meta.pagination.total', 25)
        ->assertJsonPath('meta.pagination.last_page', 3);
});

test('idempotency middleware replays the cached response for repeated keys', function () {
    Cache::flush();

    Route::post('/api/v1/test-idempotent', function () {
        Cache::increment('idem-counter');

        return ApiResponse::success(['count' => Cache::get('idem-counter')]);
    })->middleware('idempotency');

    $first = $this->postJson('/api/v1/test-idempotent', headers: ['Idempotency-Key' => 'key-abcdefgh']);
    $second = $this->postJson('/api/v1/test-idempotent', headers: ['Idempotency-Key' => 'key-abcdefgh']);

    $first->assertOk();
    $second->assertOk();

    expect($first->json('data.count'))->toBe(1);
    expect($second->json('data.count'))->toBe(1);

    $different = $this->postJson('/api/v1/test-idempotent', headers: ['Idempotency-Key' => 'key-iiiiiiii']);
    expect($different->json('data.count'))->toBe(2);
});

test('idempotency middleware rejects an invalid key', function () {
    Route::post('/api/v1/test-idempotent-invalid', fn () => ApiResponse::success())
        ->middleware('idempotency');

    $this->postJson('/api/v1/test-idempotent-invalid', headers: ['Idempotency-Key' => 'short'])
        ->assertStatus(422)
        ->assertJsonPath('errors.0.code', 'validation_error');
});

test('audit service records actor, entity, before/after and ref', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    $log = AuditService::log('user.updated', $user, ['name' => 'old'], ['name' => 'new'], 'ref-123');

    $this->assertDatabaseHas('audit_logs', [
        'id' => $log->id,
        'actor_type' => User::class,
        'actor_id' => $user->id,
        'action' => 'user.updated',
        'entity_type' => User::class,
        'entity_id' => (string) $user->id,
        'ref' => 'ref-123',
    ]);

    expect($log->old_values)->toBe(['name' => 'old'])
        ->and($log->new_values)->toBe(['name' => 'new'])
        ->and($log->ip)->not->toBeNull();
});

test('contract helper detects a schema violation', function () {
    $response = $this->getJson('/api/v1/health');

    $body = $response->json();
    $body['data']['status'] = 123; // number is not a valid string per the schema

    $response->baseResponse->setContent((string) json_encode($body));

    expect(fn () => ApiContract::assertValid($response))
        ->toThrow(ApiContractViolation::class);
});
