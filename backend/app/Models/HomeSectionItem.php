<?php

namespace App\Models;

use App\Support\Content\HomeSectionItemType;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class HomeSectionItem extends Model
{
    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'type' => HomeSectionItemType::class,
            'entity_id' => 'integer',
            'order' => 'integer',
            'content' => 'array',
        ];
    }

    /**
     * @return BelongsTo<HomeSection, $this>
     */
    public function section(): BelongsTo
    {
        return $this->belongsTo(HomeSection::class);
    }
}
