<?php

namespace App\Models;

use App\Support\Commerce\Money;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * كوبون خصم (S2) — ثلاثة أنواع:
 * percentage (value_bps)، fixed (value_minor)، free_shipping.
 *
 * النطاق اختيارّي: `store_id`/`category_id`/`product_id` — إن أُعطيت
 * فيجب أن تطابق محتوى السلة. `user_id=null` كوبون عام، وإلا شخصي.
 */
class Coupon extends Model
{
    public const TYPE_PERCENTAGE = 'percentage';

    public const TYPE_FIXED = 'fixed';

    public const TYPE_FREE_SHIPPING = 'free_shipping';

    public const array TYPES = [
        self::TYPE_PERCENTAGE,
        self::TYPE_FIXED,
        self::TYPE_FREE_SHIPPING,
    ];

    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'value_bps' => 'integer',
            'value_minor' => 'integer',
            'min_subtotal_minor' => 'integer',
            'max_uses' => 'integer',
            'uses_per_user' => 'integer',
            'used_count' => 'integer',
            'is_active' => 'boolean',
            'starts_at' => 'date',
            'ends_at' => 'date',
        ];
    }

    public function usages(): HasMany
    {
        return $this->hasMany(CouponUsage::class);
    }

    public function owner(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function store(): BelongsTo
    {
        return $this->belongsTo(Store::class);
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    /**
     * كوبونات فعّالة في نطاق الزمن الحالي — للاستعلامات الإدارية.
     */
    public function scopeActive(Builder $query): Builder
    {
        return $query
            ->where('is_active', true)
            ->where(fn (Builder $q) => $q->whereNull('starts_at')->orWhere('starts_at', '<=', now()->toDateString()))
            ->where(fn (Builder $q) => $q->whereNull('ends_at')->orWhere('ends_at', '>=', now()->toDateString()));
    }

    /**
     * هل الكوبون صالح نوعيًا الآن (نشطة + ضمن النطاق الزمني)؟
     */
    public function isCurrentlyValid(): bool
    {
        if (! $this->is_active) {
            return false;
        }

        $today = now()->toDateString();

        return ($this->starts_at === null || $this->starts_at->toDateString() <= $today)
            && ($this->ends_at === null || $this->ends_at->toDateString() >= $today);
    }

    /**
     * وصف إنساني للقيمة (لوحات الإدارة/الواجهة).
     */
    public function valueLabel(): string
    {
        return match ($this->type) {
            self::TYPE_PERCENTAGE => number_format(((int) $this->value_bps) / 100, 2).'%',
            self::TYPE_FIXED => Money::toMajor((int) $this->value_minor).' '.Money::code(),
            self::TYPE_FREE_SHIPPING => 'شحن مجاني',
            default => '—',
        };
    }
}
