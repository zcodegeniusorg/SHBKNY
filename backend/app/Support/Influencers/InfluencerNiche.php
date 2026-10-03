<?php

namespace App\Support\Influencers;

/**
 * تخصّص المشهور (قسم 43) — تصنيف **واحد أساسي** يميّزه في السوق [50].
 *
 * التصنيفات التفصيلية للمنتجات تُدار في `influencer_categories` (جدول يديره
 * الأدمن)؛ التخصص هنا حقل مفرد يُستخدَم كفلتر رئيسي في السوق.
 *
 * `Other` موجود لو أُضيف تخصص لم يُغطَّ — يُعرض "أخرى" ويُدار لاحقًا.
 */
enum InfluencerNiche: string
{
    case Fashion = 'fashion';
    case Beauty = 'beauty';
    case Food = 'food';
    case Tech = 'tech';
    case Gaming = 'gaming';
    case Sports = 'sports';
    case Travel = 'travel';
    case Lifestyle = 'lifestyle';
    case Home = 'home';
    case Kids = 'kids';
    case Other = 'other';

    public function label(): string
    {
        return match ($this) {
            self::Fashion => 'أزياء',
            self::Beauty => 'جمال وعناية',
            self::Food => 'طعام ومطبخ',
            self::Tech => 'تقنية',
            self::Gaming => 'ألعاب',
            self::Sports => 'رياضة',
            self::Travel => 'سفر',
            self::Lifestyle => 'أسلوب حياة',
            self::Home => 'منزل ومفروشات',
            self::Kids => 'أطفال',
            self::Other => 'أخرى',
        };
    }

    /** @return list<string> */
    public static function values(): array
    {
        return array_map(static fn (self $case): string => $case->value, self::cases());
    }
}
