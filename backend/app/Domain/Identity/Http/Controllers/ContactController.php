<?php

namespace App\Domain\Identity\Http\Controllers;

use App\Domain\Identity\Actions\UpdateEmailAction;
use App\Domain\Identity\Actions\UpdatePhoneAction;
use App\Domain\Identity\Http\Requests\UpdateEmailRequest;
use App\Domain\Identity\Http\Requests\UpdatePhoneRequest;
use App\Domain\Identity\Http\Resources\UserResource;
use App\Http\Controllers\Controller;
use App\Support\Api\ApiResponse;
use Illuminate\Http\JsonResponse;

class ContactController extends Controller
{
    /**
     * @group Auth
     *
     * تغيير رقم الهاتف (يتطلب OTP موثّق من قبل الرقم الجديد).
     *
     * @bodyParam phone string required رقم الهاتف الجديد.
     * @bodyParam otp string required رمز التحقق المرسل للرقم الجديد (الغرض update_phone).
     */
    public function updatePhone(UpdatePhoneRequest $request): JsonResponse
    {
        $user = (app(UpdatePhoneAction::class))->run(
            $request->user(),
            $request->string('phone')->toString(),
            $request->string('otp')->toString(),
        );

        return ApiResponse::success(new UserResource($user));
    }

    /**
     * @group Auth
     *
     * تغيير البريد الإلكتروني (يتطلب OTP موثّق من قبل البريد الجديد).
     *
     * @bodyParam email string required البريد الإلكتروني الجديد.
     * @bodyParam otp string required رمز التحقق المرسل للبريد الجديد (الغرض update_email).
     */
    public function updateEmail(UpdateEmailRequest $request): JsonResponse
    {
        $user = (app(UpdateEmailAction::class))->run(
            $request->user(),
            $request->string('email')->toString(),
            $request->string('otp')->toString(),
        );

        return ApiResponse::success(new UserResource($user));
    }
}
