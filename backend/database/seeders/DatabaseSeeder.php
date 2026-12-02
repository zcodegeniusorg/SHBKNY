<?php

namespace Database\Seeders;

use App\Models\FeatureFlag;
use App\Models\LegalPage;
use App\Models\Setting;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call(RolePermissionSeeder::class);
        $this->call(CurrencySeeder::class);
        $this->call(HomeSectionSeeder::class);
        $this->call(PackageSeeder::class);
        $this->call(LegalPageSeeder::class);

        $this->seedDefaults();

        // تقييمات تجريبية للمنتجات إن وُجدت منتجات ولم تُسجَّل تقييمات بعد.
        $this->call(ProductReviewSeeder::class);

        // ملفات المتاجر (تواصل/سياسات/شارة التوثيق) لعرض أقسام صفحة المتجر.
        $this->call(StoreProfileSeeder::class);

        $admin = User::query()->where('email', 'admin@shbkny.com')->first();

        if (! $admin) {
            $admin = User::factory()->create([
                'name' => 'SHBKNY Admin',
                'email' => 'admin@shbkny.com',
                'phone' => '1000000000',
            ]);
        }

        $admin->syncRoles(['admin']);

        $test = User::query()->where('email', 'test@example.com')->first();

        if (! $test) {
            $test = User::factory()->create([
                'name' => 'Test User',
                'email' => 'test@example.com',
            ]);
        }

        $test->syncRoles([User::ROLE_CUSTOMER]);
    }

    /**
     * قيم عامة أولية (idempotent — لا تُستبدل تعديلات الأدمن عند إعادة البذر).
     */
    private function seedDefaults(): void
    {
        Setting::firstOrCreate(
            ['key' => 'site.name'],
            ['value' => 'SHBKNY', 'group' => 'general', 'is_public' => true],
        );
        Setting::firstOrCreate(
            ['key' => 'site.support_email'],
            ['value' => 'support@shbkny.com', 'group' => 'general', 'is_public' => true],
        );

        // نسبة عمولة التسويق بالعمولة المعروضة في بانر «انضم كمسوّق» بصفحة المتجر.
        Setting::firstOrCreate(
            ['key' => 'affiliate_commission_percent'],
            ['value' => 15, 'group' => 'commission', 'is_public' => true],
        );

        // نصوص هوية المنصة العامة (بانر العروض + بطاقتا الدعوة) — تُدار من لوحة
        // "الصور والهوية" وتظهر للعملاء عبر `GET /api/v1/settings`.
        $brandingTextDefaults = [
            'site.deals_title' => 'عروض اليوم',
            'site.deals_subtitle' => 'تخفيضات حصرية لفترة محدودة',
            'site.cta_store_title' => 'أنشئ متجرك الآن',
            'site.cta_store_subtitle' => 'أطلق متجرك في دقائق وحقق مبيعات أكبر',
            'site.cta_store_action' => 'افتح متجرك مجانًا',
            'site.cta_marketer_title' => 'انضم كمسوّق',
            'site.cta_marketer_subtitle' => 'سوّق منتجات المتاجر واربح عمولة مجزية',
            'site.cta_marketer_action' => 'ابدأ التسويق الآن',
        ];

        foreach ($brandingTextDefaults as $key => $value) {
            Setting::firstOrCreate(
                ['key' => $key],
                ['value' => $value, 'group' => 'general', 'is_public' => true],
            );
        }

        FeatureFlag::firstOrCreate(
            ['key' => 'user.registration'],
            ['name' => 'التسجيل مفتوح', 'description' => 'يسمح بإنشاء حسابات جديدة في التطبيق.', 'is_enabled' => true],
        );
        FeatureFlag::firstOrCreate(
            ['key' => 'site.maintenance'],
            ['name' => 'وضع الصيانة', 'description' => 'إيقاف الواجهات العامة مؤقتًا.', 'is_enabled' => false],
        );

        LegalPage::firstOrCreate(
            ['key' => 'terms'],
            ['title' => 'الشروط والأحكام', 'content' => 'نص الشروط والأحكام.', 'version' => 1, 'is_active' => true, 'is_mandatory' => true],
        );
        LegalPage::firstOrCreate(
            ['key' => 'privacy-policy'],
            ['title' => 'سياسة الخصوصية', 'content' => 'نص سياسة الخصوصية.', 'version' => 1, 'is_active' => true, 'is_mandatory' => true],
        );

        $searchDefaults = [
            'search.cap_per_request' => ['value' => 250, 'group' => 'search', 'is_public' => false],
            'search.all_items_per_type' => ['value' => 6, 'group' => 'search', 'is_public' => false],
            'search.suggest_per_type' => ['value' => 5, 'group' => 'search', 'is_public' => false],
            'search.history_limit' => ['value' => 10, 'group' => 'search', 'is_public' => false],
            'search.popular_limit' => ['value' => 10, 'group' => 'search', 'is_public' => false],
            'search.popular_days' => ['value' => 30, 'group' => 'search', 'is_public' => false],
            'search.popular_min_queries' => ['value' => 2, 'group' => 'search', 'is_public' => false],
            'search_logs_retention_days' => ['value' => 90, 'group' => 'search', 'is_public' => false],
        ];

        foreach ($searchDefaults as $key => $payload) {
            Setting::firstOrCreate(['key' => $key], $payload);
        }

        Setting::firstOrCreate(
            ['key' => 'analytics_events_retention_days'],
            ['value' => 365, 'group' => 'analytics', 'is_public' => false],
        );

        Setting::firstOrCreate(
            ['key' => 'subscriptions.reminder_days'],
            ['value' => [30, 7, 3, 1], 'group' => 'subscriptions', 'is_public' => false],
        );

        $paginationDefaults = [
            'api.pagination.max_per_page' => ['value' => 100, 'group' => 'api', 'is_public' => false],
            'api.pagination.default_per_page' => ['value' => 15, 'group' => 'api', 'is_public' => false],
        ];

        foreach ($paginationDefaults as $key => $payload) {
            Setting::firstOrCreate(['key' => $key], $payload);
        }

        $rateLimitDefaults = [
            'rate_limits.auth.per_minute' => ['value' => 10, 'group' => 'rate_limits', 'is_public' => false],
            'rate_limits.otp.per_minute' => ['value' => 5, 'group' => 'rate_limits', 'is_public' => false],
            'rate_limits.public.per_minute' => ['value' => 60, 'group' => 'rate_limits', 'is_public' => false],
            'rate_limits.search.per_minute' => ['value' => 30, 'group' => 'rate_limits', 'is_public' => false],
            'rate_limits.analytics.per_minute' => ['value' => 60, 'group' => 'rate_limits', 'is_public' => false],
            'rate_limits.store.low.per_minute' => ['value' => 120, 'group' => 'rate_limits', 'is_public' => false],
            'rate_limits.store.medium.per_minute' => ['value' => 30, 'group' => 'rate_limits', 'is_public' => false],
            'rate_limits.store.high.per_minute' => ['value' => 10, 'group' => 'rate_limits', 'is_public' => false],
        ];

        foreach ($rateLimitDefaults as $key => $payload) {
            Setting::firstOrCreate(['key' => $key], $payload);
        }
    }
}
