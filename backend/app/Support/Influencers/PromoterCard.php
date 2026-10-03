<?php

declare(strict_types=1);

namespace App\Support\Influencers;

use App\Models\Influencer;
use App\Models\StoreInfluencer;
use App\Models\TrackingLink;
use Illuminate\Support\Facades\Storage;

/**
 * بطاقة المشهور المرافقة لمنتج (StoreInfluencer).
 *
 * كانت تُبنى يدوياً في موضعين — `ProductResource::promoters` و
 * `HomeService::product()` — وانحرفا: النسخة في الرئيسية كانت ترسل ثلاثة
 * حقول فقط، فظهرت بطاقة بلا تخصص ولا متابعين، وصور الرمزية كانت فارغة
 * بسبب `avatar` بدل `avatar_path`. المصدر الآن واحد.
 *
 * @return array{
 *     public_id: string,
 *     username: string,
 *     display_name: string,
 *     avatar: string|null,
 *     cover: string|null,
 *     is_verified: bool,
 *     niche: string,
 *     followers_count: int,
 *     engagement_rate: float,
 *     primary_platform: string|null
 * }
 */
final class PromoterCard
{
    public static function make(StoreInfluencer|TrackingLink $link): array
    {
        /** @var Influencer $influencer */
        $influencer = $link->influencer;

        return [
            'public_id'        => $influencer->public_id,
            'username'         => $influencer->username,
            'display_name'     => $influencer->display_name,
            'avatar'           => self::image($influencer->avatar_path, $influencer->user?->avatar_path),
            'cover'            => self::image($influencer->cover_path),
            'is_verified'      => $influencer->verification_status?->isVerified() ?? false,
            'niche'            => $influencer->niche?->value ?? InfluencerNiche::Lifestyle->value,
            'followers_count'  => (int) $influencer->followers_count,
            'engagement_rate'  => (float) $influencer->engagement_rate,
            'primary_platform' => $influencer->primary_platform,
        ];
    }

    /**
     * رابط صورة من `public`، مع رجوع لصورة المستخدم إن لم يرفع المشهور واحدة.
     */
    private static function image(?string $path, ?string $fallback = null): ?string
    {
        if (empty($path)) {
            $path = $fallback;
        }

        return !empty($path) ? Storage::disk('public')->url($path) : null;
    }
}