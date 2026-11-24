<?php

namespace App\Domain\Finance\Http\Controllers;

use App\Domain\Finance\Http\Requests\RequestWithdrawalRequest;
use App\Domain\Finance\Http\Resources\LedgerEntryResource;
use App\Domain\Finance\Http\Resources\WithdrawalResource;
use App\Domain\Finance\Services\LedgerService;
use App\Http\Controllers\Controller;
use App\Models\Influencer;
use App\Models\Store;
use App\Models\User;
use App\Models\WithdrawalRequest;
use App\Support\Api\ApiException;
use App\Support\Api\ApiResponse;
use App\Support\Api\ErrorCode;
use App\Support\Api\Pagination;
use App\Support\Commerce\LedgerAccount;
use App\Support\Commerce\Money;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * المالية من منظور الحساب (تاجر/مسوّق) — كل استعلام مقصور على ملكية المستخدم:
 * متاجره (مملوكة أو بستاف) لعمولة Store، وملف مسوّقه الخاص لحساب Influencer.
 */
class FinanceController extends Controller
{
    /**
     * @group Finance
     *
     * مالية متاجر المستخدم: الأرصدة (مشتراقة عبر قيود الدفتر) + كشف حركات + طلبات السحب.
     *
     * @authenticated
     *
     * @response 200 scenario="تم" {"data":{"currency":"KWD","stores":[{"name":"...","balance_minor":0,"balance":"0.000","commission_bps":1000}],"withdrawals":[]},"meta":{},"errors":[]}
     * @response 404 scenario="لا يملك متجرًا"
     */
    public function storeFinance(Request $request): JsonResponse
    {
        $user = $request->user();

        $storeIds = $user->stores()->pluck('stores.id')
            ->merge($user->storeMemberships()->pluck('store_members.store_id'))
            ->unique()
            ->values();

        if ($storeIds->isEmpty()) {
            return ApiResponse::error(ErrorCode::NOT_FOUND, 'لا يملك المستخدم متجرًا بعد.');
        }

        $stores = Store::query()->whereIn('id', $storeIds)->get();

        $payload = $stores->map(function (Store $store): array {
            $balance = LedgerService::balance(LedgerAccount::Store, $store);

            return [
                'id' => $store->id,
                'name' => $store->name,
                'balance_minor' => $balance,
                'balance' => Money::toMajor($balance),
                'commission_bps' => LedgerService::commissionBps($store),
            ];
        })->values();

        $withdrawals = WithdrawalRequest::query()
            ->where('account', LedgerAccount::Store)
            ->where('accountable_type', (new Store)->getMorphClass())
            ->whereIn('accountable_id', $storeIds)
            ->with(['requester', 'approver'])
            ->latest('id')
            ->get();

        return ApiResponse::success([
            'currency' => Money::code(),
            'stores' => $payload,
            'withdrawals' => WithdrawalResource::collection($withdrawals),
        ]);
    }

    /**
     * @group Finance
     *
     * كشف حركات دفاتر متاجر المستخدم (صفحات).
     *
     * @authenticated
     *
     * @queryParam store_id int اختياري — تقييد كشف على متجر واحد.
     * @queryParam page int رقم الصفحة.
     * @queryParam per_page int عدد النتائج (الحد 100).
     *
     * @response 200 scenario="تم" {"data":[],"meta":{"pagination":{}},"errors":[]}
     * @response 403 scenario="متجر لا يملكه"
     */
    public function storeTransactions(Request $request): JsonResponse
    {
        $user = $request->user();

        $storeIds = $user->stores()->pluck('stores.id')
            ->merge($user->storeMemberships()->pluck('store_members.store_id'))
            ->unique()
            ->values();

        $entries = LedgerService::entriesPageForMany(
            LedgerAccount::Store,
            new Store,
            $storeIds->all(),
            Pagination::perPage($request),
            $request->integer('page', 1),
        );

        return ApiResponse::paginate(LedgerEntryResource::collection($entries));
    }

    /**
     * @group Finance
     *
     * مالية ملف المسوّق الخاص بالمستخدم: الرصيد + كشف العمولات + طلبات السحب.
     *
     * @authenticated
     *
     * @response 200 scenario="تم" {"data":{"currency":"KWD","balance_minor":0,"balance":"0.000","withdrawals":[]},"meta":{},"errors":[]}
     * @response 404 scenario="ليس مسوّقًا"
     */
    public function influencerFinance(Request $request): JsonResponse
    {
        $user = $request->user();
        $influencer = $user->influencer;

        abort_unless($influencer instanceof Influencer, 404);

        $balance = LedgerService::balance(LedgerAccount::Influencer, $influencer);

        $withdrawals = WithdrawalRequest::query()
            ->where('account', LedgerAccount::Influencer)
            ->where('accountable_type', (new Influencer)->getMorphClass())
            ->where('accountable_id', $influencer->id)
            ->with(['requester', 'approver'])
            ->latest('id')
            ->get();

        return ApiResponse::success([
            'currency' => Money::code(),
            'balance_minor' => $balance,
            'balance' => Money::toMajor($balance),
            'withdrawals' => WithdrawalResource::collection($withdrawals),
        ]);
    }

    /**
     * @group Finance
     *
     * كشف حركات حساب المسوّق (صفحات).
     *
     * @authenticated
     *
     * @queryParam page int رقم الصفحة.
     * @queryParam per_page int عدد النتائج (الحد 100).
     *
     * @response 200 scenario="تم" {"data":[],"meta":{"pagination":{}},"errors":[]}
     * @response 404 scenario="ليس مسوّقًا"
     */
    public function influencerTransactions(Request $request): JsonResponse
    {
        $user = $request->user();
        $influencer = $user->influencer;

        abort_unless($influencer instanceof Influencer, 404);

        $entries = LedgerService::entriesPage(
            LedgerAccount::Influencer,
            $influencer,
            Pagination::perPage($request),
            $request->integer('page', 1),
        );

        return ApiResponse::paginate(LedgerEntryResource::collection($entries));
    }

    /**
     * @group Finance
     *
     * طلب سحب من رصيد المتجر (يُحجز فورًا في الدفتر حتى موافقة الأدمن).
     *
     * @authenticated
     *
     * @urlParam store int required متجر مملوك للمستخدم.
     * @bodyParam amount float required المبلغ بالوحدة الرئيسية (مثال 25.500).
     * @bodyParam method string nullable bank|wallet|other.
     * @bodyParam notes string nullable ملاحظات.
     *
     * @response 201 scenario="احتُجز" {"data":{"id":1,"status":"pending"},"meta":{},"errors":[]}
     * @response 403 scenario="متجر لا يملكه"
     * @response 409 scenario="المبلغ يتجاوز الرصيد" {"data":{},"meta":{},"errors":[{"code":"conflict","message":"..."}]}
     * @response 422 scenario="أقل من الحد الأدنى"
     */
    public function requestStoreWithdrawal(Request $request, Store $store, RequestWithdrawalRequest $form): JsonResponse
    {
        $user = $request->user();

        $owns = $user->stores()->where('stores.id', $store->id)->exists()
            || $user->storeMemberships()->where('store_id', $store->id)->exists();

        if (! $owns) {
            throw new ApiException(ErrorCode::FORBIDDEN, 'هذا المتجر ليس ضمن متاجرك.');
        }

        $withdrawal = LedgerService::requestWithdrawal(
            $store,
            LedgerAccount::Store,
            Money::toMinor($form->validated('amount')),
            $user,
            $form->validated('method'),
            $form->validated('notes'),
        );

        return ApiResponse::success(new WithdrawalResource($withdrawal), [], 201);
    }

    /**
     * @group Finance
     *
     * طلب سحب من رصيد المسوّق (يُحجز فورًا في الدفتر حتى موافقة الأدمن).
     *
     * @authenticated
     *
     * @bodyParam amount float required المبلغ بالوحدة الرئيسية.
     * @bodyParam method string nullable bank|wallet|other.
     * @bodyParam notes string nullable ملاحظات.
     *
     * @response 201 scenario="احتُجز" {"data":{"id":1,"status":"pending"},"meta":{},"errors":[]}
     * @response 404 scenario="ليس مسوّقًا"
     * @response 409 scenario="المبلغ يتجاوز الرصيد"
     */
    public function requestInfluencerWithdrawal(Request $request, RequestWithdrawalRequest $form): JsonResponse
    {
        $user = $request->user();
        $influencer = $user->influencer;

        abort_unless($influencer instanceof Influencer, 404);

        $withdrawal = LedgerService::requestWithdrawal(
            $influencer,
            LedgerAccount::Influencer,
            Money::toMinor($form->validated('amount')),
            $user,
            $form->validated('method'),
            $form->validated('notes'),
        );

        return ApiResponse::success(new WithdrawalResource($withdrawal), [], 201);
    }
}
