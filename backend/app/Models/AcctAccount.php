<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class AcctAccount extends Model
{
    protected $guarded = [];

    public function lines(): HasMany
    {
        return $this->hasMany(AcctJournalLine::class, 'account_id');
    }
}
