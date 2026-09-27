<?php

namespace App\Domain\Users\Models;

use App\Models\User;
use Database\Factories\UserConsentFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * @property-read int $id
 * @property-read int $user_id
 */
#[Fillable([
    'user_id', 'policy_key', 'policy_version', 'consent_type',
    'consented_at', 'ip',
])]
class UserConsent extends Model
{
    use HasFactory;

    protected static function newFactory(): UserConsentFactory
    {
        return UserConsentFactory::new();
    }

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'consented_at' => 'datetime',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
