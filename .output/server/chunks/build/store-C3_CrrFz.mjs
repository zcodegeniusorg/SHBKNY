import { A as useRuntimeConfig, N as NuxtLink } from '../virtual/entry.mjs';
import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { a as VBadge, V as VImg } from './VBadge-D78xtx_J.mjs';
import { u as useMerchantStoreState } from './merchant-DBvshUVU.mjs';
import { defineComponent, computed, ref, watch, mergeProps, withCtx, createVNode, unref, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderClass, ssrRenderAttr, ssrRenderList, ssrRenderStyle } from 'vue/server-renderer';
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
import './intersect-CAzPcS77.mjs';

//#region app/pages/account/store/index.vue?vue&type=script&setup=true&lang.ts
var PAD = 12;
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		const apiBase = useRuntimeConfig().public.apiBase;
		const merchant = useMerchantStoreState();
		const store = computed(() => merchant.store);
		const storeLogoSrc = computed(() => store.value?.logo_url || (store.value?.logo_path ? `${apiBase}/storage/${store.value.logo_path}` : "/images/store-perfumes-logo.jpg"));
		const storePreviewHref = computed(() => store.value ? `/stores/${store.value.slug}` : "/stores");
		const period = ref("30");
		const stats = ref(null);
		const statsError = ref("");
		const statsLoading = ref(false);
		async function loadStats() {
			const s = store.value;
			if (!s) return;
			statsLoading.value = true;
			statsError.value = "";
			try {
				const res = await api(`/api/v1/account/store/${s.id}/stats?period=${period.value}`);
				stats.value = res.data;
			} catch (err) {
				statsError.value = mapFetchError(err).message;
			} finally {
				statsLoading.value = false;
			}
		}
		watch(period, () => loadStats());
		watch(() => store.value?.id, () => loadStats());
		const currency = computed(() => {
			const c = stats.value?.currency ?? "KWD";
			return {
				KWD: "د.ك",
				SAR: "ر.س",
				AED: "د.إ",
				QAR: "ر.ق",
				BHD: "د.ب"
			}[c.toUpperCase()] ?? c;
		});
		const topPromoters = computed(() => stats.value?.top_promoters ?? []);
		const topProducts = computed(() => stats.value?.top_products ?? []);
		const countries = computed(() => stats.value?.countries ?? []);
		const ratingBars = computed(() => stats.value?.rating?.bars ?? []);
		const ratingValue = computed(() => stats.value?.rating?.rating ?? null);
		const ratingFloor = computed(() => Math.round(ratingValue.value ?? 0));
		function fmtNum(n) {
			return (n ?? 0).toLocaleString("en-US");
		}
		function fmtMoney(v) {
			if (v == null || v === "") return "0";
			return Number(v).toLocaleString("en-US", {
				maximumFractionDigits: 3,
				minimumFractionDigits: 0
			});
		}
		function fmtPct(v) {
			return (v ?? 0).toString();
		}
		function trendIcon(t) {
			if (t === void 0 || t === null || t === 0) return "mdi-minus";
			return t > 0 ? "mdi-arrow-top-right" : "mdi-arrow-bottom-left";
		}
		function trendText(t) {
			if (t === void 0 || t === null) return "";
			return `${t > 0 ? "+" : ""}${t}%`;
		}
		function trendClass(t) {
			if (t === void 0 || t === null || t === 0) return "trend-neutral";
			return t > 0 ? "trend-up" : "trend-down";
		}
		function rankClass(n) {
			return `r-${Math.min(n, 3)}`;
		}
		function starLabel(r) {
			return r >= 4 ? `${r} نجوم` : r === 2 ? "نجمتان" : "نجمة";
		}
		function countryLabel(c) {
			const flag = countryFlag(c.code);
			return flag ? `${flag} ${c.name}` : `🌐 ${c.name}`;
		}
		function countryFlag(code) {
			const c = code.toUpperCase();
			if (!/^[A-Z]{2}$/.test(c)) return "";
			return String.fromCodePoint(...[...c].map((ch) => 127462 + ch.charCodeAt(0) - 65));
		}
		function toPoints(series) {
			if (series.length < 2) return "";
			const max = Math.max(...series, 1);
			return series.map((v, i) => {
				const x = PAD + i * 296 / (series.length - 1);
				const y = 188 - v / max * 176;
				return `${x.toFixed(1)},${y.toFixed(1)}`;
			}).join(" ");
		}
		const hasDailyData = computed(() => (stats.value?.daily?.length ?? 0) > 1 && stats.value.daily.some((d) => Number(d.sales) > 0 || d.orders > 0));
		const salesPoints = computed(() => toPoints(stats.value?.daily?.map((d) => Number(d.sales)) ?? []));
		const ordersPoints = computed(() => toPoints(stats.value?.daily?.map((d) => d.orders) ?? []));
		const CIRC = 2 * Math.PI * 48;
		const donutTotal = computed(() => (stats.value?.traffic ?? []).reduce((s, t) => s + t.value, 0));
		const donutSegments = computed(() => {
			const slices = (stats.value?.traffic ?? []).filter((s) => s.percent > 0);
			if (donutTotal.value === 0 || slices.length === 0) return [];
			let acc = 0;
			return slices.map((s) => {
				const frac = s.value / donutTotal.value;
				const seg = {
					...s,
					dash: `${(frac * CIRC).toFixed(2)} ${CIRC.toFixed(2)}`,
					offset: -(acc * CIRC)
				};
				acc += frac;
				return seg;
			});
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "merchant-dashboard-root" }, _attrs))} data-v-ef90b73c><header class="dash-top-header" data-v-ef90b73c><div class="dash-top-inner d-flex align-center justify-space-between flex-wrap" data-v-ef90b73c><div class="d-flex align-center ga-3" data-v-ef90b73c>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/",
				class: "dash-brand-lockup d-flex align-center ga-2 text-decoration-none"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<span class="dash-brand-sk" data-v-ef90b73c${_scopeId}>SK</span><div class="dash-brand-text" data-v-ef90b73c${_scopeId}><span class="dash-brand-title" data-v-ef90b73c${_scopeId}>SHBKNY</span><span class="dash-brand-sub" data-v-ef90b73c${_scopeId}>منصة المتاجر والمسوقين والخدمات</span></div>`);
					else return [createVNode("span", { class: "dash-brand-sk" }, "SK"), createVNode("div", { class: "dash-brand-text" }, [createVNode("span", { class: "dash-brand-title" }, "SHBKNY"), createVNode("span", { class: "dash-brand-sub" }, "منصة المتاجر والمسوقين والخدمات")])];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="d-flex align-center ga-3" data-v-ef90b73c>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: unref(storePreviewHref),
				class: "btn-dash-preview"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-open-in-new",
							size: "16",
							class: "me-1"
						}, null, _parent, _scopeId));
						_push(` معاينة المتجر `);
					} else return [createVNode(VIcon, {
						icon: "mdi-open-in-new",
						size: "16",
						class: "me-1"
					}), createTextVNode(" معاينة المتجر ")];
				}),
				_: 1
			}, _parent));
			_push(`<button class="btn-dash-link" data-v-ef90b73c>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-link-variant",
				size: "16",
				class: "me-1"
			}, null, _parent));
			_push(` رابط متجري </button><button class="dash-icon-btn" aria-label="إشعارات" data-v-ef90b73c>`);
			_push(ssrRenderComponent(VBadge, {
				content: "1",
				color: "error"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(VIcon, {
						icon: "mdi-bell-outline",
						size: "20"
					}, null, _parent, _scopeId));
					else return [createVNode(VIcon, {
						icon: "mdi-bell-outline",
						size: "20"
					})];
				}),
				_: 1
			}, _parent));
			_push(`</button><button class="dash-icon-btn" aria-label="مساعدة" data-v-ef90b73c>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-help-circle-outline",
				size: "20"
			}, null, _parent));
			_push(`</button><div class="dash-store-badge d-flex align-center ga-2" data-v-ef90b73c><div class="dash-store-logo" data-v-ef90b73c>`);
			_push(ssrRenderComponent(VImg, {
				src: unref(storeLogoSrc),
				width: "42",
				height: "42",
				cover: ""
			}, null, _parent));
			_push(`</div><div class="dash-store-meta" data-v-ef90b73c><div class="dash-store-name" data-v-ef90b73c>${ssrInterpolate(unref(store)?.name ?? "متجري")}</div><div class="dash-store-status d-flex align-center" data-v-ef90b73c>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-check-decagram",
				size: "13",
				color: "#1a73e8",
				class: "me-1"
			}, null, _parent));
			_push(`<span data-v-ef90b73c>متجر موثق</span></div></div></div></div></div></header><div class="dash-body-layout" data-v-ef90b73c><aside class="dash-sidebar" data-v-ef90b73c><div class="sidebar-title-item" data-v-ef90b73c>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-home-outline",
				size: "18",
				class: "me-2"
			}, null, _parent));
			_push(`<span data-v-ef90b73c>لوحة تحكم المتجر</span></div><nav class="dash-nav-list" data-v-ef90b73c>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/account/store",
				class: "dash-nav-link dash-nav-link--active"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-chart-box-outline",
							size: "20",
							class: "nav-i"
						}, null, _parent, _scopeId));
						_push(`<span data-v-ef90b73c${_scopeId}>إحصائيات المتجر</span>`);
					} else return [createVNode(VIcon, {
						icon: "mdi-chart-box-outline",
						size: "20",
						class: "nav-i"
					}), createVNode("span", null, "إحصائيات المتجر")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/account/store/products",
				class: "dash-nav-link"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-package-variant-closed",
							size: "20",
							class: "nav-i"
						}, null, _parent, _scopeId));
						_push(`<span data-v-ef90b73c${_scopeId}>إدارة المنتجات</span>`);
					} else return [createVNode(VIcon, {
						icon: "mdi-package-variant-closed",
						size: "20",
						class: "nav-i"
					}), createVNode("span", null, "إدارة المنتجات")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/account/store/orders",
				class: "dash-nav-link"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VBadge, {
							content: "12",
							color: "error",
							class: "me-2 order-badge"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(VIcon, {
									icon: "mdi-cart-outline",
									size: "20",
									class: "nav-i"
								}, null, _parent, _scopeId));
								else return [createVNode(VIcon, {
									icon: "mdi-cart-outline",
									size: "20",
									class: "nav-i"
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`<span data-v-ef90b73c${_scopeId}>الطلبات</span>`);
					} else return [createVNode(VBadge, {
						content: "12",
						color: "error",
						class: "me-2 order-badge"
					}, {
						default: withCtx(() => [createVNode(VIcon, {
							icon: "mdi-cart-outline",
							size: "20",
							class: "nav-i"
						})]),
						_: 1
					}), createVNode("span", null, "الطلبات")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/account/store/campaigns",
				class: "dash-nav-link"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-tag-outline",
							size: "20",
							class: "nav-i"
						}, null, _parent, _scopeId));
						_push(`<span data-v-ef90b73c${_scopeId}>إدارة العروض</span>`);
					} else return [createVNode(VIcon, {
						icon: "mdi-tag-outline",
						size: "20",
						class: "nav-i"
					}), createVNode("span", null, "إدارة العروض")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/account/store/campaigns",
				class: "dash-nav-link"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-account-cash-outline",
							size: "20",
							class: "nav-i"
						}, null, _parent, _scopeId));
						_push(`<span data-v-ef90b73c${_scopeId}>التسويق بالعمولة</span>`);
					} else return [createVNode(VIcon, {
						icon: "mdi-account-cash-outline",
						size: "20",
						class: "nav-i"
					}), createVNode("span", null, "التسويق بالعمولة")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/account/store/influencers",
				class: "dash-nav-link"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-account-group-outline",
							size: "20",
							class: "nav-i"
						}, null, _parent, _scopeId));
						_push(`<span data-v-ef90b73c${_scopeId}>المسوقون</span>`);
					} else return [createVNode(VIcon, {
						icon: "mdi-account-group-outline",
						size: "20",
						class: "nav-i"
					}), createVNode("span", null, "المسوقون")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/account/store/invoices",
				class: "dash-nav-link"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-file-document-outline",
							size: "20",
							class: "nav-i"
						}, null, _parent, _scopeId));
						_push(`<span data-v-ef90b73c${_scopeId}>فواتير المتجر</span>`);
					} else return [createVNode(VIcon, {
						icon: "mdi-file-document-outline",
						size: "20",
						class: "nav-i"
					}), createVNode("span", null, "فواتير المتجر")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/account/store/banners",
				class: "dash-nav-link"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-bullhorn-outline",
							size: "20",
							class: "nav-i"
						}, null, _parent, _scopeId));
						_push(`<span data-v-ef90b73c${_scopeId}>الإعلانات</span>`);
					} else return [createVNode(VIcon, {
						icon: "mdi-bullhorn-outline",
						size: "20",
						class: "nav-i"
					}), createVNode("span", null, "الإعلانات")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/account/store/finance",
				class: "dash-nav-link"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-chart-line",
							size: "20",
							class: "nav-i"
						}, null, _parent, _scopeId));
						_push(`<span data-v-ef90b73c${_scopeId}>التقارير المالية</span>`);
					} else return [createVNode(VIcon, {
						icon: "mdi-chart-line",
						size: "20",
						class: "nav-i"
					}), createVNode("span", null, "التقارير المالية")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/account/store/settings",
				class: "dash-nav-link"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-cog-outline",
							size: "20",
							class: "nav-i"
						}, null, _parent, _scopeId));
						_push(`<span data-v-ef90b73c${_scopeId}>إعدادات المتجر</span>`);
					} else return [createVNode(VIcon, {
						icon: "mdi-cog-outline",
						size: "20",
						class: "nav-i"
					}), createVNode("span", null, "إعدادات المتجر")];
				}),
				_: 1
			}, _parent));
			_push(`</nav></aside><main class="dash-main-area" data-v-ef90b73c><div class="d-flex align-center justify-space-between flex-wrap ga-3 mb-4" data-v-ef90b73c><div class="dash-filter-box d-flex align-center ga-2" data-v-ef90b73c>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-calendar-outline",
				size: "18",
				color: "#C9A227"
			}, null, _parent));
			_push(`<span class="text-caption text-slate-500" data-v-ef90b73c>الفترة</span><select class="dash-select" data-v-ef90b73c><option value="30" data-v-ef90b73c${ssrIncludeBooleanAttr(Array.isArray(unref(period)) ? ssrLooseContain(unref(period), "30") : ssrLooseEqual(unref(period), "30")) ? " selected" : ""}>آخر 30 يوماً</option><option value="7" data-v-ef90b73c${ssrIncludeBooleanAttr(Array.isArray(unref(period)) ? ssrLooseContain(unref(period), "7") : ssrLooseEqual(unref(period), "7")) ? " selected" : ""}>آخر 7 أيام</option><option value="month" data-v-ef90b73c${ssrIncludeBooleanAttr(Array.isArray(unref(period)) ? ssrLooseContain(unref(period), "month") : ssrLooseEqual(unref(period), "month")) ? " selected" : ""}>هذا الشهر</option></select></div><div class="dash-page-title text-end" data-v-ef90b73c><div class="d-flex align-center ga-2 justify-end" data-v-ef90b73c>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-chart-timeline-variant-shimmer",
				size: "24",
				color: "#C9A227"
			}, null, _parent));
			_push(`<h1 class="dash-heading" data-v-ef90b73c>إحصائيات المتجر</h1></div><p class="dash-subheading" data-v-ef90b73c>أداء متجرك بشكل تفصيلي في الوقت الحقيقي</p></div></div><div class="dash-metrics-grid mb-5" data-v-ef90b73c><div class="metric-card" data-v-ef90b73c><div class="metric-card-icon" data-v-ef90b73c>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-trending-up",
				size: "22",
				color: "#C9A227"
			}, null, _parent));
			_push(`</div><div class="metric-card-label" data-v-ef90b73c>صافي الربح</div><div class="metric-card-val" data-v-ef90b73c>${ssrInterpolate(fmtMoney(unref(stats)?.net_profit))} <small data-v-ef90b73c>${ssrInterpolate(unref(currency))}</small></div></div><div class="metric-card" data-v-ef90b73c><div class="metric-card-icon" data-v-ef90b73c>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-percent",
				size: "22",
				color: "#C9A227"
			}, null, _parent));
			_push(`</div><div class="metric-card-label" data-v-ef90b73c>العمولات للمسوقين</div><div class="metric-card-val" data-v-ef90b73c>${ssrInterpolate(fmtMoney(unref(stats)?.commissions))} <small data-v-ef90b73c>${ssrInterpolate(unref(currency))}</small></div></div><div class="metric-card" data-v-ef90b73c><div class="metric-card-icon" data-v-ef90b73c>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-cart-outline",
				size: "22",
				color: "#C9A227"
			}, null, _parent));
			_push(`</div><div class="metric-card-label" data-v-ef90b73c>المبيعات</div><div class="metric-card-val" data-v-ef90b73c>${ssrInterpolate(fmtMoney(unref(stats)?.sales))} <small data-v-ef90b73c>${ssrInterpolate(unref(currency))}</small></div><div class="${ssrRenderClass([trendClass(unref(stats)?.trends?.sales), "metric-trend"])}" data-v-ef90b73c>`);
			_push(ssrRenderComponent(VIcon, {
				icon: trendIcon(unref(stats)?.trends?.sales),
				size: "14"
			}, null, _parent));
			_push(` ${ssrInterpolate(trendText(unref(stats)?.trends?.sales))}</div></div><div class="metric-card" data-v-ef90b73c><div class="metric-card-icon" data-v-ef90b73c>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-package-variant-closed",
				size: "22",
				color: "#C9A227"
			}, null, _parent));
			_push(`</div><div class="metric-card-label" data-v-ef90b73c>الطلبات</div><div class="metric-card-val" data-v-ef90b73c>${ssrInterpolate(fmtNum(unref(stats)?.orders_count))}</div><div class="${ssrRenderClass([trendClass(unref(stats)?.trends?.orders), "metric-trend"])}" data-v-ef90b73c>`);
			_push(ssrRenderComponent(VIcon, {
				icon: trendIcon(unref(stats)?.trends?.orders),
				size: "14"
			}, null, _parent));
			_push(` ${ssrInterpolate(trendText(unref(stats)?.trends?.orders))}</div></div><div class="metric-card" data-v-ef90b73c><div class="metric-card-icon" data-v-ef90b73c>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-account-group-outline",
				size: "22",
				color: "#C9A227"
			}, null, _parent));
			_push(`</div><div class="metric-card-label" data-v-ef90b73c>الزوار</div><div class="metric-card-val" data-v-ef90b73c>${ssrInterpolate(fmtNum(unref(stats)?.visitors))}</div><div class="${ssrRenderClass([trendClass(unref(stats)?.trends?.visitors), "metric-trend"])}" data-v-ef90b73c>`);
			_push(ssrRenderComponent(VIcon, {
				icon: trendIcon(unref(stats)?.trends?.visitors),
				size: "14"
			}, null, _parent));
			_push(` ${ssrInterpolate(trendText(unref(stats)?.trends?.visitors))}</div></div><div class="metric-card" data-v-ef90b73c><div class="metric-card-icon" data-v-ef90b73c>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-eye-outline",
				size: "22",
				color: "#C9A227"
			}, null, _parent));
			_push(`</div><div class="metric-card-label" data-v-ef90b73c>المشاهدات</div><div class="metric-card-val" data-v-ef90b73c>${ssrInterpolate(fmtNum(unref(stats)?.views))}</div><div class="${ssrRenderClass([trendClass(unref(stats)?.trends?.views), "metric-trend"])}" data-v-ef90b73c>`);
			_push(ssrRenderComponent(VIcon, {
				icon: trendIcon(unref(stats)?.trends?.views),
				size: "14"
			}, null, _parent));
			_push(` ${ssrInterpolate(trendText(unref(stats)?.trends?.views))}</div></div></div><div class="dash-charts-row mb-5" data-v-ef90b73c><div class="dash-box chart-box-wide" data-v-ef90b73c><div class="dash-box-head d-flex align-center justify-space-between mb-2" data-v-ef90b73c><div class="chart-legend d-flex align-center ga-3" data-v-ef90b73c><span class="legend-item" data-v-ef90b73c><span class="dot dot-blue" data-v-ef90b73c></span> المبيعات</span><span class="legend-item" data-v-ef90b73c><span class="dot dot-yellow" data-v-ef90b73c></span> الطلبات</span></div><h3 class="dash-box-title" data-v-ef90b73c>المبيعات والطلبات</h3></div><div class="chart-img-wrap" data-v-ef90b73c><svg class="dash-svg-chart" viewBox="0 0 320 200" role="img" aria-label="خط المبيعات والطلبات" data-v-ef90b73c><g class="dash-grid" data-v-ef90b73c><line x1="0" y1="50" x2="320" y2="50" data-v-ef90b73c></line><line x1="0" y1="100" x2="320" y2="100" data-v-ef90b73c></line><line x1="0" y1="150" x2="320" y2="150" data-v-ef90b73c></line></g>`);
			if (unref(salesPoints).length) _push(`<polyline class="dash-line sales"${ssrRenderAttr("points", unref(salesPoints))} fill="none" data-v-ef90b73c></polyline>`);
			else _push(`<!---->`);
			if (unref(ordersPoints).length) _push(`<polyline class="dash-line orders"${ssrRenderAttr("points", unref(ordersPoints))} fill="none" data-v-ef90b73c></polyline>`);
			else _push(`<!---->`);
			if (!unref(hasDailyData)) _push(`<text x="160" y="105" text-anchor="middle" class="dash-empty-txt" data-v-ef90b73c>لا توجد بيانات كافية للفترة المحددة</text>`);
			else _push(`<!---->`);
			_push(`</svg></div></div><div class="dash-box chart-box-narrow" data-v-ef90b73c><div class="dash-box-head mb-2 text-end" data-v-ef90b73c><h3 class="dash-box-title" data-v-ef90b73c>مصادر الزيارات</h3></div><div class="chart-img-wrap" data-v-ef90b73c><div class="dash-donut-wrap d-flex flex-column align-center" data-v-ef90b73c><svg class="dash-donut" viewBox="0 0 120 120" role="img" aria-label="مصادر الزيارات" data-v-ef90b73c><circle cx="60" cy="60" r="48" fill="none" stroke="#EEF1F6" stroke-width="16" data-v-ef90b73c></circle><!--[-->`);
			ssrRenderList(unref(donutSegments), (seg) => {
				_push(`<circle cx="60" cy="60" r="48" fill="none"${ssrRenderAttr("stroke", seg.color)} stroke-width="16"${ssrRenderAttr("stroke-dasharray", seg.dash)}${ssrRenderAttr("stroke-dashoffset", seg.offset)} transform="rotate(-90 60 60)" data-v-ef90b73c></circle>`);
			});
			_push(`<!--]--><text x="60" y="57" text-anchor="middle" class="dash-donut-center-num" data-v-ef90b73c>${ssrInterpolate(fmtNum(unref(donutTotal)))}</text><text x="60" y="72" text-anchor="middle" class="dash-donut-center-lbl" data-v-ef90b73c>زيارة</text></svg><div class="dash-donut-legend" data-v-ef90b73c><!--[-->`);
			ssrRenderList(unref(donutSegments), (s) => {
				_push(`<span class="dash-donut-legend-item" data-v-ef90b73c><span class="dot" style="${ssrRenderStyle({ background: s.color })}" data-v-ef90b73c></span> ${ssrInterpolate(s.name)} (${ssrInterpolate(s.percent)}%) </span>`);
			});
			_push(`<!--]--></div></div></div></div></div><div class="dash-tables-row mb-5" data-v-ef90b73c><div class="dash-box table-box" data-v-ef90b73c><div class="dash-box-head d-flex align-center justify-space-between mb-3" data-v-ef90b73c>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/account/store/influencers",
				class: "btn-box-more"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`عرض جميع المسوقين &lt;`);
					else return [createTextVNode("عرض جميع المسوقين <")];
				}),
				_: 1
			}, _parent));
			_push(`<div class="d-flex align-center ga-1" data-v-ef90b73c>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-trophy-outline",
				size: "18",
				color: "#C9A227"
			}, null, _parent));
			_push(`<h3 class="dash-box-title" data-v-ef90b73c>أداء المسوقين (الأعلى مبيعاً)</h3></div></div><div class="dash-table-wrap" data-v-ef90b73c><table class="dash-table" data-v-ef90b73c><thead data-v-ef90b73c><tr data-v-ef90b73c><th data-v-ef90b73c>الطلبات</th><th data-v-ef90b73c>العمولة</th><th data-v-ef90b73c>المبيعات</th><th data-v-ef90b73c>المسوق</th><th data-v-ef90b73c>#</th></tr></thead><tbody data-v-ef90b73c><!--[-->`);
			ssrRenderList(unref(topPromoters), (p, i) => {
				_push(`<tr data-v-ef90b73c><td data-v-ef90b73c>${ssrInterpolate(fmtNum(p.orders))}</td><td data-v-ef90b73c>${ssrInterpolate(fmtMoney(p.commission))} ${ssrInterpolate(unref(currency))}</td><td data-v-ef90b73c>${ssrInterpolate(fmtMoney(p.sales))} ${ssrInterpolate(unref(currency))}</td><td class="font-weight-bold" data-v-ef90b73c>${ssrInterpolate(p.name)}</td><td data-v-ef90b73c><span class="${ssrRenderClass([rankClass(i + 1), "rank-circle"])}" data-v-ef90b73c>${ssrInterpolate(i + 1)}</span></td></tr>`);
			});
			_push(`<!--]-->`);
			if (!unref(topPromoters).length) _push(`<tr data-v-ef90b73c><td colspan="5" class="dash-empty-cell" data-v-ef90b73c>لا توجد مبيعات عبر المسوقين في هذه الفترة</td></tr>`);
			else _push(`<!---->`);
			_push(`</tbody></table></div></div><div class="dash-box table-box" data-v-ef90b73c><div class="dash-box-head d-flex align-center justify-space-between mb-3" data-v-ef90b73c>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/account/store/products",
				class: "btn-box-more"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`عرض جميع المنتجات &lt;`);
					else return [createTextVNode("عرض جميع المنتجات <")];
				}),
				_: 1
			}, _parent));
			_push(`<div class="d-flex align-center ga-1" data-v-ef90b73c>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-crown-outline",
				size: "18",
				color: "#C9A227"
			}, null, _parent));
			_push(`<h3 class="dash-box-title" data-v-ef90b73c>أكثر المنتجات مبيعاً</h3></div></div><div class="dash-table-wrap" data-v-ef90b73c><table class="dash-table" data-v-ef90b73c><thead data-v-ef90b73c><tr data-v-ef90b73c><th data-v-ef90b73c>الطلبات</th><th data-v-ef90b73c>المبيعات</th><th data-v-ef90b73c>المنتج</th><th data-v-ef90b73c>#</th></tr></thead><tbody data-v-ef90b73c><!--[-->`);
			ssrRenderList(unref(topProducts), (p, i) => {
				_push(`<tr data-v-ef90b73c><td data-v-ef90b73c>${ssrInterpolate(fmtNum(p.quantity))}</td><td data-v-ef90b73c>${ssrInterpolate(fmtMoney(p.sales))} ${ssrInterpolate(unref(currency))}</td><td class="font-weight-bold" data-v-ef90b73c>${ssrInterpolate(p.name)}</td><td data-v-ef90b73c><span class="${ssrRenderClass([rankClass(i + 1), "rank-circle"])}" data-v-ef90b73c>${ssrInterpolate(i + 1)}</span></td></tr>`);
			});
			_push(`<!--]-->`);
			if (!unref(topProducts).length) _push(`<tr data-v-ef90b73c><td colspan="4" class="dash-empty-cell" data-v-ef90b73c>لا توجد مبيعات منتجات في هذه الفترة</td></tr>`);
			else _push(`<!---->`);
			_push(`</tbody></table></div></div></div><div class="dash-lower-row mb-5" data-v-ef90b73c><div class="dash-box" data-v-ef90b73c><div class="dash-box-head mb-3 text-end" data-v-ef90b73c><div class="d-flex align-center ga-1 justify-end" data-v-ef90b73c>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-earth",
				size: "18",
				color: "#C9A227"
			}, null, _parent));
			_push(`<h3 class="dash-box-title" data-v-ef90b73c>توزيع العملاء حسب الدولة</h3></div></div><div class="map-and-list d-flex align-center ga-3" data-v-ef90b73c><div class="country-list flex-grow-1" data-v-ef90b73c><!--[-->`);
			ssrRenderList(unref(countries), (c) => {
				_push(`<div class="country-item d-flex justify-space-between" data-v-ef90b73c><span data-v-ef90b73c>${ssrInterpolate(countryLabel(c))}</span> <strong data-v-ef90b73c>${ssrInterpolate(c.percent)}%</strong></div>`);
			});
			_push(`<!--]-->`);
			if (!unref(countries).length) _push(`<div class="country-item dash-empty-cell" data-v-ef90b73c>لا توجد طلبات في الفترة المحددة</div>`);
			else _push(`<!---->`);
			_push(`</div><div class="map-graphic" data-v-ef90b73c>`);
			_push(ssrRenderComponent(VImg, {
				src: "/images/dash-map.jpg",
				width: "130",
				height: "130",
				cover: "",
				class: "rounded-lg"
			}, null, _parent));
			_push(`</div></div></div><div class="dash-box" data-v-ef90b73c><div class="dash-box-head mb-3 text-end" data-v-ef90b73c><div class="d-flex align-center ga-1 justify-end" data-v-ef90b73c>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-account-switch-outline",
				size: "18",
				color: "#C9A227"
			}, null, _parent));
			_push(`<h3 class="dash-box-title" data-v-ef90b73c>سلوك العملاء</h3></div></div><div class="funnel-container" data-v-ef90b73c><div class="funnel-step f-step-1" data-v-ef90b73c><span data-v-ef90b73c>تصفح المنتجات ${ssrInterpolate(fmtNum(unref(stats)?.funnel?.views))}</span></div><div class="funnel-step f-step-2" data-v-ef90b73c><span data-v-ef90b73c>إضافة إلى السلة (${ssrInterpolate(fmtPct(unref(stats)?.funnel?.rates?.carts))}%) ${ssrInterpolate(fmtNum(unref(stats)?.funnel?.carts))}</span></div><div class="funnel-step f-step-3" data-v-ef90b73c><span data-v-ef90b73c>بدء الشراء (${ssrInterpolate(fmtPct(unref(stats)?.funnel?.rates?.checkouts))}%) ${ssrInterpolate(fmtNum(unref(stats)?.funnel?.checkouts))}</span></div><div class="funnel-step f-step-4" data-v-ef90b73c><span data-v-ef90b73c>إتمام الطلب (${ssrInterpolate(fmtPct(unref(stats)?.funnel?.rates?.purchases))}%) ${ssrInterpolate(fmtNum(unref(stats)?.funnel?.purchases))}</span></div></div></div><div class="dash-box" data-v-ef90b73c><div class="dash-box-head mb-3 text-end" data-v-ef90b73c><div class="d-flex align-center ga-1 justify-end" data-v-ef90b73c>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-star-outline",
				size: "18",
				color: "#C9A227"
			}, null, _parent));
			_push(`<h3 class="dash-box-title" data-v-ef90b73c>تقييم المتجر</h3></div></div><div class="store-rating-summary text-center mb-3" data-v-ef90b73c><div class="d-flex align-center justify-center ga-1" data-v-ef90b73c><span class="rating-large-num" data-v-ef90b73c>${ssrInterpolate(unref(ratingValue) != null ? unref(ratingValue).toFixed(1) : "—")}</span><span class="text-slate-400" data-v-ef90b73c>/ 5</span></div><div class="stars-gold my-1" data-v-ef90b73c><!--[-->`);
			ssrRenderList(5, (i) => {
				_push(ssrRenderComponent(VIcon, {
					key: i,
					icon: i <= unref(ratingFloor) ? "mdi-star" : "mdi-star-outline",
					size: "16",
					color: "#FFD700"
				}, null, _parent));
			});
			_push(`<!--]--></div><div class="text-caption text-slate-500" data-v-ef90b73c>(${ssrInterpolate(fmtNum(unref(stats)?.rating?.count))} تقييم)</div></div><div class="rating-breakdown" data-v-ef90b73c><!--[-->`);
			ssrRenderList(unref(ratingBars), (bar) => {
				_push(`<div class="${ssrRenderClass([{ mb: bar.rating > 1 ? "mb-1" : "" }, "rating-bar-line d-flex align-center ga-2"])}" data-v-ef90b73c><span class="bar-lbl" data-v-ef90b73c>${ssrInterpolate(starLabel(bar.rating))}</span><div class="bar-track" data-v-ef90b73c><div class="bar-fill" style="${ssrRenderStyle({ width: `${bar.percent}%` })}" data-v-ef90b73c></div></div><span class="bar-pct" data-v-ef90b73c>${ssrInterpolate(bar.percent)}%</span></div>`);
			});
			_push(`<!--]--></div></div></div><div class="dash-actions-grid" data-v-ef90b73c>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/account/store/products",
				class: "action-card"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-package-variant-plus",
							size: "24",
							color: "#C9A227"
						}, null, _parent, _scopeId));
						_push(`<div class="action-title" data-v-ef90b73c${_scopeId}>إضافة منتج جديد</div><div class="action-desc" data-v-ef90b73c${_scopeId}>رفع المنتجات بسهولة</div>`);
					} else return [
						createVNode(VIcon, {
							icon: "mdi-package-variant-plus",
							size: "24",
							color: "#C9A227"
						}),
						createVNode("div", { class: "action-title" }, "إضافة منتج جديد"),
						createVNode("div", { class: "action-desc" }, "رفع المنتجات بسهولة")
					];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/account/store/campaigns",
				class: "action-card"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-tag-outline",
							size: "24",
							color: "#C9A227"
						}, null, _parent, _scopeId));
						_push(`<div class="action-title" data-v-ef90b73c${_scopeId}>إدارة العروض</div><div class="action-desc" data-v-ef90b73c${_scopeId}>خصومات - كوبونات - باقات</div>`);
					} else return [
						createVNode(VIcon, {
							icon: "mdi-tag-outline",
							size: "24",
							color: "#C9A227"
						}),
						createVNode("div", { class: "action-title" }, "إدارة العروض"),
						createVNode("div", { class: "action-desc" }, "خصومات - كوبونات - باقات")
					];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/account/store/campaigns",
				class: "action-card"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-percent",
							size: "24",
							color: "#C9A227"
						}, null, _parent, _scopeId));
						_push(`<div class="action-title" data-v-ef90b73c${_scopeId}>التسويق بالعمولة</div><div class="action-desc" data-v-ef90b73c${_scopeId}>تفعيل الخدمة وتحديد النسبة</div>`);
					} else return [
						createVNode(VIcon, {
							icon: "mdi-percent",
							size: "24",
							color: "#C9A227"
						}),
						createVNode("div", { class: "action-title" }, "التسويق بالعمولة"),
						createVNode("div", { class: "action-desc" }, "تفعيل الخدمة وتحديد النسبة")
					];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/account/store/influencers",
				class: "action-card"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-account-group-outline",
							size: "24",
							color: "#C9A227"
						}, null, _parent, _scopeId));
						_push(`<div class="action-title" data-v-ef90b73c${_scopeId}>إدارة المسوقين</div><div class="action-desc" data-v-ef90b73c${_scopeId}>قبول الطلبات وتحديد العمولة</div>`);
					} else return [
						createVNode(VIcon, {
							icon: "mdi-account-group-outline",
							size: "24",
							color: "#C9A227"
						}),
						createVNode("div", { class: "action-title" }, "إدارة المسوقين"),
						createVNode("div", { class: "action-desc" }, "قبول الطلبات وتحديد العمولة")
					];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/account/store/banners",
				class: "action-card"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-bullhorn-outline",
							size: "24",
							color: "#C9A227"
						}, null, _parent, _scopeId));
						_push(`<div class="action-title" data-v-ef90b73c${_scopeId}>إدارة الإعلانات</div><div class="action-desc" data-v-ef90b73c${_scopeId}>إنشاء وإدارة الحملات</div>`);
					} else return [
						createVNode(VIcon, {
							icon: "mdi-bullhorn-outline",
							size: "24",
							color: "#C9A227"
						}),
						createVNode("div", { class: "action-title" }, "إدارة الإعلانات"),
						createVNode("div", { class: "action-desc" }, "إنشاء وإدارة الحملات")
					];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/account/store/settings",
				class: "action-card"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-cog-outline",
							size: "24",
							color: "#C9A227"
						}, null, _parent, _scopeId));
						_push(`<div class="action-title" data-v-ef90b73c${_scopeId}>إعدادات المتجر</div><div class="action-desc" data-v-ef90b73c${_scopeId}>الشحن - الاسترجاع - السياسات</div>`);
					} else return [
						createVNode(VIcon, {
							icon: "mdi-cog-outline",
							size: "24",
							color: "#C9A227"
						}),
						createVNode("div", { class: "action-title" }, "إعدادات المتجر"),
						createVNode("div", { class: "action-desc" }, "الشحن - الاسترجاع - السياسات")
					];
				}),
				_: 1
			}, _parent));
			_push(`</div></main></div></div>`);
		};
	}
});
//#endregion
//#region app/pages/account/store/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/store/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var store_default = /*#__PURE__*/ _plugin_vue_export_helper_default(index_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-ef90b73c"]]);

export { store_default as default };
//# sourceMappingURL=store-C3_CrrFz.mjs.map
