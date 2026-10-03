/**
 * ثوابت نطاق المشاهير (النطاق 5.1/5.3).
 *
 * المصدر في الباك-إند: `App\Support\Influencers\InfluencerNiche`.
 * القيم هنا قيم `case` لا أسماء الـ`value` — عند إضافة تخصص جديد
 * لازم يتضاف هنا وإلا `BaseSelect` بيعرض «فارغ».
 */
export interface NicheOption {
  value: string
  title: string
}

export const INFLUENCER_NICHES: NicheOption[] = [
  { value: 'fashion', title: 'أزياء' },
  { value: 'beauty', title: 'جمال وعناية' },
  { value: 'food', title: 'طعام ومطاعم' },
  { value: 'tech', title: 'تقنية' },
  { value: 'gaming', title: 'ألعاب' },
  { value: 'sports', title: 'رياضة' },
  { value: 'travel', title: 'سفر' },
  { value: 'lifestyle', title: 'أسلوب حياة' },
  { value: 'home', title: 'منزل' },
  { value: 'kids', title: 'أطفال' },
  { value: 'other', title: 'أخرى' },
]

/**
 * حالات الملف كما تعيدها `InfluencerStatus`.
 *
 * `draft`/`pending_review` لا تُعامَل كلتاهما كـ«لوحة» — التقديم
 * الطائر يعني الانتظار، والملف الناقص يعني ما فيش داشبورد أصلاً
 * (الـendpoints بترجّع 404 بـ`firstOrFail`).
 */
export type InfluencerStatus =
  | 'draft'
  | 'pending_review'
  | 'active'
  | 'rejected'
  | 'suspended'

export const INFLUENCER_STATUS_LABEL: Record<InfluencerStatus, string> = {
  draft: 'مسودة',
  pending_review: 'قيد المراجعة',
  active: 'نشط',
  rejected: 'مرفوض',
  suspended: 'موقوف',
}

/** `@username` — إنجليزي/أرقام/نقطة/شرطة سفلية فقط (قاعدة الباك)؛ العربي مرفوض. */
export const USERNAME_PATTERN = /^[a-z0-9_.]+$/

/**
 * عنوان التخصص من قيمته — مصدره واحد: `INFLUENCER_NICHES`.
 *
 * مشتق بـ`reduce` لا مكتوب يدوياً: جدول موازٍ ثابت يتقارم مع
 * `INFLUENCER_NICHES` صامتاً، ونوعه يفشل البناء إن نقص تخصص.
 */
export const INFLUENCER_NICHE_LABEL: Record<string, string> = Object.fromEntries(
  INFLUENCER_NICHES.map((niche) => [niche.value, niche.title]),
)
