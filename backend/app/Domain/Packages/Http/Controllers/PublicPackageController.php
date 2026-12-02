<?php

namespace App\Domain\Packages\Http\Controllers;

use App\Domain\Packages\Http\Resources\PackageResource;
use App\Http\Controllers\Controller;
use App\Models\Package;
use App\Support\Api\ApiResponse;
use Illuminate\Http\JsonResponse;

/**
 * S10 — قائمة الباقات المتاحة للجميع (التعريفات من DB).
 */
class PublicPackageController extends Controller
{
    /**
     * @group Packages
     *
     * الباقات والميزات المتاحة.
     *
     * @response 200 scenario="تم" {"data":[],"meta":{},"errors":[]}
     */
    public function index(): JsonResponse
    {
        if (! \App\Domain\Packages\Services\SubscriptionService::enabled()) {
            return ApiResponse::success([], ['enabled' => false]);
        }

        $packages = Package::query()
            ->where('is_active', true)
            ->with('features')
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get();

        return ApiResponse::success(PackageResource::collection($packages));
    }
}
