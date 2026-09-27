<?php

namespace App\Domain\Users\Http\Controllers;

use App\Domain\Users\Actions\DeleteAvatarAction;
use App\Domain\Users\Actions\UpdateProfileAction;
use App\Domain\Users\Actions\UploadAvatarAction;
use App\Domain\Users\Http\Requests\UpdateProfileRequest;
use App\Domain\Users\Http\Requests\UploadAvatarRequest;
use App\Domain\Users\Http\Resources\ProfileResource;
use App\Http\Controllers\Controller;
use App\Support\Api\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProfileController extends Controller
{
    /**
     * @group Users
     *
     * الملف الشخصي للمستخدم الحالي.
     *
     * @response 200 scenario="تم" {"data":{"id":1,"name":"...","role":"customer","roles":["customer"]},"meta":{},"errors":[]}
     */
    public function show(Request $request): JsonResponse
    {
        $user = $request->user();
        $this->authorize('view', $user);

        return ApiResponse::success(new ProfileResource($user));
    }

    /**
     * @group Users
     *
     * تحديث الملف الشخصي (الاسم/اللغة/العملة/البلد/المنطقة/تفضيلات الإشعارات).
     *
     * @bodyParam name string|null الاسم.
     * @bodyParam locale string|null اللغة (ar|en).
     * @bodyParam currency string|null العملة (EGP|USD|SAR).
     * @bodyParam country string|null رمز البلد (ISO 3166-1 alpha-2).
     * @bodyParam region string|null المنطقة.
     * @bodyParam notification_preferences object|null تفضيلات الإشعارات (مفاتيح منطقية).
     *
     * @response 200 scenario="تم" {"data":{"id":1,"name":"حديث","locale":"ar","currency":"egp"},"meta":{},"errors":[]}
     */
    public function update(UpdateProfileRequest $request): JsonResponse
    {
        $user = $request->user();
        $this->authorize('update', $user);

        $updated = (app(UpdateProfileAction::class))->run($user, $request->validated());

        return ApiResponse::success(new ProfileResource($updated));
    }

    /**
     * @group Users
     *
     * رفع صورة الملف الشخصي.
     *
     * @bodyParam avatar file required صورة (jpeg|png|webp، حتى 2MB).
     *
     * @response 200 scenario="تم" {"data":{"id":1,"avatar_url":"http://local/avatars/..."},"meta":{},"errors":[]}
     * @response 422 scenario="صورة غير صالحة"
     */
    public function uploadAvatar(UploadAvatarRequest $request): JsonResponse
    {
        $user = $request->user();
        $this->authorize('update', $user);

        $updated = (app(UploadAvatarAction::class))->run($user, $request->file('avatar'));

        return ApiResponse::success(new ProfileResource($updated));
    }

    /**
     * @group Users
     *
     * حذف صورة الملف الشخصي.
     *
     * @response 200 scenario="تم" {"data":{"id":1,"avatar_url":null},"meta":{},"errors":[]}
     */
    public function deleteAvatar(Request $request): JsonResponse
    {
        $user = $request->user();
        $this->authorize('update', $user);

        $updated = (app(DeleteAvatarAction::class))->run($user);

        return ApiResponse::success(new ProfileResource($updated));
    }
}
