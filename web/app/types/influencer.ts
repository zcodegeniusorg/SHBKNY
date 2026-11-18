import type { InfluencerStatus } from '~/utils/influencers'

/**
 * الملف كما يراه **الجمهور** — `InfluencerPublicResource`.
 *
 * ماكينة الحالة العامة (لا تُبنى من `AdminInfluencer` و`:26`): حقول العرض
 * فقط. ما لا يظهر هنا عمداً ويظل في الخادم:
 * `rating`/`score`/`campaigns_count`/`sales` [44/46/47]، وكل `account`
 * (رصيد/أرباح/بنك/سحب) و`status_history` [45].
 *
 * ⚠️ أي حقل يضاف هنا يراجع مقابل `InfluencerPublicResource` — الاختبار
 * `PublicInfluencerProfileTest` يمنع تسرّب الحقول الحسّاسة.
 */
export interface InfluencerPublic {
  public_id: string
  username: string
  display_name: string
  bio: string | null
  avatar: string | null
  cover: string | null
  country_code: string | null
  niche: string
  tier: string
  is_verified: boolean
  /** روابط مُنقّاة عبر `SocialLinksSanitizer` — مفتاح = منصة، قيمة = رابط. */
  social_links: Record<string, string> | null
  followers_count: number
  /** عدد الطلبات المنتسبة إليه عبر روابط التتبع (المبيعات). */
  sales_count?: number
  engagement_rate: number
  primary_platform: string | null
  joined_at: string | null
  categories?: Array<{ name: string; slug: string }>
  /** صاحب الملف يرى زر «تعديل» [5.1]. */
  can_edit?: boolean
}

/**
 * الملف كما يراه صاحبه — `InfluencerSelfResource`.
 *
 * حقول也只有 صاحب الحساب؛ الواجهة العامة لا تطلبها إطلاقاً.
 */
export interface InfluencerSelf extends InfluencerPublic {
  status: InfluencerStatus
  verification_status: string
  followers_count: number
}

/**
 * مرجع يكفي لـ`InfluencerCard` — إلزامي فقط ما تحتاجه البطاقة للـtitle.
 *
 * واحد للبطاقة لا نوعان: `InfluencerPublic` كاملاً (من `/influencers`) و
 * ملخّص من ثلاثة حقول (من `productFromBrief` وصفحة المنتج قديمًا). كل ما عداه
 * اختياري، والبطاقة تُخفي ما لا تملكه بدل أن تعرض «0 متابع» على منظّم أرقامه
 * موجودة في المصدر ولا تصل إلى البطاقة.
 */
export type InfluencerCardRef = Pick<InfluencerPublic, 'username' | 'display_name'> &
  Partial<
    Pick<
      InfluencerPublic,
      | 'avatar'
      | 'cover'
      | 'niche'
      | 'is_verified'
      | 'followers_count'
      | 'engagement_rate'
      | 'primary_platform'
    >
  >

/**
 * `GET /api/v1/influencers` — نفس `InfluencerPublic` مع `meta.pagination`.
 */
export interface InfluencerPublicIndex {
  data: InfluencerPublic[]
  meta: {
    pagination?: {
      current_page: number
      per_page: number
      total: number
      last_page: number
      from: number | null
      to: number | null
    }
  }
}

/**
 * الملف كما يراه الأدمن — `InfluencerAdminResource`.
 *
 * يجمع `InfluencerPublicResource` + `InfluencerSelfResource` + قرارات المنصة
 * (`is_hidden`/`is_featured`/`platform_rank`/`hidden_reason`).
 *
 * ⚠️ **خصوصية [5.1/45]:** الحقول من نوع `platform_curation` و`account` وما
 * في `status_history` كلها **للأدمن فقط**. واجهة الجمهور تشترك فقط مع
 * `InfluencerPublicResource` — لا تعِد بناء هذا النوع هناك.
 */
export interface AdminInfluencer {
  /** `public_id` — معرّف الـURL، لا الـid الرقمي. */
  public_id: string
  id?: number
  username: string
  display_name: string
  bio: string | null
  country_code: string | null
  niche: string
  primary_platform: string | null
  followers_count: number
  engagement_rate: number

  status: InfluencerStatus
  status_note?: string | null
  verification_status: string
  tier: string

  is_hidden: boolean
  hidden_reason: string | null
  is_unclaimed: boolean
  public_url: string

  platform_curation?: {
    is_hidden: boolean
    is_featured: boolean
    platform_rank: number
    hidden_reason: string | null
  }

  account?: {
    user_id: number
    created_by_user_id: number | null
    claimed_at: string | null
  }

  avatar: string | null
  cover: string | null
  is_verified: boolean
  social_links: Record<string, string> | null
  joined_at: string | null
  can_edit?: boolean

  categories?: Array<{ name: string; slug: string }>
  stores?: Array<{ store_id: number; is_hidden: boolean; is_featured: boolean; rank: number }>

  status_history?: Array<{
    from: string | null
    to: string
    note: string | null
    at: string | null
  }>

  created_at: string
  updated_at: string
}

/** قرارات `review` — ليست حالة عامة: قرار مراجعة لا قرار عرض. */
export const REVIEW_DECISIONS = [
  { title: 'اعتماد (Active)', value: 'active' },
  { title: 'رفض (Rejected)', value: 'rejected' },
] as const
