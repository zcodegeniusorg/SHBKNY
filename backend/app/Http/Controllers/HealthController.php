<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class HealthController extends Controller
{
    /**
     * Health Check
     *
     * Returns the unified response shape and verifies the database connection.
     *
     * @response {"data":{"status":"ok"},"meta":{},"errors":[]}
     * @response 503 {"data":{},"meta":{},"errors":[{"code":"SERVICE_UNAVAILABLE","message":"Database connection failed"}]}
     */
    public function __invoke(): JsonResponse
    {
        try {
            DB::connection()->getPdo();

            return response()->json([
                'data' => ['status' => 'ok'],
                'meta' => new \stdClass,
                'errors' => [],
            ]);
        } catch (\Throwable $e) {
            report($e);

            return response()->json([
                'data' => new \stdClass,
                'meta' => new \stdClass,
                'errors' => [['code' => 'SERVICE_UNAVAILABLE', 'message' => 'Database connection failed']],
            ], 503);
        }
    }
}
