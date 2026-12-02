<?php

namespace App\Domain\Packages\Http\Controllers;

use App\Domain\Packages\Http\Requests\ChangePlanRequest;
use App\Domain\Packages\Http\Requests\SubscribeRequest;
use App\Domain\Packages\Http\Resources\PackageResource;
use App\Domain\Packages\Http\Resources\SubscriptionInvoiceResource;
use App\Domain\Packages\Http\Resources\SubscriptionResource;
use App\Domain\Packages\Services\SubscriptionService;
use App\Http\Controllers\Controller;
use App\Models\Package;
use App\Models\Subscription;
use App\Models\SubscriptionInvoice;
use App\Support\Api\ApiException;
use App\Support\Api\ApiResponse;
use App\Support\Api\ErrorCode;
use App\Support\Api\Pagination;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * S10 — اشتراكات الباقات للتاجر (مقارنة/اشتراك/تغيير/إلغاء/فواتير).
 */
class SubscriptionController extends Controller
{
    public function __construct(private readonly SubscriptionService $subscriptions) {}

    /**
     * @group Subscriptions
     *
     * اشتراكات متاجر المستخدم والباقات المتاحة.
     *
     * @authenticated
     */
    public function index(Request $request): JsonResponse
    {
        $storeIds = $this->storeIds($request);

        $subscriptions = Subscription::query()
            ->whereIn('store_id', $storeIds)
            ->with('package.features', 'store:id,name,slug', 'invoices')
            ->latest('id')
            ->get();

        $enabled = SubscriptionService::enabled();
        $packages = $enabled
            ? Package::query()->where('is_active', true)->with('features')->orderBy('sort_order')->get()
            : collect();

        return ApiResponse::success([
            'enabled' => $enabled,
            'subscriptions' => SubscriptionResource::collection($subscriptions),
            'packages' => PackageResource::collection($packages),
            'store_ids' => $storeIds,
        ]);
    }

    /**
     * @group Subscriptions
     *
     * الاشتراك في باقة (محاكاة دفع حاليًا).
     *
     * @authenticated
     *
     * @response 402 scenario="فشل الدفع" {"data":{},"meta":{},"errors":[{"code":"payment_failed","message":"..."}]}
     * @response 409 scenario="اشتراك فعّال موجود" {"data":{},"meta":{},"errors":[{"code":"conflict","message":"..."}]}
     */
    public function subscribe(SubscribeRequest $request): JsonResponse
    {
        $data = $request->validated();
        $this->authorizeStore($request, (int) $data['store_id']);

        $package = Package::query()->findOrFail((int) $data['package_id']);
        $subscription = $this->subscriptions->subscribe(
            $request->user()->stores()->findOrFail((int) $data['store_id']),
            $package,
            $this->paymentContext($data),
        );

        return ApiResponse::success(new SubscriptionResource($subscription), [], 201);
    }

    /**
     * @group Subscriptions
     *
     * ترقية/تخفيض الباقة مع احتساب الأيام غير المستخدمة.
     *
     * @authenticated
     */
    public function change(ChangePlanRequest $request, Subscription $subscription): JsonResponse
    {
        $this->authorizeStore($request, (int) $subscription->store_id);
        $data = $request->validated();
        $package = Package::query()->findOrFail((int) $data['package_id']);

        return ApiResponse::success(new SubscriptionResource(
            $this->subscriptions->changePlan($subscription, $package, $this->paymentContext($data)),
        ));
    }

    /**
     * @group Subscriptions
     *
     * إلغاء الاشتراك (تبقى الميزات حتى نهاية المدة، بلا حذف بيانات).
     *
     * @authenticated
     */
    public function cancel(Request $request, Subscription $subscription): JsonResponse
    {
        $this->authorizeStore($request, (int) $subscription->store_id);

        return ApiResponse::success(new SubscriptionResource($this->subscriptions->cancel($subscription)));
    }

    /**
     * @group Subscriptions
     *
     * فواتير اشتراكات متاجر المستخدم.
     *
     * @authenticated
     */
    public function invoices(Request $request): JsonResponse
    {
        $invoices = SubscriptionInvoice::query()
            ->whereIn('store_id', $this->storeIds($request))
            ->with('subscription:id,package_id,status')
            ->latest('id')
            ->paginate(Pagination::perPage($request));

        return ApiResponse::paginate(SubscriptionInvoiceResource::collection($invoices));
    }

    /**
     * @return array<int, int>
     */
    private function storeIds(Request $request): array
    {
        $user = $request->user();

        return $user->stores()
            ->pluck('stores.id')
            ->merge($user->storeMemberships()->pluck('store_members.store_id'))
            ->unique()
            ->values()
            ->all();
    }

    private function authorizeStore(Request $request, int $storeId): void
    {
        if (! in_array($storeId, $this->storeIds($request), true)) {
            throw new ApiException(ErrorCode::FORBIDDEN, 'لا يمكنك إدارة اشتراك هذا المتجر.');
        }
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    private function paymentContext(array $data): array
    {
        return ($data['simulate_payment_failure'] ?? false) ? ['simulate_failure' => true] : [];
    }
}
