<?php

namespace App\Domain\Accounting\Services;

use App\Domain\Finance\Services\LedgerService;
use App\Models\AcctAccount;
use App\Models\AcctJournal;
use App\Models\Influencer;
use App\Models\Invoice;
use App\Models\ReturnRequest;
use App\Models\Setting;
use App\Models\Store;
use App\Models\SubOrder;
use App\Models\WithdrawalRequest;
use App\Support\Commerce\LedgerAccount;
use App\Support\Commerce\Money;
use App\Support\Commerce\PaymentMethod;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

/**
 * محاسبة بقيد مزدوج فوق دفتر الأرصدة الحالي.
 *
 * افتراضات (قابلة للتغيير في الكود/الإعدادات، وموثقة في docs/accounting.md):
 *  - نموذج سوق (marketplace): المنصة تحصّل من العميل (بطاقة → بنك، COD → كاش لدى المندوب ثم يُورَّد للمنصة)
 *    وتدين للتاجر بحصته بعد العمولة، وتدفع له عند السحب.
 *  - البائع صاحب الفاتورة هو المتجر، فالضريبة (إن فُعّلت) التزام على المتجر في دفاتره، وعمولة المنصة بلا ضريبة.
 *  - العملة هي عملة المنصة (KWD). المبالغ بالوحدة الصغرى.
 *  - الإعداد accounting.enabled (الافتراضي true) يوقف كتابة القيود الجديدة إن أُطفئ.
 *
 * أي خطأ داخل الربط مع الطلبات يُسجَّل ولا يكسر الطلب (safely)، ويُصحَّح بأمر accounting:backfill.
 */
final class AccountingService
{
    public const string PLATFORM = 'platform';

    public const string STORE = 'store';

    /** @var array<string, array<string, array{0: string, 1: string}>> */
    private const array CHART = [
        'platform' => [
            '1010' => ['البنك / بوابة الدفع', 'asset'],
            '1100' => ['كاش COD لدى المناديب', 'asset'],
            '2100' => ['مستحقات التجار', 'liability'],
            '2300' => ['مستحقات المسوّقين', 'liability'],
            '2400' => ['رصيد استبدال العملاء', 'liability'],
            '3000' => ['حقوق الملكية / تسويات', 'equity'],
            '4000' => ['إيراد عمولات', 'income'],
            '5300' => ['مصروف عمولات المسوّقين', 'expense'],
        ],
        'store' => [
            '1100' => ['مستحق من المنصة', 'asset'],
            '1200' => ['النقد / البنك', 'asset'],
            '1300' => ['المخزون', 'asset'],
            '2200' => ['ضريبة مستحقة', 'liability'],
            '3000' => ['حقوق الملكية / تسويات', 'equity'],
            '4000' => ['إيراد المبيعات', 'income'],
            '4100' => ['مردودات المبيعات', 'income'],
            '5000' => ['عمولة المنصة', 'expense'],
            '5100' => ['تكلفة البضاعة المباعة', 'expense'],
        ],
    ];

    public static function enabled(): bool
    {
        return (bool) Setting::get('accounting.enabled', true);
    }

    /** ينفّذ الربط داخل savepoint ولا يرمي: خطأ محاسبي لا يجوز أن يكسر عملية الدفع. */
    public static function safely(callable $callback): void
    {
        if (! self::enabled()) {
            return;
        }

        try {
            DB::transaction($callback);
        } catch (\Throwable $e) {
            report($e);
        }
    }

    /**
     * @return list<array{code: string, name: string, type: string}>
     */
    public static function chart(string $scope): array
    {
        $rows = [];
        foreach (self::CHART[$scope] as $code => [$name, $type]) {
            $rows[] = ['code' => $code, 'name' => $name, 'type' => $type];
        }

        return $rows;
    }

    public static function account(string $scope, ?int $storeId, string $code): AcctAccount
    {
        [$name, $type] = self::CHART[$scope][$code];
        $normal = in_array($type, ['asset', 'expense'], true) || $code === '4100' ? 'debit' : 'credit';

        return AcctAccount::query()->firstOrCreate(
            ['scope' => $scope, 'store_id' => $scope === self::STORE ? $storeId : null, 'code' => $code],
            ['name' => $name, 'type' => $type, 'normal_side' => $normal],
        );
    }

    /**
     * قيد متوازن. السطور: [code, debit, credit]. idempotent بالمفتاح.
     *
     * @param  list<array{0: string, 1: int, 2: int}>  $lines
     * @param  array<string, mixed>  $meta  source_type, source_id, order_id, sub_order_id, created_by, entry_date, reverses_journal_id
     */
    public static function post(string $key, string $scope, ?int $storeId, string $memo, array $lines, array $meta = []): ?AcctJournal
    {
        $existing = AcctJournal::query()->where('idempotency_key', $key)->first();
        if ($existing !== null) {
            return $existing;
        }

        $lines = array_values(array_filter($lines, fn (array $l): bool => ($l[1] ?? 0) !== 0 || ($l[2] ?? 0) !== 0));
        if ($lines === []) {
            return null;
        }

        $debit = array_sum(array_map(fn (array $l): int => $l[1], $lines));
        $credit = array_sum(array_map(fn (array $l): int => $l[2], $lines));
        foreach ($lines as $l) {
            if ($l[1] < 0 || $l[2] < 0 || ($l[1] > 0 && $l[2] > 0)) {
                throw new \DomainException('Invalid journal line.');
            }
        }
        if ($debit !== $credit) {
            throw new \DomainException("Unbalanced journal {$key}: debit {$debit} != credit {$credit}");
        }

        return DB::transaction(function () use ($key, $scope, $storeId, $memo, $lines, $meta): AcctJournal {
            $journal = AcctJournal::query()->create([
                'idempotency_key' => $key,
                'scope' => $scope,
                'store_id' => $scope === self::STORE ? $storeId : null,
                'entry_date' => $meta['entry_date'] ?? now()->toDateString(),
                'memo' => Str::limit($memo, 480, ''),
                'source_type' => $meta['source_type'] ?? null,
                'source_id' => $meta['source_id'] ?? null,
                'order_id' => $meta['order_id'] ?? null,
                'sub_order_id' => $meta['sub_order_id'] ?? null,
                'reverses_journal_id' => $meta['reverses_journal_id'] ?? null,
                'currency' => Money::code(),
                'created_by' => $meta['created_by'] ?? null,
                'created_at' => now(),
            ]);

            foreach ($lines as [$code, $d, $c]) {
                $journal->lines()->create([
                    'account_id' => self::account($scope, $storeId, $code)->id,
                    'debit_minor' => $d,
                    'credit_minor' => $c,
                ]);
            }

            return $journal;
        });
    }

    /** قيد عكسي لقيد سابق (تبديل المدين والدائن). idempotent. */
    public static function reverse(string $originalKey, ?Model $actor = null, ?string $memo = null): ?AcctJournal
    {
        $original = AcctJournal::query()->with('lines.account')->where('idempotency_key', $originalKey)->first();
        if ($original === null) {
            return null;
        }

        $lines = [];
        foreach ($original->lines as $l) {
            $lines[] = [$l->account->code, (int) $l->credit_minor, (int) $l->debit_minor];
        }

        return self::post('rev:'.$originalKey, $original->scope, $original->store_id, $memo ?? ('عكس: '.$original->memo), $lines, [
            'source_type' => $original->source_type,
            'source_id' => $original->source_id,
            'order_id' => $original->order_id,
            'sub_order_id' => $original->sub_order_id,
            'reverses_journal_id' => $original->id,
            'created_by' => $actor?->getKey(),
        ]);
    }

    // ---------------------------------------------------------------- hooks

    /** طلب فرعي دُفع (بطاقة، أو COD بعد استلام الكاش). */
    public static function onSubOrderPaid(SubOrder $sub, ?Model $actor = null): void
    {
        self::safely(function () use ($sub, $actor): void {
            $sub->loadMissing('store', 'order', 'items');
            $store = $sub->store;
            $total = (int) $sub->total_minor;
            $commission = (int) round($total * LedgerService::commissionBps($store) / 10000);
            $merchant = $total - $commission;
            $tax = (int) (Invoice::query()->where('sub_order_id', $sub->id)->value('tax_minor') ?? 0);
            $cod = $sub->order?->payment_method === PaymentMethod::COD;
            $meta = ['source_type' => 'sub_order', 'source_id' => $sub->id, 'order_id' => $sub->order_id, 'sub_order_id' => $sub->id, 'created_by' => $actor?->getKey()];
            $ref = '#'.$sub->id.($sub->order ? ' (طلب '.$sub->order->order_number.')' : '');

            self::post("acct:settle:{$sub->id}:platform", self::PLATFORM, null, "بيع {$ref}".($cod ? ' - COD' : ''), [
                [$cod ? '1100' : '1010', $total, 0],
                ['2100', 0, $merchant],
                ['4000', 0, $commission],
            ], $meta);

            self::post("acct:settle:{$sub->id}:store", self::STORE, $store->id, "بيع {$ref}", [
                ['1100', $merchant, 0],
                ['5000', $commission, 0],
                ['4000', 0, $total - $tax],
                ['2200', 0, $tax],
            ], $meta);

            $cogs = 0;
            foreach ($sub->items as $item) {
                if ($item->unit_cost_minor !== null) {
                    $cogs += (int) $item->unit_cost_minor * (int) $item->quantity;
                }
            }
            self::post("acct:cogs:{$sub->id}", self::STORE, $store->id, "تكلفة بضاعة {$ref}", [
                ['5100', $cogs, 0],
                ['1300', 0, $cogs],
            ], $meta);
        });
    }

    /** إلغاء/استرداد كامل لطلب فرعي مدفوع. */
    public static function onSubOrderReversed(SubOrder $sub, ?Model $actor = null): void
    {
        self::safely(function () use ($sub, $actor): void {
            foreach (["acct:settle:{$sub->id}:platform", "acct:settle:{$sub->id}:store", "acct:cogs:{$sub->id}"] as $key) {
                self::reverse($key, $actor);
            }
        });
    }

    /** مرتجع/استبدال تمت الموافقة عليه بمبلغ استرداد. */
    public static function onReturnApproved(ReturnRequest $rr, int $refund, ?Model $actor = null): void
    {
        self::safely(function () use ($rr, $refund, $actor): void {
            $rr->loadMissing('subOrder.store');
            $sub = $rr->subOrder;
            $store = $sub->store;
            $total = max(1, (int) $sub->total_minor);
            $platformPart = (int) round($refund * LedgerService::commissionBps($store) / 10000);
            $merchantPart = $refund - $platformPart;
            $invTax = (int) (Invoice::query()->where('sub_order_id', $sub->id)->value('tax_minor') ?? 0);
            $taxPart = (int) round($invTax * $refund / $total);
            $exchange = $rr->type === 'exchange';
            $meta = ['source_type' => 'return', 'source_id' => $rr->id, 'order_id' => $sub->order_id, 'sub_order_id' => $sub->id, 'created_by' => $actor?->getKey()];

            self::post("acct:return:{$rr->id}:platform", self::PLATFORM, null, 'مرتجع #'.$rr->id.($exchange ? ' (استبدال)' : ''), [
                ['4000', $platformPart, 0],
                ['2100', $merchantPart, 0],
                [$exchange ? '2400' : '1010', 0, $refund],
            ], $meta);

            self::post("acct:return:{$rr->id}:store", self::STORE, $store->id, 'مرتجع #'.$rr->id, [
                ['4100', $refund - $taxPart, 0],
                ['2200', $taxPart, 0],
                ['1100', 0, $merchantPart],
                ['5000', 0, $platformPart],
            ], $meta);
        });
    }

    /** صرف طلب سحب (تاجر أو مسوّق). */
    public static function onWithdrawalPaid(WithdrawalRequest $request, ?Model $actor = null): void
    {
        self::safely(function () use ($request, $actor): void {
            $amount = (int) $request->amount_minor;
            $meta = ['source_type' => 'withdrawal', 'source_id' => $request->id, 'created_by' => $actor?->getKey()];
            $accountable = $request->accountable;

            if ($request->account === LedgerAccount::Store && $accountable instanceof Store) {
                self::post("acct:withdrawal:{$request->id}:platform", self::PLATFORM, null, 'صرف سحب تاجر #'.$request->id, [
                    ['2100', $amount, 0], ['1010', 0, $amount],
                ], $meta);
                self::post("acct:withdrawal:{$request->id}:store", self::STORE, $accountable->id, 'استلام سحب #'.$request->id, [
                    ['1200', $amount, 0], ['1100', 0, $amount],
                ], $meta);
            } elseif ($request->account === LedgerAccount::Influencer) {
                self::post("acct:withdrawal:{$request->id}:platform", self::PLATFORM, null, 'صرف سحب مسوّق #'.$request->id, [
                    ['2300', $amount, 0], ['1010', 0, $amount],
                ], $meta);
            }
        });
    }

    /** عمولة مسوّق معتمدة. */
    public static function onAffiliateCredited(Influencer $influencer, int $amount, ?int $subOrderId, ?Model $actor = null): void
    {
        if ($amount <= 0) {
            return;
        }

        self::safely(function () use ($influencer, $amount, $subOrderId, $actor): void {
            self::post('acct:affiliate:'.$influencer->id.':'.($subOrderId ?? 'adhoc'), self::PLATFORM, null, 'عمولة مسوّق #'.$influencer->id, [
                ['5300', $amount, 0], ['2300', 0, $amount],
            ], ['source_type' => 'affiliate', 'source_id' => $influencer->id, 'sub_order_id' => $subOrderId, 'created_by' => $actor?->getKey()]);
        });
    }

    // -------------------------------------------------------- manual entries

    /**
     * قيد يدوي من المحاسب (أدمن). السطور: [code, debit, credit] بالوحدة الصغرى.
     *
     * @param  list<array{0: string, 1: int, 2: int}>  $lines
     */
    public static function manual(string $scope, ?int $storeId, string $memo, array $lines, ?string $date, ?Model $actor): ?AcctJournal
    {
        foreach ($lines as $l) {
            if (! isset(self::CHART[$scope][$l[0]])) {
                throw new \DomainException('Unknown account code '.$l[0]);
            }
        }

        return self::post('acct:manual:'.Str::uuid(), $scope, $storeId, $memo, $lines, [
            'source_type' => 'manual',
            'entry_date' => $date ?: now()->toDateString(),
            'created_by' => $actor?->getKey(),
        ]);
    }

    /** توريد كاش COD من المندوب للمنصة: مدين بنك، دائن كاش لدى المناديب. */
    public static function courierRemittance(int $amountMinor, string $courier, ?string $date, ?Model $actor): ?AcctJournal
    {
        return self::post('acct:remit:'.Str::uuid(), self::PLATFORM, null, 'توريد كاش COD من '.$courier, [
            ['1010', $amountMinor, 0], ['1100', 0, $amountMinor],
        ], ['source_type' => 'remittance', 'entry_date' => $date ?: now()->toDateString(), 'created_by' => $actor?->getKey()]);
    }

    // ---------------------------------------------------------------- reports

    /**
     * @return array{rows: list<array<string, mixed>>, totals: array<string, int>}
     */
    public static function trialBalance(string $scope, ?int $storeId, ?string $from, ?string $to): array
    {
        $rows = DB::table('acct_accounts as a')
            ->leftJoin('acct_journal_lines as l', 'l.account_id', '=', 'a.id')
            ->leftJoin('acct_journals as j', function ($join) use ($from, $to): void {
                $join->on('j.id', '=', 'l.journal_id');
                if ($from) {
                    $join->where('j.entry_date', '>=', $from);
                }
                if ($to) {
                    $join->where('j.entry_date', '<=', $to);
                }
            })
            ->where('a.scope', $scope)
            ->when($scope === self::STORE, fn ($q) => $q->where('a.store_id', $storeId))
            ->groupBy('a.id', 'a.code', 'a.name', 'a.type', 'a.normal_side')
            ->orderBy('a.code')
            ->selectRaw('a.id, a.code, a.name, a.type, a.normal_side, COALESCE(SUM(CASE WHEN j.id IS NULL THEN 0 ELSE l.debit_minor END),0) as debit, COALESCE(SUM(CASE WHEN j.id IS NULL THEN 0 ELSE l.credit_minor END),0) as credit')
            ->get();

        $out = [];
        $totalDebit = 0;
        $totalCredit = 0;
        foreach ($rows as $r) {
            $d = (int) $r->debit;
            $c = (int) $r->credit;
            $totalDebit += $d;
            $totalCredit += $c;
            $out[] = [
                'account_id' => (int) $r->id, 'code' => $r->code, 'name' => $r->name, 'type' => $r->type,
                'debit_minor' => $d, 'credit_minor' => $c,
                'balance_minor' => $r->normal_side === 'debit' ? $d - $c : $c - $d,
                'normal_side' => $r->normal_side,
            ];
        }

        return ['rows' => $out, 'totals' => ['debit_minor' => $totalDebit, 'credit_minor' => $totalCredit]];
    }

    /**
     * @return array<string, mixed>
     */
    public static function incomeStatement(string $scope, ?int $storeId, ?string $from, ?string $to): array
    {
        $tb = self::trialBalance($scope, $storeId, $from, $to)['rows'];
        $income = [];
        $expense = [];
        $totalIncome = 0;
        $totalExpense = 0;

        foreach ($tb as $r) {
            if ($r['type'] === 'income') {
                $net = $r['credit_minor'] - $r['debit_minor'];
                $income[] = ['code' => $r['code'], 'name' => $r['name'], 'amount_minor' => $net];
                $totalIncome += $net;
            } elseif ($r['type'] === 'expense') {
                $net = $r['debit_minor'] - $r['credit_minor'];
                $expense[] = ['code' => $r['code'], 'name' => $r['name'], 'amount_minor' => $net];
                $totalExpense += $net;
            }
        }

        return [
            'currency' => Money::code(),
            'income' => $income,
            'expenses' => $expense,
            'total_income_minor' => $totalIncome,
            'total_expenses_minor' => $totalExpense,
            'net_profit_minor' => $totalIncome - $totalExpense,
        ];
    }
}
