<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use RuntimeException;

/**
 * زود التصنيفات: مجموعات جديدة في الكتالوج + تصنيفات فرعية لكل مجموعة،
 * وربط منتجات موجودة أصلاً بالتصنيفات الفرعية (لصفحة التصنيف الفرعي).
 *
 * ثم يسجّل كل تصنيف نشط (رئيسي + فرعي) في قسم الصفحة الرئيسية
 * «تسوّق حسب التصنيف» (قسم `categories` غير تلقائي، فيُقرأ عناصره اليدوية).
 *
 * آمن التكرار (Idempotent): يُتخطى أي slug موجود مسبقًا وأي منتج مرتبط
 * بالتصنيف الفرعي وأي عنصر مسجّل سلفًا في قسم التصنيفات.
 *
 *   $env:DEMO_DATA_ALLOWED='true'; php artisan db:seed --class=CategoryDataSeeder --force
 */
class CategoryDataSeeder extends Seeder
{
    private const GROUPS = [
        'accessories' => [
            'name' => 'حقائب وإكسسوارات',
            'icon' => 'mdi-backpack-outline',
            'image' => 'categories/lb7JaN77vygk6XbtNO84eU1ltposwiaz/img.jpg',
            'description' => 'حقائب وساعات وإكسسوارات تكمل إطلالتك اليومية وتُنظّم يومك.',
            'children' => [
                ['حقائب', 'accessories-bag', [38, 39, 40]],
                ['ساعات', 'accessories-watch', []],
                ['أحزمة وحافظات', 'accessories-belt', []],
            ],
        ],
        'beauty' => [
            'name' => 'تجميل وعناية',
            'icon' => 'mdi-palette-outline',
            'image' => 'categories/0QNyvtMyUeZKTlpbq1aVvL3yIs4TYlOH/img.jpg',
            'description' => 'عناية وجمال وهدايا شرقية تليق بالمناسبات.',
            'children' => [
                ['طقم عطور', 'beauty-perfume-set', [27, 30]],
                ['عود وبخور', 'beauty-oud-bakhoor', [25, 28]],
                ['عناية وجمال', 'beauty-care', []],
            ],
        ],
        'home-decor' => [
            'name' => 'ديكور منزلي',
            'icon' => 'mdi-candle-outline',
            'image' => 'categories/Uo1wFjD2jQ9m8IZPObcV9MebfHyOtq31/img.jpg',
            'description' => 'لمسات دافئة لترتيب بيتك وإضافة طابعك الخاص.',
            'children' => [
                ['تنظيم وتخزين', 'home-organizers', [47, 48]],
                ['إضاءة', 'home-lights', []],
                ['ديكور وديكوريات', 'home-decor-items', []],
            ],
        ],
        'shoes-all' => [
            'name' => 'أحذية (مجموعة)',
            'icon' => 'mdi-shoe-cleat-outline',
            'image' => 'categories/zgrpLutrWeVUOJz8Dslp5xCdUaf0d8Tt/img.jpg',
            'description' => 'كل أحذية خطوة السالمية في تصنيف واحد.',
            'children' => [
                ['أحذية رياضية', 'shoes-sneakers-all', [51, 52, 53]],
                ['أحذية جلدية', 'shoes-leather-all', [54, 55, 56]],
                ['صنادل رجالية ونسائية', 'shoes-sandals-all', [57, 58, 59, 60]],
            ],
        ],
    ];

    public function run(): void
    {
        if (! config('app.demo_data_allowed')) {
            throw new RuntimeException('Demo data requires app.demo_data_allowed=true.');
        }

        $createdRoots = 0;
        $createdSubs = 0;
        $linked = 0;
        $order = (int) DB::table('categories')->max('sort_order') + 1;

        foreach (self::GROUPS as $slug => $group) {
            $root = Category::query()->where('slug', $slug)->first();

            if ($root === null) {
                $root = Category::create([
                    'name' => $group['name'],
                    'slug' => $slug,
                    'parent_id' => null,
                    'icon' => $group['icon'],
                    'image_path' => $group['image'],
                    'description' => $group['description'],
                    'sort_order' => $order,
                    'is_active' => true,
                ]);
                $createdRoots++;
                $order++;
            }

            foreach ($group['children'] as $child) {
                [$name, $childSlug, $productIds] = $child;

                $sub = Category::query()->where('slug', $childSlug)->first();

                if ($sub === null) {
                    $sub = Category::create([
                        'name' => $name,
                        'slug' => $childSlug,
                        'parent_id' => $root->id,
                        'icon' => $group['icon'],
                        'image_path' => $group['image'],
                        'description' => $group['description'],
                        'sort_order' => $order,
                        'is_active' => true,
                    ]);
                    $createdSubs++;
                    $order++;
                }

                foreach ($productIds as $productId) {
                    $exists = DB::table('category_product')
                        ->where('category_id', $sub->id)
                        ->where('product_id', $productId)
                        ->exists();

                    if (! $exists) {
                        DB::table('category_product')->insert([
                            'category_id' => $sub->id,
                            'product_id' => $productId,
                        ]);
                        $linked++;
                    }
                }
            }
        }

        // كل تصنيف نشط في قسم «تسوّق حسب التصنيف» (يدوي — غير تلقائي).
        $section = DB::table('home_sections')->where('slug', 'categories')->first();
        $added = 0;

        if ($section !== null) {
            $nextOrder = (int) DB::table('home_section_items')
                ->where('home_section_id', $section->id)->max('order');

            foreach (Category::query()->active()->orderBy('id')->get() as $category) {
                $exists = DB::table('home_section_items')
                    ->where('home_section_id', $section->id)
                    ->where('type', 'category')
                    ->where('entity_id', $category->id)
                    ->exists();

                if (! $exists) {
                    DB::table('home_section_items')->insert([
                        'home_section_id' => $section->id,
                        'type' => 'category',
                        'entity_id' => $category->id,
                        'order' => ++$nextOrder,
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);
                    $added++;
                }
            }
        }

        $this->command?->info(
            "Categories: {$createdRoots} new roots, {$createdSubs} new subcategories, {$linked} product links; {$added} categories registered on the home strip."
        );
    }
}
