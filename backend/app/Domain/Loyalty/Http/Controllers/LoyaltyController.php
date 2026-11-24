<?php

namespace App\Domain\Loyalty\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\LoyaltyTransaction;
use App\Support\Api\Pagination;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class LoyaltyController extends Controller
{
    public function show(Request $request): JsonResponse
    {
        $user = $request->user();
        $balance = \App\Domain\Loyalty\Services\LoyaltyService::balance($user);

        return \App\Support\Api\ApiResponse::success([
            'balance' => $balance,
            'minor_per_point' => (int) config('loyalty.minor_per_point', 10),
            'min_redeem_points' => (int) config('loyalty.min_redeem_points', 100),
            'transactions' => \App\Models\LoyaltyTransaction::query()
                ->where('user_id', $user->id)
                ->latest('id')
                ->limit(20)
                ->get(),
        ]);
    }
}
