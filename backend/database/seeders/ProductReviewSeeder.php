<?php

namespace Database\Seeders;

use App\Models\Product;
use App\Models\ProductReview;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;

/**
 * تقييمات تجريبية للمنتجات حتى تظهر إحصائيات التقييم في الواجهة
 * (بطاقات المنتجات، صفحة المتجر، تبويب «التقييمات») بأرقام حقيقية من الـAPI.
 *
 * idempotent: لا يُنشئ أي تقييم إذا كان الجدول يحتوي تقييمات بالفعل، فلا يمسّ
 * التقييمات الحقيقية التي يكتبها المستخدمون بعد التشغيل.
 */
final class ProductReviewSeeder extends Seeder
{
    /** نصوص تعليقات عربية واقعية تُختار بشكل حتمي (deterministic). */
    private const array COMMENTS = [
        'المنتج ممتاز ووصل بالتغليف الراقي، أنصح فيه.',
        'جودة عالية مقابل السعر، تجربة شراء رائعة.',
        'مطابق للوصف تمامًا، التوصيل كان سريعًا.',
        'الخامة ممتازة وسأكرر الشراء بالتأكيد.',
        'جيد جدًا لكن التغليف كان متأخرًا قليلًا.',
        'أفضل ما اشتريته هذا العام، خدمة المتجر راقية.',
        'أصلي 100% والسعر مناسب، شكرًا لكم.',
        'منتج جميل ويحتاج تحسينًا بسيطًا في حجم العبوة.',
        'يستحق النجوم الخمس، تجربة موفقة.',
        'وصلني خلال يومين، الحجم أقل قليلًا من المتوقع.',
        'رائع للإهداء، التفاصيل أجمل من الصور.',
        'ممتاز وسريع الرد على الاستفسار عبر الواتساب.',
    ];

    public function run(): void
    {
        if (ProductReview::query()->exists()) {
            return;
        }

        $users = User::query()->orderBy('id')->get(['id']);

        if ($users->isEmpty()) {
            return;
        }

        $products = Product::query()->where('status', 'active')->orderBy('id')->get(['id']);
        $userCount = $users->count();

        foreach ($products as $product) {
            // 3..12 تقييمًا لكل منتج، بحد أقصى عدد المستخدمين (تقيّم فريد لكل مستخدم).
            $count = min(3 + ($product->id % 10), $userCount);
            $offset = $product->id % $userCount;

            for ($i = 0; $i < $count; $i++) {
                $createdAt = $this->createdAt($product->id, $i);

                ProductReview::create([
                    'product_id' => $product->id,
                    'user_id' => $users[($offset + $i) % $userCount]->id,
                    'rating' => $this->rating($product->id, $i),
                    'comment' => self::COMMENTS[($product->id + $i) % count(self::COMMENTS)],
                    'status' => ProductReview::STATUS_ACTIVE,
                    'created_at' => $createdAt,
                    'updated_at' => $createdAt,
                ]);
            }
        }
    }

    /** توزيع حتمي مائل نحو التقييمات المرتفعة (متوسط متوقع ≈ 4.5). */
    private function rating(int $productId, int $index): int
    {
        $roll = ($productId * 37 + $index * 19) % 100;

        return match (true) {
            $roll < 65 => 5,
            $roll < 90 => 4,
            $roll < 96 => 3,
            $roll < 99 => 2,
            default => 1,
        };
    }

    /** تاريخ نشر حتمي موزّع على آخر ~11 شهرًا حتى تبدو المراجعات طبيعية. */
    private function createdAt(int $productId, int $index): Carbon
    {
        $daysAgo = (($productId * 11 + $index * 29) % 340) + 3;

        return Carbon::now()
            ->subDays($daysAgo)
            ->subHours(($productId + $index * 7) % 24)
            ->subMinutes(($productId * 13 + $index * 5) % 60);
    }
}
