<?php

namespace App\Domain\Packages\Http\Controllers;

use App\Domain\Packages\Http\Requests\StorePackageRequest;
use App\Domain\Packages\Http\Requests\UpdatePackageRequest;
use App\Domain\Packages\Http\Resources\PackageResource;
use App\Http\Controllers\Controller;
use App\Models\Package;
use App\Support\Api\ApiResponse;
use App\Support\Api\ErrorCode;
use App\Support\Api\Pagination;
use App\Support\Audit\AuditService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

/**
 * S10 — إدارة الباقات من الأدمن (الأسعار/المِدد/الميزات من DB).
 */
class AdminPackageController extends Controller
{
    /**
     * @group Admin Packages
     *
     * حالة المفتاح الرئيسي لنظام الباقات (مطفأ افتراضيًا).
     */
    public function switchStatus(): JsonResponse
    {
        return ApiResponse::success(['enabled' => \App\Domain\Packages\Services\SubscriptionService::enabled()]);
    }

    /**
     * @group Admin Packages
     *
     * تشغيل/إيقاف نظام الباقات بالكامل. عند الإيقاف: لا تُعرض الباقات للتجار ولا يُطبَّق أي حد أو عمولة باقة.
     *
     * @bodyParam enabled boolean required
     */
    public function setSwitch(\Illuminate\Http\Request $request): JsonResponse
    {
        $data = $request->validate(['enabled' => ['required', 'boolean']]);
        \App\Domain\Packages\Services\SubscriptionService::setEnabled((bool) $data['enabled']);
        AuditService::log('subscriptions.switch', 'subscriptions', [], ['enabled' => (bool) $data['enabled']], 'packages');

        return ApiResponse::success(['enabled' => (bool) $data['enabled']]);
    }

    /**
     * @group Admin Packages
     *
     * قائمة الباقات.
     *
     * @authenticated
     */
    public function index(Request $request): JsonResponse
    {
        $packages = Package::query()
            ->with('features')
            ->when($request->boolean('active'), fn ($q) => $q->where('is_active', true))
            ->orderBy('sort_order')
            ->latest('id')
            ->paginate(Pagination::perPage($request));

        return ApiResponse::paginate(PackageResource::collection($packages));
    }

    /**
     * @group Admin Packages
     *
     * إنشاء باقة.
     *
     * @authenticated
     */
    public function store(StorePackageRequest $request): JsonResponse
    {
        $data = $request->validated();
        $package = DB::transaction(function () use ($data): Package {
            $package = Package::create($this->attributes($data));
            $this->syncFeatures($package, $data['features'] ?? []);

            return $package;
        });

        AuditService::log('package.created', $package, [], ['slug' => $package->slug], 'packages');

        return ApiResponse::success(new PackageResource($package->load('features')), [], 201);
    }

    /**
     * @group Admin Packages
     *
     * تعديل باقة.
     *
     * @authenticated
     */
    public function update(UpdatePackageRequest $request, Package $package): JsonResponse
    {
        $data = $request->validated();

        DB::transaction(function () use ($package, $data): void {
            $package->update($this->attributes($data));

            if (array_key_exists('features', $data)) {
                $this->syncFeatures($package, $data['features']);
            }
        });

        AuditService::log('package.updated', $package, [], ['slug' => $package->slug], 'packages');

        return ApiResponse::success(new PackageResource($package->load('features')));
    }

    /**
     * @group Admin Packages
     *
     * حذف باقة غير مستخدمة.
     *
     * @authenticated
     */
    public function destroy(Package $package): JsonResponse
    {
        if ($package->subscriptions()->exists()) {
            return ApiResponse::error(ErrorCode::CONFLICT, 'لا يمكن حذف باقة لها اشتراكات.');
        }

        $id = $package->id;
        $package->delete();
        AuditService::log('package.deleted', $package, ['package_id' => $id], [], 'packages');

        return ApiResponse::success([], [], 200);
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    private function attributes(array $data): array
    {
        return array_intersect_key($data, array_flip([
            'name', 'slug', 'description', 'price_minor', 'duration_days', 'is_active', 'sort_order', 'commission_bps',
        ]));
    }

    /**
     * @param  array<int, array<string, mixed>>  $features
     */
    private function syncFeatures(Package $package, array $features): void
    {
        $package->features()->delete();

        foreach ($features as $feature) {
            $package->features()->create([
                'feature_key' => $feature['key'],
                'label' => $feature['label'],
                'enabled' => (bool) ($feature['enabled'] ?? true),
                'limit_value' => $feature['limit_value'] ?? null,
            ]);
        }
    }
}
