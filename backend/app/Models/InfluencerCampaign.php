<?php

namespace App\Models;

use App\Support\Commerce\Money;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class InfluencerCampaign extends Model
{
    use HasFactory;

    protected $guarded = ['id'];

    protected $casts = [
        'starts_at' => 'datetime',
        'ends_at' => 'datetime',
        'is_public_to_influencers' => 'boolean',
        'applies_to_all_products' => 'boolean',
    ];

    public function store(): BelongsTo
    {
        return $this->belongsTo(Store::class);
    }

    public function products(): BelongsToMany
    {
        return $this->belongsToMany(Product::class, 'influencer_campaign_products');
    }

    public function targetInfluencers(): BelongsToMany
    {
        return $this->belongsToMany(Influencer::class, 'influencer_campaign_targets');
    }

    /**
     * حقول العرض للعمولة: المبلغ الثابت بالوحدة الرئيسية وعملة المنصة.
     * النسبة تبقى في `commission_value_minor` كنقاط أساس (1100 = 11٪) فلا مبلغ لها.
     * الطلب يُنشأ بـ`Money::code()`، والعمولة الثابتة تُضاف إليه كما هي.
     *
     * @return array{commission_amount: string|null, currency: string}
     */
    public function commissionDisplay(): array
    {
        return [
            'commission_amount' => $this->commission_type === 'fixed'
                ? Money::toMajor((int) $this->commission_value_minor)
                : null,
            'currency' => Money::code(),
        ];
    }
}
