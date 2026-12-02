<?php

namespace App\Models;

use App\Events\CacheInvalidated;
use App\Support\Cache\CacheTags;
use App\Support\Commerce\StoreScope;
use App\Support\Commerce\StoreStatus;
use App\Support\Influencers\InfluencerStatus;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;
use Laravel\Scout\Searchable;

class Store extends Model
{
    use Searchable;
    use SoftDeletes;

    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'status' => StoreStatus::class,
            'socials' => 'array',
            'business_hours' => 'array',
            'shipping_rules' => 'array',
            'payment_settings' => 'array',
            'commercial_registration' => 'encrypted',
        ];
    }

    /**
     * رسم شحن هذا المتجر لمجموعة قيمتها $subtotalMinor.
     * القواعد: flat_fee_minor (رسم ثابت، null = افتراضي المنصة) و free_over_minor (شحن مجاني عند بلوغ هذا المجموع أو تجاوزه، null = بلا حد).
     */
    public function shippingFeeFor(int $subtotalMinor, int $platformDefaultMinor): int
    {
        $rules = (array) ($this->shipping_rules ?? []);
        $freeOver = $rules['free_over_minor'] ?? null;

        if ($freeOver !== null && $subtotalMinor >= (int) $freeOver) {
            return 0;
        }

        return max(0, (int) ($rules['flat_fee_minor'] ?? $platformDefaultMinor));
    }

    /** الدفع عند الاستلام مفعّل لهذا المتجر؟ (الافتراضي: نعم) */
    public function acceptsCod(): bool
    {
        return (bool) (((array) ($this->payment_settings ?? []))['cod_enabled'] ?? true);
    }

    /** رسم الدفع عند الاستلام لهذا المتجر بأصغر وحدة (الافتراضي 0). */
    public function codFeeMinor(): int
    {
        return max(0, (int) (((array) ($this->payment_settings ?? []))['cod_fee_minor'] ?? 0));
    }

    public function owner(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function products(): HasMany
    {
        return $this->hasMany(Product::class);
    }

    public function slugHistories(): HasMany
    {
        return $this->hasMany(StoreSlugHistory::class);
    }

    public function members(): HasMany
    {
        return $this->hasMany(StoreMember::class);
    }

    public function categories(): BelongsToMany
    {
        return $this->belongsToMany(Category::class);
    }

    public function followers(): HasMany
    {
        return $this->hasMany(StoreFollower::class);
    }

    public function badges(): HasMany
    {
        return $this->hasMany(StoreBadge::class);
    }

    public function banners(): HasMany
    {
        return $this->hasMany(Banner::class);
    }

    public function promoStrips(): HasMany
    {
        return $this->hasMany(PromoStrip::class);
    }

    public function brands(): HasMany
    {
        return $this->hasMany(Brand::class);
    }

    /**
     * المشاهير الذين اختارهم هذا المتجر + قرارات التاجر عليهم (نطاق 5.1/5.2).
     * كل صف حكمٌ يخص هذا المتجر وحده — لا أثر له على غيره [50].
     */
    public function influencers(): HasMany
    {
        return $this->hasMany(StoreInfluencer::class);
    }

    /**
     * الحملات التسويقية التي أنشأها هذا المتجر للمشاهير.
     * كل حملة تخص هذا المتجر وحده — لا أثر لها على غيره [50].
     */
    public function influencerCampaigns(): HasMany
    {
        return $this->hasMany(InfluencerCampaign::class);
    }

    /**
     * مشاهير أنشأوا روابط تتبع لهذا المتجر (سواء للمتجر ككل أو لمنتج فيه).
     * مصدر «ينصح به» في بطاقة المتجر — يظهر تلقائياً بمجرد إنشاء رابط التتبع.
     * الأرباح تُحسب منفصلاً عند إتمام طلب عبر الرابط.
     */
    public function promoters(): HasMany
    {
        return $this->hasMany(TrackingLink::class, 'store_id')
            ->whereHas('influencer', fn (Builder $q) => $q->where('status', InfluencerStatus::Active->value))
            ->with('influencer');
    }

    public function isFollowedBy(User $user): bool
    {
        return $this->followers()->where('user_id', $user->id)->exists();
    }

    public function isActive(): bool
    {
        return $this->status === StoreStatus::Active;
    }

    public function isOwner(User $user): bool
    {
        return $this->user_id === $user->id;
    }

    public function isStaff(User $user): bool
    {
        return $this->members()
            ->where('user_id', $user->id)
            ->where('role', 'staff')
            ->exists();
    }

    public function isAccountant(User $user): bool
    {
        return $this->members()->where('user_id', $user->id)->where('role', 'accountant')->exists();
    }

    public function isMember(User $user): bool
    {
        return $this->isOwner($user)
            || $this->members()->where('user_id', $user->id)->exists();
    }

    public function toSearchableArray(): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'slug' => $this->slug,
            'description' => (string) $this->description,
            'status' => $this->status,
        ];
    }

    protected static function booted(): void
    {
        static::addGlobalScope(new StoreScope);

        static::creating(function (Store $store): void {
            $store->public_id = $store->public_id ?? (string) Str::ulid();
        });

        static::updating(function (Store $store): void {
            $originalSlug = $store->getOriginal('slug');

            if ($originalSlug !== null && $originalSlug !== $store->slug) {
                StoreSlugHistory::where('slug', $originalSlug)->delete();

                $store->slugHistories()->create(['slug' => $originalSlug]);
            }
        });

        static::saved(fn () => CacheInvalidated::dispatch([CacheTags::STORES, CacheTags::HOME]));
        static::deleted(fn () => CacheInvalidated::dispatch([CacheTags::STORES, CacheTags::HOME]));
    }
}
