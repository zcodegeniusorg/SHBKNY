//#region app/utils/seo.ts
/** تحويل مسار نسبي إلى مطلق بالنسبة لأصل معيّن (site URL). */
function absoluteUrl(path, base) {
	if (!path) return base;
	if (/^https?:\/\//i.test(path)) return path;
	return `${base.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
}
function absoluteAsset(path, apiBase) {
	if (!path) return "";
	if (/^(https?:)?\/\//i.test(path)) return path;
	if (path.startsWith("data:")) return path;
	const trimmed = path.replace(/^\/+/, "");
	return absoluteUrl(trimmed.startsWith("storage/") ? trimmed : `storage/${trimmed}`, apiBase);
}
function ldOrganization(siteUrl, name = "شبكني — SHBKNY") {
	return {
		"@context": "https://schema.org",
		"@type": "Organization",
		name,
		url: absoluteUrl("/", siteUrl)
	};
}
function ldWebSite(siteUrl, name = "شبكني — SHBKNY") {
	return {
		"@context": "https://schema.org",
		"@type": "WebSite",
		name,
		url: absoluteUrl("/", siteUrl)
	};
}
function ldBreadcrumb(items, siteUrl) {
	return {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: items.map((item, index) => ({
			"@type": "ListItem",
			position: index + 1,
			name: item.name,
			...item.path ? { item: absoluteUrl(item.path, siteUrl) } : {}
		}))
	};
}
function ldProduct(product, siteUrl, apiBase) {
	const image = product.main_image ? absoluteAsset(product.main_image, apiBase) : "";
	const offers = {
		"@type": "Offer",
		url: absoluteUrl(`/products/${product.public_id}`, siteUrl),
		price: product.price,
		priceCurrency: product.currency || "KWD",
		availability: product.available_stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
		itemCondition: "https://schema.org/NewCondition"
	};
	return {
		"@context": "https://schema.org",
		"@type": "Product",
		name: product.name,
		...image ? { image } : {},
		description: product.short_description || product.full_description || product.description || void 0,
		...product.sku ? { sku: product.sku } : {},
		...product.brand ? { brand: {
			"@type": "Brand",
			name: product.brand.name
		} } : {},
		offers
	};
}
function ldStore(store, siteUrl, apiBase) {
	const address = {};
	if (store.country) address.addressCountry = store.country;
	if (store.region) address.addressRegion = store.region;
	const image = store.logo_path ? absoluteAsset(store.logo_path, apiBase) : store.cover_path ? absoluteAsset(store.cover_path, apiBase) : "";
	return {
		"@context": "https://schema.org",
		"@type": "Store",
		name: store.name,
		url: absoluteUrl(`/stores/${store.slug}`, siteUrl),
		...image ? { image } : {},
		description: store.description || void 0,
		...Object.keys(address).length ? { address } : {}
	};
}
function ldCategoryPage(category, siteUrl) {
	return {
		"@context": "https://schema.org",
		"@type": "CollectionPage",
		name: category.name,
		url: absoluteUrl(`/categories/${category.slug}`, siteUrl),
		description: category.description || void 0,
		isPartOf: {
			"@type": "WebSite",
			name: "شبكني — SHBKNY",
			url: absoluteUrl("/", siteUrl)
		}
	};
}
function ldCollectionPage(entity, siteUrl, path) {
	return {
		"@context": "https://schema.org",
		"@type": "CollectionPage",
		name: entity.name,
		url: absoluteUrl(path, siteUrl),
		description: entity.description || void 0,
		isPartOf: {
			"@type": "WebSite",
			name: "شبكني — SHBKNY",
			url: absoluteUrl("/", siteUrl)
		}
	};
}
function ldStorePage(store, siteUrl) {
	return {
		"@context": "https://schema.org",
		"@type": "CollectionPage",
		name: store.name,
		url: absoluteUrl(`/stores/${store.slug}`, siteUrl),
		description: store.description || void 0,
		isPartOf: {
			"@type": "WebSite",
			name: "شبكني — SHBKNY",
			url: absoluteUrl("/", siteUrl)
		}
	};
}
/**
* ملف مشهور عام — `ProfilePage` غلافاً و`Person` موضوعاً.
*
* `sameAs` من `social_links` (المصدر الوحيد الصالح للرابط الخارجي). لا
* نمرّر `engagement_rate`/`followers_count` في JSON-LD: لا يوجد في
* schema.org نوع موثوق لهذه الأرقام، وادّعاءها في البيانات المنظمة يعرض
* الصفحة لمُدقّق يبسّط أو ينسخها بلا سند.
*/
function ldInfluencerProfile(influencer, siteUrl) {
	const profileUrl = absoluteUrl(`/${influencer.username}`, siteUrl);
	return {
		"@context": "https://schema.org",
		"@type": "ProfilePage",
		mainEntity: {
			"@type": "Person",
			name: influencer.display_name,
			alternateName: `@${influencer.username}`,
			description: influencer.bio || void 0,
			url: profileUrl,
			image: influencer.avatar ? absoluteUrl(influencer.avatar, siteUrl) : void 0,
			address: influencer.country_code ? {
				"@type": "PostalAddress",
				addressCountry: influencer.country_code
			} : void 0,
			sameAs: influencer.social_links ? Object.values(influencer.social_links) : void 0
		},
		isPartOf: {
			"@type": "WebSite",
			name: "شبكني — SHBKNY",
			url: absoluteUrl("/", siteUrl)
		}
	};
}

export { absoluteAsset as a, ldBreadcrumb as b, absoluteUrl as c, ldProduct as d, ldStore as e, ldStorePage as f, ldCollectionPage as g, ldInfluencerProfile as h, ldOrganization as i, ldWebSite as j, ldCategoryPage as l };
//# sourceMappingURL=seo-BCZKG3QB.mjs.map
