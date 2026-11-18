<?php

namespace App\Domain\Influencers\Http\Resources;

use App\Domain\Influencers\Services\SocialLinksSanitizer;
use App\Models\Influencer;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

/**
 * الملف العام للمشهور (نطاق 5.1 — القسم 44).
 *
 * **قيد الخصوصية (القسم 45)**: لا رصيد، ولا أرباح خاصة، ولا بيانات بنكية،
 * ولا بيانات سحب. لهذا **لا نستخدم `toArray()` ولا `Model::toArray()`**:
 * Listing حقلًا جديدًا على النموذج لا يجب أن يسريبه عطفيًا. الحقول
 * مذكورة صراحةً هنا فقط.
 *
 * حقول غير محسوبة الآن وتُضاف لاحقًا عند بناء نطاقاتها:
 * `rating` (46)، `score` (47)، `tier` (49)، `campaigns_count`/`sales`
 * (44 — بتحكم سياسة العرض).
 *
 * @mixin Influencer
 */
class InfluencerPublicResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'public_id' => $this->public_id,
            'username' => $this->username,
            'display_name' => $this->display_name,
            'bio' => $this->bio,
            'avatar' => $this->url($this->avatar_path) ?? ($this->user?->avatar_path ? $this->url($this->user->avatar_path) : null),
            'cover' => $this->url($this->cover_path),
            'country_code' => $this->country_code,
            'niche' => $this->niche->value,
            'tier' => $this->tier->value,

            /* التوثيق شارة جودة لا ادّعاء: يظهر فقط بعد موافقة الأدمن. */
            'is_verified' => $this->verification_status->isVerified(),

            /*
             * الروابط تُولَّد من قالب ثابت لا تُخزَّن نزيلةً [44]. ما في
             * قاعدة البيانات معرّفات فقط، فلا يمكن أن يحمل `javascript:`
             * أو أي بلدية أخرى — هنا ولا في أي مورد آخر.
             */
            'social_links' => $this->socialUrls(),

            /* أرقام الجمهور معلنة للمشهور نفسه — لا تُستنتج. */
            'followers_count' => (int) $this->followers_count,

            /* عدد الطلبات المؤثّرة المنتسبة إليه (محفوظة في الـcontroller). */
            'sales_count' => (int) ($this->sales_count ?? 0),
            'engagement_rate' => (float) $this->engagement_rate,
            'primary_platform' => $this->primary_platform,

            'joined_at' => $this->joined_at?->toIso8601String(),

            'categories' => $this->whenLoaded('categories', fn () => $this->categories
                ->map(fn ($category): array => [
                    'name' => $category->name,
                    'slug' => $category->slug,
                ])->values()),

            /* يظهر لصاحبه أو الأدمن فقط. */
            'can_edit' => (bool) $this->resource->isOwnedBy($request->user()),
        ];
    }

    private function url(?string $path): ?string
    {
        return $path === null || $path === ''
            ? null
            : Storage::disk('public')->url($path);
    }

    /** @return array<string, string> */
    private function socialUrls(): array
    {
        $sanitizer = app(SocialLinksSanitizer::class);
        $urls = [];

        foreach ($this->social_links ?? [] as $platform => $handle) {
            $link = $sanitizer->url((string) $platform, (string) $handle);

            if ($link !== null) {
                $urls[$platform] = $link;
            }
        }

        return $urls;
    }
}
