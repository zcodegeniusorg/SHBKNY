<?php

namespace App\Domain\Identity\Http\Controllers;

use App\Domain\Identity\Actions\ChangePasswordAction;
use App\Domain\Identity\Actions\ForgotPasswordAction;
use App\Domain\Identity\Actions\ResetPasswordAction;
use App\Domain\Identity\Http\Requests\ChangePasswordRequest;
use App\Domain\Identity\Http\Requests\ForgotPasswordRequest;
use App\Domain\Identity\Http\Requests\ResetPasswordRequest;
use App\Domain\Identity\Http\Resources\UserResource;
use App\Domain\Identity\Services\ContactHasher;
use App\Http\Controllers\Controller;
use App\Support\Api\ApiResponse;
use Illuminate\Http\JsonResponse;

class PasswordController extends Controller
{
    /**
     * @group Auth
     *
     * طلب استعادة كلمة المرور — يُرسل OTP إلى البريد إن كان الحساب موجودًا.
     *
     * @bodyParam email string required البريد الإلكتروني المسجّل.
     *
     * @response 202 scenario="إرسال" {"data":{"otp":{"expires_in":300},"contact":"a***@example.com"},"meta":{},"errors":[]}
     */
    public function forgot(ForgotPasswordRequest $request): JsonResponse
    {
        $email = $request->string('email')->toString();
        $result = (app(ForgotPasswordAction::class))->run($email);

        return ApiResponse::success(array_merge($result, [
            'contact' => ContactHasher::maskEmail($email),
            'otp' => $result['otp'] ?? null,
        ]), [], 202);
    }

    /**
     * @group Auth
     *
     * إعادة تعيين كلمة المرور بعد التحقق (ticket من validate OTP).
     *
     * @bodyParam ticket string required التذكرة من التحقق الناجح.
     * @bodyParam password string required كلمة المرور الجديدة.
     * @bodyParam password_confirmation string required تأكيد كلمة المرور.
     */
    public function reset(ResetPasswordRequest $request): JsonResponse
    {
        $result = (app(ResetPasswordAction::class))->run(
            $request->string('ticket')->toString(),
            $request->string('password')->toString(),
        );

        return ApiResponse::success([
            'user' => new UserResource($result['user']),
            'token' => $result['token'],
            'token_type' => 'Bearer',
        ], [], 200);
    }

    /**
     * @group Auth
     *
     * تغيير كلمة المرور للمستخدم الحالي.
     *
     * @bodyParam current_password string required كلمة المرور الحالية.
     * @bodyParam password string required كلمة المرور الجديدة.
     * @bodyParam password_confirmation string required تأكيد كلمة المرور.
     */
    public function change(ChangePasswordRequest $request): JsonResponse
    {
        $user = (app(ChangePasswordAction::class))->run(
            $request->user(),
            $request->string('current_password')->toString(),
            $request->string('password')->toString(),
        );

        return ApiResponse::success(new UserResource($user));
    }
}
