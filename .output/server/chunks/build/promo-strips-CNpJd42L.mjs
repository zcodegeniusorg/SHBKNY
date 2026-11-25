//#region app/utils/promo-strips.ts
function writeDismissedStrips(ids, scope) {
	return;
}
/** شريط حسب لغة الواجهة مع الرجوع للعربي. */
function promoStripText(strip, language) {
	if (language === "en" && strip.text_en?.trim()) return strip.text_en.trim();
	return strip.text_ar;
}
var STATES = {
	active: {
		label: "ظاهر الآن",
		color: "success"
	},
	inactive: {
		label: "مخفي",
		color: "info"
	},
	scheduled: {
		label: "مجدول",
		color: "warning"
	},
	expired: {
		label: "منتهي",
		color: "error"
	}
};
function formatStamp(value) {
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return value;
	return new Intl.DateTimeFormat("ar-KW", {
		dateStyle: "short",
		timeStyle: "short"
	}).format(date);
}
/** حالة الشريط ونافذته الزمنية عند لحظة معيّنة (مرساة زمنية للاختبار). */
function promoStripSchedule(strip, now) {
	if (!strip.is_active) return {
		state: "inactive",
		label: "مخفي",
		badge: STATES.inactive
	};
	const startsAt = strip.starts_at ? new Date(strip.starts_at) : null;
	const endsAt = strip.ends_at ? new Date(strip.ends_at) : null;
	if (startsAt && !Number.isNaN(startsAt.getTime()) && startsAt > now) return {
		state: "scheduled",
		label: `يبدأ ${formatStamp(strip.starts_at)}`,
		badge: STATES.scheduled
	};
	if (endsAt && !Number.isNaN(endsAt.getTime()) && endsAt < now) return {
		state: "expired",
		label: `انتهى ${formatStamp(strip.ends_at)}`,
		badge: STATES.expired
	};
	return {
		state: "active",
		label: "دائم",
		badge: STATES.active
	};
}
/** ISO القادم من الـBackend إلى صيغة حقل `datetime-local` (توقيت المتصفح). */
function toDateTimeLocal(value) {
	if (!value) return "";
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return "";
	const pad = (part) => String(part).padStart(2, "0");
	return [
		date.getFullYear(),
		"-",
		pad(date.getMonth() + 1),
		"-",
		pad(date.getDate()),
		"T",
		pad(date.getHours()),
		":",
		pad(date.getMinutes())
	].join("");
}
/** حقل `datetime-local` إلى ISO صريح مع الإزاحة الزمنية — يحفظ اللحظة نفسها مهما كانت لغة المتصفح. */
function fromDateTimeLocal(value) {
	if (!value) return null;
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return null;
	return date.toISOString();
}

export { promoStripText as a, fromDateTimeLocal as f, promoStripSchedule as p, toDateTimeLocal as t, writeDismissedStrips as w };
//# sourceMappingURL=promo-strips-CNpJd42L.mjs.map
