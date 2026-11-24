<?php

namespace App\Domain\Content\Http\Controllers;

use App\Domain\Content\Services\HomeService;
use App\Http\Controllers\Controller;
use App\Support\Api\ApiResponse;
use Illuminate\Http\JsonResponse;

class ServicesController extends Controller
{
    /**
     * @group Content
     *
     * صفحة الخدمات العامة: كل أقسام `services` النشطة وعناصرها المخصصة
     * (تُنشأ وتُدار من لوحة الإدارة). تقرأ من نفس كاش `/api/v1/home`.
     *
     * @response 200 scenario="تم" {"data":[{"slug":"platform-services","title":"خدمات المنصة","type":"services","order":9,"is_visible":true,"content":null,"items":[{"type":"custom","order":0,"custom":{"icon":"mdi-cog-outline","title":"خدمة","text":"وصف."}}]}],"meta":{},"errors":[]}
     */
    public function index(HomeService $home): JsonResponse
    {
        $sections = array_values(
            array_filter(
                $home->getSections(),
                fn (array $section): bool => ($section['type'] ?? '') === 'services',
            ),
        );

        return ApiResponse::success($sections);
    }
}
