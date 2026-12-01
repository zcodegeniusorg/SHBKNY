<?php

namespace App\Domain\Stores\Http\Controllers;

use App\Domain\Stores\Http\Requests\StoreApplicationRequest;
use App\Domain\Stores\Http\Requests\UpdateStoreRequest;
use App\Domain\Stores\Http\Resources\StoreResource;
use App\Domain\Stores\Services\StoreDashboardStatsService;
use App\Domain\Stores\Services\StoreSectionService;
use App\Domain\Stores\Services\StoreStorage;
use App\Domain\Stores\Support\StoreBannerImages;
use App\Http\Controllers\Controller;
use App\Models\Store;
use App\Models\StoreSectionSetting;
use App\Support\Api\ApiResponse;
use App\Support\Audit\AuditService;
use App\Support\Commerce\StoreStatus;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class MyStoreController extends Controller
{
    /**
     * @group Stores
     *
     * متجر المستخدم الحالي.
     *
     * @authenticated
     *
     * @response 200 scenario="تم" {"data":{"id":1,"name":"...","status":"pending"},"meta":{},"errors":[]}
     * @response 404 scenario="لا يملك متجرًا"
     */
    public function show(Request $request): JsonResponse
    {
        $store = $request->user()->store;

        /* المحاسب (عضو بدور accountant) يرى متجر الفريق الذي ينتمي إليه. */
        if (! $store instanceof Store) {
            $member = \App\Models\StoreMember::query()->where('user_id', $request->user()->id)->where('role', 'accountant')->first();
            $store = $member?->store;
        }

        abort_unless($store instanceof Store, 404);

        return ApiResponse::success(new StoreResource($store));
    }

    /**
     * @group Stores
     *
     * تقديم طلب إنشاء متجر (حالته pending حتى اعتماد الأدمن).
     *
     * @authenticated
     *
     * @bodyParam name string required اسم المتجر.
     * @bodyParam slug string required رابط فريد لاتيني.
     * @bodyParam description string|null وصف المتجر.
     *
     * @response 201 scenario="تم" {"data":{"id":1,"name":"...","slug":"...","status":"pending"},"meta":{},"errors":[]}
     * @response 422 scenario="البيانات غير صحيحة أو يملك مستخدم متجرًا"
     */
    public function store(StoreApplicationRequest $request, StoreStorage $storage): JsonResponse
    {
        $data = $request->validated();

        if ($request->hasFile('logo')) {
            $data['logo_path'] = $storage->store($request->file('logo'));
        }

        unset($data['logo']);

        $store = Store::create([
            ...$data,
            'user_id' => $request->user()->id,
            'status' => StoreStatus::Pending,
        ]);

        AuditService::log('store.application.submit', $store, [], [
            'name' => $store->name,
            'slug' => $store->slug,
        ], 'store');

        return ApiResponse::success(new StoreResource($store), [], 201);
    }

    /**
     * @group Stores
     *
     * تعديل متجر المستخدم الحالي.
     *
     * @authenticated
     *
     * @urlParam store int required معرف المتجر.
     *
     * @bodyParam name string اسم المتجر.
     * @bodyParam slug string رابط فريد لاتيني.
     * @bodyParam description string|null وصف المتجر.
     *
     * @response 200 scenario="تم" {"data":{"id":1,"name":"...","status":"pending"},"meta":{},"errors":[]}
     * @response 403 scenario="ليس مالك المتجر"
     */
    public function update(UpdateStoreRequest $request, Store $store, StoreStorage $storage): JsonResponse
    {
        $this->authorize('update', $store);

        $data = $request->validated();

        if ($request->hasFile('logo')) {
            $old = $store->logo_path;
            $data['logo_path'] = $storage->store($request->file('logo'));

            $storage->delete($old);
        } elseif ($request->boolean('logo_remove') && $store->logo_path !== null) {
            $storage->delete($store->logo_path);

            $data['logo_path'] = null;
        }

        unset($data['logo'], $data['logo_remove']);

        // بانرات صفحة المتجر (عروض خاصة + هدية فاخرة) — رفع/حذف الصورة مع الحفظ
        StoreBannerImages::apply($request, $store, $storage, $data, 'offers_banner_image', 'offers_banner_path');
        StoreBannerImages::apply($request, $store, $storage, $data, 'gift_banner_image', 'gift_banner_path');

        $store->update($data);

        AuditService::log('store.profile.update', $store, [], $data, 'store');

        return ApiResponse::success(new StoreResource($store->refresh()));
    }

    /**
     * @group Stores
     *
     * إحصائيات لوحة تحكم المتجر (مبيعات، عمولات، طلبات، زيارات، مصادر، جداول،
     * قمع، تقييم) محسوبة من قاعدة البيانات الفعلية عبر الفترة المطلوبة.
     *
     * @authenticated
     *
     * @urlParam store int required معرف المتجر.
     *
     * @queryParam period string الفترة: 7|30|month (الافتراضي 30).
     *
     * @response 200 scenario="تم" {"data":{"period":"30","net_profit":"0","sales":"0","orders_count":0},"meta":{},"errors":[]}
     * @response 403 scenario="ليس مالك المتجر"
     */
    public function stats(Request $request, Store $store): JsonResponse
    {
        $this->authorize('update', $store);

        $period = (string) $request->query('period', '30');

        if (! in_array($period, ['7', '30', 'month'], true)) {
            $period = '30';
        }

        return ApiResponse::success(
            app(StoreDashboardStatsService::class)->stats($store, $period),
        );
    }

    /**
     * @group Stores
     *
     * إعدادات أقسام صفحة متجر المستخدم الحالي (كل الأنواع بحالة الإظهار والترتيب).
     *
     * @authenticated
     *
     * @urlParam store int required معرف المتجر.
     *
     * @response 200 scenario="تم" {"data":[{"section_type":"best_sellers","is_visible":true,"order":0},{"section_type":"offers","is_visible":false,"order":1},{"section_type":"new_arrivals","is_visible":true,"order":2}],"meta":{},"errors":[]}
     * @response 403 scenario="ليس مالك المتجر"
     */
    public function sections(Store $store): JsonResponse
    {
        $this->authorize('update', $store);

        return ApiResponse::success(app(StoreSectionService::class)->settingsFor($store));
    }

    /**
     * @group Stores
     *
     * تحكم التاجر بأقسام صفحة متجره (إظهار/إخفاء/ترتيب).
     *
     * @authenticated
     *
     * @urlParam store int required معرف المتجر.
     *
     * @bodyParam sections array قائمة الإعدادات.
     * @bodyParam sections[].section_type string required نوع القسم: best_sellers|offers|new_arrivals.
     * @bodyParam sections[].is_visible boolean إظهار القسم.
     * @bodyParam sections[].order integer ترتيب العرض.
     *
     * @response 200 scenario="تم" {"data":{"id":1,"name":"...","sections":[]},"meta":{},"errors":[]}
     * @response 403 scenario="ليس مالك المتجر"
     * @response 422 scenario="نوع قسم غير صالح"
     */
    public function updateSections(Request $request, Store $store): JsonResponse
    {
        $this->authorize('update', $store);

        $data = $request->validate([
            'sections' => ['required', 'array', 'min:1'],
            'sections.*.section_type' => ['required', 'string', Rule::in(StoreSectionService::SECTION_TYPES)],
            'sections.*.is_visible' => ['required', 'boolean'],
            'sections.*.order' => ['required', 'integer', 'min:0', 'max:100'],
        ]);

        foreach ($data['sections'] as $section) {
            StoreSectionSetting::query()->updateOrCreate(
                ['store_id' => $store->id, 'section_type' => $section['section_type']],
                ['is_visible' => $section['is_visible'], 'order' => $section['order']],
            );
        }

        AuditService::log('store.sections.update', $store, [], ['sections' => $data['sections']], 'store');

        return ApiResponse::success(new StoreResource($store->refresh()));
    }
}
