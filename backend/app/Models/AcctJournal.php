<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/** قيد يومية غير قابل للتعديل (لا updated_at). */
class AcctJournal extends Model
{
    protected $guarded = [];

    public $timestamps = false;

    protected function casts(): array
    {
        return ['entry_date' => 'date', 'created_at' => 'datetime'];
    }

    public function lines(): HasMany
    {
        return $this->hasMany(AcctJournalLine::class, 'journal_id');
    }
}
