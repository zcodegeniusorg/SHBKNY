import { a as useRoute, aG as useAsyncData, n as navigateTo, A as useRuntimeConfig, aF as useSeoMeta$1, u as useHead$1 } from '../virtual/entry.mjs';
import { a as api, c as canonicalRedirectFrom, m as mapFetchError } from './http-CY3k4che.mjs';
import { V as VDivider } from './VDivider-BADHi5Jd.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VContainer } from './VContainer-CY_RKhVu.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { V as VImg } from './VBadge-D78xtx_J.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { V as VAvatar } from './VAvatar-BATixjWT.mjs';
import { c as absoluteUrl, h as ldInfluencerProfile, b as ldBreadcrumb } from './seo-BCZKG3QB.mjs';
import { u as useAssetUrl } from './useAssetUrl-DW7v3Q9x.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { V as VChip } from './VChip-8qkSIbgE.mjs';
import { B as BaseErrorState_default } from './BaseErrorState-JZSLSdsi.mjs';
import { f as formatNumber } from './numbers-AL1AitRH.mjs';
import { U as USERNAME_PATTERN, I as INFLUENCER_NICHE_LABEL } from './influencers-CzrOWd_l.mjs';
import { V as VBreadcrumbs, a as VBreadcrumbsItem } from './VBreadcrumbs-CNHpV8Q-.mjs';
import { defineComponent, computed, withAsyncContext, mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, createCommentVNode, Fragment, renderList, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderStyle } from 'vue/server-renderer';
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
import './intersect-CAzPcS77.mjs';
import './ripple-CvOu6p4v.mjs';
import './reveal-CFjm-CMq.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './VCard-DcnrgeKe.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './transitions-B-gL5Oud.mjs';
import './BaseEmptyState-BMK3Vgsh.mjs';
import './BaseButton-D2kebudy.mjs';

//#region app/pages/[username].vue?vue&type=script&setup=true&lang.ts
var _username__vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "[username]",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const route = useRoute();
		const username = computed(() => String(route.params.username ?? ""));
		/**
		* صفحة `/{@username}` على جذر النطاق [63/13].
		*
		* ⚠️ مسار ديناميكي على الجذر: Nuxt يفاضل المسارات الساكنة أولاً، لكن أي
		* مسار ساكن مفقود — أو خطأ مطبعي في الرابط — يسقط إلى هنا. لذلك نرفض أي
		* معامل لا يطابق `USERNAME_PATTERN` **قبل** الطلب، وإلا صار `/checkuot` أو
		* `/favicon` صفحةَ مشهور.
		*
		* والأهم: أسماء مثل `login`/`cart` مطابقة للنمط، ففحص النمط وحده لا يكفي.
		* المصدر الوحيد الموثوق هو ردّ الخادم (المحجوز في
		* `config/influencers.php::reserved_usernames` ← `UsernameService::assertAvailable`)،
		* ولذلك الصفحة لا تحجز محلياً ولا تفترض: 404 حقيقي أو لا شيء.
		*/
		const isPlausibleUsername = computed(() => USERNAME_PATTERN.test(username.value));
		const { data, status, error } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData(() => `influencer-${username.value}`, async () => {
			if (!isPlausibleUsername.value) return null;
			return (await api(`/api/v1/influencers/${username.value}`)).data;
		}, { lazy: true })), __temp = await __temp, __restore(), __temp);
		const profile = computed(() => data.value ?? null);
		const redirectTarget = computed(() => error.value ? canonicalRedirectFrom(error.value) : null);
		if (redirectTarget.value) {
			const target = redirectTarget.value;
			const to = target.startsWith("/api/") ? target.split("/").pop() : target;
			[__temp, __restore] = withAsyncContext(() => navigateTo(`/${to}`, {
				redirectCode: 301,
				replace: true
			})), await __temp, __restore();
		}
		const errorMessage = computed(() => {
			if (!isPlausibleUsername.value) return "هذا الرابط ليس رابط ملف مشهور.";
			const mapped = mapFetchError(error.value);
			return mapped.status === 404 ? "لا يوجد ملف عام بهذا الاسم." : mapped.message || "تعذّر تحميل الملف.";
		});
		const siteUrl = useRuntimeConfig().public.siteUrl;
		const assetUrl = useAssetUrl();
		const coverSrc = computed(() => assetUrl(profile.value?.cover) || "/images/placeholders/store-cover.svg");
		const avatarSrc = computed(() => assetUrl(profile.value?.avatar) || "");
		const nicheLabel = computed(() => INFLUENCER_NICHE_LABEL[profile.value?.niche ?? ""] ?? "");
		const socialEntries = computed(() => Object.entries(profile.value?.social_links ?? {}));
		const hasSocialLinks = computed(() => socialEntries.value.length > 0);
		const PLATFORM_ICONS = {
			instagram: "mdi-instagram",
			tiktok: "mdi-music-note",
			youtube: "mdi-youtube",
			twitter: "mdi-twitter",
			x: "mdi-twitter",
			snapchat: "mdi-snapchat",
			facebook: "mdi-facebook"
		};
		const PLATFORM_LABELS = {
			instagram: "إنستغرام",
			tiktok: "تيك توك",
			youtube: "يوتيوب",
			twitter: "إكس",
			x: "إكس",
			snapchat: "سناب شات",
			facebook: "فيسبوك"
		};
		function platformIcon(platform) {
			return PLATFORM_ICONS[platform] ?? "mdi-link-variant";
		}
		function platformLabel(platform) {
			if (!platform) return "—";
			return PLATFORM_LABELS[platform] ?? platform;
		}
		const countryLabel = computed(() => {
			const code = profile.value?.country_code;
			if (!code) return "—";
			try {
				return new Intl.DisplayNames(["ar"], { type: "region" }).of(code) ?? code;
			} catch {
				return code;
			}
		});
		const joinedLabel = computed(() => {
			const iso = profile.value?.joined_at;
			if (!iso) return "—";
			try {
				return new Intl.DateTimeFormat("ar", {
					year: "numeric",
					month: "long"
				}).format(new Date(iso));
			} catch {
				return "—";
			}
		});
		function formatCount(value) {
			return formatNumber(value ?? 0);
		}
		function formatRate(value) {
			if (!value) return "—";
			return `${formatNumber(value, { maximumFractionDigits: 1 })}٪`;
		}
		async function share() {
			const url = absoluteUrl(`/${username.value}`, siteUrl);
			await (void 0).clipboard?.writeText(url);
		}
		useSeoMeta$1({
			title: () => profile.value ? `${profile.value.display_name} (@${profile.value.username}) | SHBKNY` : "ملف مشهور | SHBKNY",
			description: () => profile.value?.bio || `ملف المشهور ${profile.value?.display_name ?? ""} على شبكني.`,
			ogTitle: () => profile.value?.display_name,
			ogDescription: () => profile.value?.bio || "",
			ogType: "profile",
			ogUrl: () => absoluteUrl(`/${username.value}`, siteUrl),
			ogImage: () => profile.value?.avatar || void 0,
			ogImageAlt: () => profile.value?.display_name,
			twitterCard: "summary_large_image"
		});
		useHead$1({
			link: () => [{
				rel: "canonical",
				href: absoluteUrl(`/${username.value}`, siteUrl)
			}],
			script: () => profile.value ? [{
				type: "application/ld+json",
				innerHTML: JSON.stringify(ldInfluencerProfile(profile.value, siteUrl)),
				key: "ld-influencer"
			}, {
				type: "application/ld+json",
				innerHTML: JSON.stringify(ldBreadcrumb([
					{
						name: "الرئيسية",
						path: "/"
					},
					{
						name: "المشاهير",
						path: "/influencers"
					},
					{
						name: profile.value.display_name,
						path: `/${profile.value.username}`
					}
				], siteUrl)),
				key: "ld-influencer-breadcrumb"
			}] : []
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseCard = BaseCard_default;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "shk-page" }, _attrs))} data-v-0d5f828a>`);
			if (unref(status) === "pending") _push(ssrRenderComponent(VContainer, {
				"max-width": "var(--shk-container-max-width)",
				class: "py-8"
			}, {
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
			else if (unref(error) || !unref(profile)) _push(ssrRenderComponent(_component_BaseErrorState, {
				title: "الملف غير متاح",
				description: unref(errorMessage),
				class: "my-12"
			}, null, _parent));
			else {
				_push(`<!--[-->`);
				_push(ssrRenderComponent(VContainer, {
					"max-width": "var(--shk-container-max-width)",
					class: "mt-2"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(VBreadcrumbs, { class: "px-0 pt-2 pb-4" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VBreadcrumbsItem, { to: "/" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`الرئيسية`);
											else return [createTextVNode("الرئيسية")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VBreadcrumbsItem, { to: "/influencers" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`المشاهير`);
											else return [createTextVNode("المشاهير")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VBreadcrumbsItem, { class: "font-weight-semibold" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(unref(profile).display_name)}`);
											else return [createTextVNode(toDisplayString(unref(profile).display_name), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [
									createVNode(VBreadcrumbsItem, { to: "/" }, {
										default: withCtx(() => [createTextVNode("الرئيسية")]),
										_: 1
									}),
									createVNode(VBreadcrumbsItem, { to: "/influencers" }, {
										default: withCtx(() => [createTextVNode("المشاهير")]),
										_: 1
									}),
									createVNode(VBreadcrumbsItem, { class: "font-weight-semibold" }, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(profile).display_name), 1)]),
										_: 1
									})
								];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(VBreadcrumbs, { class: "px-0 pt-2 pb-4" }, {
							default: withCtx(() => [
								createVNode(VBreadcrumbsItem, { to: "/" }, {
									default: withCtx(() => [createTextVNode("الرئيسية")]),
									_: 1
								}),
								createVNode(VBreadcrumbsItem, { to: "/influencers" }, {
									default: withCtx(() => [createTextVNode("المشاهير")]),
									_: 1
								}),
								createVNode(VBreadcrumbsItem, { class: "font-weight-semibold" }, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(profile).display_name), 1)]),
									_: 1
								})
							]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(`<section class="profile-hero position-relative overflow-hidden" data-v-0d5f828a><div class="profile-cover-bg" data-v-0d5f828a>`);
				if (unref(coverSrc)) _push(ssrRenderComponent(VImg, {
					src: unref(coverSrc),
					cover: "",
					height: "200",
					class: "w-100"
				}, null, _parent));
				else _push(`<div class="profile-cover-placeholder" data-v-0d5f828a></div>`);
				_push(`</div>`);
				_push(ssrRenderComponent(VContainer, {
					"max-width": "var(--shk-container-max-width)",
					class: "position-relative",
					"data-aos": "fade-up",
					"data-aos-duration": "800"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(VRow, {
							align: "end",
							class: "pt-4"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										sm: "auto",
										class: "text-center text-sm-right mb-4 mb-sm-0 d-flex justify-center justify-sm-start"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(VAvatar, {
												size: "112",
												class: "profile-avatar elevation-6 bg-surface"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														if (unref(avatarSrc)) _push(ssrRenderComponent(VImg, {
															src: unref(avatarSrc),
															alt: unref(profile).display_name
														}, null, _parent, _scopeId));
														else _push(ssrRenderComponent(VIcon, {
															size: "56",
															class: "text-slate-600"
														}, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`mdi-account-circle-outline`);
																else return [createTextVNode("mdi-account-circle-outline")];
															}),
															_: 1
														}, _parent, _scopeId));
													} else return [unref(avatarSrc) ? (openBlock(), createBlock(VImg, {
														key: 0,
														src: unref(avatarSrc),
														alt: unref(profile).display_name
													}, null, 8, ["src", "alt"])) : (openBlock(), createBlock(VIcon, {
														key: 1,
														size: "56",
														class: "text-slate-600"
													}, {
														default: withCtx(() => [createTextVNode("mdi-account-circle-outline")]),
														_: 1
													}))];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(VAvatar, {
												size: "112",
												class: "profile-avatar elevation-6 bg-surface"
											}, {
												default: withCtx(() => [unref(avatarSrc) ? (openBlock(), createBlock(VImg, {
													key: 0,
													src: unref(avatarSrc),
													alt: unref(profile).display_name
												}, null, 8, ["src", "alt"])) : (openBlock(), createBlock(VIcon, {
													key: 1,
													size: "56",
													class: "text-slate-600"
												}, {
													default: withCtx(() => [createTextVNode("mdi-account-circle-outline")]),
													_: 1
												}))]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										sm: "",
										class: "pb-2 text-center text-sm-right"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(`<h1 class="text-h4 font-weight-bold text-ink mb-1 d-flex align-center justify-center justify-sm-start" data-v-0d5f828a${_scopeId}>${ssrInterpolate(unref(profile).display_name)} `);
												if (unref(profile).is_verified) _push(ssrRenderComponent(VIcon, {
													icon: "mdi-check-decagram",
													size: "24",
													color: "info",
													class: "ms-2",
													title: "مشهور موثّق"
												}, null, _parent, _scopeId));
												else _push(`<!---->`);
												_push(`</h1><div class="text-body-2 text-slate-600 mb-2" data-v-0d5f828a${_scopeId}><span dir="ltr" data-v-0d5f828a${_scopeId}>@${ssrInterpolate(unref(profile).username)}</span>`);
												if (unref(profile).niche) _push(`<!--[--><span class="mx-2" data-v-0d5f828a${_scopeId}>•</span><span data-v-0d5f828a${_scopeId}>${ssrInterpolate(unref(nicheLabel))}</span><!--]-->`);
												else _push(`<!---->`);
												_push(`</div><div class="d-flex flex-wrap align-center justify-center justify-sm-start ga-2" data-v-0d5f828a${_scopeId}><!--[-->`);
												ssrRenderList(unref(profile).categories ?? [], (category) => {
													_push(ssrRenderComponent(VChip, {
														key: category.slug,
														size: "small",
														variant: "tonal"
													}, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(`${ssrInterpolate(category.name)}`);
															else return [createTextVNode(toDisplayString(category.name), 1)];
														}),
														_: 2
													}, _parent, _scopeId));
												});
												_push(`<!--]--></div>`);
											} else return [
												createVNode("h1", { class: "text-h4 font-weight-bold text-ink mb-1 d-flex align-center justify-center justify-sm-start" }, [createTextVNode(toDisplayString(unref(profile).display_name) + " ", 1), unref(profile).is_verified ? (openBlock(), createBlock(VIcon, {
													key: 0,
													icon: "mdi-check-decagram",
													size: "24",
													color: "info",
													class: "ms-2",
													title: "مشهور موثّق"
												})) : createCommentVNode("", true)]),
												createVNode("div", { class: "text-body-2 text-slate-600 mb-2" }, [createVNode("span", { dir: "ltr" }, "@" + toDisplayString(unref(profile).username), 1), unref(profile).niche ? (openBlock(), createBlock(Fragment, { key: 0 }, [createVNode("span", { class: "mx-2" }, "•"), createVNode("span", null, toDisplayString(unref(nicheLabel)), 1)], 64)) : createCommentVNode("", true)]),
												createVNode("div", { class: "d-flex flex-wrap align-center justify-center justify-sm-start ga-2" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(profile).categories ?? [], (category) => {
													return openBlock(), createBlock(VChip, {
														key: category.slug,
														size: "small",
														variant: "tonal"
													}, {
														default: withCtx(() => [createTextVNode(toDisplayString(category.name), 1)]),
														_: 2
													}, 1024);
												}), 128))])
											];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										sm: "auto",
										class: "d-flex align-center justify-center justify-sm-end ga-2 pb-3"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												if (unref(profile).can_edit) _push(ssrRenderComponent(VBtn, {
													to: "/account/influencer",
													variant: "tonal",
													"prepend-icon": "mdi-pencil-outline"
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(` تعديل ملفي `);
														else return [createTextVNode(" تعديل ملفي ")];
													}),
													_: 1
												}, _parent, _scopeId));
												else _push(`<!---->`);
												_push(ssrRenderComponent(VBtn, {
													variant: "tonal",
													"prepend-icon": "mdi-share-variant-outline",
													onClick: share
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(`مشاركة`);
														else return [createTextVNode("مشاركة")];
													}),
													_: 1
												}, _parent, _scopeId));
											} else return [unref(profile).can_edit ? (openBlock(), createBlock(VBtn, {
												key: 0,
												to: "/account/influencer",
												variant: "tonal",
												"prepend-icon": "mdi-pencil-outline"
											}, {
												default: withCtx(() => [createTextVNode(" تعديل ملفي ")]),
												_: 1
											})) : createCommentVNode("", true), createVNode(VBtn, {
												variant: "tonal",
												"prepend-icon": "mdi-share-variant-outline",
												onClick: share
											}, {
												default: withCtx(() => [createTextVNode("مشاركة")]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [
									createVNode(VCol, {
										cols: "12",
										sm: "auto",
										class: "text-center text-sm-right mb-4 mb-sm-0 d-flex justify-center justify-sm-start"
									}, {
										default: withCtx(() => [createVNode(VAvatar, {
											size: "112",
											class: "profile-avatar elevation-6 bg-surface"
										}, {
											default: withCtx(() => [unref(avatarSrc) ? (openBlock(), createBlock(VImg, {
												key: 0,
												src: unref(avatarSrc),
												alt: unref(profile).display_name
											}, null, 8, ["src", "alt"])) : (openBlock(), createBlock(VIcon, {
												key: 1,
												size: "56",
												class: "text-slate-600"
											}, {
												default: withCtx(() => [createTextVNode("mdi-account-circle-outline")]),
												_: 1
											}))]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										sm: "",
										class: "pb-2 text-center text-sm-right"
									}, {
										default: withCtx(() => [
											createVNode("h1", { class: "text-h4 font-weight-bold text-ink mb-1 d-flex align-center justify-center justify-sm-start" }, [createTextVNode(toDisplayString(unref(profile).display_name) + " ", 1), unref(profile).is_verified ? (openBlock(), createBlock(VIcon, {
												key: 0,
												icon: "mdi-check-decagram",
												size: "24",
												color: "info",
												class: "ms-2",
												title: "مشهور موثّق"
											})) : createCommentVNode("", true)]),
											createVNode("div", { class: "text-body-2 text-slate-600 mb-2" }, [createVNode("span", { dir: "ltr" }, "@" + toDisplayString(unref(profile).username), 1), unref(profile).niche ? (openBlock(), createBlock(Fragment, { key: 0 }, [createVNode("span", { class: "mx-2" }, "•"), createVNode("span", null, toDisplayString(unref(nicheLabel)), 1)], 64)) : createCommentVNode("", true)]),
											createVNode("div", { class: "d-flex flex-wrap align-center justify-center justify-sm-start ga-2" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(profile).categories ?? [], (category) => {
												return openBlock(), createBlock(VChip, {
													key: category.slug,
													size: "small",
													variant: "tonal"
												}, {
													default: withCtx(() => [createTextVNode(toDisplayString(category.name), 1)]),
													_: 2
												}, 1024);
											}), 128))])
										]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										sm: "auto",
										class: "d-flex align-center justify-center justify-sm-end ga-2 pb-3"
									}, {
										default: withCtx(() => [unref(profile).can_edit ? (openBlock(), createBlock(VBtn, {
											key: 0,
											to: "/account/influencer",
											variant: "tonal",
											"prepend-icon": "mdi-pencil-outline"
										}, {
											default: withCtx(() => [createTextVNode(" تعديل ملفي ")]),
											_: 1
										})) : createCommentVNode("", true), createVNode(VBtn, {
											variant: "tonal",
											"prepend-icon": "mdi-share-variant-outline",
											onClick: share
										}, {
											default: withCtx(() => [createTextVNode("مشاركة")]),
											_: 1
										})]),
										_: 1
									})
								];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(VRow, {
							align: "end",
							class: "pt-4"
						}, {
							default: withCtx(() => [
								createVNode(VCol, {
									cols: "12",
									sm: "auto",
									class: "text-center text-sm-right mb-4 mb-sm-0 d-flex justify-center justify-sm-start"
								}, {
									default: withCtx(() => [createVNode(VAvatar, {
										size: "112",
										class: "profile-avatar elevation-6 bg-surface"
									}, {
										default: withCtx(() => [unref(avatarSrc) ? (openBlock(), createBlock(VImg, {
											key: 0,
											src: unref(avatarSrc),
											alt: unref(profile).display_name
										}, null, 8, ["src", "alt"])) : (openBlock(), createBlock(VIcon, {
											key: 1,
											size: "56",
											class: "text-slate-600"
										}, {
											default: withCtx(() => [createTextVNode("mdi-account-circle-outline")]),
											_: 1
										}))]),
										_: 1
									})]),
									_: 1
								}),
								createVNode(VCol, {
									cols: "12",
									sm: "",
									class: "pb-2 text-center text-sm-right"
								}, {
									default: withCtx(() => [
										createVNode("h1", { class: "text-h4 font-weight-bold text-ink mb-1 d-flex align-center justify-center justify-sm-start" }, [createTextVNode(toDisplayString(unref(profile).display_name) + " ", 1), unref(profile).is_verified ? (openBlock(), createBlock(VIcon, {
											key: 0,
											icon: "mdi-check-decagram",
											size: "24",
											color: "info",
											class: "ms-2",
											title: "مشهور موثّق"
										})) : createCommentVNode("", true)]),
										createVNode("div", { class: "text-body-2 text-slate-600 mb-2" }, [createVNode("span", { dir: "ltr" }, "@" + toDisplayString(unref(profile).username), 1), unref(profile).niche ? (openBlock(), createBlock(Fragment, { key: 0 }, [createVNode("span", { class: "mx-2" }, "•"), createVNode("span", null, toDisplayString(unref(nicheLabel)), 1)], 64)) : createCommentVNode("", true)]),
										createVNode("div", { class: "d-flex flex-wrap align-center justify-center justify-sm-start ga-2" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(profile).categories ?? [], (category) => {
											return openBlock(), createBlock(VChip, {
												key: category.slug,
												size: "small",
												variant: "tonal"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(category.name), 1)]),
												_: 2
											}, 1024);
										}), 128))])
									]),
									_: 1
								}),
								createVNode(VCol, {
									cols: "12",
									sm: "auto",
									class: "d-flex align-center justify-center justify-sm-end ga-2 pb-3"
								}, {
									default: withCtx(() => [unref(profile).can_edit ? (openBlock(), createBlock(VBtn, {
										key: 0,
										to: "/account/influencer",
										variant: "tonal",
										"prepend-icon": "mdi-pencil-outline"
									}, {
										default: withCtx(() => [createTextVNode(" تعديل ملفي ")]),
										_: 1
									})) : createCommentVNode("", true), createVNode(VBtn, {
										variant: "tonal",
										"prepend-icon": "mdi-share-variant-outline",
										onClick: share
									}, {
										default: withCtx(() => [createTextVNode("مشاركة")]),
										_: 1
									})]),
									_: 1
								})
							]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(`</section>`);
				_push(ssrRenderComponent(VContainer, { "max-width": "var(--shk-container-max-width)" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(VRow, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "8",
										"data-aos": "fade-up"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(_component_BaseCard, { class: "pa-6 mb-4" }, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) {
															_push(`<h2 class="text-h6 font-weight-bold text-ink mb-3" data-v-0d5f828a${_scopeId}>نبذة</h2>`);
															if (unref(profile).bio) _push(`<p class="text-body-1 text-slate-700" style="${ssrRenderStyle({ "white-space": "pre-line" })}" data-v-0d5f828a${_scopeId}>${ssrInterpolate(unref(profile).bio)}</p>`);
															else _push(`<p class="text-body-1 text-slate-500 mb-0" data-v-0d5f828a${_scopeId}> لم يضف هذا المشهور نبذة بعد. </p>`);
														} else return [createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-3" }, "نبذة"), unref(profile).bio ? (openBlock(), createBlock("p", {
															key: 0,
															class: "text-body-1 text-slate-700",
															style: { "white-space": "pre-line" }
														}, toDisplayString(unref(profile).bio), 1)) : (openBlock(), createBlock("p", {
															key: 1,
															class: "text-body-1 text-slate-500 mb-0"
														}, " لم يضف هذا المشهور نبذة بعد. "))];
													}),
													_: 1
												}, _parent, _scopeId));
												if (unref(hasSocialLinks)) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-6" }, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) {
															_push(`<h2 class="text-h6 font-weight-bold text-ink mb-3" data-v-0d5f828a${_scopeId}>روابطه</h2><div class="d-flex flex-wrap ga-2" data-v-0d5f828a${_scopeId}><!--[-->`);
															ssrRenderList(unref(socialEntries), ([platform, href]) => {
																_push(ssrRenderComponent(VBtn, {
																	key: platform,
																	href,
																	target: "_blank",
																	rel: "noopener noreferrer nofollow",
																	variant: "tonal",
																	size: "small",
																	"prepend-icon": platformIcon(platform)
																}, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`${ssrInterpolate(platformLabel(platform))}`);
																		else return [createTextVNode(toDisplayString(platformLabel(platform)), 1)];
																	}),
																	_: 2
																}, _parent, _scopeId));
															});
															_push(`<!--]--></div>`);
														} else return [createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-3" }, "روابطه"), createVNode("div", { class: "d-flex flex-wrap ga-2" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(socialEntries), ([platform, href]) => {
															return openBlock(), createBlock(VBtn, {
																key: platform,
																href,
																target: "_blank",
																rel: "noopener noreferrer nofollow",
																variant: "tonal",
																size: "small",
																"prepend-icon": platformIcon(platform)
															}, {
																default: withCtx(() => [createTextVNode(toDisplayString(platformLabel(platform)), 1)]),
																_: 2
															}, 1032, ["href", "prepend-icon"]);
														}), 128))])];
													}),
													_: 1
												}, _parent, _scopeId));
												else _push(`<!---->`);
											} else return [createVNode(_component_BaseCard, { class: "pa-6 mb-4" }, {
												default: withCtx(() => [createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-3" }, "نبذة"), unref(profile).bio ? (openBlock(), createBlock("p", {
													key: 0,
													class: "text-body-1 text-slate-700",
													style: { "white-space": "pre-line" }
												}, toDisplayString(unref(profile).bio), 1)) : (openBlock(), createBlock("p", {
													key: 1,
													class: "text-body-1 text-slate-500 mb-0"
												}, " لم يضف هذا المشهور نبذة بعد. "))]),
												_: 1
											}), unref(hasSocialLinks) ? (openBlock(), createBlock(_component_BaseCard, {
												key: 0,
												class: "pa-6"
											}, {
												default: withCtx(() => [createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-3" }, "روابطه"), createVNode("div", { class: "d-flex flex-wrap ga-2" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(socialEntries), ([platform, href]) => {
													return openBlock(), createBlock(VBtn, {
														key: platform,
														href,
														target: "_blank",
														rel: "noopener noreferrer nofollow",
														variant: "tonal",
														size: "small",
														"prepend-icon": platformIcon(platform)
													}, {
														default: withCtx(() => [createTextVNode(toDisplayString(platformLabel(platform)), 1)]),
														_: 2
													}, 1032, ["href", "prepend-icon"]);
												}), 128))])]),
												_: 1
											})) : createCommentVNode("", true)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "4"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, {
												class: "pa-6",
												"data-aos": "fade-up",
												"data-aos-delay": "100"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(`<h2 class="text-h6 font-weight-bold text-ink mb-4" data-v-0d5f828a${_scopeId}>أرقامه</h2><div class="d-flex justify-space-between align-center mb-3" data-v-0d5f828a${_scopeId}><span class="text-body-2 text-slate-600" data-v-0d5f828a${_scopeId}>المتابعون</span><span class="text-body-1 font-weight-bold text-ink" data-v-0d5f828a${_scopeId}>${ssrInterpolate(formatCount(unref(profile).followers_count))}</span></div><div class="d-flex justify-space-between align-center mb-3" data-v-0d5f828a${_scopeId}><span class="text-body-2 text-slate-600" data-v-0d5f828a${_scopeId}>معدل التفاعل</span><span class="text-body-1 font-weight-bold text-ink" data-v-0d5f828a${_scopeId}>${ssrInterpolate(formatRate(unref(profile).engagement_rate))}</span></div>`);
														_push(ssrRenderComponent(VDivider, { class: "my-3" }, null, _parent, _scopeId));
														_push(`<div class="d-flex justify-space-between align-center mb-2" data-v-0d5f828a${_scopeId}><span class="text-body-2 text-slate-600" data-v-0d5f828a${_scopeId}>المنصة الأساسية</span><span class="text-body-2 text-ink" data-v-0d5f828a${_scopeId}>${ssrInterpolate(platformLabel(unref(profile).primary_platform))}</span></div><div class="d-flex justify-space-between align-center" data-v-0d5f828a${_scopeId}><span class="text-body-2 text-slate-600" data-v-0d5f828a${_scopeId}>الدولة</span><span class="text-body-2 text-ink" data-v-0d5f828a${_scopeId}>${ssrInterpolate(unref(countryLabel))}</span></div>`);
														if (unref(profile).joined_at) _push(`<div class="d-flex justify-space-between align-center mt-2" data-v-0d5f828a${_scopeId}><span class="text-body-2 text-slate-600" data-v-0d5f828a${_scopeId}>انضم في</span><span class="text-body-2 text-ink" data-v-0d5f828a${_scopeId}>${ssrInterpolate(unref(joinedLabel))}</span></div>`);
														else _push(`<!---->`);
													} else return [
														createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-4" }, "أرقامه"),
														createVNode("div", { class: "d-flex justify-space-between align-center mb-3" }, [createVNode("span", { class: "text-body-2 text-slate-600" }, "المتابعون"), createVNode("span", { class: "text-body-1 font-weight-bold text-ink" }, toDisplayString(formatCount(unref(profile).followers_count)), 1)]),
														createVNode("div", { class: "d-flex justify-space-between align-center mb-3" }, [createVNode("span", { class: "text-body-2 text-slate-600" }, "معدل التفاعل"), createVNode("span", { class: "text-body-1 font-weight-bold text-ink" }, toDisplayString(formatRate(unref(profile).engagement_rate)), 1)]),
														createVNode(VDivider, { class: "my-3" }),
														createVNode("div", { class: "d-flex justify-space-between align-center mb-2" }, [createVNode("span", { class: "text-body-2 text-slate-600" }, "المنصة الأساسية"), createVNode("span", { class: "text-body-2 text-ink" }, toDisplayString(platformLabel(unref(profile).primary_platform)), 1)]),
														createVNode("div", { class: "d-flex justify-space-between align-center" }, [createVNode("span", { class: "text-body-2 text-slate-600" }, "الدولة"), createVNode("span", { class: "text-body-2 text-ink" }, toDisplayString(unref(countryLabel)), 1)]),
														unref(profile).joined_at ? (openBlock(), createBlock("div", {
															key: 0,
															class: "d-flex justify-space-between align-center mt-2"
														}, [createVNode("span", { class: "text-body-2 text-slate-600" }, "انضم في"), createVNode("span", { class: "text-body-2 text-ink" }, toDisplayString(unref(joinedLabel)), 1)])) : createCommentVNode("", true)
													];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, {
												class: "pa-6",
												"data-aos": "fade-up",
												"data-aos-delay": "100"
											}, {
												default: withCtx(() => [
													createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-4" }, "أرقامه"),
													createVNode("div", { class: "d-flex justify-space-between align-center mb-3" }, [createVNode("span", { class: "text-body-2 text-slate-600" }, "المتابعون"), createVNode("span", { class: "text-body-1 font-weight-bold text-ink" }, toDisplayString(formatCount(unref(profile).followers_count)), 1)]),
													createVNode("div", { class: "d-flex justify-space-between align-center mb-3" }, [createVNode("span", { class: "text-body-2 text-slate-600" }, "معدل التفاعل"), createVNode("span", { class: "text-body-1 font-weight-bold text-ink" }, toDisplayString(formatRate(unref(profile).engagement_rate)), 1)]),
													createVNode(VDivider, { class: "my-3" }),
													createVNode("div", { class: "d-flex justify-space-between align-center mb-2" }, [createVNode("span", { class: "text-body-2 text-slate-600" }, "المنصة الأساسية"), createVNode("span", { class: "text-body-2 text-ink" }, toDisplayString(platformLabel(unref(profile).primary_platform)), 1)]),
													createVNode("div", { class: "d-flex justify-space-between align-center" }, [createVNode("span", { class: "text-body-2 text-slate-600" }, "الدولة"), createVNode("span", { class: "text-body-2 text-ink" }, toDisplayString(unref(countryLabel)), 1)]),
													unref(profile).joined_at ? (openBlock(), createBlock("div", {
														key: 0,
														class: "d-flex justify-space-between align-center mt-2"
													}, [createVNode("span", { class: "text-body-2 text-slate-600" }, "انضم في"), createVNode("span", { class: "text-body-2 text-ink" }, toDisplayString(unref(joinedLabel)), 1)])) : createCommentVNode("", true)
												]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(VCol, {
									cols: "12",
									md: "8",
									"data-aos": "fade-up"
								}, {
									default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-6 mb-4" }, {
										default: withCtx(() => [createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-3" }, "نبذة"), unref(profile).bio ? (openBlock(), createBlock("p", {
											key: 0,
											class: "text-body-1 text-slate-700",
											style: { "white-space": "pre-line" }
										}, toDisplayString(unref(profile).bio), 1)) : (openBlock(), createBlock("p", {
											key: 1,
											class: "text-body-1 text-slate-500 mb-0"
										}, " لم يضف هذا المشهور نبذة بعد. "))]),
										_: 1
									}), unref(hasSocialLinks) ? (openBlock(), createBlock(_component_BaseCard, {
										key: 0,
										class: "pa-6"
									}, {
										default: withCtx(() => [createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-3" }, "روابطه"), createVNode("div", { class: "d-flex flex-wrap ga-2" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(socialEntries), ([platform, href]) => {
											return openBlock(), createBlock(VBtn, {
												key: platform,
												href,
												target: "_blank",
												rel: "noopener noreferrer nofollow",
												variant: "tonal",
												size: "small",
												"prepend-icon": platformIcon(platform)
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(platformLabel(platform)), 1)]),
												_: 2
											}, 1032, ["href", "prepend-icon"]);
										}), 128))])]),
										_: 1
									})) : createCommentVNode("", true)]),
									_: 1
								}), createVNode(VCol, {
									cols: "12",
									md: "4"
								}, {
									default: withCtx(() => [createVNode(_component_BaseCard, {
										class: "pa-6",
										"data-aos": "fade-up",
										"data-aos-delay": "100"
									}, {
										default: withCtx(() => [
											createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-4" }, "أرقامه"),
											createVNode("div", { class: "d-flex justify-space-between align-center mb-3" }, [createVNode("span", { class: "text-body-2 text-slate-600" }, "المتابعون"), createVNode("span", { class: "text-body-1 font-weight-bold text-ink" }, toDisplayString(formatCount(unref(profile).followers_count)), 1)]),
											createVNode("div", { class: "d-flex justify-space-between align-center mb-3" }, [createVNode("span", { class: "text-body-2 text-slate-600" }, "معدل التفاعل"), createVNode("span", { class: "text-body-1 font-weight-bold text-ink" }, toDisplayString(formatRate(unref(profile).engagement_rate)), 1)]),
											createVNode(VDivider, { class: "my-3" }),
											createVNode("div", { class: "d-flex justify-space-between align-center mb-2" }, [createVNode("span", { class: "text-body-2 text-slate-600" }, "المنصة الأساسية"), createVNode("span", { class: "text-body-2 text-ink" }, toDisplayString(platformLabel(unref(profile).primary_platform)), 1)]),
											createVNode("div", { class: "d-flex justify-space-between align-center" }, [createVNode("span", { class: "text-body-2 text-slate-600" }, "الدولة"), createVNode("span", { class: "text-body-2 text-ink" }, toDisplayString(unref(countryLabel)), 1)]),
											unref(profile).joined_at ? (openBlock(), createBlock("div", {
												key: 0,
												class: "d-flex justify-space-between align-center mt-2"
											}, [createVNode("span", { class: "text-body-2 text-slate-600" }, "انضم في"), createVNode("span", { class: "text-body-2 text-ink" }, toDisplayString(unref(joinedLabel)), 1)])) : createCommentVNode("", true)
										]),
										_: 1
									})]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(VRow, null, {
							default: withCtx(() => [createVNode(VCol, {
								cols: "12",
								md: "8",
								"data-aos": "fade-up"
							}, {
								default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-6 mb-4" }, {
									default: withCtx(() => [createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-3" }, "نبذة"), unref(profile).bio ? (openBlock(), createBlock("p", {
										key: 0,
										class: "text-body-1 text-slate-700",
										style: { "white-space": "pre-line" }
									}, toDisplayString(unref(profile).bio), 1)) : (openBlock(), createBlock("p", {
										key: 1,
										class: "text-body-1 text-slate-500 mb-0"
									}, " لم يضف هذا المشهور نبذة بعد. "))]),
									_: 1
								}), unref(hasSocialLinks) ? (openBlock(), createBlock(_component_BaseCard, {
									key: 0,
									class: "pa-6"
								}, {
									default: withCtx(() => [createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-3" }, "روابطه"), createVNode("div", { class: "d-flex flex-wrap ga-2" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(socialEntries), ([platform, href]) => {
										return openBlock(), createBlock(VBtn, {
											key: platform,
											href,
											target: "_blank",
											rel: "noopener noreferrer nofollow",
											variant: "tonal",
											size: "small",
											"prepend-icon": platformIcon(platform)
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(platformLabel(platform)), 1)]),
											_: 2
										}, 1032, ["href", "prepend-icon"]);
									}), 128))])]),
									_: 1
								})) : createCommentVNode("", true)]),
								_: 1
							}), createVNode(VCol, {
								cols: "12",
								md: "4"
							}, {
								default: withCtx(() => [createVNode(_component_BaseCard, {
									class: "pa-6",
									"data-aos": "fade-up",
									"data-aos-delay": "100"
								}, {
									default: withCtx(() => [
										createVNode("h2", { class: "text-h6 font-weight-bold text-ink mb-4" }, "أرقامه"),
										createVNode("div", { class: "d-flex justify-space-between align-center mb-3" }, [createVNode("span", { class: "text-body-2 text-slate-600" }, "المتابعون"), createVNode("span", { class: "text-body-1 font-weight-bold text-ink" }, toDisplayString(formatCount(unref(profile).followers_count)), 1)]),
										createVNode("div", { class: "d-flex justify-space-between align-center mb-3" }, [createVNode("span", { class: "text-body-2 text-slate-600" }, "معدل التفاعل"), createVNode("span", { class: "text-body-1 font-weight-bold text-ink" }, toDisplayString(formatRate(unref(profile).engagement_rate)), 1)]),
										createVNode(VDivider, { class: "my-3" }),
										createVNode("div", { class: "d-flex justify-space-between align-center mb-2" }, [createVNode("span", { class: "text-body-2 text-slate-600" }, "المنصة الأساسية"), createVNode("span", { class: "text-body-2 text-ink" }, toDisplayString(platformLabel(unref(profile).primary_platform)), 1)]),
										createVNode("div", { class: "d-flex justify-space-between align-center" }, [createVNode("span", { class: "text-body-2 text-slate-600" }, "الدولة"), createVNode("span", { class: "text-body-2 text-ink" }, toDisplayString(unref(countryLabel)), 1)]),
										unref(profile).joined_at ? (openBlock(), createBlock("div", {
											key: 0,
											class: "d-flex justify-space-between align-center mt-2"
										}, [createVNode("span", { class: "text-body-2 text-slate-600" }, "انضم في"), createVNode("span", { class: "text-body-2 text-ink" }, toDisplayString(unref(joinedLabel)), 1)])) : createCommentVNode("", true)
									]),
									_: 1
								})]),
								_: 1
							})]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(`<!--]-->`);
			}
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/[username].vue
var _sfc_setup = _username__vue_vue_type_script_setup_true_lang_default.setup;
_username__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/[username].vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _username__default = /*#__PURE__*/ _plugin_vue_export_helper_default(_username__vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-0d5f828a"]]);

export { _username__default as default };
//# sourceMappingURL=_username_-CMPV3gNZ.mjs.map
