<?php

namespace App\Domain\Content\Http\Controllers;

use App\Domain\Content\Http\Resources\LegalPageListResource;
use App\Domain\Content\Http\Resources\PublicLegalPageResource;
use App\Http\Controllers\Controller;
use App\Models\LegalPage;
use App\Support\Api\ApiResponse;
use App\Support\Api\ErrorCode;
use Illuminate\Http\JsonResponse;

class LegalPageController extends Controller
{
    /**
     * @group Content
     *
     * قائمة الصفحات القانونية المنشورة (عام — بدون مصادقة).
     *
     * @response 200 scenario="تم" {"data":[{"key":"terms","title":"الشروط والأحكام","version":1,"is_mandatory":true}],"meta":{},"errors":[]}
     */
    public function index(): JsonResponse
    {
        $pages = LegalPage::query()
            ->where('is_active', true)
            ->orderBy('key')
            ->get();

        return ApiResponse::success(LegalPageListResource::collection($pages));
    }

    /**
     * @group Content
     *
     * صفحة قانونية منشورة (عام — بدون مصادقة).
     *
     * @urlParam key string required المفتاح (terms|privacy-policy|...).
     *
     * @response 200 scenario="موجودة" {"data":{"key":"terms","title":"الشروط والأحكام","content":"...","version":1,"updated_at":"..."},"meta":{},"errors":[]}
     * @response 404 scenario="غير موجودة أو غير منشورة" {"data":{},"meta":{},"errors":[{"code":"not_found","message":"Legal page not found."}]}
     */
    public function show(string $key): JsonResponse
    {
        $page = LegalPage::query()
            ->where('key', $key)
            ->where('is_active', true)
            ->first();

        if (! $page) {
            return ApiResponse::error(ErrorCode::NOT_FOUND, 'Legal page not found.');
        }

        return ApiResponse::success(new PublicLegalPageResource($page));
    }
}
