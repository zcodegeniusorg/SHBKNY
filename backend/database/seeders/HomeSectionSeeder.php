<?php

namespace Database\Seeders;

use App\Models\HomeSection;
use App\Support\Content\HomeSectionType;
use Illuminate\Database\Seeder;

/**
 * أقسام الصفحة الرئيسية الافتراضية ([1.9]) — idempotent، لا تُستبدل
 * تعديلات الأدمن عند إعادة البذر. العناوين منسوخة من واجهة الصفحة الرئيسية
 * الحالية؛ عناصر قسم المزايا تُبذر بالإعداد الافتراضي إن لم توجد عناصر.
 */
final class HomeSectionSeeder extends Seeder
{
    public function run(): void
    {
        foreach ($this->defaults() as $default) {
            HomeSection::firstOrCreate(
                ['slug' => $default['slug']],
                $default,
            );
        }

        $this->seedFeatureDefaults();
        $this->seedServiceDefaults();
    }

    /**
     * @return list<array<string, mixed>>
     */
    private function defaults(): array
    {
        return [
            [
                'slug' => 'categories',
                'title' => 'تسوّق حسب التصنيف',
                'type' => HomeSectionType::Categories,
                'order' => 1,
                'is_visible' => true,
            ],
            [
                'slug' => 'featured_stores',
                'title' => 'أبرز المتاجر',
                'type' => HomeSectionType::FeaturedStores,
                'order' => 2,
                'is_visible' => true,
            ],
            [
                'slug' => 'popular_products',
                'title' => 'المنتجات الرائجة',
                'type' => HomeSectionType::PopularProducts,
                'order' => 3,
                'is_visible' => true,
            ],
            [
                'slug' => 'offers',
                'title' => 'عروض اليوم',
                'type' => HomeSectionType::Offers,
                'order' => 4,
                'is_visible' => true,
            ],
            [
                'slug' => 'new_products',
                'title' => 'وصل حديثًا',
                'type' => HomeSectionType::NewProducts,
                'order' => 5,
                'is_visible' => true,
            ],
            [
                'slug' => 'best_sellers',
                'title' => 'الأكثر مبيعًا',
                'type' => HomeSectionType::BestSellers,
                'order' => 6,
                'is_visible' => true,
            ],
            [
                'slug' => 'recommended',
                'title' => 'مختارات لك',
                'type' => HomeSectionType::Recommended,
                'order' => 7,
                'is_visible' => true,
            ],
            [
                'slug' => 'features',
                'title' => 'لماذا شبكني؟',
                'type' => HomeSectionType::Features,
                'order' => 8,
                'is_visible' => true,
            ],
            [
                'slug' => 'platform-services',
                'title' => 'خدمات المنصة',
                'type' => HomeSectionType::Services,
                'order' => 9,
                'is_visible' => true,
            ],
        ];
    }

    /**
     * عناصر افتراضية لصفحة الخدمات — نفس منطق مزايا «لماذا شبكني؟»،
     * تُبذر مرة واحدة إن لم توجد عناصر بعد.
     */
    private function seedServiceDefaults(): void
    {
        $section = HomeSection::where('slug', 'platform-services')->first();

        if (! $section || $section->items()->exists()) {
            return;
        }

        $services = [
            ['icon' => 'mdi-store-outline', 'title' => 'افتح متجرك على شبكني', 'text' => 'سجّل متجرك في دقائق واعرض منتجاتك أمام قاعدة مشترين نشطة، مع لوحة تحكم لإدارة المنتجات والطلبات والعروض.', 'cta_label' => 'افتح متجرك الآن', 'link' => '/stores/create'],
            ['icon' => 'mdi-bullhorn-outline', 'title' => 'سوّق واربح', 'text' => 'انضم إلى شبكة المسوّقين، شارك روابط التتبع، واكسب عمولات على كل عملية شراء تحيلها للمتاجر.', 'cta_label' => 'انضم كمسوّق', 'link' => '/influencers/join'],
            ['icon' => 'mdi-shield-lock-outline', 'title' => 'دفع محمي', 'text' => 'وسائل دفع موثوقة وبياناتك مشفّرة بالكامل، مع حماية للمشتري والبندين على طول العملية.'],
            ['icon' => 'mdi-truck-fast-outline', 'title' => 'توصيل تتبّعه لحظيًا', 'text' => 'تتبع حالة طلبك لحظة بلحظة من المتجر حتى باب منزلك عبر شراكات توصيل محلية موثوقة.'],
            ['icon' => 'mdi-rotate-left', 'title' => 'استرجاع مرن', 'text' => 'استرجاع واستبدال مرن خلال مدة محددة دون تعقيد، مع رقابة إدارية على الخلافات.'],
            ['icon' => 'mdi-star-outline', 'title' => 'تقييمات موثوقة', 'text' => 'قيّم متاجرك ومشترياتك لتساعد غيرك، وتظهر فقط للزوار من حسابات محققة.'],
        ];

        foreach ($services as $index => $service) {
            $section->items()->create([
                'type' => 'custom',
                'entity_id' => null,
                'order' => $index,
                'content' => $service,
            ]);
        }
    }

    private function seedFeatureDefaults(): void
    {
        $section = HomeSection::where('slug', 'features')->first();

        if (! $section || $section->items()->exists()) {
            return;
        }

        $features = [
            ['icon' => 'mdi-truck-fast-outline', 'title' => 'شحن سريع', 'text' => 'توصيل آمن وسريع إلى باب منزلك مع تحديث لحظي للحالة.'],
            ['icon' => 'mdi-shield-lock-outline', 'title' => 'دفع آمن', 'text' => 'وسائل دفع موثوقة وبياناتك مشفّرة بالكامل.'],
            ['icon' => 'mdi-rotate-left', 'title' => 'إرجاع سهل', 'text' => 'استرجاع واستبدال مرن خلال مدة محددة دون تعقيد.'],
            ['icon' => 'mdi-headset', 'title' => 'دعم متواصل', 'text' => 'فريق جاهز لمساعدتك على مدار الساعة.'],
        ];

        foreach ($features as $index => $feature) {
            $section->items()->create([
                'type' => 'custom',
                'entity_id' => null,
                'order' => $index,
                'content' => $feature,
            ]);
        }
    }
}
