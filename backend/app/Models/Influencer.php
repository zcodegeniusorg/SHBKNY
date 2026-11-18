<?php

namespace App\Models;

use App\Support\Influencers\InfluencerNiche;
use App\Support\Influencers\InfluencerStatus;
use App\Support\Influencers\InfluencerTier;
use App\Support\Influencers\InfluencerVerificationStatus;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Str;

/**
 * ملف المشهور (نطاق 5.1 — قسم 43).
 *
 * - منفصل عن `users` عمدًا: الملف له دورة حياة (`status`) وخصوصية عامة
 *   (`InfluencerPublicResource`) مستقلّتان عن الحساب.
 * - **لا بيانات بنكية هنا إطلاقًا** (مؤجّلة إلى التسوية 5.5) [5.1/45].
 *
 * @property InfluencerStatus $status
 * @property InfluencerTier $tier
 * @property InfluencerVerificationStatus $verification_status
 * @property InfluencerNiche $niche
 */
class Influencer extends Model
{
    use HasFactory;

    /** نمط المشروع: حرّية mass-assignment، والحماية في الـFormRequest والـAction. */
    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'status' => InfluencerStatus::class,
            'verification_status' => InfluencerVerificationStatus::class,
            'tier' => InfluencerTier::class,
            'niche' => InfluencerNiche::class,
            'social_links' => 'array',
            'is_hidden' => 'boolean',
            'is_featured' => 'boolean',
            'followers_count' => 'integer',
            'engagement_rate' => 'decimal:2',
            'platform_rank' => 'integer',
            'joined_at' => 'datetime',
            'claimed_at' => 'datetime',
        ];
    }

    /* ————— العلاقات ————— */

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /** من أنشأ الحساب نيابةً عن المشهور (الأدمن) — null إذا كان الحساب ذاتي [5.1]. */
    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by_user_id');
    }

    public function categories(): BelongsToMany
    {
        /*
         * المفاتيح **مكتوبة صراحةً**: Laravel يشتقّ `relatedPivotKey` من اسم
         * النموذج كاملًا فيصير `influencer_category_id`، بينما pivot في
         * الـmigration باسم `category_id`. بدون هذا السطر يفشل كل استعلام
         * تصنّيف بـ"Unknown column".
         */
        return $this->belongsToMany(
            InfluencerCategory::class,
            'category_influencer',
            'influencer_id',
            'category_id',
        );
    }

    public function statusHistory(): HasMany
    {
        return $this->hasMany(InfluencerStatusHistory::class);
    }

    /** ارتباط curation داخل المتاجر [5.2] — كل صف = قرارة متجر واحد. */
    public function stores(): HasMany
    {
        return $this->hasMany(StoreInfluencer::class);
    }

    public function trackingLinks(): HasMany
    {
        return $this->hasMany(TrackingLink::class);
    }

    public function commissions(): HasMany
    {
        return $this->hasMany(Commission::class);
    }

    public function subOrders(): HasMany
    {
        return $this->hasMany(SubOrder::class);
    }

    public function collections(): HasMany
    {
        return $this->hasMany(InfluencerCollection::class);
    }

    public function collaborationInvites(): HasMany
    {
        return $this->hasMany(CollaborationInvite::class);
    }

    public function oldUsernames(): HasMany
    {
        return $this->hasMany(UsernameRedirect::class);
    }

    /* ————— Scopes ————— */

    /**
     * ظاهر للعامة: نشط + غير مخفي. القاعدة الوحيدة المستعملة في كل
     * الاستعلامات العامة (السوق، صفحة `/{@username}`، التوصيات).
     */
    public function scopeVisible(Builder $query): Builder
    {
        return $query->where('status', InfluencerStatus::Active->value)
            ->where('is_hidden', false);
    }

    /** كل المشاهير بما فيهم المخفيين — للأدمن فقط. */
    public function scopeAllForAdmin(Builder $query): Builder
    {
        return $query->withoutGlobalScopes();
    }

    /**
     * الترتيب الافتراضي للعرض: المميّز أولًا، ثم ترتيب الأدمن اليدوي،
     * ثم الأحدث. الترتيب اليدوي يسبق أي حساب آلي [5] قرار تحريري.
     */
    public function scopeDisplayOrder(Builder $query): Builder
    {
        return $query->orderByDesc('is_featured')
            ->orderBy('platform_rank')
            ->orderByDesc('id');
    }

    /* ————— أدوات ————— */

    public function isVisible(): bool
    {
        return $this->status instanceof InfluencerStatus
            && $this->status->isVisible()
            && ! $this->is_hidden;
    }

    /** حساب أنشأه الأدمن ولم يستلمه صاحبه بعد. */
    public function isUnclaimed(): bool
    {
        return $this->created_by_user_id !== null && $this->claimed_at === null;
    }

    public function isOwnedBy(?User $user): bool
    {
        return $user !== null && $user->id === $this->user_id;
    }

    /**
     * الرابط العام `/{@username}` [63].
     *
     * نسبي عمداً (لا مطلق): الصفحة يقدّمها Nuxt وليس الـAPI، والمضيف يقرّر
     * الدومين النهائي. من `_absolute = true` نحتاجه عند زر «مشاركة» في الواجهة
     * أو في `sitemap.xml` حيث لا يوجد طلب واجهة.
     */
    public function publicUrl(bool $absolute = false): string
    {
        $path = '/'.ltrim($this->username, '@');

        return $absolute ? config('app.frontend_url').$path : $path;
    }

    protected static function booted(): void
    {
        static::creating(function (Influencer $influencer): void {
            $influencer->public_id ??= (string) Str::ulid();
        });
    }
}
