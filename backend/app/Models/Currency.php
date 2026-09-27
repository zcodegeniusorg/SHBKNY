<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Cache;

class Currency extends Model
{
    protected $guarded = [];

    public function getKeyName(): string
    {
        return 'code';
    }

    public function getIncrementing(): bool
    {
        return false;
    }

    public function getKeyType(): string
    {
        return 'string';
    }

    protected function casts(): array
    {
        return [
            'decimal_places' => 'integer',
            'is_default' => 'boolean',
            'is_active' => 'boolean',
        ];
    }

    protected static function booted(): void
    {
        static::saved(function (self $currency): void {
            Cache::forget('money.default.code');
            Cache::forget('money.default.decimals');
        });

        static::deleted(function (self $currency): void {
            Cache::forget('money.default.code');
            Cache::forget('money.default.decimals');
        });
    }
}
