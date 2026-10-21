<?php

namespace Database\Seeders;

use App\Domain\Influencers\Services\SocialLinksSanitizer;
use App\Domain\Influencers\Services\UsernameService;
use App\Models\CollaborationInvite;
use App\Models\Influencer;
use App\Models\InfluencerCampaign;
use App\Models\InfluencerCategory;
use App\Models\InfluencerCollection;
use App\Models\InfluencerStatusHistory;
use App\Models\Product;
use App\Models\Store;
use App\Models\StoreInfluencer;
use App\Models\SubOrder;
use App\Models\TrackingClick;
use App\Models\TrackingLink;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use RuntimeException;
use Throwable;

/**
 * بذر نطاق المشاهير والحملات (نطاق 5.1/5.2/5.3) ببيانات كويتية وصور حقيقية.
 *
 * **يمتلئ به نطاقان لا واحد:**
 * - `influencers` + `influencer_categories` + `store_influencers`
 *   → صفحة المشاهير `/{@username}` وقائمة `/influencers`.
 * - `influencer_campaigns` (+ المنتجات/المستهدفين) + `tracking_links`
 *   + `tracking_clicks` + `commissions` + `influencer_collections`
 *   + `collaboration_invites` → صفحة الحملات `/campaigns` ولوحات التاجر والمشهور.
 *
 * **الصور**: تُنزَّل من Unsplash وتُخزَّن في قرص `public` تحت
 * `influencers/{avatars,covers}/`. إن فشل التنزيل (لا إنترنت، رابط ميت)
 * يُولَّد **محلّيًا** بديلٌ بالأحرف الأولى — فلا يبقى الحقل فارغًا أبدًا
 * ولا تظهر الصورة مكسورة في الواجهة.
 *
 * **العملة**: الدينار الكويتي (3 خانات عشرية). النسب في
 * `commission_value_minor` × 100 (نقاط أساس: 1200 = 12%) والمبالغ الثابتة
 * بوحدة العملة الصغرى (فلس: 2500 = 2.500 د.ك) — وهي القاعدة نفسها التي
 * تحسب بها `PlaceOrderAction` العمولة.
 *
 * **الترتيب**: يجب تشغيل `DemoDataSeeder` أولًا (المتاجر والمنتجات)، وإلا
 * رفض هذا البذر العملَ برسالة واضحة.
 */
final class InfluencerDemoSeeder extends Seeder
{
    /** كلمة سر الحسابات التجريبية — مطابقة لـ`DemoDataSeeder::PASSWORD`. */
    public const string PASSWORD = DemoDataSeeder::PASSWORD;

    /** @var array<string, string> عنوان URL → محتوى الصورة (بذاكرة مؤقتة للجلسة) */
    private array $downloads = [];

    private int $imagesStored = 0;

    private int $imagesFallback = 0;

    private int $imagesFailed = 0;

    public function run(): void
    {
        if (! config('app.demo_data_allowed')) {
            throw new RuntimeException('Influencer demo data requires app.demo_data_allowed=true.');
        }

        if (Influencer::query()->exists()) {
            throw new RuntimeException('Influencer demo data requires an empty influencers table.');
        }

        $stores = Store::query()->where('status', 'active')->get()->keyBy('slug');

        if ($stores->isEmpty()) {
            throw new RuntimeException('Influencer demo data requires active stores. Run DemoDataSeeder first.');
        }

        $catalog = require __DIR__.'/demo/influencers.php';
        $images = json_decode(file_get_contents(__DIR__.'/demo/influencer-images.json'), true, flags: JSON_THROW_ON_ERROR);

        $this->call(RolePermissionSeeder::class);

        $categories = $this->seedCategories($catalog['categories']);
        $influencers = $this->seedInfluencers($catalog['influencers'], $categories, $images);
        $this->seedStoreCuration($influencers, $stores);
        $campaigns = $this->seedCampaigns($catalog['campaigns'], $stores);
        $links = $this->seedTracking($campaigns, $influencers);
        $this->seedCollections($catalog['collections'], $influencers);
        $this->seedInvites($catalog['invites'], $influencers, $stores);
        $this->seedCommissions($campaigns, $influencers, $links);

        $this->command?->info(sprintf(
            'Influencer demo data: %d influencers, %d categories, %d campaigns, %d tracking links, %d clicks, %d commissions, %d collections, %d invites; images stored: %d, local fallback: %d, failed downloads: %d',
            Influencer::query()->count(),
            InfluencerCategory::query()->count(),
            InfluencerCampaign::query()->count(),
            TrackingLink::query()->count(),
            TrackingClick::query()->count(),
            DB::table('commissions')->count(),
            InfluencerCollection::query()->count(),
            CollaborationInvite::query()->count(),
            $this->imagesStored,
            $this->imagesFallback,
            $this->imagesFailed,
        ));
    }

    /* ————— التصنيفات ————— */

    /**
     * @param  list<array{name: string, slug: string, sort_order: int}>  $rows
     * @return array<string, InfluencerCategory>
     */
    private function seedCategories(array $rows): array
    {
        $categories = [];

        foreach ($rows as $index => $row) {
            $categories[$row['slug']] = InfluencerCategory::create([
                'name' => $row['name'],
                'slug' => $row['slug'],
                'sort_order' => $row['sort_order'] ?? $index,
                'is_active' => true,
            ]);
        }

        return $categories;
    }

    /* ————— المشاهير ————— */

    /**
     * @param  list<array<string, mixed>>  $rows
     * @param  array<string, InfluencerCategory>  $categories
     * @param  array<string, mixed>  $images
     * @return array<string, Influencer>
     */
    private function seedInfluencers(array $rows, array $categories, array $images): array
    {
        $usernames = app(UsernameService::class);
        $social = app(SocialLinksSanitizer::class);
        $now = Carbon::now();
        $created = [];

        foreach ($rows as $index => $row) {
            $joinedAt = $now->copy()->subDays((int) ($row['joined_days_ago'] ?? 30));
            $user = $this->createUser($row['display_name'], (string) $row['username'], $index);

            $influencer = Influencer::create([
                'user_id' => $user->id,
                'username' => $usernames->assertAvailable((string) $row['username']),
                'display_name' => $row['display_name'],
                'bio' => $row['bio'] ?? null,
                'country_code' => 'KW',
                'niche' => $row['niche'] ?? 'other',
                'followers_count' => (int) ($row['followers_count'] ?? 0),
                'engagement_rate' => (float) ($row['engagement_rate'] ?? 0),
                'primary_platform' => $row['primary_platform'] ?? null,
                'social_links' => $social->sanitize($row['social_links'] ?? null),
                'status' => $row['status'] ?? 'active',
                'verification_status' => $row['verification_status'] ?? 'unverified',
                'tier' => $row['tier'] ?? 'new',
                'is_hidden' => (bool) ($row['is_hidden'] ?? false),
                'is_featured' => (bool) ($row['is_featured'] ?? false),
                'platform_rank' => (int) ($row['platform_rank'] ?? 0),
                'hidden_reason' => $row['hidden_reason'] ?? null,
                'claimed_at' => $joinedAt,
                'joined_at' => $joinedAt,
                'created_at' => $joinedAt,
                'updated_at' => $joinedAt,
            ]);

            $ids = [];
            foreach ($row['categories'] ?? [] as $slug) {
                if (isset($categories[$slug])) {
                    $ids[] = $categories[$slug]->id;
                }
            }
            $influencer->categories()->sync($ids);

            $this->seedStatusHistory($influencer, $joinedAt);

            $initials = $this->initials((string) $row['username']);
            $influencer->update([
                'avatar_path' => $this->storeImage('avatars', (string) $row['username'], $this->imageUrl($images, 'avatars', $row['avatar'] ?? null), $initials, 600, 600),
                'cover_path' => $this->storeImage('covers', (string) $row['username'], $this->imageUrl($images, 'covers', $row['cover'] ?? null), $initials, 1600, 700),
            ]);

            $created[(string) $row['username']] = $influencer;
        }

        return $created;
    }

    /**
     * سجل انتقالات الحالة — append-only [2.2.1/2.8].
     */
    private function seedStatusHistory(Influencer $influencer, Carbon $joinedAt): void
    {
        $status = $influencer->status->value;

        InfluencerStatusHistory::create([
            'influencer_id' => $influencer->id,
            'from_status' => null,
            'to_status' => 'active',
            'actor_type' => 'admin',
            'actor_id' => null,
            'note' => 'اعتماد الملف من قبل إدارة المنصة.',
            'created_at' => $joinedAt,
        ]);

        if ($status !== 'active') {
            InfluencerStatusHistory::create([
                'influencer_id' => $influencer->id,
                'from_status' => 'active',
                'to_status' => $status,
                'actor_type' => 'admin',
                'actor_id' => null,
                'note' => 'تغيير حالة الملف بعد المراجعة.',
                'created_at' => $joinedAt->copy()->addDays(3),
            ]);
        }
    }

    /**
     * حساب يملك الملف: بريد من الـusername وكلمة سر موحّدة.
     */
    private function createUser(string $name, string $username, int $index): User
    {
        $email = $username.'@shbkny.demo';
        $phone = '965'.str_pad((string) (50000000 + $index), 8, '0', STR_PAD_LEFT);

        $user = User::create([
            'name' => $name,
            'email' => $email,
            'email_hash' => hash('sha256', $email),
            'phone' => $phone,
            'phone_hash' => hash('sha256', $phone),
            'password' => self::PASSWORD,
            'is_active' => true,
            'locale' => 'ar',
            'currency' => 'kwd',
        ]);

        $user->forceFill([
            'email_verified_at' => Carbon::now(),
            'phone_verified_at' => Carbon::now(),
        ])->save();

        $user->syncRoles([User::ROLE_INFLUENCER]);

        return $user;
    }

    /* ————— ارتباط المتاجر (curation على مستوى المتجر) ————— */

    /**
     * @param  array<string, Influencer>  $influencers
     * @param  \Illuminate\Support\Collection<string, Store>  $stores
     */
    private function seedStoreCuration(array $influencers, $stores): void
    {
        $storeList = $stores->values();
        $admin = User::query()->where('email', 'admin@shbkny.com')->first();
        $rank = 0;

        foreach (array_values($influencers) as $index => $influencer) {
            if (! $influencer->isVisible()) {
                continue;
            }

            /* كل مشهور في متجرين على الأكثر — يكفي لعرض «المشاهير» داخل المتجر. */
            $offsets = [$index % $storeList->count(), ($index + 2) % $storeList->count()];
            $offsets = array_unique($offsets);

            foreach ($offsets as $offset) {
                $store = $storeList[$offset];

                StoreInfluencer::create([
                    'store_id' => $store->id,
                    'influencer_id' => $influencer->id,
                    'is_hidden' => false,
                    'is_featured' => $index < 4,
                    'rank' => $rank++,
                    'note' => 'اختيار تحريري من المتجر.',
                    'added_by_user_id' => $admin?->id,
                ]);
            }
        }
    }

    /* ————— الحملات ————— */

    /**
     * @param  list<array<string, mixed>>  $rows
     * @param  \Illuminate\Support\Collection<string, Store>  $stores
     * @return array<string, InfluencerCampaign>
     */
    private function seedCampaigns(array $rows, $stores): array
    {
        $now = Carbon::now();
        $created = [];

        foreach ($rows as $row) {
            $store = $stores->get($row['store']);

            if ($store === null) {
                throw new RuntimeException("Unknown store [{$row['store']}] in the influencer demo catalog.");
            }

            $startsAt = $now->copy()->subDays((int) ($row['starts_days_ago'] ?? 0));
            $endsAt = isset($row['ends_in_days']) && $row['ends_in_days'] !== null
                ? $now->copy()->addDays((int) $row['ends_in_days'])
                : null;

            $campaign = InfluencerCampaign::create([
                'store_id' => $store->id,
                'public_id' => $this->publicId(),
                'name' => $row['name'],
                'status' => $row['status'] ?? 'draft',
                'commission_type' => $row['commission_type'],
                'commission_value_minor' => (int) $row['commission_value_minor'],
                'starts_at' => $startsAt,
                'ends_at' => $endsAt,
                'terms' => $row['terms'] ?? null,
                'coupon_code' => $row['coupon_code'] ?? null,
                'max_uses' => $row['max_uses'] ?? null,
                'uses_count' => (int) ($row['uses_count'] ?? 0),
                'is_public_to_influencers' => (bool) ($row['is_public_to_influencers'] ?? true),
                'applies_to_all_products' => (bool) ($row['applies_to_all_products'] ?? true),
                'created_at' => $startsAt,
                'updated_at' => $startsAt,
            ]);

            if (! ($row['applies_to_all_products'] ?? true)) {
                $productIds = Product::query()
                    ->where('store_id', $store->id)
                    ->where('status', 'active')
                    ->orderBy('id')
                    ->limit((int) ($row['products'] ?? 3))
                    ->pluck('id')
                    ->all();

                $campaign->products()->sync($productIds);
            }

            if (! ($row['is_public_to_influencers'] ?? true)) {
                $influencerIds = [];
                foreach ($row['targets'] ?? [] as $username) {
                    $influencer = Influencer::query()->where('username', $username)->first();
                    if ($influencer !== null) {
                        $influencerIds[] = $influencer->id;
                    }
                }
                $campaign->targetInfluencers()->sync($influencerIds);
            }

            $created[$row['name']] = $campaign;
        }

        return $created;
    }

    /* ————— روابط التتبع والنقرات ————— */

    /**
     * @param  array<string, InfluencerCampaign>  $campaigns
     * @param  array<string, Influencer>  $influencers
     * @return array<string, TrackingLink>
     */
    private function seedTracking(array $campaigns, array $influencers): array
    {
        $visible = array_values(array_filter(
            $influencers,
            fn (Influencer $influencer): bool => $influencer->isVisible(),
        ));

        $links = [];
        $index = 0;

        foreach ($campaigns as $campaign) {
            if ($campaign->status !== 'active') {
                continue;
            }

            /* رابط لكل مشهور مرتبط بحملة من متجره — بعدد محدود حتى لا يتضخّم الجدول. */
            $perCampaign = $campaign->is_public_to_influencers ? 2 : 1;

            for ($slot = 0; $slot < $perCampaign; $slot++) {
                $influencer = $visible[($index + $slot) % count($visible)];

                if (! $campaign->is_public_to_influencers
                    && ! $campaign->targetInfluencers()->where('influencer_id', $influencer->id)->exists()) {
                    continue;
                }

                $createdAt = $campaign->starts_at->copy()->addHours(random_int(2, 240));

                $link = TrackingLink::create([
                    'influencer_id' => $influencer->id,
                    'store_id' => $campaign->store_id,
                    'influencer_campaign_id' => $campaign->id,
                    'product_id' => null,
                    'public_id' => $this->publicId(),
                    'code' => $this->trackingCode($influencer->username),
                    'created_at' => $createdAt,
                    'updated_at' => $createdAt,
                ]);

                $links[(string) $link->id] = $link;
                $index++;
            }
        }

        $this->seedClicks($links);

        return $links;
    }

    /**
     * @param  array<string, TrackingLink>  $links
     */
    private function seedClicks(array $links): void
    {
        $agents = [
            'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Safari/604.1',
            'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/120.0 Mobile Safari/537.36',
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0 Safari/537.36',
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Safari/605.1.15',
        ];
        $referers = ['https://www.instagram.com/', 'https://www.tiktok.com/', 'https://www.snapchat.com/', 'https://www.youtube.com/'];

        foreach ($links as $link) {
            $clicks = random_int(3, 14);

            for ($i = 0; $i < $clicks; $i++) {
                $clickedAt = $link->created_at->copy()->addHours(random_int(1, 96));

                TrackingClick::create([
                    'tracking_link_id' => $link->id,
                    'session_id' => 'demo-'.Str::random(24),
                    'user_id' => null,
                    'ip_address' => '94.'.random_int(10, 250).'.'.random_int(1, 254).'.'.random_int(1, 254),
                    'user_agent' => $agents[array_rand($agents)],
                    'referer' => $referers[array_rand($referers)],
                    'created_at' => $clickedAt,
                    'updated_at' => $clickedAt,
                ]);
            }
        }
    }

    /* ————— مجموعات المنتجات ————— */

    /**
     * @param  list<array<string, mixed>>  $rows
     * @param  array<string, Influencer>  $influencers
     */
    private function seedCollections(array $rows, array $influencers): void
    {
        foreach ($rows as $row) {
            $influencer = $influencers[$row['username']] ?? null;

            if ($influencer === null) {
                continue;
            }

            $collection = InfluencerCollection::create([
                'influencer_id' => $influencer->id,
                'public_id' => $this->publicId(),
                'title' => $row['title'],
                'description' => $row['description'] ?? null,
                'is_active' => true,
                'sort_order' => (int) ($row['sort_order'] ?? 0),
            ]);

            $productIds = Product::query()
                ->where('status', 'active')
                ->orderBy('id')
                ->limit((int) ($row['products'] ?? 3))
                ->pluck('id')
                ->all();

            foreach ($productIds as $position => $productId) {
                DB::table('influencer_collection_products')->insert([
                    'influencer_collection_id' => $collection->id,
                    'product_id' => $productId,
                    'sort_order' => $position,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }
        }
    }

    /* ————— دعوات التعاون ————— */

    /**
     * @param  list<array<string, mixed>>  $rows
     * @param  array<string, Influencer>  $influencers
     * @param  \Illuminate\Support\Collection<string, Store>  $stores
     */
    private function seedInvites(array $rows, array $influencers, $stores): void
    {
        foreach ($rows as $row) {
            $influencer = $influencers[$row['username']] ?? null;
            $store = $stores->get($row['store']);

            if ($influencer === null || $store === null) {
                continue;
            }

            CollaborationInvite::create([
                'store_id' => $store->id,
                'influencer_id' => $influencer->id,
                'public_id' => $this->publicId(),
                'message' => $row['message'] ?? null,
                'status' => $row['status'] ?? 'pending',
                'commission_type' => $row['commission_type'] ?? null,
                'commission_value_minor' => $row['commission_value_minor'] ?? null,
                'terms' => $row['terms'] ?? null,
                'expires_at' => Carbon::now()->addHours((int) ($row['expires_in_hours'] ?? 72)),
            ]);
        }
    }

    /* ————— العمولات ————— */

    /**
     * عمولات على طلبات مكتملة فعلًا — القيمة تُحسب بالقاعدة نفسها التي
     * تستخدمها `PlaceOrderAction` (نسبة × 100 ⇒ `subtotal × value / 10000`).
     *
     * @param  array<string, InfluencerCampaign>  $campaigns
     * @param  array<string, Influencer>  $influencers
     * @param  array<string, TrackingLink>  $links
     */
    private function seedCommissions(array $campaigns, array $influencers, array $links): void
    {
        $statuses = ['pending', 'approved', 'payable', 'paid', 'rejected', 'reversed'];
        $visible = array_values(array_filter(
            $influencers,
            fn (Influencer $influencer): bool => $influencer->isVisible(),
        ));

        $byId = [];
        foreach ($influencers as $item) {
            $byId[$item->id] = $item;
        }

        $subOrders = SubOrder::query()
            ->whereIn('status', ['delivered', 'completed'])
            ->orderBy('id')
            ->limit(40)
            ->get();

        $written = 0;

        foreach ($subOrders as $index => $subOrder) {
            if ($written >= 16) {
                break;
            }

            $campaign = null;
            foreach ($campaigns as $candidate) {
                if ($candidate->store_id === $subOrder->store_id && $candidate->status === 'active') {
                    $campaign = $candidate;
                    break;
                }
            }

            if ($campaign === null) {
                continue;
            }

            $influencer = null;
            foreach ($links as $link) {
                if ($link->influencer_campaign_id === $campaign->id) {
                    $influencer = $byId[$link->influencer_id] ?? null;
                    break;
                }
            }
            $influencer ??= $visible[$index % count($visible)];

            $value = $campaign->commission_type === 'percentage'
                ? (int) round($subOrder->subtotal_minor * ($campaign->commission_value_minor / 10000))
                : $campaign->commission_value_minor;

            if ($value <= 0) {
                continue;
            }

            $createdAt = $subOrder->created_at->copy()->addHours(random_int(2, 40));

            DB::table('commissions')->insert([
                'influencer_id' => $influencer->id,
                'order_id' => $subOrder->order_id,
                'sub_order_id' => $subOrder->id,
                'influencer_campaign_id' => $campaign->id,
                'status' => $statuses[$written % count($statuses)],
                'type' => $campaign->commission_type,
                'value_minor' => $value,
                'notes' => 'عمولة مُسنَدة من طلب مكتمل.',
                'created_at' => $createdAt,
                'updated_at' => $createdAt,
            ]);

            $written++;
        }
    }

    /* ————— أدوات الصور ————— */

    /**
     * @param  array<string, mixed>  $images
     */
    private function imageUrl(array $images, string $group, ?string $key): ?string
    {
        if ($key === null) {
            return null;
        }

        $url = $images[$group][$key] ?? null;

        return is_string($url) ? $url : null;
    }

    /**
     * تخزين صورة: تنزيل من Unsplash، وإلا بديل محلي بالأحرف الأولى.
     */
    private function storeImage(string $kind, string $username, ?string $url, string $initials, int $width, int $height): ?string
    {
        $contents = $url === null ? null : $this->download($url);

        if ($contents !== null) {
            $path = "influencers/{$kind}/{$username}.jpg";
            Storage::disk('public')->put($path, $contents);
            $this->imagesStored++;

            return $path;
        }

        $path = "influencers/{$kind}/{$username}.png";
        Storage::disk('public')->put($path, $this->placeholder($initials, $width, $height));
        $this->imagesFallback++;

        return $path;
    }

    /**
     * تنزيل صورة (مع تخزين مؤقت داخل الجلسة — الرابط يُطلب مرة واحدة).
     */
    private function download(string $url): ?string
    {
        if (! array_key_exists($url, $this->downloads)) {
            $this->downloads[$url] = null;
            try {
                $response = Http::timeout(30)->retry(3, 200)->get($url)->throw();
                $body = $response->body();
                if (@getimagesizefromstring($body) === false) {
                    throw new RuntimeException('Downloaded content is not an image.');
                }
                $this->downloads[$url] = $body;
            } catch (Throwable $exception) {
                $this->imagesFailed++;
                Log::warning('Influencer demo image download failed', ['url' => $url, 'error' => $exception->getMessage()]);
            }
        }

        return $this->downloads[$url];
    }

    /**
     * بديل محلي: مربّع/شريط متدرّج مع الأحرف الأولى — يُولَّد بـGD.
     */
    private function placeholder(string $initials, int $width, int $height): string
    {
        $image = imagecreatetruecolor($width, $height);

        for ($y = 0; $y < $height; $y++) {
            $ratio = $y / max(1, $height - 1);
            $color = imagecolorallocate(
                $image,
                (int) (38 + $ratio * 26),
                (int) (54 + $ratio * 20),
                (int) (104 + $ratio * 42),
            );
            imageline($image, 0, $y, $width, $y, $color);
        }

        $white = imagecolorallocate($image, 255, 255, 255);
        $font = $this->fontPath();
        $fontSize = (int) ($height * 0.26);

        if ($font !== null && function_exists('imagettftext')) {
            $box = imagettfbbox($fontSize, 0, $font, $initials);
            $textWidth = $box[2] - $box[0];
            $textHeight = $box[1] - $box[7];
            imagettftext(
                $image,
                $fontSize,
                0,
                (int) (($width - $textWidth) / 2) - $box[0],
                (int) (($height - $textHeight) / 2),
                $white,
                $font,
                $initials,
            );
        } else {
            /* بلا خط TTF: نرسم بالحرف المدمج ثم نكبّره. */
            $smallWidth = 64;
            $smallHeight = 32;
            $small = imagecreatetruecolor($smallWidth, $smallHeight);
            imagefill($small, 0, 0, imagecolorallocate($small, 0, 0, 0));
            imagestring($small, 5, 2, 2, $initials, imagecolorallocate($small, 255, 255, 255));
            $targetWidth = (int) ($width * 0.45);
            $targetHeight = (int) ($targetWidth * $smallHeight / $smallWidth);
            imagecopyresampled(
                $image,
                $small,
                (int) (($width - $targetWidth) / 2),
                (int) (($height - $targetHeight) / 2),
                $targetWidth,
                $targetHeight,
                0,
                0,
                $smallWidth,
                $smallHeight,
            );
            imagedestroy($small);
        }

        ob_start();
        imagepng($image);
        $binary = (string) ob_get_clean();
        imagedestroy($image);

        return $binary;
    }

    /**
     * أول حرفين من الـusername بأحرف لاتينية كبيرة — يُستخدم في البديل المحلي.
     */
    private function initials(string $username): string
    {
        $letters = preg_replace('/[^a-zA-Z]/', '', $username) ?? '';

        return strtoupper(substr($letters, 0, 2));
    }

    /**
     * مسار خط TrueType متاح على النظام — للبديل المحلي فقط.
     */
    private function fontPath(): ?string
    {
        $candidates = [
            'C:\\Windows\\Fonts\\arialbd.ttf',
            'C:\\Windows\\Fonts\\arial.ttf',
            '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',
            '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf',
            '/usr/share/fonts/truetype/freefont/FreeSansBold.ttf',
            '/System/Library/Fonts/Supplemental/Arial Bold.ttf',
        ];

        foreach ($candidates as $candidate) {
            if (is_file($candidate)) {
                return $candidate;
            }
        }

        return null;
    }

    /* ————— أدوات عامة ————— */

    private function publicId(): string
    {
        return Str::random(12);
    }

    /**
     * كود رابط التتبع — نفس صيغة `InfluencerTrackingLinkController`.
     */
    private function trackingCode(string $username): string
    {
        do {
            $code = $username.'-'.Str::random(6);
        } while (TrackingLink::query()->where('code', $code)->exists());

        return $code;
    }
}
