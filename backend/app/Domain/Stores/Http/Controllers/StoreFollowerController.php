<?php

namespace App\Domain\Stores\Http\Controllers;

use App\Domain\Stores\Actions\StoreSlugRedirectAction;
use App\Http\Controllers\Controller;
use App\Models\StoreFollower;
use App\Support\Api\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class StoreFollowerController extends Controller
{
    /**
     * @group Stores
     *
     * متابعة متجر. يتطلب تسجيل دخول.
     *
     * @urlParam slug string required رابط المتجر.
     *
     * @response 201 scenario="تمت المتابعة" {"data":{"followers_count":42},"meta":{},"errors":[]}
     * @response 422 scenario="متابَع مسبقًا" {"data":null,"meta":{},"errors":["أنت تتابع هذا المتجر مسبقًا."]}
     * @response 404 scenario="غير موجود"
     */
    public function follow(Request $request, string $slug): JsonResponse
    {
        $store = app(StoreSlugRedirectAction::class)->resolve($slug);
        abort_unless($store !== null && $store->isActive(), 404);

        $user = $request->user();

        if ($store->followers()->where('user_id', $user->id)->exists()) {
            return ApiResponse::error('ALREADY_FOLLOWING', 'أنت تتابع هذا المتجر مسبقًا.', 422);
        }

        StoreFollower::create([
            'user_id' => $user->id,
            'store_id' => $store->id,
        ]);

        $count = $store->followers()->count();

        return ApiResponse::success(['followers_count' => $count], [], 201);
    }

    /**
     * @group Stores
     *
     * إلغاء متابعة متجر. يتطلب تسجيل دخول.
     *
     * @urlParam slug string required رابط المتجر.
     *
     * @response 200 scenario="تم الإلغاء" {"data":{"followers_count":41},"meta":{},"errors":[]}
     * @response 404 scenario="غير موجود"
     */
    public function unfollow(Request $request, string $slug): JsonResponse
    {
        $store = app(StoreSlugRedirectAction::class)->resolve($slug);
        abort_unless($store !== null && $store->isActive(), 404);

        $store->followers()->where('user_id', $request->user()->id)->delete();

        $count = $store->followers()->count();

        return ApiResponse::success(['followers_count' => $count]);
    }
}
