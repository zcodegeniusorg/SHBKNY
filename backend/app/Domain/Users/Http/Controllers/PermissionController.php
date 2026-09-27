<?php

namespace App\Domain\Users\Http\Controllers;

use App\Domain\Users\Http\Resources\PermissionResource;
use App\Http\Controllers\Controller;
use App\Support\Api\ApiResponse;
use Illuminate\Http\JsonResponse;
use Spatie\Permission\Models\Permission;

class PermissionController extends Controller
{
    /**
     * @group Admin
     *
     * قائمة الصلاحيات (للوحات الإدارية فقط).
     *
     * @response 200 scenario="تم" {"data":[{"id":1,"name":"users.view","guard_name":"sanctum"}],"meta":{},"errors":[]}
     */
    public function index(): JsonResponse
    {
        $permissions = Permission::query()->orderBy('id')->get();

        return ApiResponse::success(PermissionResource::collection($permissions));
    }
}
