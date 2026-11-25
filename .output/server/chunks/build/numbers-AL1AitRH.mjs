//#region app/utils/numbers.ts
function formatNumber(value, options = {}) {
	return new Intl.NumberFormat("ar-KW", {
		...options,
		numberingSystem: "latn"
	}).format(value);
}

export { formatNumber as f };
//# sourceMappingURL=numbers-AL1AitRH.mjs.map
