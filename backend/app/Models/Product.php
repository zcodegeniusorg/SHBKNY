<?php

namespace App\Models;

use App\Events\CacheInvalidated;
use App\Support\Cache\CacheTags;
use App\Support\Commerce\Money;
use App\Support\Commerce\ProductStatus;
use App\Support\Commerce\StoreScope;
use App\Support\Influencers\InfluencerStatus;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;
use Laravel\Scout\Searchable;

class Product extends Model
{
    use Searchable;
    use SoftDeletes;

    /** Attribute included in Scout search results payload. */
    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'price_minor' => 'integer',
            'price_prev_minor' => 'integer',
            'discount_percent' => 'integer',
            'stock' => 'integer',
            'stock_alert' => 'integer',
            'weight_grams' => 'integer',
            'length_cm' => 'integer',
            'width_cm' => 'integer',
            'height_cm' => 'integer',
            'lead_time_days' => 'integer',
            'admin_hidden_at' => 'datetime',
            'shipping_info' => 'array',
            'seo' => 'array',
            'status' => ProductStatus::class,
            'sold_count' => 'integer',
            'views_count' => 'integer',
        ];
    }

    public function scopeActive(Builder $query): Builder
    {
        return $query->where('status', ProductStatus::Active);
    }

    public function store(): BelongsTo
    {
        return $this->belongsTo(Store::class);
    }

    public function brand(): BelongsTo
    {
        return $this->belongsTo(Brand::class);
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    public function categories(): BelongsToMany
    {
        return $this->belongsToMany(Category::class);
    }

    public function variants(): HasMany
    {
        return $this->hasMany(ProductVariant::class);
    }

    public function images(): HasMany
    {
        return $this->hasMany(ProductImage::class)->orderBy('order')->orderBy('id');
    }

    public function videos(): HasMany
    {
        return $this->hasMany(ProductVideo::class)->orderBy('order')->orderBy('id');
    }

    /** تقييمات هذا المنتج (تُستخدم مع withAvg/withCount لحساب rating وreviews_count). */
    public function reviews(): HasMany
    {
        return $this->hasMany(ProductReview::class);
    }

    /**
     * التقييمات المعروضة علنًا فقط — مصدر إحصائيات `rating` و`reviews_count`.
     * (التقييمات قيد المراجعة/المرفوضة لا تُحتسب في المتوسط.)
     */
    public function activeReviews(): HasMany
    {
        return $this->reviews()->active();
    }

    /**
     * المشاهير الذين أنشأوا روابط تتبع لهذا المنتج.
     * نستخدم whereHas بدل hasManyThrough لتجنب تعارض StoreScope.
     */
    public function promoters(): HasMany
    {
        // نرجع TrackingLinks الخاصة بهذا المنتج مع eager load للـ influencer
        return $this->hasMany(TrackingLink::class, 'product_id')
            ->whereHas('influencer', fn (Builder $q) => $q->where('status', InfluencerStatus::Active->value))
            ->with('influencer');
    }

    public function isActive(): bool
    {
        return $this->status === ProductStatus::Active;
    }

    public function isArchived(): bool
    {
        return $this->status === ProductStatus::Archived;
    }

    public function price(): Attribute
    {
        return Attribute::get(fn (): string => Money::toMajor((int) $this->price_minor));
    }

    public function pricePrev(): ?string
    {
        return $this->price_prev_minor === null
            ? null
            : Money::toMajor((int) $this->price_prev_minor);
    }

    /**
     * المخزون القابل للشراء: مخزون التركيبة النشطة إن وُجِدت تركيبات، وإلا مخزون المنتج.
     */
    public function availableStock(): int
    {
        if ($this->relationLoaded('variants') && $this->variants->isNotEmpty()) {
            return (int) $this->variants->where('is_active', true)->sum('stock');
        }

        return (int) $this->stock;
    }

    /**
     * مسار الصورة الرئيسية بترتيب أولوية واحد لكل الموردات: العمود `main_image`
     * ثم أول صورة في المعرض معلَّمة `is_main` ثم أول صورة في المعرض.
     *
     * يعتمد على المعرض المُحمَّل فقط — تخطّاه إن لم يكن محمّلًا حتى لا يُطلق
     * استعلامًا لكل منتج في قوائم مثل السلة.
     */
    public function mainImagePath(): ?string
    {
        if ($this->main_image !== null && $this->main_image !== '') {
            return $this->main_image;
        }

        if (! $this->relationLoaded('images')) {
            return null;
        }

        return $this->images->firstWhere('is_main', true)?->path
            ?? $this->images->first()?->path;
    }

    /**
     * @param  array<int, int>  $categoryIds
     */
    public function scopeInCategories(Builder $query, array $categoryIds): Builder
    {
        return $query->whereHas('categories', fn (Builder $q) => $q->whereIn('categories.id', $categoryIds));
    }

    public function toSearchableArray(): array
    {
        // The database engine (production) turns every key into a `LIKE` on a real column.
        if (config('scout.driver') === 'database') {
            return [
                'name' => $this->name,
                'slug' => $this->slug,
                'short_description' => $this->short_description,
                'full_description' => $this->full_description,
                'sku' => $this->sku,
            ];
        }

        return [
            'id' => $this->id,
            'public_id' => $this->public_id,
            'name' => $this->name,
            'slug' => $this->slug,
            'main_image' => $this->main_image,
            'description' => (string) $this->full_description,
            'short_description' => (string) $this->short_description,
            'sku' => (string) $this->sku,
            'status' => $this->status->value,
            'price' => (float) ($this->price_minor / (10 ** Money::decimals())),
            'price_minor' => (int) $this->price_minor,
            'store_id' => $this->store_id,
            'store_name' => $this->store?->name,
            'brand_id' => $this->brand_id,
            'brand_name' => $this->brand?->name,
            'category_names' => $this->categories->pluck('name')->all(),
            'category_ids' => $this->categories->pluck('id')->map(fn ($id) => (int) $id)->all(),
            'variant_attributes' => $this->variants->pluck('attributes')->all(),
        ];
    }

    protected static function booted(): void
    {
        static::addGlobalScope(new StoreScope);

        static::creating(function (Product $product): void {
            $product->public_id = $product->public_id ?? (string) Str::ulid();
        });

        static::saved(fn () => CacheInvalidated::dispatch([CacheTags::PRODUCTS, CacheTags::HOME]));
        static::deleted(fn () => CacheInvalidated::dispatch([CacheTags::PRODUCTS, CacheTags::HOME]));
    }
}
