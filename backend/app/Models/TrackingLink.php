<?php

namespace App\Models;

use App\Events\CacheInvalidated;
use App\Support\Cache\CacheTags;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class TrackingLink extends Model
{
    use HasFactory;

    protected $guarded = ['id'];

    /**
     * عند إنشاء رابط تتبع أو حذفه يُمسح cache المتاجر والمنتجات
     * حتى تظهر «ينصح به» مباشرة دون انتظار انتهاء صلاحية الـcache.
     */
    protected static function booted(): void
    {
        static::saved(fn () => CacheInvalidated::dispatch([CacheTags::STORES, CacheTags::PRODUCTS]));
        static::deleted(fn () => CacheInvalidated::dispatch([CacheTags::STORES, CacheTags::PRODUCTS]));
    }

    public function influencer(): BelongsTo
    {
        return $this->belongsTo(Influencer::class);
    }

    public function store(): BelongsTo
    {
        return $this->belongsTo(Store::class);
    }

    public function campaign(): BelongsTo
    {
        return $this->belongsTo(InfluencerCampaign::class, 'influencer_campaign_id');
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    public function clicks(): HasMany
    {
        return $this->hasMany(TrackingClick::class);
    }
}
