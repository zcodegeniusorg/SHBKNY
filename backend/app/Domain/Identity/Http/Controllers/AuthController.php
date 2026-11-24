<?php

namespace App\Domain\Identity\Http\Controllers;

use App\Domain\Identity\Actions\LoginAction;
use App\Domain\Identity\Actions\LogoutAction;
use App\Domain\Identity\Actions\RegisterUserAction;
use App\Domain\Identity\Actions\ResendOtpAction;
use App\Domain\Identity\Actions\VerifyOtpAction;
use App\Domain\Identity\Http\Requests\LoginRequest;
use App\Domain\Identity\Http\Requests\RegisterRequest;
use App\Domain\Identity\Http\Requests\ResendOtpRequest;
use App\Domain\Identity\Http\Requests\VerifyOtpRequest;
use App\Domain\Identity\Http\Resources\AuthSessionResource;
use App\Domain\Identity\Http\Resources\UserResource;
use App\Domain\Identity\Services\ContactHasher;
use App\Http\Controllers\Controller;
use App\Support\Api\ApiResponse;
use App\Support\Api\Pagination;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AuthController extends Controller
{
    /**
     * @group Auth
     *
     * تسجيل حساب جديد.
     *
     * @bodyParam name string required اسم المستخدم.
     * @bodyParam email string|null البريد الإلكتروني (مطلوب إن لم يوجد phone).
     * @bodyParam phone string|null رقم الهاتف (مطلوب إن لم يوجد email).
     * @bodyParam password string required كلمة المرور (8+ أحرف).
     * @bodyParam password_confirmation string required تأكيد كلمة المرور.
     *
     * @response 201 scenario="تم" {"data":{"user":{},"otp":{"expires_in":300},"contact":"a***@example.com"},"meta":{},"errors":[]}
     */
    public function register(RegisterRequest $request): JsonResponse
    {
        $result = (app(RegisterUserAction::class))->run($request->validated());

        $contactMasked = ContactHasher::isEmail($result['contact'])
            ? ContactHasher::maskEmail($result['contact'])
            : ContactHasher::maskPhone($result['contact']);

        return ApiResponse::success(array_filter([
            'user' => new UserResource($result['user']),
            'otp' => $result['otp'],
            'contact' => $contactMasked,
            // Present only while verification is switched off (testing phase).
            'token' => $result['token'] ?? null,
            'token_type' => isset($result['token']) ? 'Bearer' : null,
        ], fn ($value, $key) => $key === 'otp' || $value !== null, ARRAY_FILTER_USE_BOTH), [], 201);
    }

    /**
     * @group Auth
     *
     * تسجيل الدخول بكلمة المرور.
     *
     * @bodyParam identifier string required البريد الإلكتروني أو رقم الهاتف.
     * @bodyParam password string required كلمة المرور.
     *
     * @response 200 scenario="تم" {"data":{"user":{},"token":"1|abc...","token_type":"Bearer"},"meta":{},"errors":[]}
     * @response 401 scenario="خطأ في البيانات" {"data":{},"meta":{},"errors":[{"code":"unauthenticated","message":"بيانات الدخول غير صحيحة."}]}
     */
    public function login(LoginRequest $request): JsonResponse
    {
        $otp = $request->filled('otp') ? $request->string('otp')->toString() : null;
        $result = (app(LoginAction::class))->run(
            $request->string('identifier')->toString(),
            $request->string('password')->toString(),
            $otp,
        );

        return ApiResponse::success([
            'user' => new UserResource($result['user']),
            'token' => $result['token'],
            'token_type' => 'Bearer',
        ]);
    }

    /**
     * @group Auth
     *
     * التحقق من رمز OTP (register / login / forgot_password).
     *
     * @bodyParam purpose string required الغرض: register|login|forgot_password.
     * @bodyParam contact string required البريد أو الهاتف الذي أُرسل إليه الرمز.
     * @bodyParam code string required رمز التحقق المكوّن من 6 أرقام.
     *
     * @response 200 scenario="authenticated"
     * @response 200 scenario="forgot" {"data":{"mode":"forgot_password","ticket":"..."},"meta":{},"errors":[]}
     */
    public function verifyOtp(VerifyOtpRequest $request): JsonResponse
    {
        $result = (app(VerifyOtpAction::class))->run(
            $request->string('purpose')->toString(),
            $request->string('contact')->toString(),
            $request->string('code')->toString(),
        );

        if ($result['mode'] === 'forgot_password') {
            return ApiResponse::success([
                'mode' => 'forgot_password',
                'ticket' => $result['ticket'],
            ]);
        }

        return ApiResponse::success([
            'user' => new UserResource($result['user']),
            'token' => $result['token'],
            'token_type' => 'Bearer',
        ], [], 201);
    }

    /**
     * @group Auth
     *
     * إعادة إرسال رمز OTP.
     *
     * @bodyParam purpose string required الغرض: register|login|forgot_password|update_phone|update_email.
     * @bodyParam contact string required البريد أو الهاتف.
     *
     * @response 200 scenario="تم"
     * @response 429 scenario="مهلة إعادة الإرسال"
     */
    public function resendOtp(ResendOtpRequest $request): JsonResponse
    {
        $result = (app(ResendOtpAction::class))->run(
            $request->string('purpose')->toString(),
            $request->string('contact')->toString(),
        );

        return ApiResponse::success(['otp' => $result['otp']]);
    }

    /**
     * @group Auth
     *
     * تسجيل الخروج (جهاز واحد أو الجلسات كلها).
     *
     * @bodyParam all boolean اجباري logout من جميع الجلسات (افتراضي false).
     */
    public function logout(Request $request): JsonResponse
    {
        (new LogoutAction)->run($request->user(), $request->boolean('all'));

        return ApiResponse::success();
    }

    /**
     * @group Auth
     *
     * الملف الشخصي للمستخدم الحالي.
     *
     * @response 200 scenario="تم" {"data":{"id":1,"name":"اسم","email":"a***@example.com","phone":null,"email_verified_at":null,"phone_verified_at":null,"role":"customer","is_active":true,"locale":"ar","currency":"egp","created_at":"2026-01-01T00:00:00+00:00"},"meta":{},"errors":[]}
     */
    public function me(Request $request): JsonResponse
    {
        return ApiResponse::success(new UserResource($request->user()));
    }

    /**
     * @group Auth
     *
     * جلسات الدخول النشطة.
     *
     * @queryParam page int رقم الصفحة.
     * @queryParam per_page int عدد النتائج (الحد الأقصى 100).
     *
     * @response 200 scenario="تم" {"data":[{"id":1,"device":"web","ip":"127.0.0.1","user_agent":"...","last_active_at":"2026-01-01T00:00:00+00:00","is_current":true}],"meta":{"pagination":{"current_page":1,"per_page":15,"total":1,"last_page":1,"from":1,"to":1}},"errors":[]}
     */
    public function sessions(Request $request): JsonResponse
    {
        $sessions = $request->user()->authSessions()->latest('id')->paginate(Pagination::perPage($request));

        return ApiResponse::success(
            AuthSessionResource::collection($sessions->items()),
            ['pagination' => [
                'current_page' => $sessions->currentPage(),
                'per_page' => $sessions->perPage(),
                'total' => $sessions->total(),
                'last_page' => $sessions->lastPage(),
                'from' => $sessions->firstItem(),
                'to' => $sessions->lastItem(),
            ]],
        );
    }
}
