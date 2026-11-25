//#region app/utils/influencers.ts
var INFLUENCER_NICHES = [
	{
		value: "fashion",
		title: "أزياء"
	},
	{
		value: "beauty",
		title: "جمال وعناية"
	},
	{
		value: "food",
		title: "طعام ومطاعم"
	},
	{
		value: "tech",
		title: "تقنية"
	},
	{
		value: "gaming",
		title: "ألعاب"
	},
	{
		value: "sports",
		title: "رياضة"
	},
	{
		value: "travel",
		title: "سفر"
	},
	{
		value: "lifestyle",
		title: "أسلوب حياة"
	},
	{
		value: "home",
		title: "منزل"
	},
	{
		value: "kids",
		title: "أطفال"
	},
	{
		value: "other",
		title: "أخرى"
	}
];
var INFLUENCER_STATUS_LABEL = {
	draft: "مسودة",
	pending_review: "قيد المراجعة",
	active: "نشط",
	rejected: "مرفوض",
	suspended: "موقوف"
};
/** `@username` — إنجليزي/أرقام/نقطة/شرطة سفلية فقط (قاعدة الباك)؛ العربي مرفوض. */
var USERNAME_PATTERN = /^[a-z0-9_.]+$/;
/**
* عنوان التخصص من قيمته — مصدره واحد: `INFLUENCER_NICHES`.
*
* مشتق بـ`reduce` لا مكتوب يدوياً: جدول موازٍ ثابت يتقارم مع
* `INFLUENCER_NICHES` صامتاً، ونوعه يفشل البناء إن نقص تخصص.
*/
var INFLUENCER_NICHE_LABEL = Object.fromEntries(INFLUENCER_NICHES.map((niche) => [niche.value, niche.title]));

export { INFLUENCER_NICHE_LABEL as I, USERNAME_PATTERN as U, INFLUENCER_STATUS_LABEL as a, INFLUENCER_NICHES as b };
//# sourceMappingURL=influencers-CzrOWd_l.mjs.map
