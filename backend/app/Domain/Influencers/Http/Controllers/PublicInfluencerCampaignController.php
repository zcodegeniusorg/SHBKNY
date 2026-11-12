<?php

namespace App\Domain\Influencers\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\InfluencerCampaign;
use App\Support\Api\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PublicInfluencerCampaignController extends Controller
{
    /**
     * List public active campaigns.
     * These are campaigns that are active and public to all influencers.
     */
    public function index(Request $request): JsonResponse
    {
        $perPage = $request->query('per_page', 12);

        $query = InfluencerCampaign::where('status', 'active')
            ->where('is_public_to_influencers', true)
            ->with('store')
            ->orderBy('created_at', 'desc');

        $paginator = $query->paginate((int) $perPage);

        $mappedData = collect($paginator->items())->map(fn (InfluencerCampaign $c) => [
            'id' => $c->public_id,
            'store' => $c->store ? [
                'id' => $c->store->public_id,
                'name' => $c->store->name,
            ] : null,
            'name' => $c->name,
            'commission_type' => $c->commission_type,
            'commission_value_minor' => $c->commission_value_minor,
            ...$c->commissionDisplay(),
            'starts_at' => $c->starts_at?->toIso8601String(),
            'ends_at' => $c->ends_at?->toIso8601String(),
        ]);

        return ApiResponse::success(
            $mappedData,
            ['pagination' => [
                'current_page' => $paginator->currentPage(),
                'per_page' => $paginator->perPage(),
                'total' => $paginator->total(),
                'last_page' => $paginator->lastPage(),
                'from' => $paginator->firstItem(),
                'to' => $paginator->lastItem(),
            ]]
        );
    }
}
