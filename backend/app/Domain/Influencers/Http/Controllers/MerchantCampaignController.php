<?php

namespace App\Domain\Influencers\Http\Controllers;

use App\Domain\Influencers\Http\Requests\MerchantCampaignRequest;
use App\Http\Controllers\Controller;
use App\Models\Influencer;
use App\Models\InfluencerCampaign;
use App\Models\Product;
use App\Models\Store;
use App\Support\Api\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class MerchantCampaignController extends Controller
{
    public function index(Request $request, Store $store): JsonResponse
    {
        $this->authorize('view', $store);

        $campaigns = $store->influencerCampaigns()
            ->orderBy('created_at', 'desc')
            ->get();

        return ApiResponse::success(
            $campaigns->map(fn (InfluencerCampaign $c) => $this->formatCampaign($c))->values()
        );
    }

    public function store(MerchantCampaignRequest $request, Store $store): JsonResponse
    {
        $this->authorize('update', $store);

        $validated = $request->validated();

        $campaign = DB::transaction(function () use ($validated, $store) {
            $campaign = $store->influencerCampaigns()->create([
                'public_id' => Str::random(12),
                'name' => $validated['name'],
                'status' => 'draft',
                'commission_type' => $validated['commission_type'],
                'commission_value_minor' => $validated['commission_value_minor'],
                'starts_at' => $validated['starts_at'],
                'ends_at' => $validated['ends_at'] ?? null,
                'terms' => $validated['terms'] ?? null,
                'coupon_code' => $validated['coupon_code'] ?? null,
                'max_uses' => $validated['max_uses'] ?? null,
                'is_public_to_influencers' => $validated['is_public_to_influencers'],
                'applies_to_all_products' => $validated['applies_to_all_products'],
            ]);

            if (! $validated['applies_to_all_products'] && ! empty($validated['product_ids'])) {
                $productIds = Product::whereIn('public_id', $validated['product_ids'])->pluck('id');
                $campaign->products()->attach($productIds);
            }

            if (! $validated['is_public_to_influencers'] && ! empty($validated['influencer_ids'])) {
                $influencerIds = Influencer::whereIn('public_id', $validated['influencer_ids'])->pluck('id');
                $campaign->targetInfluencers()->attach($influencerIds);
            }

            return $campaign;
        });

        return ApiResponse::success($this->formatCampaign($campaign), [], 201);
    }

    public function show(Request $request, Store $store, string $campaignId): JsonResponse
    {
        $this->authorize('view', $store);

        $campaign = $store->influencerCampaigns()
            ->with(['products', 'targetInfluencers'])
            ->where('public_id', $campaignId)
            ->firstOrFail();

        return ApiResponse::success($this->formatCampaign($campaign));
    }

    public function update(MerchantCampaignRequest $request, Store $store, string $campaignId): JsonResponse
    {
        $this->authorize('update', $store);

        $campaign = $store->influencerCampaigns()->where('public_id', $campaignId)->firstOrFail();

        $validated = $request->validated();

        DB::transaction(function () use ($validated, $campaign) {
            $campaign->update([
                'name' => $validated['name'],
                'commission_type' => $validated['commission_type'],
                'commission_value_minor' => $validated['commission_value_minor'],
                'starts_at' => $validated['starts_at'],
                'ends_at' => $validated['ends_at'] ?? null,
                'terms' => $validated['terms'] ?? null,
                'coupon_code' => $validated['coupon_code'] ?? null,
                'max_uses' => $validated['max_uses'] ?? null,
                'is_public_to_influencers' => $validated['is_public_to_influencers'],
                'applies_to_all_products' => $validated['applies_to_all_products'],
            ]);

            if (! $validated['applies_to_all_products'] && ! empty($validated['product_ids'])) {
                $productIds = Product::whereIn('public_id', $validated['product_ids'])->pluck('id');
                $campaign->products()->sync($productIds);
            } else {
                $campaign->products()->detach();
            }

            if (! $validated['is_public_to_influencers'] && ! empty($validated['influencer_ids'])) {
                $influencerIds = Influencer::whereIn('public_id', $validated['influencer_ids'])->pluck('id');
                $campaign->targetInfluencers()->sync($influencerIds);
            } else {
                $campaign->targetInfluencers()->detach();
            }
        });

        return ApiResponse::success($this->formatCampaign($campaign->refresh()));
    }

    public function publish(Request $request, Store $store, string $campaignId): JsonResponse
    {
        $this->authorize('update', $store);
        $campaign = $store->influencerCampaigns()->where('public_id', $campaignId)->firstOrFail();
        $campaign->update(['status' => 'active']);

        return ApiResponse::success($this->formatCampaign($campaign));
    }

    public function destroy(Request $request, Store $store, string $campaignId): JsonResponse
    {
        $this->authorize('update', $store);
        $campaign = $store->influencerCampaigns()->where('public_id', $campaignId)->firstOrFail();
        $campaign->delete();

        return ApiResponse::success(null, [], 204);
    }

    private function formatCampaign(InfluencerCampaign $campaign): array
    {
        return [
            'id' => $campaign->public_id,
            'name' => $campaign->name,
            'status' => $campaign->status,
            'commission_type' => $campaign->commission_type,
            'commission_value_minor' => $campaign->commission_value_minor,
            ...$campaign->commissionDisplay(),
            'starts_at' => $campaign->starts_at?->toIso8601String(),
            'ends_at' => $campaign->ends_at?->toIso8601String(),
            'terms' => $campaign->terms,
            'coupon_code' => $campaign->coupon_code,
            'max_uses' => $campaign->max_uses,
            'uses_count' => $campaign->uses_count,
            'is_public_to_influencers' => $campaign->is_public_to_influencers,
            'applies_to_all_products' => $campaign->applies_to_all_products,
        ];
    }
}
