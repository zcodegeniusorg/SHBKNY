<?php

namespace App\Domain\Users\Http\Controllers;

use App\Domain\Users\Http\Requests\StoreConsentRequest;
use App\Domain\Users\Http\Resources\RequiredConsentResource;
use App\Domain\Users\Http\Resources\UserConsentResource;
use App\Domain\Users\Models\UserConsent;
use App\Domain\Users\Services\ConsentService;
use App\Http\Controllers\Controller;
use App\Support\Api\ApiResponse;
use App\Support\Api\Pagination;
use App\Support\Audit\AuditService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ConsentController extends Controller
{
    public function __construct(private readonly ConsentService $consents) {}

    /**
     * @group Users
     *
     * موافقات المستخدم الحالي على السياسات.
     *
     * @queryParam page int رقم الصفحة.
     */
    public function index(Request $request): JsonResponse
    {
        $consents = $request->user()->consents()
            ->latest('id')
            ->paginate(Pagination::perPage($request));

        return ApiResponse::paginate($consents);
    }

    /**
     * @group Users
     *
     * السياسات الإلزامية التي ما زال المستخدم بحاجة للموافقة عليها (نسخة الحالية).
     *
     * @response 200 scenario="تم" {"data":[{"key":"terms","title":"الشروط والأحكام","version":2}],"meta":{},"errors":[]}
     */
    public function required(Request $request): JsonResponse
    {
        $pages = $this->consents->requiredFor($request->user());

        return ApiResponse::success(RequiredConsentResource::collection($pages));
    }

    /**
     * @group Users
     *
     * تسجيل موافقة/رفض على سياسة (idempotent لكل إصدار).
     *
     * @bodyParam policy_key string required مفتاح السياسة.
     * @bodyParam policy_version string required إصدار السياسة.
     * @bodyParam consent_type string نوع الموافقة (agreement|rejection).
     *
     * @response 201 scenario="تم" {"data":{"id":1,"policy_key":"privacy_policy","policy_version":"1"},"meta":{},"errors":[]}
     */
    public function store(StoreConsentRequest $request): JsonResponse
    {
        $user = $request->user();
        $data = $request->validated();

        $page = $this->consents->resolveActive($data['policy_key']);
        $this->consents->validateOne($page, $data);

        $consent = UserConsent::firstOrCreate(
            [
                'user_id' => $user->id,
                'policy_key' => $page->key,
                'policy_version' => (string) $page->version,
            ],
            [
                'consent_type' => $data['consent_type'] ?? 'agreement',
                'consented_at' => now(),
                'ip' => $request->ip(),
            ],
        );

        if ($consent->wasRecentlyCreated) {
            AuditService::log('user.consent', $consent, [], [
                'policy_key' => $page->key,
                'policy_version' => (string) $page->version,
                'consent_type' => $consent->consent_type,
            ], 'users');
        }

        return ApiResponse::success(new UserConsentResource($consent), [], $consent->wasRecentlyCreated ? 201 : 200);
    }
}
