import { a as useRoute, aG as useAsyncData, aF as useSeoMeta$1, u as useHead$1, N as NuxtLink, b as useRouter, A as useRuntimeConfig, n as navigateTo } from '../virtual/entry.mjs';
import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { u as useAuthStore } from './auth-xTqoD1xO.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VContainer } from './VContainer-CY_RKhVu.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { a as absoluteAsset, e as ldStore, b as ldBreadcrumb, f as ldStorePage, c as absoluteUrl } from './seo-BCZKG3QB.mjs';
import { u as useAssetUrl } from './useAssetUrl-DW7v3Q9x.mjs';
import { u as usePublicSettings } from './usePublicSettings-ChS9r4CJ.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default } from './BaseErrorState-JZSLSdsi.mjs';
import { V as VPagination } from './VPagination-C5w_2TWk.mjs';
import { V as VExpansionPanels, a as VExpansionPanel, c as VExpansionPanelText } from './VExpansionPanels-CbuBNDUx.mjs';
import { P as ProductCard_default } from './ProductCard-w1GhFn5U.mjs';
import { defineComponent, withAsyncContext, ref, computed, nextTick, watch, watchEffect, unref, withCtx, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, createCommentVNode, Fragment, renderList, withModifiers, withDirectives, isRef, vModelText, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderStyle, ssrInterpolate, ssrRenderList, ssrRenderAttr, ssrRenderClass } from 'vue/server-renderer';
import 'nostics';
import 'nostics/formatters/ansi';
import '../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import 'vue-router';
import '../routes/renderer.mjs';
import 'unhead/server';
import 'unhead/legacy';
import 'unhead/plugins';
import 'vue-bundle-renderer/runtime';
import 'devalue';
import '@vue/shared';
import 'pinia';
import 'fnv1a-64';
import 'object-identity';
import 'unhead/utils';
import './tag-1e3wh9iN.mjs';
import './density-DwNrJ-q5.mjs';
import './VBtn-Bt6xQv9L.mjs';
import './intersect-CAzPcS77.mjs';
import './ripple-CvOu6p4v.mjs';
import './reveal-CFjm-CMq.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './VBadge-D78xtx_J.mjs';
import './VCard-DcnrgeKe.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VAvatar-BATixjWT.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './VChip-8qkSIbgE.mjs';
import './transitions-B-gL5Oud.mjs';
import './lazy-Dn7hnJ-7.mjs';
import './money-CQVfVBzK.mjs';

//#region app/composables/useFollowStore.ts
function useFollowStore(slug, initialFollowed = false, initialCount = 0) {
	const authStore = useAuthStore();
	const router = useRouter();
	const resolveSlug = () => typeof slug === "function" ? slug() : slug && typeof slug === "object" && "value" in slug ? slug.value : String(slug);
	const isFollowed = ref(initialFollowed);
	const followersCount = ref(initialCount);
	const loading = ref(false);
	const error = ref("");
	async function toggle() {
		if (!authStore.isAuthenticated) {
			router.push(`/login?redirect=/stores/${resolveSlug()}`);
			return;
		}
		loading.value = true;
		error.value = "";
		try {
			const method = isFollowed.value ? "DELETE" : "POST";
			const res = await api(`/api/v1/stores/${resolveSlug()}/follow`, {
				method,
				headers: { Authorization: `Bearer ${authStore.token}` }
			});
			isFollowed.value = !isFollowed.value;
			followersCount.value = res.data.followers_count;
		} catch (err) {
			error.value = mapFetchError(err).message;
		} finally {
			loading.value = false;
		}
	}
	function follow() {
		if (!isFollowed.value) toggle();
	}
	function unfollow() {
		if (isFollowed.value) toggle();
	}
	return {
		isFollowed,
		followersCount,
		loading,
		error,
		toggle,
		follow,
		unfollow
	};
}
//#endregion
//#region app/pages/stores/[slug].vue?vue&type=script&setup=true&lang.ts
var tabSearchPlaceholder = "بحث في المتجر…";
var _slug__vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "[slug]",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const slug = useRoute().params.slug;
		const authStore = useAuthStore();
		const { data, status, error } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData(`store-${slug}`, async () => {
			return (await api(`/api/v1/stores/${slug}`)).data;
		}, { lazy: true })), __temp = await __temp, __restore(), __temp);
		const tabs = [
			{
				key: "home",
				label: "الرئيسية",
				icon: "mdi-home-outline",
				sort: "latest"
			},
			{
				key: "products",
				label: "المنتجات",
				icon: "mdi-package-variant-outline",
				sort: "latest"
			},
			{
				key: "offers",
				label: "العروض",
				icon: "mdi-tag-outline",
				sort: "offers"
			},
			{
				key: "best",
				label: "الأكثر مبيعا",
				icon: "mdi-fire",
				sort: "best-sellers"
			},
			{
				key: "latest",
				label: "الجديد",
				icon: "mdi-new-box-outline",
				sort: "latest"
			},
			{
				key: "reviews",
				label: "التقييمات",
				icon: "mdi-star-outline",
				sort: null
			},
			{
				key: "about",
				label: "حول المتجر",
				icon: "mdi-information-outline",
				sort: null
			}
		];
		const activeTab = ref("home");
		const activeTabDef = computed(() => tabs.find((t) => t.key === activeTab.value) ?? tabs[0]);
		function switchTab(key) {
			const def = tabs.find((t) => t.key === key);
			if (def?.href) {
				navigateTo(def.href);
				return;
			}
			activeTab.value = key;
			if (key === "about") {
				showStoreInfo.value = true;
				nextTick(() => {
					(void 0).querySelector(".sp-offers-banner")?.scrollIntoView({
						behavior: "smooth",
						block: "start"
					});
				});
			}
			if (key === "reviews") nextTick(() => loadReviews());
			if (key !== "reviews" && key !== "about") storeProductsPage.value = 1;
		}
		const showStoreInfo = ref(false);
		const credentials = [
			{
				icon: "mdi-medal-outline",
				text: "منتجات أصلية 100%"
			},
			{
				icon: "mdi-truck-check-outline",
				text: "شحن سريع وآمن"
			},
			{
				icon: "mdi-swap-vertical",
				text: "إرجاع واستبدال سهل"
			},
			{
				icon: "mdi-shield-key-outline",
				text: "دفع آمن وموثوق"
			}
		];
		const linkItems = computed(() => [
			{
				label: "سياسة الشحن والتوصيل",
				action: () => {
					showStoreInfo.value = true;
					scrollInfo();
				}
			},
			{
				label: "سياسة الاسترجاع والاستبدال",
				action: () => {
					showStoreInfo.value = true;
					scrollInfo();
				}
			},
			{
				label: "الأدلة الشائعة",
				action: () => {
					showStoreInfo.value = true;
					scrollInfo();
				}
			},
			{
				label: "خدمة العملاء",
				action: () => {
					if (store.value?.whatsapp) (void 0).open(whatsappHref.value, "_blank");
				}
			}
		]);
		function scrollInfo() {
			nextTick(() => {
				(void 0).querySelector(".sp-offers-banner")?.scrollIntoView({
					behavior: "smooth",
					block: "start"
				});
			});
		}
		const socialLinks = computed(() => {
			const s = store.value?.socials;
			if (!s) return [];
			const out = [];
			const map = {
				whatsapp: "mdi-whatsapp",
				instagram: "mdi-instagram",
				tiktok: "mdi-tiktok",
				snapchat: "mdi-snapchat",
				youtube: "mdi-youtube",
				x: "mdi-x",
				facebook: "mdi-facebook",
				twitter: "mdi-twitter"
			};
			for (const [key, val] of Object.entries(s)) if (val) out.push({
				key,
				icon: map[key] ?? "mdi-share-social",
				href: String(val)
			});
			return out;
		});
		const whatsappHref = computed(() => {
			const w = store.value?.whatsapp;
			if (!w) return "#";
			if (w.startsWith("http")) return w;
			return `https://wa.me/${w.replace(/\D/g, "")}`;
		});
		const affiliateCommission = computed(() => store.value?.affiliate_commission_percent ?? 15);
		const maxDiscount = computed(() => store.value?.max_discount_percent ?? 0);
		const offersBannerTitle = computed(() => store.value?.offers_banner?.title?.trim() || "عروض خاصة");
		const offersBannerSubtitle = computed(() => store.value?.offers_banner?.subtitle?.trim() || "على تشكيلة مختارة من منتجات المتجر");
		const offersBg = computed(() => store.value?.offers_banner?.image_url || absoluteAsset(store.value?.offers_banner?.image_path, apiBase) || "/images/store-promo-bottles.jpg");
		const giftBannerTitle = computed(() => store.value?.gift_banner?.title?.trim() || "هدية فاخرة مع كل طلب");
		const giftBannerSubtitle = computed(() => store.value?.gift_banner?.subtitle?.trim() || "لفترة محدودة");
		const giftBanner = computed(() => store.value?.gift_banner?.image_url || absoluteAsset(store.value?.gift_banner?.image_path, apiBase) || "/images/store/gift-photo.jpg");
		const publicSettings = usePublicSettings();
		publicSettings.fetchPublicSettings();
		const affiliateArtStyle = computed(() => {
			const path = publicSettings.str("site.cta_marketer_image_url");
			return path ? { backgroundImage: `url(${assetUrl(path)})` } : void 0;
		});
		const statItems = computed(() => {
			const s = store.value;
			if (!s) return [];
			const ratingText = s.rating != null ? Number(s.rating).toFixed(1) : "—";
			const since = new Date(s.created_at);
			return [
				{
					icon: "mdi-calendar-outline",
					value: `${{
						0: "يناير",
						1: "فبراير",
						2: "مارس",
						3: "أبريل",
						4: "مايو",
						5: "يونيو",
						6: "يوليو",
						7: "أغسطس",
						8: "سبتمبر",
						9: "أكتوبر",
						10: "نوفمبر",
						11: "ديسمبر"
					}[since.getMonth()] ?? ""} ${since.getFullYear()}`.trim(),
					label: "منذ"
				},
				{
					icon: "mdi-package-variant",
					value: formatCount(s.products_count),
					label: "منتج"
				},
				{
					icon: "mdi-cart-outline",
					value: formatCount(s.orders_count),
					label: "طلب مكتمل"
				},
				{
					icon: "mdi-star-outline",
					value: ratingText,
					label: `تقييم (${(s.reviews_count ?? 0).toLocaleString("en-US")})`
				},
				{
					icon: "mdi-account-multiple-outline",
					value: formatCount(s.followers_count),
					label: "متابع"
				}
			];
		});
		function formatCount(n) {
			const v = n ?? 0;
			return v >= 1e4 ? `${(v / 1e3).toFixed(v % 1e3 === 0 ? 0 : 1)}K` : v.toLocaleString("en-US");
		}
		function formatReviewDate(iso) {
			if (!iso) return "";
			const d = new Date(iso);
			return `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, "0")}/${String(d.getDate()).padStart(2, "0")}`;
		}
		const store = computed(() => data.value);
		const isOwner = computed(() => authStore.isAuthenticated && authStore.user?.id === store.value?.owner?.id);
		const isVerified = computed(() => store.value?.is_verified === true || !!store.value?.badges?.some((b) => b.badge === "verified"));
		const locationLabel = computed(() => {
			const s = store.value;
			if (s?.region && s?.country) return `${s.region}، ${s.country}`;
			return s?.country || s?.region || "غير محدد";
		});
		const hasPolicies = computed(() => !!(store.value?.shipping_policy || store.value?.return_policy || store.value?.replacement_policy || store.value?.warranty_policy));
		const sectionTitle = computed(() => {
			switch (activeTab.value) {
				case "offers": return "العروض";
				case "best": return "الأكثر مبيعا";
				case "latest": return "الجديد";
				case "reviews": return "التقييمات";
				case "about": return "حول المتجر";
				default: return "أحدث المنتجات";
			}
		});
		const tabSearch = ref("");
		let searchDebounceTimer = null;
		const debouncedSearch = ref("");
		watch(tabSearch, (v) => {
			if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
			searchDebounceTimer = setTimeout(() => {
				debouncedSearch.value = v.trim();
				storeProductsPage.value = 1;
			}, 400);
		});
		function onTabSearchFocus() {}
		function onTabSearchBlur() {
			if (searchDebounceTimer) {
				clearTimeout(searchDebounceTimer);
				searchDebounceTimer = null;
				debouncedSearch.value = tabSearch.value.trim();
				storeProductsPage.value = 1;
			}
		}
		const storeProductsSort = ref(activeTabDef.value?.sort ?? "latest");
		const storeProductsPage = ref(1);
		const { data: storeProductsData, status: productsStatus } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData(`store-products-${slug}`, async () => {
			const storeId = store.value?.id;
			if (!storeId || activeTab.value === "reviews" || activeTab.value === "about") return {
				products: [],
				total: 0,
				meta: null
			};
			const params = new URLSearchParams({
				store_id: String(storeId),
				page: String(storeProductsPage.value),
				per_page: "12"
			});
			params.set("sort", storeProductsSort.value);
			if (debouncedSearch.value) params.set("search", debouncedSearch.value);
			const res = await api(`/api/v1/products?${params.toString()}`);
			return {
				products: res.data,
				total: res.meta?.pagination?.total ?? res.data.length,
				meta: res.meta?.pagination ?? null
			};
		}, {
			lazy: true,
			default: () => ({
				products: [],
				total: 0,
				meta: null
			}),
			watch: [
				storeProductsPage,
				storeProductsSort,
				debouncedSearch,
				activeTab,
				store
			]
		})), __temp = await __temp, __restore(), __temp);
		watch(activeTab, () => {
			storeProductsPage.value = 1;
			storeProductsSort.value = activeTabDef.value?.sort ?? "latest";
		});
		const storeProducts = computed(() => storeProductsData.value.products ?? []);
		const storeProductsMeta = computed(() => storeProductsData.value.meta ?? null);
		const followStore = useFollowStore(() => slug, store.value?.is_followed ?? false, store.value?.followers_count ?? 0);
		watchEffect(() => {
			if (store.value) {
				if (!followStore.isFollowed.value && store.value.is_followed) followStore.isFollowed.value = true;
				followStore.followersCount.value = store.value.followers_count ?? followStore.followersCount.value;
			}
		});
		const { data: storeReviewsData, status: reviewsStatus, execute: loadReviews } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData(`store-reviews-${slug}`, async () => {
			return await api(`/api/v1/stores/${slug}/reviews?per_page=20`);
		}, {
			lazy: true,
			default: () => ({
				data: [],
				meta: void 0
			})
		})), __temp = await __temp, __restore(), __temp);
		const storeReviews = computed(() => storeReviewsData.value?.data ?? []);
		const config = useRuntimeConfig();
		const siteUrl = config.public.siteUrl;
		const apiBase = config.public.apiBase;
		const assetUrl = useAssetUrl();
		const storeImage = computed(() => {
			if (!store.value) return void 0;
			return store.value.cover_url || store.value.logo_url || absoluteAsset(store.value.cover_path || store.value.logo_path, apiBase) || void 0;
		});
		const coverSrc = computed(() => store.value?.cover_url || store.value?.logo_url || assetUrl(store.value?.cover_path) || assetUrl(store.value?.logo_path) || "/images/store-hero-royal.jpg");
		useSeoMeta$1({
			title: () => store.value ? `${store.value.name} | SHBKNY` : "متجر | SHBKNY",
			description: () => store.value?.description || "",
			ogTitle: () => store.value?.name,
			ogDescription: () => store.value?.description || "",
			ogType: "website",
			ogImage: () => storeImage.value,
			ogImageAlt: () => store.value?.name
		});
		useHead$1({
			link: () => [{
				rel: "canonical",
				href: absoluteUrl(`/stores/${slug}`, siteUrl)
			}],
			script: () => store.value ? [
				{
					type: "application/ld+json",
					innerHTML: JSON.stringify(ldStore(store.value, siteUrl, apiBase)),
					key: "ld-store"
				},
				{
					type: "application/ld+json",
					innerHTML: JSON.stringify(ldBreadcrumb([
						{
							name: "الرئيسية",
							path: "/"
						},
						{
							name: "المتاجر",
							path: "/stores"
						},
						{ name: store.value.name }
					], siteUrl)),
					key: "ld-store-breadcrumb"
				},
				{
					type: "application/ld+json",
					innerHTML: JSON.stringify(ldStorePage(store.value, siteUrl)),
					key: "ld-store-page"
				}
			] : []
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_NuxtLink = NuxtLink;
			const _component_BaseButton = BaseButton_default;
			const _component_BaseCard = BaseCard_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			const _component_ProductCard = ProductCard_default;
			_push(`<div${ssrRenderAttrs(_attrs)} data-v-b9ba9da6>`);
			if (unref(status) === "pending") _push(ssrRenderComponent(VContainer, { class: "py-8" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_BaseSkeleton, {
							type: "media",
							class: "mb-4"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BaseSkeleton, {
							type: "list",
							lines: 3
						}, null, _parent, _scopeId));
					} else return [createVNode(_component_BaseSkeleton, {
						type: "media",
						class: "mb-4"
					}), createVNode(_component_BaseSkeleton, {
						type: "list",
						lines: 3
					})];
				}),
				_: 1
			}, _parent));
			else if (unref(error) || !unref(store)) _push(ssrRenderComponent(_component_BaseErrorState, {
				title: "متجر غير موجود",
				description: unref(error)?.message || "لم نتمكن من العثور على هذا المتجر.",
				class: "my-12"
			}, null, _parent));
			else {
				_push(`<div data-v-b9ba9da6><section class="store-cover" data-v-b9ba9da6><div class="store-cover-bg" style="${ssrRenderStyle({ backgroundImage: `url(${unref(coverSrc)})` })}" data-v-b9ba9da6></div><div class="store-cover-veil" data-v-b9ba9da6></div>`);
				_push(ssrRenderComponent(VIcon, {
					class: "store-cover-crown",
					size: "92",
					color: "rgba(247,207,116,.92)"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`mdi-crown`);
						else return [createTextVNode("mdi-crown")];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(VContainer, {
					class: "store-cover-inner",
					"max-width": "var(--shk-container-max-width)"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<div class="store-cover-text" data-v-b9ba9da6${_scopeId}><h1 class="store-name" data-v-b9ba9da6${_scopeId}>${ssrInterpolate(unref(store).name)} `);
							if (unref(isVerified)) _push(ssrRenderComponent(VIcon, {
								size: "26",
								color: "#F7CF74"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(`mdi-crown`);
									else return [createTextVNode("mdi-crown")];
								}),
								_: 1
							}, _parent, _scopeId));
							else _push(`<!---->`);
							_push(`</h1>`);
							if (unref(store).description) _push(`<p class="store-tagline" data-v-b9ba9da6${_scopeId}>${ssrInterpolate(unref(store).description)}</p>`);
							else _push(`<!---->`);
							_push(`</div><div class="store-badge" data-v-b9ba9da6${_scopeId}><div class="store-badge-avatar" data-v-b9ba9da6${_scopeId}><span class="store-badge-name" data-v-b9ba9da6${_scopeId}>${ssrInterpolate(unref(store).name)}</span></div>`);
							_push(ssrRenderComponent(VIcon, {
								size: "24",
								color: "#E8C766",
								class: "store-badge-crown"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(`mdi-crown`);
									else return [createTextVNode("mdi-crown")];
								}),
								_: 1
							}, _parent, _scopeId));
							if (unref(isVerified)) {
								_push(`<span class="store-badge-verified" title="متجر موثق" data-v-b9ba9da6${_scopeId}>`);
								_push(ssrRenderComponent(VIcon, { size: "13" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`mdi-check`);
										else return [createTextVNode("mdi-check")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(`</span>`);
							} else _push(`<!---->`);
							_push(`</div>`);
						} else return [createVNode("div", { class: "store-cover-text" }, [createVNode("h1", { class: "store-name" }, [createTextVNode(toDisplayString(unref(store).name) + " ", 1), unref(isVerified) ? (openBlock(), createBlock(VIcon, {
							key: 0,
							size: "26",
							color: "#F7CF74"
						}, {
							default: withCtx(() => [createTextVNode("mdi-crown")]),
							_: 1
						})) : createCommentVNode("", true)]), unref(store).description ? (openBlock(), createBlock("p", {
							key: 0,
							class: "store-tagline"
						}, toDisplayString(unref(store).description), 1)) : createCommentVNode("", true)]), createVNode("div", { class: "store-badge" }, [
							createVNode("div", { class: "store-badge-avatar" }, [createVNode("span", { class: "store-badge-name" }, toDisplayString(unref(store).name), 1)]),
							createVNode(VIcon, {
								size: "24",
								color: "#E8C766",
								class: "store-badge-crown"
							}, {
								default: withCtx(() => [createTextVNode("mdi-crown")]),
								_: 1
							}),
							unref(isVerified) ? (openBlock(), createBlock("span", {
								key: 0,
								class: "store-badge-verified",
								title: "متجر موثق"
							}, [createVNode(VIcon, { size: "13" }, {
								default: withCtx(() => [createTextVNode("mdi-check")]),
								_: 1
							})])) : createCommentVNode("", true)
						])];
					}),
					_: 1
				}, _parent));
				_push(`</section><section class="store-statsbar" data-v-b9ba9da6>`);
				_push(ssrRenderComponent(VContainer, { "max-width": "var(--shk-container-max-width)" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<div class="store-statsbar-inner" data-v-b9ba9da6${_scopeId}><div class="store-statlist" data-v-b9ba9da6${_scopeId}><!--[-->`);
							ssrRenderList(unref(statItems), (stat) => {
								_push(`<div class="sp-stat" data-v-b9ba9da6${_scopeId}>`);
								_push(ssrRenderComponent(VIcon, {
									size: "26",
									color: "#8A8F98",
									class: "sp-stat-icon"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`${ssrInterpolate(stat.icon)}`);
										else return [createTextVNode(toDisplayString(stat.icon), 1)];
									}),
									_: 2
								}, _parent, _scopeId));
								_push(`<div class="sp-stat-text" data-v-b9ba9da6${_scopeId}><div class="sp-stat-value" data-v-b9ba9da6${_scopeId}>${ssrInterpolate(stat.value)}</div><div class="sp-stat-label" data-v-b9ba9da6${_scopeId}>${ssrInterpolate(stat.label)}</div></div></div>`);
							});
							_push(`<!--]--></div><div class="store-actions" data-v-b9ba9da6${_scopeId}>`);
							if (unref(store).whatsapp) {
								_push(`<a${ssrRenderAttr("href", unref(whatsappHref))} target="_blank" rel="noopener" class="sp-contact-btn" data-v-b9ba9da6${_scopeId}>`);
								_push(ssrRenderComponent(VIcon, { size: "16" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`mdi-message-text-outline`);
										else return [createTextVNode("mdi-message-text-outline")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(` تواصل معنا </a>`);
							} else if (unref(store).contact_phone || unref(store).contact_email) {
								_push(`<a${ssrRenderAttr("href", unref(store).contact_phone ? `tel:${unref(store).contact_phone}` : `mailto:${unref(store).contact_email}`)} class="sp-contact-btn" data-v-b9ba9da6${_scopeId}>`);
								_push(ssrRenderComponent(VIcon, { size: "16" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`mdi-message-text-outline`);
										else return [createTextVNode("mdi-message-text-outline")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(` تواصل معنا </a>`);
							} else _push(`<!---->`);
							if (!unref(isOwner)) _push(ssrRenderComponent(_component_NuxtLink, {
								to: "#",
								class: ["sp-follow-btn", { "is-followed": unref(followStore).isFollowed.value }],
								onClick: unref(followStore).toggle
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(ssrRenderComponent(VIcon, {
											size: "16",
											icon: unref(followStore).isFollowed.value ? "mdi-check" : "mdi-plus"
										}, null, _parent, _scopeId));
										_push(` ${ssrInterpolate(unref(followStore).isFollowed.value ? "متابَع" : "تابع المتجر")}`);
									} else return [createVNode(VIcon, {
										size: "16",
										icon: unref(followStore).isFollowed.value ? "mdi-check" : "mdi-plus"
									}, null, 8, ["icon"]), createTextVNode(" " + toDisplayString(unref(followStore).isFollowed.value ? "متابَع" : "تابع المتجر"), 1)];
								}),
								_: 1
							}, _parent, _scopeId));
							else _push(ssrRenderComponent(_component_BaseButton, {
								label: "متابَع",
								variant: "outline",
								color: "primary",
								density: "comfortable",
								size: "small"
							}, null, _parent, _scopeId));
							_push(`</div></div>`);
						} else return [createVNode("div", { class: "store-statsbar-inner" }, [createVNode("div", { class: "store-statlist" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(statItems), (stat) => {
							return openBlock(), createBlock("div", {
								key: stat.label,
								class: "sp-stat"
							}, [createVNode(VIcon, {
								size: "26",
								color: "#8A8F98",
								class: "sp-stat-icon"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(stat.icon), 1)]),
								_: 2
							}, 1024), createVNode("div", { class: "sp-stat-text" }, [createVNode("div", { class: "sp-stat-value" }, toDisplayString(stat.value), 1), createVNode("div", { class: "sp-stat-label" }, toDisplayString(stat.label), 1)])]);
						}), 128))]), createVNode("div", { class: "store-actions" }, [unref(store).whatsapp ? (openBlock(), createBlock("a", {
							key: 0,
							href: unref(whatsappHref),
							target: "_blank",
							rel: "noopener",
							class: "sp-contact-btn"
						}, [createVNode(VIcon, { size: "16" }, {
							default: withCtx(() => [createTextVNode("mdi-message-text-outline")]),
							_: 1
						}), createTextVNode(" تواصل معنا ")], 8, ["href"])) : unref(store).contact_phone || unref(store).contact_email ? (openBlock(), createBlock("a", {
							key: 1,
							href: unref(store).contact_phone ? `tel:${unref(store).contact_phone}` : `mailto:${unref(store).contact_email}`,
							class: "sp-contact-btn"
						}, [createVNode(VIcon, { size: "16" }, {
							default: withCtx(() => [createTextVNode("mdi-message-text-outline")]),
							_: 1
						}), createTextVNode(" تواصل معنا ")], 8, ["href"])) : createCommentVNode("", true), !unref(isOwner) ? (openBlock(), createBlock(_component_NuxtLink, {
							key: 2,
							to: "#",
							class: ["sp-follow-btn", { "is-followed": unref(followStore).isFollowed.value }],
							onClick: withModifiers(unref(followStore).toggle, ["prevent"])
						}, {
							default: withCtx(() => [createVNode(VIcon, {
								size: "16",
								icon: unref(followStore).isFollowed.value ? "mdi-check" : "mdi-plus"
							}, null, 8, ["icon"]), createTextVNode(" " + toDisplayString(unref(followStore).isFollowed.value ? "متابَع" : "تابع المتجر"), 1)]),
							_: 1
						}, 8, ["class", "onClick"])) : (openBlock(), createBlock(_component_BaseButton, {
							key: 3,
							label: "متابَع",
							variant: "outline",
							color: "primary",
							density: "comfortable",
							size: "small"
						}))])])];
					}),
					_: 1
				}, _parent));
				_push(`</section><section class="store-tabbar" data-v-b9ba9da6>`);
				_push(ssrRenderComponent(VContainer, { "max-width": "var(--shk-container-max-width)" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<div class="store-tabbar-inner" data-v-b9ba9da6${_scopeId}><div class="store-pills" role="tablist" data-v-b9ba9da6${_scopeId}><!--[-->`);
							ssrRenderList(tabs, (tab) => {
								_push(`<a href="#" class="${ssrRenderClass([{ active: unref(activeTab) === tab.key }, "sp-pill"])}" data-v-b9ba9da6${_scopeId}>`);
								_push(ssrRenderComponent(VIcon, { size: "15" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`${ssrInterpolate(tab.icon)}`);
										else return [createTextVNode(toDisplayString(tab.icon), 1)];
									}),
									_: 2
								}, _parent, _scopeId));
								_push(` ${ssrInterpolate(tab.label)}</a>`);
							});
							_push(`<!--]--></div><div class="store-tabbar-extras" data-v-b9ba9da6${_scopeId}><button type="button" class="sp-tabsearch"${ssrRenderAttr("title", tabSearchPlaceholder)} aria-label="بحث في المتجر" data-v-b9ba9da6${_scopeId}>`);
							_push(ssrRenderComponent(VIcon, { size: "15" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(`mdi-magnify`);
									else return [createTextVNode("mdi-magnify")];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(`<input${ssrRenderAttr("value", unref(tabSearch))} type="text"${ssrRenderAttr("placeholder", tabSearchPlaceholder)} data-v-b9ba9da6${_scopeId}></button><button type="button" class="sp-tabinfo" title="معلومات المتجر" data-v-b9ba9da6${_scopeId}>`);
							_push(ssrRenderComponent(VIcon, { size: "17" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(`mdi-information-outline`);
									else return [createTextVNode("mdi-information-outline")];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(`</button></div></div>`);
						} else return [createVNode("div", { class: "store-tabbar-inner" }, [createVNode("div", {
							class: "store-pills",
							role: "tablist"
						}, [(openBlock(), createBlock(Fragment, null, renderList(tabs, (tab) => {
							return createVNode("a", {
								key: tab.key,
								href: "#",
								class: ["sp-pill", { active: unref(activeTab) === tab.key }],
								onClick: withModifiers(($event) => switchTab(tab.key), ["prevent"])
							}, [createVNode(VIcon, { size: "15" }, {
								default: withCtx(() => [createTextVNode(toDisplayString(tab.icon), 1)]),
								_: 2
							}, 1024), createTextVNode(" " + toDisplayString(tab.label), 1)], 10, ["onClick"]);
						}), 64))]), createVNode("div", { class: "store-tabbar-extras" }, [createVNode("button", {
							type: "button",
							class: "sp-tabsearch",
							title: tabSearchPlaceholder,
							"aria-label": "بحث في المتجر"
						}, [createVNode(VIcon, { size: "15" }, {
							default: withCtx(() => [createTextVNode("mdi-magnify")]),
							_: 1
						}), withDirectives(createVNode("input", {
							"onUpdate:modelValue": ($event) => isRef(tabSearch) ? tabSearch.value = $event : null,
							type: "text",
							placeholder: tabSearchPlaceholder,
							onFocus: onTabSearchFocus,
							onBlur: onTabSearchBlur
						}, null, 40, ["onUpdate:modelValue"]), [[vModelText, unref(tabSearch)]])]), createVNode("button", {
							type: "button",
							class: "sp-tabinfo",
							title: "معلومات المتجر",
							onClick: ($event) => showStoreInfo.value = !unref(showStoreInfo)
						}, [createVNode(VIcon, { size: "17" }, {
							default: withCtx(() => [createTextVNode("mdi-information-outline")]),
							_: 1
						})], 8, ["onClick"])])])];
					}),
					_: 1
				}, _parent));
				_push(`</section>`);
				if (unref(showStoreInfo)) _push(ssrRenderComponent(VContainer, {
					"max-width": "var(--shk-container-max-width)",
					class: "mt-4"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-10" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<h3 class="text-h6 font-weight-bold mb-4" data-v-b9ba9da6${_scopeId}>نبذة عن المتجر</h3><p class="text-body-1 text-slate-700 whitespace-pre-wrap leading-relaxed mb-4" data-v-b9ba9da6${_scopeId}>${ssrInterpolate(unref(store).full_description || unref(store).description || "لا يوجد وصف متاح لهذا المتجر حاليًا.")}</p><div class="d-flex flex-wrap gap-4 text-body-2 text-slate-600" data-v-b9ba9da6${_scopeId}>`);
									if (unref(store).region || unref(store).country) {
										_push(`<span data-v-b9ba9da6${_scopeId}>`);
										_push(ssrRenderComponent(VIcon, {
											size: "16",
											class: "me-1"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`mdi-map-marker-outline`);
												else return [createTextVNode("mdi-map-marker-outline")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(`${ssrInterpolate(unref(locationLabel))}</span>`);
									} else _push(`<!---->`);
									if (unref(store).contact_email) {
										_push(`<span data-v-b9ba9da6${_scopeId}>`);
										_push(ssrRenderComponent(VIcon, {
											size: "16",
											class: "me-1"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`mdi-email-outline`);
												else return [createTextVNode("mdi-email-outline")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(`${ssrInterpolate(unref(store).contact_email)}</span>`);
									} else _push(`<!---->`);
									if (unref(store).contact_phone) {
										_push(`<span data-v-b9ba9da6${_scopeId}>`);
										_push(ssrRenderComponent(VIcon, {
											size: "16",
											class: "me-1"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`mdi-phone-outline`);
												else return [createTextVNode("mdi-phone-outline")];
											}),
											_: 1
										}, _parent, _scopeId));
										_push(`${ssrInterpolate(unref(store).contact_phone)}</span>`);
									} else _push(`<!---->`);
									_push(`</div>`);
									if (unref(hasPolicies)) _push(ssrRenderComponent(VExpansionPanels, {
										variant: "accordion",
										class: "mt-4"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												if (unref(store).shipping_policy) _push(ssrRenderComponent(VExpansionPanel, { title: "سياسة الشحن والتوصيل" }, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(VExpansionPanelText, { class: "text-body-2 text-slate-700 whitespace-pre-wrap pt-4" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`${ssrInterpolate(unref(store).shipping_policy)}`);
																else return [createTextVNode(toDisplayString(unref(store).shipping_policy), 1)];
															}),
															_: 1
														}, _parent, _scopeId));
														else return [createVNode(VExpansionPanelText, { class: "text-body-2 text-slate-700 whitespace-pre-wrap pt-4" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(unref(store).shipping_policy), 1)]),
															_: 1
														})];
													}),
													_: 1
												}, _parent, _scopeId));
												else _push(`<!---->`);
												if (unref(store).return_policy) _push(ssrRenderComponent(VExpansionPanel, { title: "سياسة الاسترجاع والاستبدال" }, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(VExpansionPanelText, { class: "text-body-2 text-slate-700 whitespace-pre-wrap pt-4" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`${ssrInterpolate(unref(store).return_policy)}`);
																else return [createTextVNode(toDisplayString(unref(store).return_policy), 1)];
															}),
															_: 1
														}, _parent, _scopeId));
														else return [createVNode(VExpansionPanelText, { class: "text-body-2 text-slate-700 whitespace-pre-wrap pt-4" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(unref(store).return_policy), 1)]),
															_: 1
														})];
													}),
													_: 1
												}, _parent, _scopeId));
												else _push(`<!---->`);
												if (unref(store).replacement_policy) _push(ssrRenderComponent(VExpansionPanel, { title: "سياسة الاستبدال" }, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(VExpansionPanelText, { class: "text-body-2 text-slate-700 whitespace-pre-wrap pt-4" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`${ssrInterpolate(unref(store).replacement_policy)}`);
																else return [createTextVNode(toDisplayString(unref(store).replacement_policy), 1)];
															}),
															_: 1
														}, _parent, _scopeId));
														else return [createVNode(VExpansionPanelText, { class: "text-body-2 text-slate-700 whitespace-pre-wrap pt-4" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(unref(store).replacement_policy), 1)]),
															_: 1
														})];
													}),
													_: 1
												}, _parent, _scopeId));
												else _push(`<!---->`);
												if (unref(store).warranty_policy) _push(ssrRenderComponent(VExpansionPanel, { title: "سياسة الضمان" }, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(VExpansionPanelText, { class: "text-body-2 text-slate-700 whitespace-pre-wrap pt-4" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`${ssrInterpolate(unref(store).warranty_policy)}`);
																else return [createTextVNode(toDisplayString(unref(store).warranty_policy), 1)];
															}),
															_: 1
														}, _parent, _scopeId));
														else return [createVNode(VExpansionPanelText, { class: "text-body-2 text-slate-700 whitespace-pre-wrap pt-4" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(unref(store).warranty_policy), 1)]),
															_: 1
														})];
													}),
													_: 1
												}, _parent, _scopeId));
												else _push(`<!---->`);
											} else return [
												unref(store).shipping_policy ? (openBlock(), createBlock(VExpansionPanel, {
													key: 0,
													title: "سياسة الشحن والتوصيل"
												}, {
													default: withCtx(() => [createVNode(VExpansionPanelText, { class: "text-body-2 text-slate-700 whitespace-pre-wrap pt-4" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(unref(store).shipping_policy), 1)]),
														_: 1
													})]),
													_: 1
												})) : createCommentVNode("", true),
												unref(store).return_policy ? (openBlock(), createBlock(VExpansionPanel, {
													key: 1,
													title: "سياسة الاسترجاع والاستبدال"
												}, {
													default: withCtx(() => [createVNode(VExpansionPanelText, { class: "text-body-2 text-slate-700 whitespace-pre-wrap pt-4" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(unref(store).return_policy), 1)]),
														_: 1
													})]),
													_: 1
												})) : createCommentVNode("", true),
												unref(store).replacement_policy ? (openBlock(), createBlock(VExpansionPanel, {
													key: 2,
													title: "سياسة الاستبدال"
												}, {
													default: withCtx(() => [createVNode(VExpansionPanelText, { class: "text-body-2 text-slate-700 whitespace-pre-wrap pt-4" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(unref(store).replacement_policy), 1)]),
														_: 1
													})]),
													_: 1
												})) : createCommentVNode("", true),
												unref(store).warranty_policy ? (openBlock(), createBlock(VExpansionPanel, {
													key: 3,
													title: "سياسة الضمان"
												}, {
													default: withCtx(() => [createVNode(VExpansionPanelText, { class: "text-body-2 text-slate-700 whitespace-pre-wrap pt-4" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(unref(store).warranty_policy), 1)]),
														_: 1
													})]),
													_: 1
												})) : createCommentVNode("", true)
											];
										}),
										_: 1
									}, _parent, _scopeId));
									else _push(`<!---->`);
								} else return [
									createVNode("h3", { class: "text-h6 font-weight-bold mb-4" }, "نبذة عن المتجر"),
									createVNode("p", { class: "text-body-1 text-slate-700 whitespace-pre-wrap leading-relaxed mb-4" }, toDisplayString(unref(store).full_description || unref(store).description || "لا يوجد وصف متاح لهذا المتجر حاليًا."), 1),
									createVNode("div", { class: "d-flex flex-wrap gap-4 text-body-2 text-slate-600" }, [
										unref(store).region || unref(store).country ? (openBlock(), createBlock("span", { key: 0 }, [createVNode(VIcon, {
											size: "16",
											class: "me-1"
										}, {
											default: withCtx(() => [createTextVNode("mdi-map-marker-outline")]),
											_: 1
										}), createTextVNode(toDisplayString(unref(locationLabel)), 1)])) : createCommentVNode("", true),
										unref(store).contact_email ? (openBlock(), createBlock("span", { key: 1 }, [createVNode(VIcon, {
											size: "16",
											class: "me-1"
										}, {
											default: withCtx(() => [createTextVNode("mdi-email-outline")]),
											_: 1
										}), createTextVNode(toDisplayString(unref(store).contact_email), 1)])) : createCommentVNode("", true),
										unref(store).contact_phone ? (openBlock(), createBlock("span", { key: 2 }, [createVNode(VIcon, {
											size: "16",
											class: "me-1"
										}, {
											default: withCtx(() => [createTextVNode("mdi-phone-outline")]),
											_: 1
										}), createTextVNode(toDisplayString(unref(store).contact_phone), 1)])) : createCommentVNode("", true)
									]),
									unref(hasPolicies) ? (openBlock(), createBlock(VExpansionPanels, {
										key: 0,
										variant: "accordion",
										class: "mt-4"
									}, {
										default: withCtx(() => [
											unref(store).shipping_policy ? (openBlock(), createBlock(VExpansionPanel, {
												key: 0,
												title: "سياسة الشحن والتوصيل"
											}, {
												default: withCtx(() => [createVNode(VExpansionPanelText, { class: "text-body-2 text-slate-700 whitespace-pre-wrap pt-4" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(unref(store).shipping_policy), 1)]),
													_: 1
												})]),
												_: 1
											})) : createCommentVNode("", true),
											unref(store).return_policy ? (openBlock(), createBlock(VExpansionPanel, {
												key: 1,
												title: "سياسة الاسترجاع والاستبدال"
											}, {
												default: withCtx(() => [createVNode(VExpansionPanelText, { class: "text-body-2 text-slate-700 whitespace-pre-wrap pt-4" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(unref(store).return_policy), 1)]),
													_: 1
												})]),
												_: 1
											})) : createCommentVNode("", true),
											unref(store).replacement_policy ? (openBlock(), createBlock(VExpansionPanel, {
												key: 2,
												title: "سياسة الاستبدال"
											}, {
												default: withCtx(() => [createVNode(VExpansionPanelText, { class: "text-body-2 text-slate-700 whitespace-pre-wrap pt-4" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(unref(store).replacement_policy), 1)]),
													_: 1
												})]),
												_: 1
											})) : createCommentVNode("", true),
											unref(store).warranty_policy ? (openBlock(), createBlock(VExpansionPanel, {
												key: 3,
												title: "سياسة الضمان"
											}, {
												default: withCtx(() => [createVNode(VExpansionPanelText, { class: "text-body-2 text-slate-700 whitespace-pre-wrap pt-4" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(unref(store).warranty_policy), 1)]),
													_: 1
												})]),
												_: 1
											})) : createCommentVNode("", true)
										]),
										_: 1
									})) : createCommentVNode("", true)
								];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(_component_BaseCard, { class: "pa-10" }, {
							default: withCtx(() => [
								createVNode("h3", { class: "text-h6 font-weight-bold mb-4" }, "نبذة عن المتجر"),
								createVNode("p", { class: "text-body-1 text-slate-700 whitespace-pre-wrap leading-relaxed mb-4" }, toDisplayString(unref(store).full_description || unref(store).description || "لا يوجد وصف متاح لهذا المتجر حاليًا."), 1),
								createVNode("div", { class: "d-flex flex-wrap gap-4 text-body-2 text-slate-600" }, [
									unref(store).region || unref(store).country ? (openBlock(), createBlock("span", { key: 0 }, [createVNode(VIcon, {
										size: "16",
										class: "me-1"
									}, {
										default: withCtx(() => [createTextVNode("mdi-map-marker-outline")]),
										_: 1
									}), createTextVNode(toDisplayString(unref(locationLabel)), 1)])) : createCommentVNode("", true),
									unref(store).contact_email ? (openBlock(), createBlock("span", { key: 1 }, [createVNode(VIcon, {
										size: "16",
										class: "me-1"
									}, {
										default: withCtx(() => [createTextVNode("mdi-email-outline")]),
										_: 1
									}), createTextVNode(toDisplayString(unref(store).contact_email), 1)])) : createCommentVNode("", true),
									unref(store).contact_phone ? (openBlock(), createBlock("span", { key: 2 }, [createVNode(VIcon, {
										size: "16",
										class: "me-1"
									}, {
										default: withCtx(() => [createTextVNode("mdi-phone-outline")]),
										_: 1
									}), createTextVNode(toDisplayString(unref(store).contact_phone), 1)])) : createCommentVNode("", true)
								]),
								unref(hasPolicies) ? (openBlock(), createBlock(VExpansionPanels, {
									key: 0,
									variant: "accordion",
									class: "mt-4"
								}, {
									default: withCtx(() => [
										unref(store).shipping_policy ? (openBlock(), createBlock(VExpansionPanel, {
											key: 0,
											title: "سياسة الشحن والتوصيل"
										}, {
											default: withCtx(() => [createVNode(VExpansionPanelText, { class: "text-body-2 text-slate-700 whitespace-pre-wrap pt-4" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(unref(store).shipping_policy), 1)]),
												_: 1
											})]),
											_: 1
										})) : createCommentVNode("", true),
										unref(store).return_policy ? (openBlock(), createBlock(VExpansionPanel, {
											key: 1,
											title: "سياسة الاسترجاع والاستبدال"
										}, {
											default: withCtx(() => [createVNode(VExpansionPanelText, { class: "text-body-2 text-slate-700 whitespace-pre-wrap pt-4" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(unref(store).return_policy), 1)]),
												_: 1
											})]),
											_: 1
										})) : createCommentVNode("", true),
										unref(store).replacement_policy ? (openBlock(), createBlock(VExpansionPanel, {
											key: 2,
											title: "سياسة الاستبدال"
										}, {
											default: withCtx(() => [createVNode(VExpansionPanelText, { class: "text-body-2 text-slate-700 whitespace-pre-wrap pt-4" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(unref(store).replacement_policy), 1)]),
												_: 1
											})]),
											_: 1
										})) : createCommentVNode("", true),
										unref(store).warranty_policy ? (openBlock(), createBlock(VExpansionPanel, {
											key: 3,
											title: "سياسة الضمان"
										}, {
											default: withCtx(() => [createVNode(VExpansionPanelText, { class: "text-body-2 text-slate-700 whitespace-pre-wrap pt-4" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(unref(store).warranty_policy), 1)]),
												_: 1
											})]),
											_: 1
										})) : createCommentVNode("", true)
									]),
									_: 1
								})) : createCommentVNode("", true)
							]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				else _push(`<!---->`);
				_push(`<section class="sp-offers-banner mt-4" role="img"${ssrRenderAttr("aria-label", unref(offersBannerTitle))} data-v-b9ba9da6><div class="sp-offers-banner-bg" style="${ssrRenderStyle({ backgroundImage: `url(${unref(offersBg)})` })}" data-v-b9ba9da6></div><div class="sp-offers-banner-veil" data-v-b9ba9da6></div>`);
				_push(ssrRenderComponent(VContainer, {
					"max-width": "var(--shk-container-max-width)",
					class: "position-relative"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<div class="sp-offers-banner-inner" data-v-b9ba9da6${_scopeId}><div class="sp-offers-text" data-v-b9ba9da6${_scopeId}><h2 class="sp-offers-title" data-v-b9ba9da6${_scopeId}>${ssrInterpolate(unref(offersBannerTitle))}</h2><p class="sp-offers-sub" data-v-b9ba9da6${_scopeId}>${ssrInterpolate(unref(offersBannerSubtitle))}</p></div>`);
							_push(ssrRenderComponent(_component_NuxtLink, {
								to: "#",
								class: "sp-offers-badge",
								onClick: ($event) => switchTab("offers")
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(`<span class="sp-offers-badge-small" data-v-b9ba9da6${_scopeId}>خصم حتى</span><span class="sp-offers-badge-big" data-v-b9ba9da6${_scopeId}>${ssrInterpolate(unref(maxDiscount))}%</span>`);
									else return [createVNode("span", { class: "sp-offers-badge-small" }, "خصم حتى"), createVNode("span", { class: "sp-offers-badge-big" }, toDisplayString(unref(maxDiscount)) + "%", 1)];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(`</div>`);
						} else return [createVNode("div", { class: "sp-offers-banner-inner" }, [createVNode("div", { class: "sp-offers-text" }, [createVNode("h2", { class: "sp-offers-title" }, toDisplayString(unref(offersBannerTitle)), 1), createVNode("p", { class: "sp-offers-sub" }, toDisplayString(unref(offersBannerSubtitle)), 1)]), createVNode(_component_NuxtLink, {
							to: "#",
							class: "sp-offers-badge",
							onClick: withModifiers(($event) => switchTab("offers"), ["prevent"])
						}, {
							default: withCtx(() => [createVNode("span", { class: "sp-offers-badge-small" }, "خصم حتى"), createVNode("span", { class: "sp-offers-badge-big" }, toDisplayString(unref(maxDiscount)) + "%", 1)]),
							_: 1
						}, 8, ["onClick"])])];
					}),
					_: 1
				}, _parent));
				_push(`</section>`);
				_push(ssrRenderComponent(VContainer, {
					"max-width": "var(--shk-container-max-width)",
					class: "mt-6 mb-14"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(VRow, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VCol, {
										class: "d-flex flex-column",
										cols: "12",
										lg: "8"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(`<h2 class="text-h6 font-weight-bold text-ink d-flex align-center gap-2 mb-4" data-v-b9ba9da6${_scopeId}>`);
												_push(ssrRenderComponent(VIcon, {
													size: "22",
													color: "#C29A4B"
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(`mdi-inbox-multiple-outline`);
														else return [createTextVNode("mdi-inbox-multiple-outline")];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(` ${ssrInterpolate(unref(sectionTitle))}</h2>`);
												if (unref(activeTab) === "reviews") _push(ssrRenderComponent(_component_BaseCard, { class: "pa-8" }, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) {
															if (unref(reviewsStatus) === "pending") _push(ssrRenderComponent(VRow, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(ssrRenderComponent(VCol, null, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(ssrRenderComponent(_component_BaseSkeleton, {
																				type: "card",
																				lines: 3
																			}, null, _parent, _scopeId));
																			else return [createVNode(_component_BaseSkeleton, {
																				type: "card",
																				lines: 3
																			})];
																		}),
																		_: 1
																	}, _parent, _scopeId));
																	else return [createVNode(VCol, null, {
																		default: withCtx(() => [createVNode(_component_BaseSkeleton, {
																			type: "card",
																			lines: 3
																		})]),
																		_: 1
																	})];
																}),
																_: 1
															}, _parent, _scopeId));
															else if (unref(storeReviews).length) {
																_push(`<!--[-->`);
																ssrRenderList(unref(storeReviews), (review, i) => {
																	_push(`<div class="${ssrRenderClass([{ "sp-row-item--alt": i % 2 === 1 }, "sp-row-item"])}" data-v-b9ba9da6${_scopeId}><div class="sp-row-main" data-v-b9ba9da6${_scopeId}><span class="text-body-2 font-weight-bold text-ink" data-v-b9ba9da6${_scopeId}>${ssrInterpolate(review.user?.name ?? "عميل")}</span><span class="ms-2 sp-stars" data-v-b9ba9da6${_scopeId}><!--[-->`);
																	ssrRenderList(5, (s) => {
																		_push(ssrRenderComponent(VIcon, {
																			key: s,
																			size: "13",
																			icon: s <= (review.rating ?? 0) ? "mdi-star" : "mdi-star-outline",
																			style: { "color": "#F7CF74" }
																		}, null, _parent, _scopeId));
																	});
																	_push(`<!--]--></span></div><div class="sp-row-sub" data-v-b9ba9da6${_scopeId}>`);
																	_push(ssrRenderComponent(VIcon, { size: "15" }, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(`mdi-package-variant`);
																			else return [createTextVNode("mdi-package-variant")];
																		}),
																		_: 2
																	}, _parent, _scopeId));
																	if (review.product) _push(ssrRenderComponent(_component_NuxtLink, {
																		to: `/products/${review.product.public_id}`,
																		class: "text-body-2 text-ink text-decoration-none"
																	}, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(`${ssrInterpolate(review.product.name)}`);
																			else return [createTextVNode(toDisplayString(review.product.name), 1)];
																		}),
																		_: 2
																	}, _parent, _scopeId));
																	else _push(`<span class="text-body-2 text-slate-500" data-v-b9ba9da6${_scopeId}>منتج</span>`);
																	_push(`<span class="ms-auto text-caption text-slate-500" data-v-b9ba9da6${_scopeId}>${ssrInterpolate(formatReviewDate(review.created_at))}</span></div>`);
																	if (review.comment) _push(`<p class="text-body-2 text-slate-700 mt-2 mb-0" data-v-b9ba9da6${_scopeId}>${ssrInterpolate(review.comment)}</p>`);
																	else _push(`<!---->`);
																	_push(`</div>`);
																});
																_push(`<!--]-->`);
															} else _push(ssrRenderComponent(_component_BaseEmptyState, {
																icon: "mdi-star-outline",
																title: "لا توجد تقييمات بعد",
																text: "أتمم شراء منتجًا من المتجر لتظهر تقييمات عملائه هنا."
															}, null, _parent, _scopeId));
														} else return [unref(reviewsStatus) === "pending" ? (openBlock(), createBlock(VRow, { key: 0 }, {
															default: withCtx(() => [createVNode(VCol, null, {
																default: withCtx(() => [createVNode(_component_BaseSkeleton, {
																	type: "card",
																	lines: 3
																})]),
																_: 1
															})]),
															_: 1
														})) : unref(storeReviews).length ? (openBlock(true), createBlock(Fragment, { key: 1 }, renderList(unref(storeReviews), (review, i) => {
															return openBlock(), createBlock("div", {
																key: review.id,
																class: ["sp-row-item", { "sp-row-item--alt": i % 2 === 1 }]
															}, [
																createVNode("div", { class: "sp-row-main" }, [createVNode("span", { class: "text-body-2 font-weight-bold text-ink" }, toDisplayString(review.user?.name ?? "عميل"), 1), createVNode("span", { class: "ms-2 sp-stars" }, [(openBlock(), createBlock(Fragment, null, renderList(5, (s) => {
																	return createVNode(VIcon, {
																		key: s,
																		size: "13",
																		icon: s <= (review.rating ?? 0) ? "mdi-star" : "mdi-star-outline",
																		style: { "color": "#F7CF74" }
																	}, null, 8, ["icon"]);
																}), 64))])]),
																createVNode("div", { class: "sp-row-sub" }, [
																	createVNode(VIcon, { size: "15" }, {
																		default: withCtx(() => [createTextVNode("mdi-package-variant")]),
																		_: 1
																	}),
																	review.product ? (openBlock(), createBlock(_component_NuxtLink, {
																		key: 0,
																		to: `/products/${review.product.public_id}`,
																		class: "text-body-2 text-ink text-decoration-none"
																	}, {
																		default: withCtx(() => [createTextVNode(toDisplayString(review.product.name), 1)]),
																		_: 2
																	}, 1032, ["to"])) : (openBlock(), createBlock("span", {
																		key: 1,
																		class: "text-body-2 text-slate-500"
																	}, "منتج")),
																	createVNode("span", { class: "ms-auto text-caption text-slate-500" }, toDisplayString(formatReviewDate(review.created_at)), 1)
																]),
																review.comment ? (openBlock(), createBlock("p", {
																	key: 0,
																	class: "text-body-2 text-slate-700 mt-2 mb-0"
																}, toDisplayString(review.comment), 1)) : createCommentVNode("", true)
															], 2);
														}), 128)) : (openBlock(), createBlock(_component_BaseEmptyState, {
															key: 2,
															icon: "mdi-star-outline",
															title: "لا توجد تقييمات بعد",
															text: "أتمم شراء منتجًا من المتجر لتظهر تقييمات عملائه هنا."
														}))];
													}),
													_: 1
												}, _parent, _scopeId));
												else if (unref(activeTab) !== "about" && unref(productsStatus) === "pending") {
													_push(`<div data-v-b9ba9da6${_scopeId}>`);
													_push(ssrRenderComponent(VRow, null, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) {
																_push(`<!--[-->`);
																ssrRenderList(6, (i) => {
																	_push(ssrRenderComponent(VCol, {
																		key: i,
																		cols: "12",
																		sm: "6",
																		lg: "4"
																	}, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(ssrRenderComponent(_component_BaseSkeleton, {
																				type: "card",
																				lines: 3
																			}, null, _parent, _scopeId));
																			else return [createVNode(_component_BaseSkeleton, {
																				type: "card",
																				lines: 3
																			})];
																		}),
																		_: 2
																	}, _parent, _scopeId));
																});
																_push(`<!--]-->`);
															} else return [(openBlock(), createBlock(Fragment, null, renderList(6, (i) => {
																return createVNode(VCol, {
																	key: i,
																	cols: "12",
																	sm: "6",
																	lg: "4"
																}, {
																	default: withCtx(() => [createVNode(_component_BaseSkeleton, {
																		type: "card",
																		lines: 3
																	})]),
																	_: 1
																});
															}), 64))];
														}),
														_: 1
													}, _parent, _scopeId));
													_push(`</div>`);
												} else if (unref(activeTab) !== "about" && unref(storeProducts).length === 0) _push(ssrRenderComponent(_component_BaseEmptyState, {
													icon: "mdi-package-variant-closed",
													title: unref(isOwner) && unref(activeTab) === "home" ? "أنشئ منتجًا ليظهر للعملاء" : "لا توجد منتجات في هذا القسم بعد",
													text: unref(isOwner) ? "أنشئ منتجًا وانشره (بحالة «نشط») ليظهر للعملاء هنا." : "لم يقم المتجر بعرض منتجات في هذا القسم بعد."
												}, null, _parent, _scopeId));
												else if (unref(activeTab) !== "about") {
													_push(`<!--[-->`);
													_push(ssrRenderComponent(VRow, { class: "store-products-grid" }, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) {
																_push(`<!--[-->`);
																ssrRenderList(unref(storeProducts), (product, index) => {
																	_push(ssrRenderComponent(VCol, {
																		key: product.public_id,
																		cols: "12",
																		sm: "6",
																		lg: "4",
																		class: "pa-3"
																	}, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(ssrRenderComponent(_component_ProductCard, { product }, null, _parent, _scopeId));
																			else return [createVNode(_component_ProductCard, { product }, null, 8, ["product"])];
																		}),
																		_: 2
																	}, _parent, _scopeId));
																});
																_push(`<!--]-->`);
															} else return [(openBlock(true), createBlock(Fragment, null, renderList(unref(storeProducts), (product, index) => {
																return openBlock(), createBlock(VCol, {
																	key: product.public_id,
																	cols: "12",
																	sm: "6",
																	lg: "4",
																	class: "pa-3"
																}, {
																	default: withCtx(() => [createVNode(_component_ProductCard, { product }, null, 8, ["product"])]),
																	_: 2
																}, 1024);
															}), 128))];
														}),
														_: 1
													}, _parent, _scopeId));
													if (unref(storeProductsMeta) && unref(storeProductsMeta).last_page > 1) {
														_push(`<div class="d-flex justify-center mt-8 mb-4" data-v-b9ba9da6${_scopeId}>`);
														_push(ssrRenderComponent(VPagination, {
															modelValue: unref(storeProductsPage),
															"onUpdate:modelValue": ($event) => isRef(storeProductsPage) ? storeProductsPage.value = $event : null,
															length: unref(storeProductsMeta).last_page,
															"total-visible": 5,
															color: "accent"
														}, null, _parent, _scopeId));
														_push(`</div>`);
													} else _push(`<!---->`);
													_push(`<!--]-->`);
												} else _push(`<!---->`);
											} else return [createVNode("h2", { class: "text-h6 font-weight-bold text-ink d-flex align-center gap-2 mb-4" }, [createVNode(VIcon, {
												size: "22",
												color: "#C29A4B"
											}, {
												default: withCtx(() => [createTextVNode("mdi-inbox-multiple-outline")]),
												_: 1
											}), createTextVNode(" " + toDisplayString(unref(sectionTitle)), 1)]), unref(activeTab) === "reviews" ? (openBlock(), createBlock(_component_BaseCard, {
												key: 0,
												class: "pa-8"
											}, {
												default: withCtx(() => [unref(reviewsStatus) === "pending" ? (openBlock(), createBlock(VRow, { key: 0 }, {
													default: withCtx(() => [createVNode(VCol, null, {
														default: withCtx(() => [createVNode(_component_BaseSkeleton, {
															type: "card",
															lines: 3
														})]),
														_: 1
													})]),
													_: 1
												})) : unref(storeReviews).length ? (openBlock(true), createBlock(Fragment, { key: 1 }, renderList(unref(storeReviews), (review, i) => {
													return openBlock(), createBlock("div", {
														key: review.id,
														class: ["sp-row-item", { "sp-row-item--alt": i % 2 === 1 }]
													}, [
														createVNode("div", { class: "sp-row-main" }, [createVNode("span", { class: "text-body-2 font-weight-bold text-ink" }, toDisplayString(review.user?.name ?? "عميل"), 1), createVNode("span", { class: "ms-2 sp-stars" }, [(openBlock(), createBlock(Fragment, null, renderList(5, (s) => {
															return createVNode(VIcon, {
																key: s,
																size: "13",
																icon: s <= (review.rating ?? 0) ? "mdi-star" : "mdi-star-outline",
																style: { "color": "#F7CF74" }
															}, null, 8, ["icon"]);
														}), 64))])]),
														createVNode("div", { class: "sp-row-sub" }, [
															createVNode(VIcon, { size: "15" }, {
																default: withCtx(() => [createTextVNode("mdi-package-variant")]),
																_: 1
															}),
															review.product ? (openBlock(), createBlock(_component_NuxtLink, {
																key: 0,
																to: `/products/${review.product.public_id}`,
																class: "text-body-2 text-ink text-decoration-none"
															}, {
																default: withCtx(() => [createTextVNode(toDisplayString(review.product.name), 1)]),
																_: 2
															}, 1032, ["to"])) : (openBlock(), createBlock("span", {
																key: 1,
																class: "text-body-2 text-slate-500"
															}, "منتج")),
															createVNode("span", { class: "ms-auto text-caption text-slate-500" }, toDisplayString(formatReviewDate(review.created_at)), 1)
														]),
														review.comment ? (openBlock(), createBlock("p", {
															key: 0,
															class: "text-body-2 text-slate-700 mt-2 mb-0"
														}, toDisplayString(review.comment), 1)) : createCommentVNode("", true)
													], 2);
												}), 128)) : (openBlock(), createBlock(_component_BaseEmptyState, {
													key: 2,
													icon: "mdi-star-outline",
													title: "لا توجد تقييمات بعد",
													text: "أتمم شراء منتجًا من المتجر لتظهر تقييمات عملائه هنا."
												}))]),
												_: 1
											})) : unref(activeTab) !== "about" && unref(productsStatus) === "pending" ? (openBlock(), createBlock("div", { key: 1 }, [createVNode(VRow, null, {
												default: withCtx(() => [(openBlock(), createBlock(Fragment, null, renderList(6, (i) => {
													return createVNode(VCol, {
														key: i,
														cols: "12",
														sm: "6",
														lg: "4"
													}, {
														default: withCtx(() => [createVNode(_component_BaseSkeleton, {
															type: "card",
															lines: 3
														})]),
														_: 1
													});
												}), 64))]),
												_: 1
											})])) : unref(activeTab) !== "about" && unref(storeProducts).length === 0 ? (openBlock(), createBlock(_component_BaseEmptyState, {
												key: 2,
												icon: "mdi-package-variant-closed",
												title: unref(isOwner) && unref(activeTab) === "home" ? "أنشئ منتجًا ليظهر للعملاء" : "لا توجد منتجات في هذا القسم بعد",
												text: unref(isOwner) ? "أنشئ منتجًا وانشره (بحالة «نشط») ليظهر للعملاء هنا." : "لم يقم المتجر بعرض منتجات في هذا القسم بعد."
											}, null, 8, ["title", "text"])) : unref(activeTab) !== "about" ? (openBlock(), createBlock(Fragment, { key: 3 }, [createVNode(VRow, { class: "store-products-grid" }, {
												default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(storeProducts), (product, index) => {
													return openBlock(), createBlock(VCol, {
														key: product.public_id,
														cols: "12",
														sm: "6",
														lg: "4",
														class: "pa-3"
													}, {
														default: withCtx(() => [createVNode(_component_ProductCard, { product }, null, 8, ["product"])]),
														_: 2
													}, 1024);
												}), 128))]),
												_: 1
											}), unref(storeProductsMeta) && unref(storeProductsMeta).last_page > 1 ? (openBlock(), createBlock("div", {
												key: 0,
												class: "d-flex justify-center mt-8 mb-4"
											}, [createVNode(VPagination, {
												modelValue: unref(storeProductsPage),
												"onUpdate:modelValue": ($event) => isRef(storeProductsPage) ? storeProductsPage.value = $event : null,
												length: unref(storeProductsMeta).last_page,
												"total-visible": 5,
												color: "accent"
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"length"
											])])) : createCommentVNode("", true)], 64)) : createCommentVNode("", true)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										class: "d-flex flex-column",
										cols: "12",
										lg: "4"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(`<div class="sp-panel" data-v-b9ba9da6${_scopeId}><h3 class="sp-panel-title" data-v-b9ba9da6${_scopeId}>`);
												_push(ssrRenderComponent(VIcon, {
													size: "17",
													color: "#C29A4B"
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(`mdi-store-outline`);
														else return [createTextVNode("mdi-store-outline")];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(` نبذة عن المتجر </h3><p class="sp-about-text" data-v-b9ba9da6${_scopeId}>${ssrInterpolate(unref(store).full_description || unref(store).description || "لا يوجد وصف متاح حاليًا.")}</p></div><div class="sp-panel" data-v-b9ba9da6${_scopeId}><h3 class="sp-panel-title" data-v-b9ba9da6${_scopeId}>`);
												_push(ssrRenderComponent(VIcon, {
													size: "17",
													color: "#C29A4B"
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(`mdi-shield-check-outline`);
														else return [createTextVNode("mdi-shield-check-outline")];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(` موثّق ومعتمد </h3><ul class="sp-credentials" data-v-b9ba9da6${_scopeId}><!--[-->`);
												ssrRenderList(credentials, (item) => {
													_push(`<li data-v-b9ba9da6${_scopeId}>`);
													_push(ssrRenderComponent(VIcon, {
														size: "18",
														color: "#C29A4B"
													}, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(`${ssrInterpolate(item.icon)}`);
															else return [createTextVNode(toDisplayString(item.icon), 1)];
														}),
														_: 2
													}, _parent, _scopeId));
													_push(`<span data-v-b9ba9da6${_scopeId}>${ssrInterpolate(item.text)}</span></li>`);
												});
												_push(`<!--]--></ul></div>`);
												if (unref(socialLinks).length) {
													_push(`<div class="sp-panel" data-v-b9ba9da6${_scopeId}><h3 class="sp-panel-title" data-v-b9ba9da6${_scopeId}>`);
													_push(ssrRenderComponent(VIcon, {
														size: "17",
														color: "#C29A4B"
													}, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(`mdi-share-variant-outline`);
															else return [createTextVNode("mdi-share-variant-outline")];
														}),
														_: 1
													}, _parent, _scopeId));
													_push(` وسائل التواصل </h3><div class="d-flex gap-3" data-v-b9ba9da6${_scopeId}><!--[-->`);
													ssrRenderList(unref(socialLinks), (social) => {
														_push(`<a${ssrRenderAttr("href", social.href)} target="_blank" rel="noopener" class="${ssrRenderClass([`sp-social--${social.key}`, "sp-social"])}"${ssrRenderAttr("title", social.key)} data-v-b9ba9da6${_scopeId}>`);
														_push(ssrRenderComponent(VIcon, { size: "21" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`${ssrInterpolate(social.icon)}`);
																else return [createTextVNode(toDisplayString(social.icon), 1)];
															}),
															_: 2
														}, _parent, _scopeId));
														_push(`</a>`);
													});
													_push(`<!--]--></div></div>`);
												} else _push(`<!---->`);
												_push(`<div class="sp-panel" data-v-b9ba9da6${_scopeId}><h3 class="sp-panel-title" data-v-b9ba9da6${_scopeId}>`);
												_push(ssrRenderComponent(VIcon, {
													size: "17",
													color: "#C29A4B"
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(`mdi-link-variant`);
														else return [createTextVNode("mdi-link-variant")];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(` روابط مهمة </h3><!--[-->`);
												ssrRenderList(unref(linkItems), (link) => {
													_push(`<a href="#" class="sp-link" data-v-b9ba9da6${_scopeId}><span data-v-b9ba9da6${_scopeId}>${ssrInterpolate(link.label)}</span>`);
													_push(ssrRenderComponent(VIcon, { size: "16" }, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(`mdi-chevron-left`);
															else return [createTextVNode("mdi-chevron-left")];
														}),
														_: 2
													}, _parent, _scopeId));
													_push(`</a>`);
												});
												_push(`<!--]--></div>`);
												_push(ssrRenderComponent(_component_NuxtLink, {
													to: "/account/influencer",
													class: "sp-promo-banner",
													target: "_blank"
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) {
															_push(`<div class="sp-promo-banner-bg" style="${ssrRenderStyle(unref(affiliateArtStyle))}" data-v-b9ba9da6${_scopeId}></div><div class="sp-promo-banner-veil" data-v-b9ba9da6${_scopeId}></div><div class="sp-promo-banner-content position-relative" data-v-b9ba9da6${_scopeId}><div data-v-b9ba9da6${_scopeId}><div class="sp-promo-title" data-v-b9ba9da6${_scopeId}>انضم كمسوّق لمتجرنا</div><div class="sp-promo-sub" data-v-b9ba9da6${_scopeId}> رُبح عمولة تصل إلى <strong class="text-accent" data-v-b9ba9da6${_scopeId}>${ssrInterpolate(unref(affiliateCommission))}%</strong> في كل عملية بيع </div><span class="sp-promo-btn" data-v-b9ba9da6${_scopeId}>`);
															_push(ssrRenderComponent(VIcon, { size: "15" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`mdi-link-box`);
																	else return [createTextVNode("mdi-link-box")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(`<span data-v-b9ba9da6${_scopeId}>الحصول على رابط التسويق</span></span></div><div class="sp-promo-coin" data-v-b9ba9da6${_scopeId}>`);
															_push(ssrRenderComponent(VIcon, {
																size: "26",
																color: "#F7CF74"
															}, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`mdi-coins`);
																	else return [createTextVNode("mdi-coins")];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(`</div></div>`);
														} else return [
															createVNode("div", {
																class: "sp-promo-banner-bg",
																style: unref(affiliateArtStyle)
															}, null, 4),
															createVNode("div", { class: "sp-promo-banner-veil" }),
															createVNode("div", { class: "sp-promo-banner-content position-relative" }, [createVNode("div", null, [
																createVNode("div", { class: "sp-promo-title" }, "انضم كمسوّق لمتجرنا"),
																createVNode("div", { class: "sp-promo-sub" }, [
																	createTextVNode(" رُبح عمولة تصل إلى "),
																	createVNode("strong", { class: "text-accent" }, toDisplayString(unref(affiliateCommission)) + "%", 1),
																	createTextVNode(" في كل عملية بيع ")
																]),
																createVNode("span", { class: "sp-promo-btn" }, [createVNode(VIcon, { size: "15" }, {
																	default: withCtx(() => [createTextVNode("mdi-link-box")]),
																	_: 1
																}), createVNode("span", null, "الحصول على رابط التسويق")])
															]), createVNode("div", { class: "sp-promo-coin" }, [createVNode(VIcon, {
																size: "26",
																color: "#F7CF74"
															}, {
																default: withCtx(() => [createTextVNode("mdi-coins")]),
																_: 1
															})])])
														];
													}),
													_: 1
												}, _parent, _scopeId));
											} else return [
												createVNode("div", { class: "sp-panel" }, [createVNode("h3", { class: "sp-panel-title" }, [createVNode(VIcon, {
													size: "17",
													color: "#C29A4B"
												}, {
													default: withCtx(() => [createTextVNode("mdi-store-outline")]),
													_: 1
												}), createTextVNode(" نبذة عن المتجر ")]), createVNode("p", { class: "sp-about-text" }, toDisplayString(unref(store).full_description || unref(store).description || "لا يوجد وصف متاح حاليًا."), 1)]),
												createVNode("div", { class: "sp-panel" }, [createVNode("h3", { class: "sp-panel-title" }, [createVNode(VIcon, {
													size: "17",
													color: "#C29A4B"
												}, {
													default: withCtx(() => [createTextVNode("mdi-shield-check-outline")]),
													_: 1
												}), createTextVNode(" موثّق ومعتمد ")]), createVNode("ul", { class: "sp-credentials" }, [(openBlock(), createBlock(Fragment, null, renderList(credentials, (item) => {
													return createVNode("li", { key: item.text }, [createVNode(VIcon, {
														size: "18",
														color: "#C29A4B"
													}, {
														default: withCtx(() => [createTextVNode(toDisplayString(item.icon), 1)]),
														_: 2
													}, 1024), createVNode("span", null, toDisplayString(item.text), 1)]);
												}), 64))])]),
												unref(socialLinks).length ? (openBlock(), createBlock("div", {
													key: 0,
													class: "sp-panel"
												}, [createVNode("h3", { class: "sp-panel-title" }, [createVNode(VIcon, {
													size: "17",
													color: "#C29A4B"
												}, {
													default: withCtx(() => [createTextVNode("mdi-share-variant-outline")]),
													_: 1
												}), createTextVNode(" وسائل التواصل ")]), createVNode("div", { class: "d-flex gap-3" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(socialLinks), (social) => {
													return openBlock(), createBlock("a", {
														key: social.key,
														href: social.href,
														target: "_blank",
														rel: "noopener",
														class: ["sp-social", `sp-social--${social.key}`],
														title: social.key
													}, [createVNode(VIcon, { size: "21" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(social.icon), 1)]),
														_: 2
													}, 1024)], 10, ["href", "title"]);
												}), 128))])])) : createCommentVNode("", true),
												createVNode("div", { class: "sp-panel" }, [createVNode("h3", { class: "sp-panel-title" }, [createVNode(VIcon, {
													size: "17",
													color: "#C29A4B"
												}, {
													default: withCtx(() => [createTextVNode("mdi-link-variant")]),
													_: 1
												}), createTextVNode(" روابط مهمة ")]), (openBlock(true), createBlock(Fragment, null, renderList(unref(linkItems), (link) => {
													return openBlock(), createBlock("a", {
														key: link.label,
														href: "#",
														class: "sp-link",
														onClick: withModifiers(link.action, ["prevent"])
													}, [createVNode("span", null, toDisplayString(link.label), 1), createVNode(VIcon, { size: "16" }, {
														default: withCtx(() => [createTextVNode("mdi-chevron-left")]),
														_: 1
													})], 8, ["onClick"]);
												}), 128))]),
												createVNode(_component_NuxtLink, {
													to: "/account/influencer",
													class: "sp-promo-banner",
													target: "_blank"
												}, {
													default: withCtx(() => [
														createVNode("div", {
															class: "sp-promo-banner-bg",
															style: unref(affiliateArtStyle)
														}, null, 4),
														createVNode("div", { class: "sp-promo-banner-veil" }),
														createVNode("div", { class: "sp-promo-banner-content position-relative" }, [createVNode("div", null, [
															createVNode("div", { class: "sp-promo-title" }, "انضم كمسوّق لمتجرنا"),
															createVNode("div", { class: "sp-promo-sub" }, [
																createTextVNode(" رُبح عمولة تصل إلى "),
																createVNode("strong", { class: "text-accent" }, toDisplayString(unref(affiliateCommission)) + "%", 1),
																createTextVNode(" في كل عملية بيع ")
															]),
															createVNode("span", { class: "sp-promo-btn" }, [createVNode(VIcon, { size: "15" }, {
																default: withCtx(() => [createTextVNode("mdi-link-box")]),
																_: 1
															}), createVNode("span", null, "الحصول على رابط التسويق")])
														]), createVNode("div", { class: "sp-promo-coin" }, [createVNode(VIcon, {
															size: "26",
															color: "#F7CF74"
														}, {
															default: withCtx(() => [createTextVNode("mdi-coins")]),
															_: 1
														})])])
													]),
													_: 1
												})
											];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(VCol, {
									class: "d-flex flex-column",
									cols: "12",
									lg: "8"
								}, {
									default: withCtx(() => [createVNode("h2", { class: "text-h6 font-weight-bold text-ink d-flex align-center gap-2 mb-4" }, [createVNode(VIcon, {
										size: "22",
										color: "#C29A4B"
									}, {
										default: withCtx(() => [createTextVNode("mdi-inbox-multiple-outline")]),
										_: 1
									}), createTextVNode(" " + toDisplayString(unref(sectionTitle)), 1)]), unref(activeTab) === "reviews" ? (openBlock(), createBlock(_component_BaseCard, {
										key: 0,
										class: "pa-8"
									}, {
										default: withCtx(() => [unref(reviewsStatus) === "pending" ? (openBlock(), createBlock(VRow, { key: 0 }, {
											default: withCtx(() => [createVNode(VCol, null, {
												default: withCtx(() => [createVNode(_component_BaseSkeleton, {
													type: "card",
													lines: 3
												})]),
												_: 1
											})]),
											_: 1
										})) : unref(storeReviews).length ? (openBlock(true), createBlock(Fragment, { key: 1 }, renderList(unref(storeReviews), (review, i) => {
											return openBlock(), createBlock("div", {
												key: review.id,
												class: ["sp-row-item", { "sp-row-item--alt": i % 2 === 1 }]
											}, [
												createVNode("div", { class: "sp-row-main" }, [createVNode("span", { class: "text-body-2 font-weight-bold text-ink" }, toDisplayString(review.user?.name ?? "عميل"), 1), createVNode("span", { class: "ms-2 sp-stars" }, [(openBlock(), createBlock(Fragment, null, renderList(5, (s) => {
													return createVNode(VIcon, {
														key: s,
														size: "13",
														icon: s <= (review.rating ?? 0) ? "mdi-star" : "mdi-star-outline",
														style: { "color": "#F7CF74" }
													}, null, 8, ["icon"]);
												}), 64))])]),
												createVNode("div", { class: "sp-row-sub" }, [
													createVNode(VIcon, { size: "15" }, {
														default: withCtx(() => [createTextVNode("mdi-package-variant")]),
														_: 1
													}),
													review.product ? (openBlock(), createBlock(_component_NuxtLink, {
														key: 0,
														to: `/products/${review.product.public_id}`,
														class: "text-body-2 text-ink text-decoration-none"
													}, {
														default: withCtx(() => [createTextVNode(toDisplayString(review.product.name), 1)]),
														_: 2
													}, 1032, ["to"])) : (openBlock(), createBlock("span", {
														key: 1,
														class: "text-body-2 text-slate-500"
													}, "منتج")),
													createVNode("span", { class: "ms-auto text-caption text-slate-500" }, toDisplayString(formatReviewDate(review.created_at)), 1)
												]),
												review.comment ? (openBlock(), createBlock("p", {
													key: 0,
													class: "text-body-2 text-slate-700 mt-2 mb-0"
												}, toDisplayString(review.comment), 1)) : createCommentVNode("", true)
											], 2);
										}), 128)) : (openBlock(), createBlock(_component_BaseEmptyState, {
											key: 2,
											icon: "mdi-star-outline",
											title: "لا توجد تقييمات بعد",
											text: "أتمم شراء منتجًا من المتجر لتظهر تقييمات عملائه هنا."
										}))]),
										_: 1
									})) : unref(activeTab) !== "about" && unref(productsStatus) === "pending" ? (openBlock(), createBlock("div", { key: 1 }, [createVNode(VRow, null, {
										default: withCtx(() => [(openBlock(), createBlock(Fragment, null, renderList(6, (i) => {
											return createVNode(VCol, {
												key: i,
												cols: "12",
												sm: "6",
												lg: "4"
											}, {
												default: withCtx(() => [createVNode(_component_BaseSkeleton, {
													type: "card",
													lines: 3
												})]),
												_: 1
											});
										}), 64))]),
										_: 1
									})])) : unref(activeTab) !== "about" && unref(storeProducts).length === 0 ? (openBlock(), createBlock(_component_BaseEmptyState, {
										key: 2,
										icon: "mdi-package-variant-closed",
										title: unref(isOwner) && unref(activeTab) === "home" ? "أنشئ منتجًا ليظهر للعملاء" : "لا توجد منتجات في هذا القسم بعد",
										text: unref(isOwner) ? "أنشئ منتجًا وانشره (بحالة «نشط») ليظهر للعملاء هنا." : "لم يقم المتجر بعرض منتجات في هذا القسم بعد."
									}, null, 8, ["title", "text"])) : unref(activeTab) !== "about" ? (openBlock(), createBlock(Fragment, { key: 3 }, [createVNode(VRow, { class: "store-products-grid" }, {
										default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(storeProducts), (product, index) => {
											return openBlock(), createBlock(VCol, {
												key: product.public_id,
												cols: "12",
												sm: "6",
												lg: "4",
												class: "pa-3"
											}, {
												default: withCtx(() => [createVNode(_component_ProductCard, { product }, null, 8, ["product"])]),
												_: 2
											}, 1024);
										}), 128))]),
										_: 1
									}), unref(storeProductsMeta) && unref(storeProductsMeta).last_page > 1 ? (openBlock(), createBlock("div", {
										key: 0,
										class: "d-flex justify-center mt-8 mb-4"
									}, [createVNode(VPagination, {
										modelValue: unref(storeProductsPage),
										"onUpdate:modelValue": ($event) => isRef(storeProductsPage) ? storeProductsPage.value = $event : null,
										length: unref(storeProductsMeta).last_page,
										"total-visible": 5,
										color: "accent"
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"length"
									])])) : createCommentVNode("", true)], 64)) : createCommentVNode("", true)]),
									_: 1
								}), createVNode(VCol, {
									class: "d-flex flex-column",
									cols: "12",
									lg: "4"
								}, {
									default: withCtx(() => [
										createVNode("div", { class: "sp-panel" }, [createVNode("h3", { class: "sp-panel-title" }, [createVNode(VIcon, {
											size: "17",
											color: "#C29A4B"
										}, {
											default: withCtx(() => [createTextVNode("mdi-store-outline")]),
											_: 1
										}), createTextVNode(" نبذة عن المتجر ")]), createVNode("p", { class: "sp-about-text" }, toDisplayString(unref(store).full_description || unref(store).description || "لا يوجد وصف متاح حاليًا."), 1)]),
										createVNode("div", { class: "sp-panel" }, [createVNode("h3", { class: "sp-panel-title" }, [createVNode(VIcon, {
											size: "17",
											color: "#C29A4B"
										}, {
											default: withCtx(() => [createTextVNode("mdi-shield-check-outline")]),
											_: 1
										}), createTextVNode(" موثّق ومعتمد ")]), createVNode("ul", { class: "sp-credentials" }, [(openBlock(), createBlock(Fragment, null, renderList(credentials, (item) => {
											return createVNode("li", { key: item.text }, [createVNode(VIcon, {
												size: "18",
												color: "#C29A4B"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(item.icon), 1)]),
												_: 2
											}, 1024), createVNode("span", null, toDisplayString(item.text), 1)]);
										}), 64))])]),
										unref(socialLinks).length ? (openBlock(), createBlock("div", {
											key: 0,
											class: "sp-panel"
										}, [createVNode("h3", { class: "sp-panel-title" }, [createVNode(VIcon, {
											size: "17",
											color: "#C29A4B"
										}, {
											default: withCtx(() => [createTextVNode("mdi-share-variant-outline")]),
											_: 1
										}), createTextVNode(" وسائل التواصل ")]), createVNode("div", { class: "d-flex gap-3" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(socialLinks), (social) => {
											return openBlock(), createBlock("a", {
												key: social.key,
												href: social.href,
												target: "_blank",
												rel: "noopener",
												class: ["sp-social", `sp-social--${social.key}`],
												title: social.key
											}, [createVNode(VIcon, { size: "21" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(social.icon), 1)]),
												_: 2
											}, 1024)], 10, ["href", "title"]);
										}), 128))])])) : createCommentVNode("", true),
										createVNode("div", { class: "sp-panel" }, [createVNode("h3", { class: "sp-panel-title" }, [createVNode(VIcon, {
											size: "17",
											color: "#C29A4B"
										}, {
											default: withCtx(() => [createTextVNode("mdi-link-variant")]),
											_: 1
										}), createTextVNode(" روابط مهمة ")]), (openBlock(true), createBlock(Fragment, null, renderList(unref(linkItems), (link) => {
											return openBlock(), createBlock("a", {
												key: link.label,
												href: "#",
												class: "sp-link",
												onClick: withModifiers(link.action, ["prevent"])
											}, [createVNode("span", null, toDisplayString(link.label), 1), createVNode(VIcon, { size: "16" }, {
												default: withCtx(() => [createTextVNode("mdi-chevron-left")]),
												_: 1
											})], 8, ["onClick"]);
										}), 128))]),
										createVNode(_component_NuxtLink, {
											to: "/account/influencer",
											class: "sp-promo-banner",
											target: "_blank"
										}, {
											default: withCtx(() => [
												createVNode("div", {
													class: "sp-promo-banner-bg",
													style: unref(affiliateArtStyle)
												}, null, 4),
												createVNode("div", { class: "sp-promo-banner-veil" }),
												createVNode("div", { class: "sp-promo-banner-content position-relative" }, [createVNode("div", null, [
													createVNode("div", { class: "sp-promo-title" }, "انضم كمسوّق لمتجرنا"),
													createVNode("div", { class: "sp-promo-sub" }, [
														createTextVNode(" رُبح عمولة تصل إلى "),
														createVNode("strong", { class: "text-accent" }, toDisplayString(unref(affiliateCommission)) + "%", 1),
														createTextVNode(" في كل عملية بيع ")
													]),
													createVNode("span", { class: "sp-promo-btn" }, [createVNode(VIcon, { size: "15" }, {
														default: withCtx(() => [createTextVNode("mdi-link-box")]),
														_: 1
													}), createVNode("span", null, "الحصول على رابط التسويق")])
												]), createVNode("div", { class: "sp-promo-coin" }, [createVNode(VIcon, {
													size: "26",
													color: "#F7CF74"
												}, {
													default: withCtx(() => [createTextVNode("mdi-coins")]),
													_: 1
												})])])
											]),
											_: 1
										})
									]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(VRow, null, {
							default: withCtx(() => [createVNode(VCol, {
								class: "d-flex flex-column",
								cols: "12",
								lg: "8"
							}, {
								default: withCtx(() => [createVNode("h2", { class: "text-h6 font-weight-bold text-ink d-flex align-center gap-2 mb-4" }, [createVNode(VIcon, {
									size: "22",
									color: "#C29A4B"
								}, {
									default: withCtx(() => [createTextVNode("mdi-inbox-multiple-outline")]),
									_: 1
								}), createTextVNode(" " + toDisplayString(unref(sectionTitle)), 1)]), unref(activeTab) === "reviews" ? (openBlock(), createBlock(_component_BaseCard, {
									key: 0,
									class: "pa-8"
								}, {
									default: withCtx(() => [unref(reviewsStatus) === "pending" ? (openBlock(), createBlock(VRow, { key: 0 }, {
										default: withCtx(() => [createVNode(VCol, null, {
											default: withCtx(() => [createVNode(_component_BaseSkeleton, {
												type: "card",
												lines: 3
											})]),
											_: 1
										})]),
										_: 1
									})) : unref(storeReviews).length ? (openBlock(true), createBlock(Fragment, { key: 1 }, renderList(unref(storeReviews), (review, i) => {
										return openBlock(), createBlock("div", {
											key: review.id,
											class: ["sp-row-item", { "sp-row-item--alt": i % 2 === 1 }]
										}, [
											createVNode("div", { class: "sp-row-main" }, [createVNode("span", { class: "text-body-2 font-weight-bold text-ink" }, toDisplayString(review.user?.name ?? "عميل"), 1), createVNode("span", { class: "ms-2 sp-stars" }, [(openBlock(), createBlock(Fragment, null, renderList(5, (s) => {
												return createVNode(VIcon, {
													key: s,
													size: "13",
													icon: s <= (review.rating ?? 0) ? "mdi-star" : "mdi-star-outline",
													style: { "color": "#F7CF74" }
												}, null, 8, ["icon"]);
											}), 64))])]),
											createVNode("div", { class: "sp-row-sub" }, [
												createVNode(VIcon, { size: "15" }, {
													default: withCtx(() => [createTextVNode("mdi-package-variant")]),
													_: 1
												}),
												review.product ? (openBlock(), createBlock(_component_NuxtLink, {
													key: 0,
													to: `/products/${review.product.public_id}`,
													class: "text-body-2 text-ink text-decoration-none"
												}, {
													default: withCtx(() => [createTextVNode(toDisplayString(review.product.name), 1)]),
													_: 2
												}, 1032, ["to"])) : (openBlock(), createBlock("span", {
													key: 1,
													class: "text-body-2 text-slate-500"
												}, "منتج")),
												createVNode("span", { class: "ms-auto text-caption text-slate-500" }, toDisplayString(formatReviewDate(review.created_at)), 1)
											]),
											review.comment ? (openBlock(), createBlock("p", {
												key: 0,
												class: "text-body-2 text-slate-700 mt-2 mb-0"
											}, toDisplayString(review.comment), 1)) : createCommentVNode("", true)
										], 2);
									}), 128)) : (openBlock(), createBlock(_component_BaseEmptyState, {
										key: 2,
										icon: "mdi-star-outline",
										title: "لا توجد تقييمات بعد",
										text: "أتمم شراء منتجًا من المتجر لتظهر تقييمات عملائه هنا."
									}))]),
									_: 1
								})) : unref(activeTab) !== "about" && unref(productsStatus) === "pending" ? (openBlock(), createBlock("div", { key: 1 }, [createVNode(VRow, null, {
									default: withCtx(() => [(openBlock(), createBlock(Fragment, null, renderList(6, (i) => {
										return createVNode(VCol, {
											key: i,
											cols: "12",
											sm: "6",
											lg: "4"
										}, {
											default: withCtx(() => [createVNode(_component_BaseSkeleton, {
												type: "card",
												lines: 3
											})]),
											_: 1
										});
									}), 64))]),
									_: 1
								})])) : unref(activeTab) !== "about" && unref(storeProducts).length === 0 ? (openBlock(), createBlock(_component_BaseEmptyState, {
									key: 2,
									icon: "mdi-package-variant-closed",
									title: unref(isOwner) && unref(activeTab) === "home" ? "أنشئ منتجًا ليظهر للعملاء" : "لا توجد منتجات في هذا القسم بعد",
									text: unref(isOwner) ? "أنشئ منتجًا وانشره (بحالة «نشط») ليظهر للعملاء هنا." : "لم يقم المتجر بعرض منتجات في هذا القسم بعد."
								}, null, 8, ["title", "text"])) : unref(activeTab) !== "about" ? (openBlock(), createBlock(Fragment, { key: 3 }, [createVNode(VRow, { class: "store-products-grid" }, {
									default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(storeProducts), (product, index) => {
										return openBlock(), createBlock(VCol, {
											key: product.public_id,
											cols: "12",
											sm: "6",
											lg: "4",
											class: "pa-3"
										}, {
											default: withCtx(() => [createVNode(_component_ProductCard, { product }, null, 8, ["product"])]),
											_: 2
										}, 1024);
									}), 128))]),
									_: 1
								}), unref(storeProductsMeta) && unref(storeProductsMeta).last_page > 1 ? (openBlock(), createBlock("div", {
									key: 0,
									class: "d-flex justify-center mt-8 mb-4"
								}, [createVNode(VPagination, {
									modelValue: unref(storeProductsPage),
									"onUpdate:modelValue": ($event) => isRef(storeProductsPage) ? storeProductsPage.value = $event : null,
									length: unref(storeProductsMeta).last_page,
									"total-visible": 5,
									color: "accent"
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"length"
								])])) : createCommentVNode("", true)], 64)) : createCommentVNode("", true)]),
								_: 1
							}), createVNode(VCol, {
								class: "d-flex flex-column",
								cols: "12",
								lg: "4"
							}, {
								default: withCtx(() => [
									createVNode("div", { class: "sp-panel" }, [createVNode("h3", { class: "sp-panel-title" }, [createVNode(VIcon, {
										size: "17",
										color: "#C29A4B"
									}, {
										default: withCtx(() => [createTextVNode("mdi-store-outline")]),
										_: 1
									}), createTextVNode(" نبذة عن المتجر ")]), createVNode("p", { class: "sp-about-text" }, toDisplayString(unref(store).full_description || unref(store).description || "لا يوجد وصف متاح حاليًا."), 1)]),
									createVNode("div", { class: "sp-panel" }, [createVNode("h3", { class: "sp-panel-title" }, [createVNode(VIcon, {
										size: "17",
										color: "#C29A4B"
									}, {
										default: withCtx(() => [createTextVNode("mdi-shield-check-outline")]),
										_: 1
									}), createTextVNode(" موثّق ومعتمد ")]), createVNode("ul", { class: "sp-credentials" }, [(openBlock(), createBlock(Fragment, null, renderList(credentials, (item) => {
										return createVNode("li", { key: item.text }, [createVNode(VIcon, {
											size: "18",
											color: "#C29A4B"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(item.icon), 1)]),
											_: 2
										}, 1024), createVNode("span", null, toDisplayString(item.text), 1)]);
									}), 64))])]),
									unref(socialLinks).length ? (openBlock(), createBlock("div", {
										key: 0,
										class: "sp-panel"
									}, [createVNode("h3", { class: "sp-panel-title" }, [createVNode(VIcon, {
										size: "17",
										color: "#C29A4B"
									}, {
										default: withCtx(() => [createTextVNode("mdi-share-variant-outline")]),
										_: 1
									}), createTextVNode(" وسائل التواصل ")]), createVNode("div", { class: "d-flex gap-3" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(socialLinks), (social) => {
										return openBlock(), createBlock("a", {
											key: social.key,
											href: social.href,
											target: "_blank",
											rel: "noopener",
											class: ["sp-social", `sp-social--${social.key}`],
											title: social.key
										}, [createVNode(VIcon, { size: "21" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(social.icon), 1)]),
											_: 2
										}, 1024)], 10, ["href", "title"]);
									}), 128))])])) : createCommentVNode("", true),
									createVNode("div", { class: "sp-panel" }, [createVNode("h3", { class: "sp-panel-title" }, [createVNode(VIcon, {
										size: "17",
										color: "#C29A4B"
									}, {
										default: withCtx(() => [createTextVNode("mdi-link-variant")]),
										_: 1
									}), createTextVNode(" روابط مهمة ")]), (openBlock(true), createBlock(Fragment, null, renderList(unref(linkItems), (link) => {
										return openBlock(), createBlock("a", {
											key: link.label,
											href: "#",
											class: "sp-link",
											onClick: withModifiers(link.action, ["prevent"])
										}, [createVNode("span", null, toDisplayString(link.label), 1), createVNode(VIcon, { size: "16" }, {
											default: withCtx(() => [createTextVNode("mdi-chevron-left")]),
											_: 1
										})], 8, ["onClick"]);
									}), 128))]),
									createVNode(_component_NuxtLink, {
										to: "/account/influencer",
										class: "sp-promo-banner",
										target: "_blank"
									}, {
										default: withCtx(() => [
											createVNode("div", {
												class: "sp-promo-banner-bg",
												style: unref(affiliateArtStyle)
											}, null, 4),
											createVNode("div", { class: "sp-promo-banner-veil" }),
											createVNode("div", { class: "sp-promo-banner-content position-relative" }, [createVNode("div", null, [
												createVNode("div", { class: "sp-promo-title" }, "انضم كمسوّق لمتجرنا"),
												createVNode("div", { class: "sp-promo-sub" }, [
													createTextVNode(" رُبح عمولة تصل إلى "),
													createVNode("strong", { class: "text-accent" }, toDisplayString(unref(affiliateCommission)) + "%", 1),
													createTextVNode(" في كل عملية بيع ")
												]),
												createVNode("span", { class: "sp-promo-btn" }, [createVNode(VIcon, { size: "15" }, {
													default: withCtx(() => [createTextVNode("mdi-link-box")]),
													_: 1
												}), createVNode("span", null, "الحصول على رابط التسويق")])
											]), createVNode("div", { class: "sp-promo-coin" }, [createVNode(VIcon, {
												size: "26",
												color: "#F7CF74"
											}, {
												default: withCtx(() => [createTextVNode("mdi-coins")]),
												_: 1
											})])])
										]),
										_: 1
									})
								]),
								_: 1
							})]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(`<section class="sp-gift-banner" data-v-b9ba9da6><div class="sp-gift-banner-bg" style="${ssrRenderStyle({ backgroundImage: `url(${unref(giftBanner)})` })}" data-v-b9ba9da6></div><div class="sp-gift-banner-veil" data-v-b9ba9da6></div>`);
				_push(ssrRenderComponent(VContainer, {
					"max-width": "var(--shk-container-max-width)",
					class: "position-relative"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<div class="sp-gift-banner-inner" data-v-b9ba9da6${_scopeId}><div class="sp-gift-text" data-v-b9ba9da6${_scopeId}><h3 class="sp-gift-title" data-v-b9ba9da6${_scopeId}>${ssrInterpolate(unref(giftBannerTitle))}</h3><p class="sp-gift-sub" data-v-b9ba9da6${_scopeId}>${ssrInterpolate(unref(giftBannerSubtitle))}</p></div>`);
							_push(ssrRenderComponent(VIcon, {
								size: "44",
								color: "#F7CF74",
								class: "sp-gift-icon"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(`mdi-gift-outline`);
									else return [createTextVNode("mdi-gift-outline")];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(`</div>`);
						} else return [createVNode("div", { class: "sp-gift-banner-inner" }, [createVNode("div", { class: "sp-gift-text" }, [createVNode("h3", { class: "sp-gift-title" }, toDisplayString(unref(giftBannerTitle)), 1), createVNode("p", { class: "sp-gift-sub" }, toDisplayString(unref(giftBannerSubtitle)), 1)]), createVNode(VIcon, {
							size: "44",
							color: "#F7CF74",
							class: "sp-gift-icon"
						}, {
							default: withCtx(() => [createTextVNode("mdi-gift-outline")]),
							_: 1
						})])];
					}),
					_: 1
				}, _parent));
				_push(`</section></div>`);
			}
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/stores/[slug].vue
var _sfc_setup = _slug__vue_vue_type_script_setup_true_lang_default.setup;
_slug__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/stores/[slug].vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _slug__default = /*#__PURE__*/ _plugin_vue_export_helper_default(_slug__vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-b9ba9da6"]]);

export { _slug__default as default };
//# sourceMappingURL=_slug_-DQtg0xps.mjs.map
