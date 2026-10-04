<?php

namespace App\Domain\Influencers\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Influencer;
use App\Models\InfluencerCampaign;
use App\Models\Product;
use App\Models\TrackingLink;
use App\Support\Api\ApiResponse;
use App\Support\Api\ErrorCode;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class InfluencerTrackingLinkController extends Controller
{
    /**
     * List all tracking links for this influencer.
     */
    public function index(Request $request): JsonResponse
    {
        $influencer = Influencer::where('user_id', $request->user()->id)->firstOrFail();

        $links = $influencer->trackingLinks()
            ->with(['campaign', 'store', 'product'])
            ->withCount('clicks')
            ->orderBy('created_at', 'desc')
            ->get();

        return ApiResponse::success($links->map(fn (TrackingLink $link) => $this->formatLink($link))->values());
    }

    /**
     * Create a new tracking link for a campaign.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'campaign_id' => ['required', 'string', 'exists:influencer_campaigns,public_id'],
            'product_id' => ['nullable', 'string', 'exists:products,public_id'],
        ]);

        $influencer = Influencer::where('user_id', $request->user()->id)->firstOrFail();
        $campaign = InfluencerCampaign::where('public_id', $validated['campaign_id'])
            ->where('status', 'active')
            ->firstOrFail();

        // Check that the influencer is eligible for this campaign
        $isEligible = $campaign->is_public_to_influencers
            || $campaign->targetInfluencers()->where('influencer_id', $influencer->id)->exists();

        if (! $isEligible) {
            return ApiResponse::error(ErrorCode::FORBIDDEN, 'غير مؤهل لهذه الحملة.');
        }

        $code = $influencer->username.'-'.Str::random(6);
        // Ensure uniqueness
        while (TrackingLink::where('code', $code)->exists()) {
            $code = $influencer->username.'-'.Str::random(6);
        }

        $link = TrackingLink::create([
            'public_id' => Str::random(12),
            'influencer_id' => $influencer->id,
            'store_id' => $campaign->store_id,
            'influencer_campaign_id' => $campaign->id,
            'product_id' => ! empty($validated['product_id'])
                ? Product::where('public_id', $validated['product_id'])->value('id')
                : null,
            'code' => $code,
        ]);

        return ApiResponse::success($this->formatLink($link), [], 201);
    }

    private function formatLink(TrackingLink $link): array
    {
        return [
            'id' => $link->public_id,
            'code' => $link->code,
            'url' => url('/api/v1/track/'.$link->code),
            'clicks' => $link->clicks_count ?? 0,
            'campaign' => $link->campaign ? [
                'id' => $link->campaign->public_id,
                'name' => $link->campaign->name,
            ] : null,
            'store' => $link->store ? [
                'id' => $link->store->public_id,
                'name' => $link->store->name,
            ] : null,
            'created_at' => $link->created_at?->toIso8601String(),
        ];
    }
}
