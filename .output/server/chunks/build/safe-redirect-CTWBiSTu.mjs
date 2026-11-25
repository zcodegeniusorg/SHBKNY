//#region app/utils/safe-redirect.ts
/**
* Only same-site paths are allowed as a post-login destination, so a crafted
* `?redirect=https://evil.example` link cannot send a signed-in user away.
*/
function safeRedirect(value) {
	if (typeof value !== "string") return null;
	if (!value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) return null;
	return value;
}

export { safeRedirect as s };
//# sourceMappingURL=safe-redirect-CTWBiSTu.mjs.map
