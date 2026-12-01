<?php

namespace App\Models;

use App\Domain\Users\Models\UserAddress;
use App\Domain\Users\Models\UserConsent;
use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Spatie\Permission\Traits\HasRoles;

/**
 * @property-read int $id
 */
#[Fillable([
    'name', 'email', 'phone', 'password', 'email_hash', 'phone_hash',
    'is_active', 'locale', 'currency', 'last_login_at',
    'avatar_path', 'country', 'region', 'notification_preferences',
])]
#[Hidden(['password', 'remember_token', 'email_hash', 'phone_hash'])]
class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasApiTokens, HasFactory, HasRoles, Notifiable;

    public const string ROLE_CUSTOMER = 'customer';

    public const string ROLE_STORE = 'store';

    /** نطاق 5.1 — دور المشهور؛ إدارة ملفه تمرّ بملكية `user_id` لا بصلاحية. */
    public const string ROLE_INFLUENCER = 'influencer';

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'phone_verified_at' => 'datetime',
            'last_login_at' => 'datetime',
            'suspended_at' => 'datetime',
            'anonymized_at' => 'datetime',
            'is_active' => 'boolean',
            'password' => 'hashed',
            'notification_preferences' => 'array',
        ];
    }

    public function otpCodes(): HasMany
    {
        return $this->hasMany(OtpCode::class);
    }

    public function authSessions(): HasMany
    {
        return $this->hasMany(AuthSession::class);
    }

    public function addresses(): HasMany
    {
        return $this->hasMany(UserAddress::class);
    }

    public function consents(): HasMany
    {
        return $this->hasMany(UserConsent::class);
    }

    public function stores(): HasMany
    {
        return $this->hasMany(Store::class);
    }

    public function store(): HasOne
    {
        return $this->hasOne(Store::class);
    }

    public function storeMemberships(): HasMany
    {
        return $this->hasMany(StoreMember::class);
    }

    public function cart(): HasOne
    {
        return $this->hasOne(Cart::class);
    }

    public function orders(): HasMany
    {
        return $this->hasMany(Order::class);
    }

    /**
     * ملف المشهور المرتبط بهذا الحساب (نطاق 5.1) — واحد إلى واحد.
     * `null` لمجرّد عميل، وهو الوضع الطبيعي لا خطأ [5.1].
     */
    public function influencer(): HasOne
    {
        return $this->hasOne(Influencer::class);
    }

    public function isActiveUser(): bool
    {
        return (bool) $this->is_active;
    }

    public function isAdmin(): bool
    {
        return $this->hasRole('admin');
    }

    /**
     * الدور الظاهر للمستخدم: يفضّل دور التاجر على دور العميل
     * حتى يظهر «تاجر» لمن يملك أدوار العميل والتاجر معًا،
     * دون تغيير منطق منح الأدوار عند اعتماد المتجر.
     */
    public function primaryRole(): string
    {
        $roles = $this->getRoleNames();

        if ($roles->contains(self::ROLE_STORE)) {
            return self::ROLE_STORE;
        }

        return $roles->first() ?? self::ROLE_CUSTOMER;
    }
}
