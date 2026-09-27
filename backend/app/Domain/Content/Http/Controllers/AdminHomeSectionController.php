<?php

namespace App\Domain\Content\Http\Controllers;

use App\Domain\Admin\Support\AdminFilters;
use App\Domain\Content\Http\Requests\StoreHomeSectionRequest;
use App\Domain\Content\Http\Requests\UpdateHomeSectionRequest;
use App\Http\Controllers\Controller;
use App\Models\HomeSection;
use App\Support\Api\ApiResponse;
use App\Support\Api\Pagination;
use App\Support\Audit\AuditService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;

class AdminHomeSectionController extends Controller
{
    /**
     * @group Admin Content
     *
     * قائمة أقسام الصفحة الرئيسية (للوحات الإدارية فقط — تشمل المخفية).
     *
     * @queryParam page int رقم الصفحة.
     * @queryParam per_page int عدد النتائج.
     * @queryParam search string بحث في المعرّف أو العنوان.
     * @queryParam is_visible boolean تصفية حسب الإظهار (0|1).
     * @queryParam type string تصفية حسب نوع القسم.
     *
     * @response 200 scenario="تم" {"data":[{"id":1,"slug":"categories","title":"تسوّق حسب التصنيف","type":"categories","order":1,"is_visible":true,"content":null,"items":[]}],"meta":{"pagination":{}},"errors":[]}
     */
    public function index(Request $request): JsonResponse
    {
        $query = HomeSection::query()->with('items');

        AdminFilters::search($query, $request->query('search'), ['slug', 'title']);
        AdminFilters::boolean($query, $request, 'is_visible', 'is_visible');

        if ($request->filled('type')) {
            $query->where('type', $request->query('type'));
        }

        $sections = $query->latest('id')->paginate(Pagination::perPage($request));

        return ApiResponse::paginate($sections);
    }

    /**
     * @group Admin Content
     *
     * إنشاء قسم جديد على الصفحة الرئيسية (للوحات الإدارية فقط).
     *
     * @bodyParam slug string required المعرّف الفريد (حروف وأرقام وشرطة).
     * @bodyParam title string required عنوان القسم الظاهر للزوار.
     * @bodyParam type string required نوع القسم: categories|featured_stores|popular_products|new_products|best_sellers|recommended|offers|features.
     * @bodyParam order int ترتيب العرض (0 فأعلى).
     * @bodyParam is_visible boolean إظهار القسم.
     * @bodyParam content object[] إعدادات إضافية للقسم (JSON).
     * @bodyParam items object[] عناصر القسم.
     * @bodyParam items[].type string required product|store|category|custom.
     * @bodyParam items[].entity_id int معرّف المنتج/المتجر/التصنيف (إلزامي لغير custom).
     * @bodyParam items[].order int ترتيب العنصر.
     * @bodyParam items[].content object[] محتوى حر للعنصر (مخصص — مثل المزايا).
     *
     * @response 201 scenario="تم" {"data":{"id":1,"slug":"categories","title":"تسوّق حسب التصنيف","type":"categories","order":1,"is_visible":true,"content":null,"items":[]},"meta":{},"errors":[]}
     */
    public function store(StoreHomeSectionRequest $request): JsonResponse
    {
        $data = $request->validated();
        $items = Arr::pull($data, 'items', []);

        $section = HomeSection::create([
            ...$data,
            'order' => (int) ($data['order'] ?? 0),
            'is_visible' => (bool) ($data['is_visible'] ?? true),
        ]);

        $this->syncItems($section, $items);

        AuditService::log('admin.home_sections.create', $section, [], $section->toArray(), 'admin');

        return ApiResponse::success($section->fresh()->load('items'), [], 201);
    }

    /**
     * @group Admin Content
     *
     * تعديل قسم (بما فيه إعادة ترتيب العناصر وإظهار/إخفاء القسم) (للوحات الإدارية فقط).
     *
     * @urlParam section int required معرّف القسم.
     *
     * @response 200 scenario="تم" {"data":{"id":1,"slug":"categories","title":"تسوّق حسب التصنيف","type":"categories","order":2,"is_visible":false,"content":null,"items":[]},"meta":{},"errors":[]}
     */
    public function update(UpdateHomeSectionRequest $request, HomeSection $section): JsonResponse
    {
        $data = $request->validated();
        $items = Arr::pull($data, 'items');

        if (array_key_exists('order', $data)) {
            $data['order'] = (int) $data['order'];
        }

        if (array_key_exists('is_visible', $data)) {
            $data['is_visible'] = (bool) $data['is_visible'];
        }

        if ($data !== []) {
            $original = $section->only(array_keys($data));
            $section->fill($data)->save();
            AuditService::log('admin.home_sections.update', $section, $original, $section->toArray(), 'admin');
        }

        if (is_array($items)) {
            $this->syncItems($section, $items);
        }

        return ApiResponse::success($section->fresh()->load('items'));
    }

    /**
     * @group Admin Content
     *
     * حذف قسم وعناصره (للوحات الإدارية فقط).
     *
     * @urlParam section int required معرّف القسم.
     *
     * @response 200 scenario="تم" {"data":{},"meta":{},"errors":[]}
     */
    public function destroy(HomeSection $section): JsonResponse
    {
        AuditService::log('admin.home_sections.delete', $section, $section->toArray(), [], 'admin');
        $section->delete();

        return ApiResponse::success();
    }

    /**
     * استبدال عناصر القسم دفعةً واحدة.
     *
     * @param  list<array<string, mixed>>  $items
     */
    private function syncItems(HomeSection $section, array $items): void
    {
        $section->items()->delete();

        foreach (array_values($items) as $index => $item) {
            $section->items()->create([
                'type' => $item['type'],
                'entity_id' => isset($item['entity_id']) ? (int) $item['entity_id'] : null,
                'order' => (int) ($item['order'] ?? $index),
                'content' => $item['content'] ?? null,
            ]);
        }
    }
}
