<?php

namespace App\Domain\Influencers\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Influencer;
use App\Models\InfluencerCampaign;
use App\Models\Product;
use App\Support\Api\ApiResponse;
use App\Support\Api\ErrorCode;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class InfluencerCampaignController extends Controller
{
    /**
     * List campaigns available for this influencer.
     */
    public function index(Request $request): JsonResponse
    {
        $influencer = Influencer::where('user_id', $request->user()->id)->firstOrFail();

        // Campaigns are available if:
        // - status is 'active'
        // - AND (is_public_to_influencers = true OR this influencer is in targets)
        // - AND the influencer is attached to the store that owns the campaign (maybe?)

        $campaigns = InfluencerCampaign::where('status', 'active')
            ->where(function ($query) use ($influencer) {
                $query->where('is_public_to_influencers', true)
                    ->orWhereHas('targetInfluencers', function ($q) use ($influencer) {
                        $q->where('influencer_id', $influencer->id);
                    });
            })
            ->with('store')
            ->orderBy('created_at', 'desc')
            ->get();

        return ApiResponse::success($campaigns->map(fn (InfluencerCampaign $c) => [
            'id' => $c->public_id,
            'store' => [
                'id' => $c->store->public_id,
                'name' => $c->store->name,
            ],
            'name' => $c->name,
            'commission_type' => $c->commission_type,
            'commission_value_minor' => $c->commission_value_minor,
            ...$c->commissionDisplay(),
            'starts_at' => $c->starts_at?->toIso8601String(),
            'ends_at' => $c->ends_at?->toIso8601String(),
            'terms' => $c->terms,
            'applies_to_all_products' => $c->applies_to_all_products,
        ])->values());
    }

    /**
     * Get products available for a specific campaign.
     */
    public function products(Request $request, string $campaign): JsonResponse
    {
        $influencer = Influencer::where('user_id', $request->user()->id)->firstOrFail();

        $campaignModel = InfluencerCampaign::where('public_id', $campaign)
            ->where('status', 'active')
            ->with(['store', 'products'])
            ->firstOrFail();

        // Check if eligible
        $isEligible = $campaignModel->is_public_to_influencers
            || $campaignModel->targetInfluencers()->where('influencer_id', $influencer->id)->exists();

        if (! $isEligible) {
            return ApiResponse::error(ErrorCode::FORBIDDEN, 'غير مؤهل لهذه الحملة.');
        }

        if ($campaignModel->applies_to_all_products) {
            // Get all products from the store
            $products = Product::where('store_id', $campaignModel->store_id)
                ->active()
                ->take(100) // limit for performance in dropdown
                ->get();
        } else {
            $products = $campaignModel->products()
                ->active()
                ->get();
        }

        return ApiResponse::success($products->map(fn ($p) => [
            'id' => $p->public_id,
            'name' => $p->name,
            'image' => $p->primary_image ? url($p->primary_image) : null,
            'price_minor' => $p->price_minor,
        ])->values());
    }
}
