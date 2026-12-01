<?php

namespace App\Domain\Admin\Http\Controllers;

use App\Domain\Admin\Actions\AdminUpdateUserAction;
use App\Domain\Admin\Http\Requests\UpdateAdminUserRequest;
use App\Domain\Admin\Http\Resources\AdminUserResource;
use App\Domain\Admin\Services\AdminUserManagementService;
use App\Domain\Admin\Support\AdminFilters;
use App\Http\Controllers\Controller;
use App\Models\User;
use App\Support\Api\ApiResponse;
use App\Support\Api\Pagination;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AdminUserController extends Controller
{
    /**
     * @group Admin
     *
     * قائمة المستخدمين مع فلاتر وبحث (للوحات الإدارية فقط).
     *
     * @queryParam page int رقم الصفحة.
     * @queryParam per_page int عدد النتائج.
     * @queryParam role string تصفية حسب الدور (customer|store|admin).
     * @queryParam is_active boolean تصفية حسب الحالة (0|1).
     * @queryParam search string بحث في الاسم/البريد/الهاتف.
     *
     * @response 200 scenario="تم" {"data":[{"id":1,"name":"...","role":"customer","roles":["customer"]}],"meta":{},"errors":[]}
     */
    public function index(Request $request): JsonResponse
    {
        $query = User::query()->with('roles');

        if ($request->query('role')) {
            $query->whereHas('roles', fn ($roles) => $roles->where('roles.name', $request->query('role')));
        }

        AdminFilters::boolean($query, $request, 'is_active');
        AdminFilters::search($query, $request->query('search'), ['name', 'email', 'phone']);

        $users = $query->latest('id')->paginate(Pagination::perPage($request));

        return ApiResponse::paginate(AdminUserResource::collection($users));
    }

    /**
     * @group Admin
     *
     * عرض مستخدم واحد (للوحات الإدارية فقط).
     *
     * @urlParam user int required معرف المستخدم.
     *
     * @response 200 scenario="تم" {"data":{"id":1,"name":"...","is_active":true},"meta":{},"errors":[]}
     */
    public function show(User $user): JsonResponse
    {
        return ApiResponse::success(new AdminUserResource($user));
    }

    /**
     * @group Admin
     *
     * إنشاء مستخدم جديد (للوحات الإدارية فقط).
     *
     * @bodyParam name string required اسم المستخدم.
     * @bodyParam email string required البريد الإلكتروني.
     * @bodyParam password string required كلمة المرور.
     *
     * @response 201 scenario="تم" {"data":{"id":1,"name":"..."},"meta":{},"errors":[]}
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users'],
            'password' => ['required', 'string', 'min:8'],
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'is_active' => true,
        ]);

        return ApiResponse::success(new AdminUserResource($user), [], 201);
    }

    /**
     * @group Admin
     *
     * تحديث حالة المستخدم وأدواره (للوحات الإدارية فقط).
     *
     * @urlParam user int required معرف المستخدم.
     *
     * @bodyParam is_active boolean|null حالة التفعيل.
     * @bodyParam roles string[]|null الأدوار (أسماء Spatie).
     *
     * @response 200 scenario="تم" {"data":{"id":1,"name":"...","is_active":false,"roles":["support"]},"meta":{},"errors":[]}
     */
    public function update(UpdateAdminUserRequest $request, User $user): JsonResponse
    {
        $updated = (app(AdminUpdateUserAction::class))->run($user, $request->validated());

        return ApiResponse::success(new AdminUserResource($updated));
    }

    /**
     * @group Admin
     *
     * إيقاف مستخدم بسبب مع إنهاء كل جلساته (للوحات الإدارية فقط).
     *
     * @urlParam user int required معرف المستخدم.
     *
     * @bodyParam reason string required سبب الإيقاف.
     */
    public function suspend(Request $request, User $user, AdminUserManagementService $service): JsonResponse
    {
        $data = $request->validate(['reason' => ['required', 'string', 'min:3', 'max:1000']]);

        return ApiResponse::success(new AdminUserResource(
            $service->suspend($user, $request->user(), $data['reason']),
        ));
    }

    /**
     * @group Admin
     *
     * إعادة تفعيل مستخدم موقوف.
     *
     * @urlParam user int required معرف المستخدم.
     */
    public function reactivate(Request $request, User $user, AdminUserManagementService $service): JsonResponse
    {
        return ApiResponse::success(new AdminUserResource(
            $service->reactivate($user, $request->user()),
        ));
    }

    /**
     * @group Admin
     *
     * تعيين كلمة مرور جديدة وإنهاء كل الجلسات.
     *
     * @urlParam user int required معرف المستخدم.
     *
     * @bodyParam password string required كلمة المرور الجديدة (8 أحرف على الأقل).
     */
    public function resetPassword(Request $request, User $user, AdminUserManagementService $service): JsonResponse
    {
        $data = $request->validate(['password' => ['required', 'string', 'min:8', 'max:128']]);

        return ApiResponse::success(new AdminUserResource(
            $service->resetPassword($user, $request->user(), $data['password']),
        ));
    }

    /**
     * @group Admin
     *
     * حذف مستخدم بإخفاء هويته (الطلبات والفواتير تبقى).
     *
     * @urlParam user int required معرف المستخدم.
     */
    public function destroy(Request $request, User $user, AdminUserManagementService $service): JsonResponse
    {
        return ApiResponse::success(new AdminUserResource(
            $service->anonymize($user, $request->user()),
        ));
    }
}
