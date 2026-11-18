<?php

namespace Database\Seeders;

use App\Models\Store;
use App\Models\StoreBadge;
use Illuminate\Database\Seeder;

/**
 * بيانات ملف المتاجر التوضيحية: وسائل تواصل، شارة «موثّق ومعتمد»، وسياسات الشحن
 * والإرجاع — حتى تظهر أقسام صفحة المتجر (وسائل التواصل / نهضة عن المتجر /
 * رابط مهمة) بمحتوى حقيقي من الـAPI بدل حالات الفراغ.
 *
 * idempotent: لا يمسّ المتاجر التي عدّلها أصحابها (يملأ الحقول الفارغة فقط).
 */
final class StoreProfileSeeder extends Seeder
{
    /** روابط تواصل تجريبية واقعية لكل منصة (المفتاح = اسم المنصة). */
    private const array SOCIALS = [
        'whatsapp' => 'https://wa.me/96550001234',
        'instagram' => 'https://instagram.com/shbkny',
        'tiktok' => 'https://tiktok.com/@shbkny',
        'snapchat' => 'https://snapchat.com/add/shbkny',
        'youtube' => 'https://youtube.com/@shbkny',
    ];

    private const array POLICIES = [
        'shipping_policy' => 'نوصل إلى مناطق الكويت خلال يومين إلى ثلاثة أيام عمل، والشحن مجاني للطلبات فوق 20 د.ك.',
        'return_policy' => 'يمكنك إرجاع المنتج خلال 14 يومًا من الاستلام بشرط أن يكون بحالته الأصلية.',
        'replacement_policy' => 'استبدال المنتجات المعيبة خلال 7 أيام عمل مع فاتورة الشراء.',
        'warranty_policy' => 'ضمان استبدال المنتجات خلال 7 أيام من الاستلام عند وجود عيب مصنعي.',
    ];

    public function run(): void
    {
        foreach (Store::query()->where('status', 'active')->get() as $store) {
            if (empty($store->socials)) {
                $store->socials = self::SOCIALS;
                $store->save();
            }

            foreach (self::POLICIES as $column => $text) {
                if (blank($store->{$column})) {
                    $store->{$column} = $text;
                }
            }

            if ($store->isDirty()) {
                $store->save();
            }

            StoreBadge::query()->firstOrCreate(
                ['store_id' => $store->id, 'badge' => 'verified'],
                ['type' => 'performance', 'label' => 'موثّق ومعتمد'],
            );
        }
    }
}
