<?php

namespace App\Domain\Stores\Http\Resources;

use App\Domain\Catalog\Http\Resources\BrandResource;
use App\Domain\Content\Http\Resources\BannerResource;
use App\Domain\Content\Http\Resources\PromoStripResource;
use App\Domain\Stores\Services\StoreSectionService;
use App\Domain\Stores\Services\StoreStorage;
use App\Models\Setting;
use App\Models\Store;
use App\Support\Influencers\PromoterCard;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin Store */
class StoreResource extends JsonResource
{
    public function toArray($request): array
    {
        $canManage = $request->user()?->hasPermissionTo('stores.manage') ?? false;
        $isOwner = $request->user()?->id === $this->user_id;
        $storage = app(StoreStorage::class);

        return [
            'id' => $this->id,
            'public_id' => $this->public_id,
            'name' => $this->name,
            'slug' => $this->slug,
            'description' => $this->description,
            'full_description' => $this->full_description,
            'logo_path' => $this->logo_path,
            'cover_path' => $this->cover_path,
            'logo_url' => $storage->url($this->logo_path),
            'cover_url' => $storage->url($this->cover_path),
            // بانرات صفحة المتجر القابلة للتحكم (عروض خاصة + هدية فاخرة)
            'offers_banner' => [
                'title' => $this->offers_banner_title,
                'subtitle' => $this->offers_banner_subtitle,
                'image_path' => $this->offers_banner_path,
                'image_url' => $storage->url($this->offers_banner_path),
            ],
            'gift_banner' => [
                'title' => $this->gift_banner_title,
                'subtitle' => $this->gift_banner_subtitle,
                'image_path' => $this->gift_banner_path,
                'image_url' => $storage->url($this->gift_banner_path),
            ],
            'country' => $this->country,
            'region' => $this->region,
            'contact_email' => $this->contact_email,
            'contact_phone' => $this->contact_phone,
            'whatsapp' => $this->whatsapp,
            'socials' => $this->socials,
            'business_hours' => $this->business_hours,
            'shipping_policy' => $this->shipping_policy,
            'return_policy' => $this->return_policy,
            'replacement_policy' => $this->replacement_policy,
            'warranty_policy' => $this->warranty_policy,
            'status' => $this->status->value,
            'products_count' => $this->whenCounted('products'),
            'followers_count' => $this->whenCounted('followers'),
            // إحصائيات المتجر العامة — تُرفق عبر StoreStatsService قبل التحويل
            // (متوسط تقييم منتجاته، عددها، وعدد طلباته المكتملة).
            'rating' => $this->resource->rating ?? null,
            'reviews_count' => $this->resource->reviews_count ?? null,
            'orders_count' => $this->resource->orders_count ?? null,
            // أعلى نسبة خصم بين منتجات المتجر (شارة «خصم حتى N%»).
            'max_discount_percent' => $this->resource->max_discount_percent ?? 0,
            // نسبة عمولة التسويق بالعمولة المعتمدة على المنصة (إعداد عام).
            'affiliate_commission_percent' => (int) Setting::get('affiliate_commission_percent', 15),
            'is_followed' => $this->when(isset($this->is_followed), $this->is_followed, false),
            'categories' => $this->whenLoaded('categories', fn () => $this->categories->map(fn ($cat) => ['id' => $cat->id, 'name' => $cat->name, 'slug' => $cat->slug])
            ),
            'badges' => $this->whenLoaded('badges', fn () => $this->badges->map(fn ($b) => ['badge' => $b->badge, 'type' => $b->type, 'label' => $b->label])
            ),
            'banners' => $this->whenLoaded('banners', fn () => BannerResource::collection($this->banners)
            ),
            'promo_strips' => $this->whenLoaded('promoStrips', fn () => PromoStripResource::collection($this->promoStrips)
            ),
            'brands' => $this->whenLoaded('brands', fn () => BrandResource::collection($this->brands)
            ),
            /*
             * «ينصح به»: أي مشهور أنشأ رابط تتبع لهذا المتجر (store-level أو product-level)
             * يظهر تلقائياً كمروج — دون الحاجة لموافقة التاجر.
             * الأرباح تُحسب منفصلاً عند إتمام طلب من خلال رابط التتبع.
             */
            'promoters' => $this->whenLoaded('promoters', fn () => $this->promoters
                ->filter(fn ($link) => $link->influencer !== null)
                ->unique('influencer_id')
                ->values()
                ->map(fn ($link) => PromoterCard::make($link))
            ),
            'sections' => app(StoreSectionService::class)->sectionsFor($this->resource),
            'moderation_note' => ($canManage || $isOwner) ? $this->moderation_note : null,
            'owner' => $this->whenLoaded('owner', fn () => [
                'id' => $this->owner->id,
                'name' => $this->owner->name,
            ]),
            'created_at' => $this->created_at?->toIso8601String(),
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];
    }
}
