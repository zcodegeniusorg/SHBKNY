<?php

namespace App\Models;

use App\Support\Commerce\LedgerAccount;
use App\Support\Commerce\LedgerEntryType;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\MorphTo;

/**
 * قيد دفتری غير قابل للتعديل — لا `updated_at` ولا delete.
 *
 * `amount_minor` موقّع: موجب = إيداع في الحساب، سالب = خصم منه.
 * الرصيد يُشتق دائمًا من مجموع القيود (`LedgerService::balance`) — لا عمود رصيد مخزّن.
 */
class LedgerEntry extends Model
{
    protected $guarded = [];

    public $timestamps = false;

    protected function casts(): array
    {
        return [
            'type' => LedgerEntryType::class,
            'account' => LedgerAccount::class,
        ];
    }

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }

    public function subOrder(): BelongsTo
    {
        return $this->belongsTo(SubOrder::class);
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function accountable(): MorphTo
    {
        return $this->morphTo();
    }

    public function scopeForAccount(Builder $query, LedgerAccount $account, Model $accountable): Builder
    {
        return $query->where('account', $account)
            ->where('accountable_type', $accountable->getMorphClass())
            ->where('accountable_id', $accountable->getKey());
    }
}
