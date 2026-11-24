<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/**
 * S4 — عدّاد ترقيم مستندات سنوي (invoice|credit_note).
 */
class DocumentSequence extends Model
{
    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'year' => 'integer',
            'last_number' => 'integer',
        ];
    }
}
