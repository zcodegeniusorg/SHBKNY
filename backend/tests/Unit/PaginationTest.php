<?php

use App\Support\Api\Pagination;
use Illuminate\Http\Request;

test('per_page is capped at the configured maximum', function () {
    $request = Request::create('/?per_page=500', 'GET');

    expect(Pagination::perPage($request))->toBe(100)
        ->and(Pagination::page($request))->toBe(1);
});

test('per_page falls back to the default when absent', function () {
    $request = Request::create('/items', 'GET');

    expect(Pagination::perPage($request))->toBe(15);
});

test('per_page guards against zero or negative values', function () {
    $request = Request::create('/items?per_page=0', 'GET');

    expect(Pagination::perPage($request))->toBe(1);
});
