<?php

namespace App\Domain\Finance\Http\Controllers;

use App\Domain\Finance\Http\Resources\LedgerEntryResource;
use App\Domain\Finance\Services\LedgerService;
use App\Http\Controllers\Controller;
use App\Models\User;
use App\Support\Api\ApiResponse;
use App\Support\Api\Pagination;
use App\Support\Commerce\LedgerAccount;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * محفظة العميل (S1) — الرصيد يُشتق من قيود الدفتر الخاص بحسابه.
 * تفعيل الإيداعات/الدفع بالمحفظة يُكمَّل مع بوابة الدفع (S3).
 */
class WalletController extends Controller
{
    /**
     * @group Wallet
     *
     * رصيد محفظة المستخدم الحالي وآخر حركاتها.
     *
     * @authenticated
     *
     * @response 200 scenario="تم" {"data":{"balance_minor":0,"balance":"0.000","currency":"KWD","recent":[]},"meta":{},"errors":[]}
     */
    public function show(Request $request): JsonResponse
    {
        $user = $request->user();

        $balance = LedgerService::balance(LedgerAccount::Customer, $user);
        $recent = LedgerService::entriesFor(LedgerAccount::Customer, $user, 10);

        return ApiResponse::success([
            'balance_minor' => $balance,
            'balance' => \App\Support\Commerce\Money::toMajor($balance),
            'currency' => \App\Support\Commerce\Money::code(),
            'recent' => LedgerEntryResource::collection($recent),
        ]);
    }

    /**
     * @group Wallet
     *
     * كشف حركات محفظة المستخدم (صفحات).
     *
     * @authenticated
     *
     * @queryParam page int رقم الصفحة.
     * @queryParam per_page int عدد النتائج (الحد 100).
     *
     * @response 200 scenario="تم" {"data":[],"meta":{"pagination":{}},"errors":[]}
     */
    public function transactions(Request $request): JsonResponse
    {
        $user = $request->user();

        $entries = LedgerService::entriesPage(
            LedgerAccount::Customer,
            $user,
            Pagination::perPage($request),
            $request->integer('page', 1),
        );

        return ApiResponse::paginate(LedgerEntryResource::collection($entries));
    }
}
