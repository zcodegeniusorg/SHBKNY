<?php

namespace App\Domain\Developer\Http\Controllers;

use App\Domain\Developer\Actions\StoreDevPlanIssueAction;
use App\Domain\Developer\Actions\UpdateDevPlanIssueAction;
use App\Domain\Developer\Actions\UpdateDevPlanStatusAction;
use App\Domain\Developer\Http\Requests\StoreDevPlanIssueRequest;
use App\Domain\Developer\Http\Requests\UpdateDevPlanIssueRequest;
use App\Domain\Developer\Http\Requests\UpdateDevPlanStatusRequest;
use App\Domain\Developer\Http\Resources\DevPlanIssueResource;
use App\Domain\Developer\Http\Resources\DevPlanItemResource;
use App\Domain\Developer\Http\Resources\DevPlanScopeResource;
use App\Http\Controllers\Controller;
use App\Models\DevPlanIssue;
use App\Models\DevPlanItem;
use App\Models\DevPlanScope;
use App\Support\Api\ApiResponse;
use App\Support\Developer\DevPlanStatus;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminDevPlanController extends Controller
{
    /**
     * @group Admin
     *
     * شجرة خطة التطوير كاملة (للـdeveloper فقط): النطاقات وبنودها والـissues المرتبطة،
     * مع الـissues المستقلة في `meta.standalone_issues`.
     *
     * @queryParam status string تصفية حسب الحالة: todo|in_progress|done|deferred.
     * @queryParam phase int تصفية حسب المرحلة 1..8 (مشتق من بادئة كود النطاق).
     * @queryParam issue_type string تصفية حسب تصنيف الـissue: scope|bug|enhancement|documentation.
     * @queryParam q string بحث نصي في عناوين النطاقات والبنود والـissues.
     *
     * @response 200 scenario="تم" {"data":[{"id":1,"code":"1.1","title":"بنية المستودع","sort_order":0,"status":"done","phase":1,"items":[]}],"meta":{"counts":{"scopes":44,"items":388,"issues":49,"done":208}},"errors":[]}
     */
    public function index(Request $request): JsonResponse
    {
        $status = $request->query('status');
        $phase = $request->query('phase');
        $issueType = $request->query('issue_type');
        $search = trim((string) $request->query('q', ''));

        $scopes = DevPlanScope::query()
            ->ordered()
            ->with(['items' => fn ($query) => $query->ordered()->with('issues'), 'issues'])
            ->when($phase !== null && $phase !== '', fn ($query) => $query->where('code', 'like', $phase.'.%'))
            ->when($status, function ($query) use ($status): void {
                /* حالة النطاق، أو subrange بند داخله بهذه الحالة. */
                $query->where(function ($query) use ($status): void {
                    $query->where('status', $status)
                        ->orWhereHas('items', fn ($items) => $items->where('status', $status));
                });
            })
            ->when($issueType, function ($query) use ($issueType): void {
                $query->whereHas('issues', fn ($issues) => $issues->where('issue_type', $issueType));
            })
            ->when($search !== '', function ($query) use ($search): void {
                $query->where(function ($query) use ($search): void {
                    $query->where('title', 'like', '%'.$search.'%')
                        ->orWhere('code', 'like', '%'.$search.'%')
                        ->orWhereHas('items', fn ($items) => $items->where('title', 'like', '%'.$search.'%'));
                });
            })
            ->get();

        /* /issues المستقلة تمر بالمثل حتى لا يتكرر نص أي issue نطاق مرتين. */
        $standalone = DevPlanIssue::query()
            ->standalone()
            ->ordered()
            ->when($status, fn ($query) => $query->where('local_status', $status))
            ->when($issueType, fn ($query) => $query->where('issue_type', $issueType))
            ->when($search !== '', fn ($query) => $query->where('title', 'like', '%'.$search.'%'))
            ->get();

        $items = DevPlanItem::query();

        return ApiResponse::success(
            DevPlanScopeResource::collection($scopes),
            [
                'counts' => [
                    'scopes' => DevPlanScope::query()->count(),
                    'items' => (clone $items)->count(),
                    'issues' => DevPlanIssue::query()->count(),
                    'done' => (clone $items)->where('status', 'done')->count(),
                    'in_progress' => (clone $items)->where('status', 'in_progress')->count(),
                    'todo' => (clone $items)->where('status', 'todo')->count(),
                    'deferred' => (clone $items)->where('status', 'deferred')->count(),
                ],
                'standalone_issues' => DevPlanIssueResource::collection($standalone),
            ],
        );
    }

    /**
     * @group Admin
     *
     * تعديل حالة نطاق في خطة التطوير (للمطور فقط).
     *
     * @urlParam scope int required معرف النطاق.
     *
     * @bodyParam status string required الحالة الجديدة: todo|in_progress|done|deferred.
     *
     * @response 200 scenario="تم" {"data":{"id":1,"code":"1.1","status":"done"},"meta":{},"errors":[]}
     */
    public function updateScope(UpdateDevPlanStatusRequest $request, DevPlanScope $scope): JsonResponse
    {
        $scope = app(UpdateDevPlanStatusAction::class)->runScope(
            $scope,
            $request->enum('status', DevPlanStatus::class),
            $request->user(),
        );

        return ApiResponse::success(DevPlanScopeResource::make($scope->load('items.issues')));
    }

    /**
     * @group Admin
     *
     * تعديل حالة بند داخل نطاق؛ حالة النطاق تُعاد اشتقاقها تلقائيًا (للمطور فقط).
     *
     * @urlParam item int required معرف البند.
     *
     * @bodyParam status string required الحالة الجديدة: todo|in_progress|done|deferred.
     *
     * @response 200 scenario="تم" {"data":{"id":1,"code":"1.1.1","status":"done","is_done":true},"meta":{},"errors":[]}
     */
    public function updateItem(UpdateDevPlanStatusRequest $request, DevPlanItem $item): JsonResponse
    {
        $item = app(UpdateDevPlanStatusAction::class)->runItem(
            $item,
            $request->enum('status', DevPlanStatus::class),
            $request->user(),
        );

        return ApiResponse::success(DevPlanItemResource::make($item->load('issues')));
    }

    /**
     * @group Admin
     *
     * إنشاء issue محلي داخل خطة التطوير (للمطور فقط). لا يُكتب في GitHub إطلاقًا.
     *
     * @bodyParam title string required عنوان الـissue.
     * @bodyParam body string|null وصف الـissue.
     * @bodyParam local_status string required الحالة: todo|in_progress|done|deferred.
     * @bodyParam issue_type string|null التصنيف: scope|bug|enhancement|documentation.
     * @bodyParam dev_plan_scope_id int|null معرف النطاق؛ اتركه فارغًا لـissue مستقل.
     * @bodyParam dev_plan_item_id int|null معرف البند؛ النطاق يُستنتج منه.
     * @bodyParam milestone string|null اسم المرحلة.
     *
     * @response 201 scenario="تم" {"data":{"id":50,"source":"local","source_number":null,"title":"بند جديد","local_status":"todo"},"meta":{},"errors":[]}
     */
    public function storeIssue(StoreDevPlanIssueRequest $request): JsonResponse
    {
        $issue = app(StoreDevPlanIssueAction::class)->run($request->validated(), $request->user());

        return ApiResponse::success(DevPlanIssueResource::make($issue), [], 201);
    }

    /**
     * @group Admin
     *
     * إنهاء issue أو إعادة فتحه (للمطور فقط) — يعدّل `local_status` فقط.
     *
     * @urlParam issue int required معرف الـissue.
     *
     * @bodyParam local_status string required الحالة الجديدة: todo|in_progress|done|deferred.
     *
     * @response 200 scenario="تم" {"data":{"id":14,"source":"github","source_number":14,"local_status":"done"},"meta":{},"errors":[]}
     */
    public function updateIssue(UpdateDevPlanIssueRequest $request, DevPlanIssue $issue): JsonResponse
    {
        $issue = app(UpdateDevPlanIssueAction::class)->run(
            $issue,
            $request->enum('local_status', DevPlanStatus::class),
            $request->user(),
        );

        return ApiResponse::success(DevPlanIssueResource::make($issue));
    }
}
