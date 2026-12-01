<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AcctJournalLine extends Model
{
    protected $guarded = [];

    public $timestamps = false;

    protected function casts(): array
    {
        return ['debit_minor' => 'integer', 'credit_minor' => 'integer'];
    }

    public function account(): BelongsTo
    {
        return $this->belongsTo(AcctAccount::class, 'account_id');
    }

    public function journal(): BelongsTo
    {
        return $this->belongsTo(AcctJournal::class, 'journal_id');
    }
}
