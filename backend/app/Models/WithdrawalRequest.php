<?php

namespace App\Models;

use App\Support\Commerce\LedgerAccount;
use App\Support\Commerce\WithdrawalStatus;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\MorphTo;
use Illuminate\Support\Str;

/**
 * طلب سحب رصيد من المحفظة (تاجر/مسوّق) — موافقة الأدمن مطلوبة قبل الدفع.
 */
class WithdrawalRequest extends Model
{
    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'status' => WithdrawalStatus::class,
            'account' => LedgerAccount::class,
            'approved_at' => 'datetime',
            'paid_at' => 'datetime',
            'rejected_at' => 'datetime',
        ];
    }

    public function requester(): BelongsTo
    {
        return $this->belongsTo(User::class, 'requested_by');
    }

    public function approver(): BelongsTo
    {
        return $this->belongsTo(User::class, 'approved_by');
    }

    public function accountable(): MorphTo
    {
        return $this->morphTo();
    }

    public function isReserved(): bool
    {
        return $this->status === WithdrawalStatus::Pending;
    }

    protected static function booted(): void
    {
        static::creating(function (WithdrawalRequest $request): void {
            $request->public_id = $request->public_id ?? (string) Str::ulid();
        });
    }
}
