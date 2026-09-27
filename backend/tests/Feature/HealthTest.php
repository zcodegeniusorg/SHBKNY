<?php

use Tests\Support\ApiContract;

test('health returns ok with unified shape', function () {
    $response = $this->getJson('/api/v1/health');

    $response->assertOk()
        ->assertJson([
            'data' => ['status' => 'ok'],
            'errors' => [],
        ])
        ->assertJsonStructure(['data', 'meta', 'errors']);
});

test('health response matches the OpenAPI schema', function () {
    $response = $this->getJson('/api/v1/health');

    ApiContract::assertValid($response);
});
