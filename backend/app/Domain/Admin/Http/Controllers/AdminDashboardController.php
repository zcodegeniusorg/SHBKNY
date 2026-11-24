<?php

namespace App\Domain\Admin\Http\Controllers;

use App\Domain\Admin\Services\AdminStatsService;
use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use App\Models\AuthSession;
use App\Models\Coupon;
use App\Models\FeatureFlag;
use App\Models\Influencer;
use App\Models\Order;
use App\Models\Product;
use App\Models\Report;
use App\Models\ReturnRequest;
use App\Models\Store;
use App\Models\Subscription;
use App\Models\User;
use App\Models\WithdrawalRequest;
use App\Support\Api\ApiResponse;
use App\Support\Commerce\ProductStatus;
use App\Support\Commerce\StoreStatus;
use App\Support\Commerce\SubscriptionStatus;
use App\Support\Influencers\InfluencerStatus;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AdminDashboardController extends Controller
{
    /**
     * @group Admin
     *
     * ملخص إحصائي للوحة التحكم (للوحات الإدارية فقط).
     *
     * @response 200 scenario="تم" {"data":{"users":{"total":10,"new_today":1,"new_7d":3,"active":8,"inactive":2,"by_role":{"customer":8,"admin":1}},"stores":{"total":5,"active":4,"pending":1,"suspended":0},"products":{"total":20,"active":18},"orders":{"total":50,"today":3,"paid":45,"completed":40,"cancelled":5},"revenue_minor":1000000,"influencers":{"total":10,"active":8},"coupons":{"total":5,"active":3},"returns":{"requested":2,"completed":10},"withdrawals":{"pending":1,"paid":5},"subscriptions":{"total":20,"active":15},"audit":{"total":120,"today":5},"moderation":{"open_reports":2,"resolved":50},"feature_flags":{"enabled":1,"total":2},"sessions":{"total":4,"today":1}},"meta":{},"errors":[]}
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

        $paidOrders = Order::query()->where('payment_status', 'paid');
        $revenueMinor = (int) $paidOrders->sum('total_minor');

        return ApiResponse::success([
            'users' => [
                'total' => User::query()->count(),
                'new_today' => User::query()->where('created_at', '>=', $today)->count(),
                'new_7d' => User::query()->where('created_at', '>=', $weekAgo)->count(),
                'active' => User::query()->where('is_active', true)->count(),
                'inactive' => User::query()->where('is_active', false)->count(),
                'by_role' => $byRole,
            ],
            'stores' => [
                'total' => Store::query()->count(),
                'active' => Store::query()->where('status', StoreStatus::Active)->count(),
                'pending' => Store::query()->where('status', StoreStatus::Pending)->count(),
                'suspended' => Store::query()->where('status', StoreStatus::Suspended)->count(),
            ],
            'products' => [
                'total' => Product::query()->count(),
                'active' => Product::query()->where('status', ProductStatus::Active)->count(),
            ],
            'orders' => [
                'total' => Order::query()->count(),
                'today' => Order::query()->where('created_at', '>=', $today)->count(),
                'paid' => Order::query()->where('payment_status', 'paid')->count(),
                'completed' => Order::query()->where('status', 'completed')->count(),
                'cancelled' => Order::query()->whereIn('status', ['cancelled', 'refunded', 'partially_refunded'])->count(),
            ],
            'revenue_minor' => $revenueMinor,
            'influencers' => [
                'total' => Influencer::query()->count(),
                'active' => Influencer::query()->where('status', InfluencerStatus::Active)->count(),
            ],
            'coupons' => [
                'total' => Coupon::query()->count(),
                'active' => Coupon::query()->where('is_active', true)->count(),
            ],
            'returns' => [
                'requested' => ReturnRequest::query()->where('status', 'requested')->count(),
                'completed' => ReturnRequest::query()->where('status', 'completed')->count(),
            ],
            'withdrawals' => [
                'pending' => WithdrawalRequest::query()->where('status', 'pending')->count(),
                'paid' => WithdrawalRequest::query()->where('status', 'paid')->count(),
            ],
            'subscriptions' => [
                'total' => Subscription::query()->count(),
                'active' => Subscription::query()->where('status', SubscriptionStatus::ACTIVE)->count(),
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

    /**
     * @group Admin
     *
     * إحصائيات المنصة التفصيلية (نفس تصميم «إحصائيات المتجر» لكن لكل المتاجر):
     * بطاقات مؤشرات، مبيعات/طلبات خطية، مصادر الزيارات، أعلى المسوقين والمنتجات،
     * توزيع الدول، قمع السلوك، وتقييم المنصة — عبر الفترة المطلوبة.
     *
     * @queryParam period string الفترة: 7|30|month (الافتراضي 30).
     *
     * @response 200 scenario="تم" {"data":{"period":"30","sales":"0","orders_count":0},"meta":{},"errors":[]}
     * @response 422 scenario="فترة غير صالحة"
     */
    public function stats(Request $request): JsonResponse
    {
        $period = (string) $request->query('period', '30');

        if (! in_array($period, ['7', '30', 'month'], true)) {
            $period = '30';
        }

        return ApiResponse::success(
            app(AdminStatsService::class)->stats($period),
        );
    }
}
