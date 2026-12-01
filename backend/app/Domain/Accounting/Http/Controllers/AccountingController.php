<?php

namespace App\Domain\Accounting\Http\Controllers;

use App\Domain\Accounting\Services\AccountingService;
use App\Http\Controllers\Controller;
use App\Models\AcctAccount;
use App\Models\AcctJournal;
use App\Models\Store;
use App\Support\Api\ApiException;
use App\Support\Api\ApiResponse;
use App\Support\Api\ErrorCode;
use App\Support\Api\Pagination;
use App\Support\Audit\AuditService;
use App\Support\Commerce\Money;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

/**
 * شاشات المحاسب: دفتر اليومية، ميزان المراجعة، قائمة الدخل، دفتر الأستاذ لحساب.
 * مسار التاجر (account/store/{store}/accounting/*) يقرأ دفاتر متجره فقط.
 * مسار الأدمن (admin/accounting/*) يقرأ دفاتر المنصة أو أي متجر ويقبل قيودًا يدوية.
 */
class AccountingController extends Controller
{
    /** @return array{0: string, 1: ?int} */
    private function books(Request $request): array
    {
        $store = $request->route('store');

        /* مسار التاجر: لا يسقط أبدًا إلى دفاتر المنصة. */
        if ($store !== null) {
            $store = $store instanceof Store ? $store : Store::query()->findOrFail($store);
            $this->authorize('viewFinance', $store);

            return [AccountingService::STORE, $store->id];
        }

        $v = $request->validate([
            'scope' => ['nullable', Rule::in([AccountingService::PLATFORM, AccountingService::STORE])],
            'store_id' => ['nullable', 'integer', 'exists:stores,id'],
        ]);
        $scope = $v['scope'] ?? (isset($v['store_id']) ? AccountingService::STORE : AccountingService::PLATFORM);

        if ($scope === AccountingService::STORE && ! isset($v['store_id'])) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'store_id is required for store books.');
        }

        return [$scope, $scope === AccountingService::STORE ? (int) $v['store_id'] : null];
    }

    private function dates(Request $request): array
    {
        $v = $request->validate(['from' => ['nullable', 'date'], 'to' => ['nullable', 'date']]);

        return [$v['from'] ?? null, $v['to'] ?? null];
    }

    private function fmt(int $minor): string
    {
        return Money::toMajor($minor);
    }

    /**
     * @group Accounting
     *
     * دفتر اليومية مع سطور كل قيد.
     *
     * @queryParam from date
     * @queryParam to date
     * @queryParam source_type string sub_order|return|withdrawal|affiliate|manual|remittance
     */
    public function journals(Request $request): JsonResponse
    {
        [$scope, $storeId] = $this->books($request);
        [$from, $to] = $this->dates($request);

        $query = AcctJournal::query()
            ->where('scope', $scope)
            ->when($scope === AccountingService::STORE, fn ($q) => $q->where('store_id', $storeId))
            ->when($from, fn ($q) => $q->where('entry_date', '>=', $from))
            ->when($to, fn ($q) => $q->where('entry_date', '<=', $to))
            ->when($request->query('source_type'), fn ($q, $t) => $q->where('source_type', $t))
            ->with('lines.account:id,code,name')
            ->orderByDesc('id');

        $page = $query->paginate(Pagination::perPage($request));

        $rows = $page->getCollection()->map(fn (AcctJournal $j): array => [
            'id' => $j->id,
            'date' => $j->entry_date?->toDateString(),
            'memo' => $j->memo,
            'source_type' => $j->source_type,
            'source_id' => $j->source_id,
            'order_id' => $j->order_id,
            'sub_order_id' => $j->sub_order_id,
            'reverses_journal_id' => $j->reverses_journal_id,
            'lines' => $j->lines->map(fn ($l): array => [
                'code' => $l->account->code,
                'account' => $l->account->name,
                'debit' => $this->fmt((int) $l->debit_minor),
                'credit' => $this->fmt((int) $l->credit_minor),
            ])->all(),
        ])->all();

        return ApiResponse::success($rows, [
            'pagination' => [
                'current_page' => $page->currentPage(),
                'last_page' => $page->lastPage(),
                'per_page' => $page->perPage(),
                'total' => $page->total(),
            ],
        ]);
    }

    /**
     * @group Accounting
     *
     * ميزان المراجعة (مدين = دائن).
     */
    public function trialBalance(Request $request): JsonResponse
    {
        [$scope, $storeId] = $this->books($request);
        [$from, $to] = $this->dates($request);

        $tb = AccountingService::trialBalance($scope, $storeId, $from, $to);

        return ApiResponse::success([
            'currency' => Money::code(),
            'rows' => array_map(fn (array $r): array => [
                'account_id' => $r['account_id'], 'code' => $r['code'], 'name' => $r['name'], 'type' => $r['type'],
                'debit' => $this->fmt($r['debit_minor']), 'credit' => $this->fmt($r['credit_minor']), 'balance' => $this->fmt($r['balance_minor']),
            ], $tb['rows']),
            'total_debit' => $this->fmt($tb['totals']['debit_minor']),
            'total_credit' => $this->fmt($tb['totals']['credit_minor']),
            'balanced' => $tb['totals']['debit_minor'] === $tb['totals']['credit_minor'],
        ]);
    }

    /**
     * @group Accounting
     *
     * قائمة الدخل (إيرادات ومصروفات وصافي الربح).
     */
    public function incomeStatement(Request $request): JsonResponse
    {
        [$scope, $storeId] = $this->books($request);
        [$from, $to] = $this->dates($request);

        $r = AccountingService::incomeStatement($scope, $storeId, $from, $to);
        $map = fn (array $rows): array => array_map(fn (array $x): array => ['code' => $x['code'], 'name' => $x['name'], 'amount' => $this->fmt($x['amount_minor'])], $rows);

        return ApiResponse::success([
            'currency' => $r['currency'],
            'income' => $map($r['income']),
            'expenses' => $map($r['expenses']),
            'total_income' => $this->fmt($r['total_income_minor']),
            'total_expenses' => $this->fmt($r['total_expenses_minor']),
            'net_profit' => $this->fmt($r['net_profit_minor']),
        ]);
    }

    /**
     * @group Accounting
     *
     * دفتر الأستاذ لحساب واحد مع الرصيد الجاري.
     */
    public function ledger(Request $request, int $account): JsonResponse
    {
        [$scope, $storeId] = $this->books($request);
        [$from, $to] = $this->dates($request);

        $acct = AcctAccount::query()
            ->where('scope', $scope)
            ->when($scope === AccountingService::STORE, fn ($q) => $q->where('store_id', $storeId))
            ->findOrFail($account);

        $lines = DB::table('acct_journal_lines as l')
            ->join('acct_journals as j', 'j.id', '=', 'l.journal_id')
            ->where('l.account_id', $acct->id)
            ->when($from, fn ($q) => $q->where('j.entry_date', '>=', $from))
            ->when($to, fn ($q) => $q->where('j.entry_date', '<=', $to))
            ->orderBy('j.entry_date')->orderBy('j.id')->orderBy('l.id')
            ->get(['j.id as journal_id', 'j.entry_date', 'j.memo', 'l.debit_minor', 'l.credit_minor']);

        $running = 0;
        $out = [];
        foreach ($lines as $l) {
            $delta = $acct->normal_side === 'debit' ? $l->debit_minor - $l->credit_minor : $l->credit_minor - $l->debit_minor;
            $running += $delta;
            $out[] = [
                'journal_id' => $l->journal_id, 'date' => (string) $l->entry_date, 'memo' => $l->memo,
                'debit' => $this->fmt((int) $l->debit_minor), 'credit' => $this->fmt((int) $l->credit_minor),
                'balance' => $this->fmt($running),
            ];
        }

        return ApiResponse::success(['account' => ['id' => $acct->id, 'code' => $acct->code, 'name' => $acct->name, 'type' => $acct->type], 'lines' => $out, 'closing_balance' => $this->fmt($running)]);
    }

    /**
     * @group Accounting
     *
     * قيد يدوي من المحاسب (أدمن فقط): سطور متوازنة على حسابات دفاتر المنصة أو متجر.
     *
     * @bodyParam memo string required البيان.
     * @bodyParam date date تاريخ القيد.
     * @bodyParam lines object[] required [{code, debit, credit}] بالوحدة الكبرى (مثال 12.500).
     */
    public function manual(Request $request): JsonResponse
    {
        [$scope, $storeId] = $this->books($request);

        $data = $request->validate([
            'memo' => ['required', 'string', 'min:3', 'max:480'],
            'date' => ['nullable', 'date'],
            'lines' => ['required', 'array', 'min:2', 'max:30'],
            'lines.*.code' => ['required', 'string', 'max:16'],
            'lines.*.debit' => ['nullable', 'numeric', 'min:0'],
            'lines.*.credit' => ['nullable', 'numeric', 'min:0'],
        ]);

        $lines = array_map(fn (array $l): array => [
            $l['code'],
            Money::toMinor((string) ($l['debit'] ?? 0)),
            Money::toMinor((string) ($l['credit'] ?? 0)),
        ], $data['lines']);

        try {
            $journal = AccountingService::manual($scope, $storeId, $data['memo'], $lines, $data['date'] ?? null, $request->user());
        } catch (\DomainException $e) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, $e->getMessage());
        }

        if ($journal === null) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'Empty journal.');
        }

        AuditService::log('accounting.manual_entry', $journal, [], ['memo' => $data['memo']], 'accounting');

        return ApiResponse::success(['id' => $journal->id], [], 201);
    }

    /**
     * @group Accounting
     *
     * توريد كاش COD من مندوب إلى المنصة.
     *
     * @bodyParam amount number required المبلغ.
     * @bodyParam courier string required اسم المندوب/شركة الشحن.
     */
    public function remittance(Request $request): JsonResponse
    {
        $data = $request->validate([
            'amount' => ['required', 'numeric', 'gt:0'],
            'courier' => ['required', 'string', 'max:120'],
            'date' => ['nullable', 'date'],
        ]);

        $journal = AccountingService::courierRemittance(Money::toMinor((string) $data['amount']), $data['courier'], $data['date'] ?? null, $request->user());
        AuditService::log('accounting.courier_remittance', $journal, [], ['courier' => $data['courier']], 'accounting');

        return ApiResponse::success(['id' => $journal?->id], [], 201);
    }
}
