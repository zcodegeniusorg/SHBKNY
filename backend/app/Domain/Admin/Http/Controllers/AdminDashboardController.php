<?php

namespace App\Domain\Admin\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use App\Models\AuthSession;
use App\Models\FeatureFlag;
use App\Models\Report;
use App\Models\User;
use App\Support\Api\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class AdminDashboardController extends Controller
{
    /**
     * @group Admin
     *
     * ملخص إحصائي للوحة التحكم (للوحات الإدارية فقط).
     *
     * @response 200 scenario="تم" {"data":{"users":{"total":10,"new_today":1,"new_7d":3,"active":8,"inactive":2,"by_role":{"customer":8,"super_admin":1}},"audit":{"total":120,"today":5},"moderation":{"open_reports":2,"resolved":50},"feature_flags":{"enabled":1,"total":2},"sessions":{"total":4,"today":1}},"meta":{},"errors":[]}
     */
    public function summary(): JsonResponse
    {
        $today = now()->startOfDay();
        $weekAgo = now()->subDays(7)->startOfDay();

        $byRole = DB::table('model_has_roles')
            ->join('roles', 'roles.id', '=', 'model_has_roles.role_id')
            ->select('roles.name', DB::raw('count(*) as total'))
            ->groupBy('roles.name')
            ->pluck('total', 'name')
            ->all();

        $openReports = Report::query()->whereIn('status', ['open', 'under_review'])->count();
        $resolvedReports = Report::query()->whereIn('status', ['resolved', 'dismissed'])->count();

        return ApiResponse::success([
            'users' => [
                'total' => User::query()->count(),
                'new_today' => User::query()->where('created_at', '>=', $today)->count(),
                'new_7d' => User::query()->where('created_at', '>=', $weekAgo)->count(),
                'active' => User::query()->where('is_active', true)->count(),
                'inactive' => User::query()->where('is_active', false)->count(),
                'by_role' => $byRole,
            ],
            'audit' => [
                'total' => AuditLog::query()->count(),
                'today' => AuditLog::query()->where('created_at', '>=', $today)->count(),
            ],
            'moderation' => [
                'open_reports' => $openReports,
                'resolved' => $resolvedReports,
            ],
            'feature_flags' => [
                'total' => FeatureFlag::query()->count(),
                'enabled' => FeatureFlag::query()->where('is_enabled', true)->count(),
            ],
            'sessions' => [
                'total' => AuthSession::query()->count(),
                'today' => AuthSession::query()->where('created_at', '>=', $today)->count(),
            ],
        ]);
    }
}
