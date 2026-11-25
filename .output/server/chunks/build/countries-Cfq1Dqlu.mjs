//#region app/utils/countries.ts
var countries = [
	{
		title: "السعودية",
		value: "SA"
	},
	{
		title: "الإمارات",
		value: "AE"
	},
	{
		title: "الكويت",
		value: "KW"
	},
	{
		title: "قطر",
		value: "QA"
	},
	{
		title: "البحرين",
		value: "BH"
	},
	{
		title: "عمان",
		value: "OM"
	},
	{
		title: "مصر",
		value: "EG"
	},
	{
		title: "الأردن",
		value: "JO"
	},
	{
		title: "العراق",
		value: "IQ"
	},
	{
		title: "لبنان",
		value: "LB"
	},
	{
		title: "المغرب",
		value: "MA"
	},
	{
		title: "الجزائر",
		value: "DZ"
	},
	{
		title: "تونس",
		value: "TN"
	},
	{
		title: "ليبيا",
		value: "LY"
	},
	{
		title: "السودان",
		value: "SD"
	},
	{
		title: "اليمن",
		value: "YE"
	},
	{
		title: "سوريا",
		value: "SY"
	},
	{
		title: "فلسطين",
		value: "PS"
	}
];
function countryTitle(code) {
	if (!code) return "";
	return countries.find((item) => item.value === code.toUpperCase())?.title ?? code;
}

export { countryTitle as a, countries as c };
//# sourceMappingURL=countries-Cfq1Dqlu.mjs.map
