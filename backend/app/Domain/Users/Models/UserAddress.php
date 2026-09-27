<?php

namespace App\Domain\Users\Models;

use App\Models\User;
use Database\Factories\UserAddressFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * @property-read int $id
 * @property-read int $user_id
 */
#[Fillable([
    'user_id', 'label', 'name', 'phone', 'address_line1', 'address_line2',
    'city', 'region', 'country', 'postal_code', 'latitude', 'longitude',
    'is_default',
])]
class UserAddress extends Model
{
    use HasFactory;

    protected static function newFactory(): UserAddressFactory
    {
        return UserAddressFactory::new();
    }

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'latitude' => 'decimal:7',
            'longitude' => 'decimal:7',
            'is_default' => 'boolean',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
