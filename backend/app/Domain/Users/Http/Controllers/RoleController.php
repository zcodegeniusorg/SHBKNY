<?php

namespace App\Domain\Users\Http\Controllers;

use App\Domain\Admin\Http\Requests\StoreRoleRequest;
use App\Domain\Admin\Http\Requests\UpdateRoleRequest;
use App\Domain\Users\Http\Resources\RoleResource;
use App\Http\Controllers\Controller;
use App\Support\Api\ApiException;
use App\Support\Api\ApiResponse;
use App\Support\Api\ErrorCode;
use App\Support\Audit\AuditService;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Spatie\Permission\Models\Role;

class RoleController extends Controller
{
    private const array SYSTEM_ROLES = ['super_admin'];

    /**
     * @group Admin
     *
     * قائمة الأدوار مع صلاحياتها (للوحات الإدارية فقط).
     *
     * @response 200 scenario="تم" {"data":[{"id":1,"name":"super_admin","permissions":["users.view"]}],"meta":{},"errors":[]}
     */
    public function index(): JsonResponse
    {
        $roles = Role::query()->with('permissions')->orderBy('id')->get();

        return ApiResponse::success(RoleResource::collection($roles));
    }

    /**
     * @group Admin
     *
     * إنشاء دور جديد وربط الصلاحيات (للوحات الإدارية فقط).
     *
     * @bodyParam name string required اسم الدور.
     * @bodyParam permissions string[] الصلاحيات.
     *
     * @response 201 scenario="تم" {"data":{"id":9,"name":"agent","permissions":["users.view"]},"meta":{},"errors":[]}
     */
    public function store(StoreRoleRequest $request): JsonResponse
    {
        $role = Role::create([
            'name' => $request->validated('name'),
            'guard_name' => RolePermissionSeeder::GUARD,
        ]);

        $permissions = $request->validated('permissions', []);
        $role->syncPermissions($permissions);

        AuditService::log('admin.role.create', $role, [], [
            'name' => $role->name,
            'permissions' => array_values($permissions),
        ], 'admin');

        return ApiResponse::success(new RoleResource($role->load('permissions')), [], 201);
    }

    /**
     * @group Admin
     *
     * تعديل دور وربط صلاحياته (للوحات الإدارية فقط).
     *
     * @urlParam role int required معرف الدور.
     *
     * @bodyParam name string|null اسم الدور.
     * @bodyParam permissions string[]|null الصلاحيات.
     *
     * @response 200 scenario="تم" {"data":{"id":9,"name":"agent","permissions":["users.view"]},"meta":{},"errors":[]}
     */
    public function update(UpdateRoleRequest $request, Role $role): JsonResponse
    {
        $this->guardSystemRole($role);

        $before = [
            'name' => $role->name,
            'permissions' => $role->permissions->pluck('name')->all(),
        ];

        if ($request->validated('name') !== null) {
            $role->update(['name' => $request->validated('name')]);
        }

        if (array_key_exists('permissions', $request->validated())) {
            $role->syncPermissions(array_values($request->validated('permissions')));
        }

        AuditService::log('admin.role.update', $role, $before, [
            'name' => $role->fresh()->name,
            'permissions' => $role->permissions()->pluck('name')->all(),
        ], 'admin');

        return ApiResponse::success(new RoleResource($role->fresh()->load('permissions')));
    }

    /**
     * @group Admin
     *
     * حذف دور (للوحات الإدارية فقط).
     *
     * @urlParam role int required معرف الدور.
     *
     * @response 200 scenario="تم" {"data":{},"meta":{},"errors":[]}
     * @response 422 scenario="دور مرتبط بمستخدمين"
     */
    public function destroy(Request $request, Role $role): JsonResponse
    {
        $this->guardSystemRole($role);

        if ($role->users()->count() > 0) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'لا يمكن حذف دور معيّن لمستخدمين.', ['role' => ['الدور مرتبط بمستخدمين']]);
        }

        AuditService::log('admin.role.delete', $role, ['name' => $role->name], [], 'admin');

        $role->delete();

        return ApiResponse::success();
    }

    private function guardSystemRole(Role $role): void
    {
        if (in_array($role->name, self::SYSTEM_ROLES, true)) {
            throw new ApiException(ErrorCode::FORBIDDEN, 'لا يمكن تعديل أو حذف الأدوار النظامية.');
        }
    }
}
