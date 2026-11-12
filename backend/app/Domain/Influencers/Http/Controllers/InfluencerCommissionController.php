<?php

namespace App\Domain\Influencers\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Commission;
use App\Models\Influencer;
use App\Support\Api\ApiResponse;
use App\Support\Commerce\Money;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class InfluencerCommissionController extends Controller
{
    /**
     * List commissions for this influencer with summary stats.
     */
    public function index(Request $request): JsonResponse
    {
        $influencer = Influencer::where('user_id', $request->user()->id)->firstOrFail();

        $commissions = $influencer->commissions()
            ->with(['order', 'campaign'])
            ->orderBy('created_at', 'desc')
            ->get();

        $pending = $commissions->where('status', 'pending')->sum('value_minor');
        $payable = $commissions->where('status', 'payable')->sum('value_minor');
        $paid = $commissions->where('status', 'paid')->sum('value_minor');

        /*
         * القائمة في `data` والملخص في `meta` — النمط نفسه في
         * `ApiResponse::paginate` (بيانات/ترقيم)، فالت ENTITY الوحيد في كل
         * الـAPI هو `{data, meta, errors}`.
         */
        return ApiResponse::success(
            $commissions->map(fn (Commission $c) => [
                'id' => $c->id,
                'status' => $c->status,
                'type' => $c->type,
                'value_minor' => $c->value_minor,
                'value' => Money::toMajor((int) $c->value_minor),
                'campaign' => $c->campaign ? [
                    'id' => $c->campaign->public_id,
                    'name' => $c->campaign->name,
                ] : null,
                'order_number' => $c->order?->order_number,
                'created_at' => $c->created_at?->toIso8601String(),
            ])->values(),
            [
                'summary' => [
                    'pending_minor' => (int) $pending,
                    'payable_minor' => (int) $payable,
                    'paid_minor' => (int) $paid,
                    /* للعرض: الوحدة الرئيسية بعملة المنصة — الطلب يُنشأ بـ`Money::code()` [2.2.6]. */
                    'pending' => Money::toMajor((int) $pending),
                    'payable' => Money::toMajor((int) $payable),
                    'paid' => Money::toMajor((int) $paid),
                ],
                'currency' => Money::code(),
            ],
        );
    }
}
