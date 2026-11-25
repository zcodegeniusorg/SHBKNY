import { u as useHead$1, N as NuxtLink } from '../virtual/entry.mjs';
import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { a as VBadge, V as VImg } from './VBadge-D78xtx_J.mjs';
import { V as VProgressCircular } from './VProgressCircular-BpY4aHkr.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { defineComponent, ref, watch, computed, mergeProps, withCtx, createVNode, createTextVNode, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrInterpolate, ssrRenderClass, ssrRenderAttr, ssrRenderList, ssrRenderStyle } from 'vue/server-renderer';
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
import './reveal-CFjm-CMq.mjs';
import './VBtn-Bt6xQv9L.mjs';
import './ripple-CvOu6p4v.mjs';
import './density-DwNrJ-q5.mjs';

//#region app/pages/admin/stats.vue?vue&type=script&setup=true&lang.ts
var PAD = 12;
var stats_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "stats",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "إحصائيات المنصة — شبكني" });
		const period = ref("30");
		const stats = ref(null);
		const statsError = ref("");
		const statsLoading = ref(false);
		async function loadStats() {
			statsLoading.value = true;
			statsError.value = "";
			try {
				const res = await api(`/api/v1/admin/dashboard/stats?period=${period.value}`);
				stats.value = res.data;
			} catch (err) {
				statsError.value = mapFetchError(err).message;
			} finally {
				statsLoading.value = false;
			}
		}
		watch(period, () => loadStats());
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
			const _component_BaseButton = BaseButton_default;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "merchant-dashboard-root" }, _attrs))} data-v-a085a4e1><header class="dash-top-header" data-v-a085a4e1><div class="dash-top-inner d-flex align-center justify-space-between flex-wrap" data-v-a085a4e1><div class="d-flex align-center ga-3" data-v-a085a4e1>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/admin",
				class: "dash-brand-lockup d-flex align-center ga-2 text-decoration-none"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<span class="dash-brand-sk" data-v-a085a4e1${_scopeId}>SK</span><div class="dash-brand-text" data-v-a085a4e1${_scopeId}><span class="dash-brand-title" data-v-a085a4e1${_scopeId}>SHBKNY</span><span class="dash-brand-sub" data-v-a085a4e1${_scopeId}>منصة المتاجر والمسوقين والخدمات</span></div>`);
					else return [createVNode("span", { class: "dash-brand-sk" }, "SK"), createVNode("div", { class: "dash-brand-text" }, [createVNode("span", { class: "dash-brand-title" }, "SHBKNY"), createVNode("span", { class: "dash-brand-sub" }, "منصة المتاجر والمسوقين والخدمات")])];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="d-flex align-center ga-3" data-v-a085a4e1>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/",
				class: "btn-dash-preview"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-home-outline",
							size: "16",
							class: "me-1"
						}, null, _parent, _scopeId));
						_push(` الرئيسية `);
					} else return [createVNode(VIcon, {
						icon: "mdi-home-outline",
						size: "16",
						class: "me-1"
					}), createTextVNode(" الرئيسية ")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/admin",
				class: "btn-dash-link"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-view-dashboard-outline",
							size: "16",
							class: "me-1"
						}, null, _parent, _scopeId));
						_push(` لوحة الإدارة `);
					} else return [createVNode(VIcon, {
						icon: "mdi-view-dashboard-outline",
						size: "16",
						class: "me-1"
					}), createTextVNode(" لوحة الإدارة ")];
				}),
				_: 1
			}, _parent));
			_push(`<button class="dash-icon-btn" aria-label="إشعارات" data-v-a085a4e1>`);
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
			_push(`</button><button class="dash-icon-btn" aria-label="مساعدة" data-v-a085a4e1>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-help-circle-outline",
				size: "20"
			}, null, _parent));
			_push(`</button><div class="dash-store-badge d-flex align-center ga-2" data-v-a085a4e1><div class="dash-store-logo" data-v-a085a4e1>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-shield-crown-outline",
				size: "20",
				color: "#FFD700"
			}, null, _parent));
			_push(`</div><div class="dash-store-meta" data-v-a085a4e1><div class="dash-store-name" data-v-a085a4e1>مدير المنصة</div><div class="dash-store-status d-flex align-center" data-v-a085a4e1>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-check-decagram",
				size: "13",
				color: "#1a73e8",
				class: "me-1"
			}, null, _parent));
			_push(`<span data-v-a085a4e1>صلاحيات كاملة</span></div></div></div></div></div></header><div class="dash-body-layout" data-v-a085a4e1><aside class="dash-sidebar" data-v-a085a4e1><div class="sidebar-title-item" data-v-a085a4e1>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-shield-crown-outline",
				size: "18",
				class: "me-2"
			}, null, _parent));
			_push(`<span data-v-a085a4e1>لوحة إدارة المنصة</span></div><nav class="dash-nav-list" data-v-a085a4e1>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/admin",
				class: "dash-nav-link"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-view-dashboard-outline",
							size: "20",
							class: "nav-i"
						}, null, _parent, _scopeId));
						_push(`<span data-v-a085a4e1${_scopeId}>نظرة عامة</span>`);
					} else return [createVNode(VIcon, {
						icon: "mdi-view-dashboard-outline",
						size: "20",
						class: "nav-i"
					}), createVNode("span", null, "نظرة عامة")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/admin/stats",
				class: "dash-nav-link dash-nav-link--active"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-chart-box-outline",
							size: "20",
							class: "nav-i"
						}, null, _parent, _scopeId));
						_push(`<span data-v-a085a4e1${_scopeId}>إحصائيات المنصة</span>`);
					} else return [createVNode(VIcon, {
						icon: "mdi-chart-box-outline",
						size: "20",
						class: "nav-i"
					}), createVNode("span", null, "إحصائيات المنصة")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/admin/users",
				class: "dash-nav-link"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-account-group-outline",
							size: "20",
							class: "nav-i"
						}, null, _parent, _scopeId));
						_push(`<span data-v-a085a4e1${_scopeId}>المستخدمون</span>`);
					} else return [createVNode(VIcon, {
						icon: "mdi-account-group-outline",
						size: "20",
						class: "nav-i"
					}), createVNode("span", null, "المستخدمون")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/admin/stores",
				class: "dash-nav-link"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-store-outline",
							size: "20",
							class: "nav-i"
						}, null, _parent, _scopeId));
						_push(`<span data-v-a085a4e1${_scopeId}>إدارة المتاجر</span>`);
					} else return [createVNode(VIcon, {
						icon: "mdi-store-outline",
						size: "20",
						class: "nav-i"
					}), createVNode("span", null, "إدارة المتاجر")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/admin/influencers",
				class: "dash-nav-link"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-account-star-outline",
							size: "20",
							class: "nav-i"
						}, null, _parent, _scopeId));
						_push(`<span data-v-a085a4e1${_scopeId}>المشاهير</span>`);
					} else return [createVNode(VIcon, {
						icon: "mdi-account-star-outline",
						size: "20",
						class: "nav-i"
					}), createVNode("span", null, "المشاهير")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/admin/reports",
				class: "dash-nav-link"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-flag-outline",
							size: "20",
							class: "nav-i"
						}, null, _parent, _scopeId));
						_push(`<span data-v-a085a4e1${_scopeId}>البلاغات</span>`);
					} else return [createVNode(VIcon, {
						icon: "mdi-flag-outline",
						size: "20",
						class: "nav-i"
					}), createVNode("span", null, "البلاغات")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/admin/withdrawals",
				class: "dash-nav-link"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-cash-remove",
							size: "20",
							class: "nav-i"
						}, null, _parent, _scopeId));
						_push(`<span data-v-a085a4e1${_scopeId}>طلبات السحب</span>`);
					} else return [createVNode(VIcon, {
						icon: "mdi-cash-remove",
						size: "20",
						class: "nav-i"
					}), createVNode("span", null, "طلبات السحب")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/admin/settings",
				class: "dash-nav-link"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-cog-outline",
							size: "20",
							class: "nav-i"
						}, null, _parent, _scopeId));
						_push(`<span data-v-a085a4e1${_scopeId}>الإعدادات</span>`);
					} else return [createVNode(VIcon, {
						icon: "mdi-cog-outline",
						size: "20",
						class: "nav-i"
					}), createVNode("span", null, "الإعدادات")];
				}),
				_: 1
			}, _parent));
			_push(`</nav></aside><main class="dash-main-area" data-v-a085a4e1><div class="d-flex align-center justify-space-between flex-wrap ga-3 mb-4" data-v-a085a4e1><div class="dash-filter-box d-flex align-center ga-2" data-v-a085a4e1>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-calendar-outline",
				size: "18",
				color: "#C9A227"
			}, null, _parent));
			_push(`<span class="text-caption text-slate-500" data-v-a085a4e1>الفترة</span><select class="dash-select" data-v-a085a4e1><option value="30" data-v-a085a4e1${ssrIncludeBooleanAttr(Array.isArray(unref(period)) ? ssrLooseContain(unref(period), "30") : ssrLooseEqual(unref(period), "30")) ? " selected" : ""}>آخر 30 يوماَ</option><option value="7" data-v-a085a4e1${ssrIncludeBooleanAttr(Array.isArray(unref(period)) ? ssrLooseContain(unref(period), "7") : ssrLooseEqual(unref(period), "7")) ? " selected" : ""}>آخر 7 أيام</option><option value="month" data-v-a085a4e1${ssrIncludeBooleanAttr(Array.isArray(unref(period)) ? ssrLooseContain(unref(period), "month") : ssrLooseEqual(unref(period), "month")) ? " selected" : ""}>هذا الشهر</option></select></div><div class="dash-page-title text-end" data-v-a085a4e1><div class="d-flex align-center ga-2 justify-end" data-v-a085a4e1>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-chart-timeline-variant-shimmer",
				size: "24",
				color: "#C9A227"
			}, null, _parent));
			_push(`<h1 class="dash-heading" data-v-a085a4e1>إحصائيات المنصة</h1></div><p class="dash-subheading" data-v-a085a4e1>أداء كل متاجر المنصة بشكل تفصيلي في الوقت الحقيقي</p></div></div><div class="dash-metrics-grid mb-5" data-v-a085a4e1><div class="metric-card" data-v-a085a4e1><div class="metric-card-icon" data-v-a085a4e1>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-trending-up",
				size: "22",
				color: "#C9A227"
			}, null, _parent));
			_push(`</div><div class="metric-card-label" data-v-a085a4e1>صافي الربح</div><div class="metric-card-val" data-v-a085a4e1>${ssrInterpolate(fmtMoney(unref(stats)?.net_profit))} <small data-v-a085a4e1>${ssrInterpolate(unref(currency))}</small></div></div><div class="metric-card" data-v-a085a4e1><div class="metric-card-icon" data-v-a085a4e1>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-percent",
				size: "22",
				color: "#C9A227"
			}, null, _parent));
			_push(`</div><div class="metric-card-label" data-v-a085a4e1>العمولات للمسوقين</div><div class="metric-card-val" data-v-a085a4e1>${ssrInterpolate(fmtMoney(unref(stats)?.commissions))} <small data-v-a085a4e1>${ssrInterpolate(unref(currency))}</small></div></div><div class="metric-card" data-v-a085a4e1><div class="metric-card-icon" data-v-a085a4e1>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-cart-outline",
				size: "22",
				color: "#C9A227"
			}, null, _parent));
			_push(`</div><div class="metric-card-label" data-v-a085a4e1>المبيعات</div><div class="metric-card-val" data-v-a085a4e1>${ssrInterpolate(fmtMoney(unref(stats)?.sales))} <small data-v-a085a4e1>${ssrInterpolate(unref(currency))}</small></div><div class="${ssrRenderClass([trendClass(unref(stats)?.trends?.sales), "metric-trend"])}" data-v-a085a4e1>`);
			_push(ssrRenderComponent(VIcon, {
				icon: trendIcon(unref(stats)?.trends?.sales),
				size: "14"
			}, null, _parent));
			_push(` ${ssrInterpolate(trendText(unref(stats)?.trends?.sales))}</div></div><div class="metric-card" data-v-a085a4e1><div class="metric-card-icon" data-v-a085a4e1>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-package-variant-closed",
				size: "22",
				color: "#C9A227"
			}, null, _parent));
			_push(`</div><div class="metric-card-label" data-v-a085a4e1>الطلبات</div><div class="metric-card-val" data-v-a085a4e1>${ssrInterpolate(fmtNum(unref(stats)?.orders_count))}</div><div class="${ssrRenderClass([trendClass(unref(stats)?.trends?.orders), "metric-trend"])}" data-v-a085a4e1>`);
			_push(ssrRenderComponent(VIcon, {
				icon: trendIcon(unref(stats)?.trends?.orders),
				size: "14"
			}, null, _parent));
			_push(` ${ssrInterpolate(trendText(unref(stats)?.trends?.orders))}</div></div><div class="metric-card" data-v-a085a4e1><div class="metric-card-icon" data-v-a085a4e1>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-account-group-outline",
				size: "22",
				color: "#C9A227"
			}, null, _parent));
			_push(`</div><div class="metric-card-label" data-v-a085a4e1>الزوار</div><div class="metric-card-val" data-v-a085a4e1>${ssrInterpolate(fmtNum(unref(stats)?.visitors))}</div><div class="${ssrRenderClass([trendClass(unref(stats)?.trends?.visitors), "metric-trend"])}" data-v-a085a4e1>`);
			_push(ssrRenderComponent(VIcon, {
				icon: trendIcon(unref(stats)?.trends?.visitors),
				size: "14"
			}, null, _parent));
			_push(` ${ssrInterpolate(trendText(unref(stats)?.trends?.visitors))}</div></div><div class="metric-card" data-v-a085a4e1><div class="metric-card-icon" data-v-a085a4e1>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-eye-outline",
				size: "22",
				color: "#C9A227"
			}, null, _parent));
			_push(`</div><div class="metric-card-label" data-v-a085a4e1>المشاهدات</div><div class="metric-card-val" data-v-a085a4e1>${ssrInterpolate(fmtNum(unref(stats)?.views))}</div><div class="${ssrRenderClass([trendClass(unref(stats)?.trends?.views), "metric-trend"])}" data-v-a085a4e1>`);
			_push(ssrRenderComponent(VIcon, {
				icon: trendIcon(unref(stats)?.trends?.views),
				size: "14"
			}, null, _parent));
			_push(` ${ssrInterpolate(trendText(unref(stats)?.trends?.views))}</div></div></div><div class="dash-charts-row mb-5" data-v-a085a4e1><div class="dash-box chart-box-wide" data-v-a085a4e1><div class="dash-box-head d-flex align-center justify-space-between mb-2" data-v-a085a4e1><div class="chart-legend d-flex align-center ga-3" data-v-a085a4e1><span class="legend-item" data-v-a085a4e1><span class="dot dot-blue" data-v-a085a4e1></span> المبيعات</span><span class="legend-item" data-v-a085a4e1><span class="dot dot-yellow" data-v-a085a4e1></span> الطلبات</span></div><h3 class="dash-box-title" data-v-a085a4e1>المبيعات والطلبات</h3></div><div class="chart-img-wrap" data-v-a085a4e1><svg class="dash-svg-chart" viewBox="0 0 320 200" role="img" aria-label="خط المبيعات والطلبات" data-v-a085a4e1><g class="dash-grid" data-v-a085a4e1><line x1="0" y1="50" x2="320" y2="50" data-v-a085a4e1></line><line x1="0" y1="100" x2="320" y2="100" data-v-a085a4e1></line><line x1="0" y1="150" x2="320" y2="150" data-v-a085a4e1></line></g>`);
			if (unref(salesPoints).length) _push(`<polyline class="dash-line sales"${ssrRenderAttr("points", unref(salesPoints))} fill="none" data-v-a085a4e1></polyline>`);
			else _push(`<!---->`);
			if (unref(ordersPoints).length) _push(`<polyline class="dash-line orders"${ssrRenderAttr("points", unref(ordersPoints))} fill="none" data-v-a085a4e1></polyline>`);
			else _push(`<!---->`);
			if (!unref(hasDailyData)) _push(`<text x="160" y="105" text-anchor="middle" class="dash-empty-txt" data-v-a085a4e1>لا توجد بيانات كافية للفترة المحددة</text>`);
			else _push(`<!---->`);
			_push(`</svg></div></div><div class="dash-box chart-box-narrow" data-v-a085a4e1><div class="dash-box-head mb-2 text-end" data-v-a085a4e1><h3 class="dash-box-title" data-v-a085a4e1>مصادر الزيارات</h3></div><div class="chart-img-wrap" data-v-a085a4e1><div class="dash-donut-wrap d-flex flex-column align-center" data-v-a085a4e1><svg class="dash-donut" viewBox="0 0 120 120" role="img" aria-label="مصادر الزيارات" data-v-a085a4e1><circle cx="60" cy="60" r="48" fill="none" stroke="#EEF1F6" stroke-width="16" data-v-a085a4e1></circle><!--[-->`);
			ssrRenderList(unref(donutSegments), (seg) => {
				_push(`<circle cx="60" cy="60" r="48" fill="none"${ssrRenderAttr("stroke", seg.color)} stroke-width="16"${ssrRenderAttr("stroke-dasharray", seg.dash)}${ssrRenderAttr("stroke-dashoffset", seg.offset)} transform="rotate(-90 60 60)" data-v-a085a4e1></circle>`);
			});
			_push(`<!--]--><text x="60" y="57" text-anchor="middle" class="dash-donut-center-num" data-v-a085a4e1>${ssrInterpolate(fmtNum(unref(donutTotal)))}</text><text x="60" y="72" text-anchor="middle" class="dash-donut-center-lbl" data-v-a085a4e1>زيارة</text></svg><div class="dash-donut-legend" data-v-a085a4e1><!--[-->`);
			ssrRenderList(unref(donutSegments), (s) => {
				_push(`<span class="dash-donut-legend-item" data-v-a085a4e1><span class="dot" style="${ssrRenderStyle({ background: s.color })}" data-v-a085a4e1></span> ${ssrInterpolate(s.name)} (${ssrInterpolate(s.percent)}%) </span>`);
			});
			_push(`<!--]--></div></div></div></div></div><div class="dash-tables-row mb-5" data-v-a085a4e1><div class="dash-box table-box" data-v-a085a4e1><div class="dash-box-head d-flex align-center justify-space-between mb-3" data-v-a085a4e1>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/admin/influencers",
				class: "btn-box-more"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`عرض جميع المسوقين &lt;`);
					else return [createTextVNode("عرض جميع المسوقين <")];
				}),
				_: 1
			}, _parent));
			_push(`<div class="d-flex align-center ga-1" data-v-a085a4e1>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-trophy-outline",
				size: "18",
				color: "#C9A227"
			}, null, _parent));
			_push(`<h3 class="dash-box-title" data-v-a085a4e1>أداء المسوقين (الأعلى مبيعاَ)</h3></div></div><div class="dash-table-wrap" data-v-a085a4e1><table class="dash-table" data-v-a085a4e1><thead data-v-a085a4e1><tr data-v-a085a4e1><th data-v-a085a4e1>الطلبات</th><th data-v-a085a4e1>العمولة</th><th data-v-a085a4e1>المبيعات</th><th data-v-a085a4e1>المسوق</th><th data-v-a085a4e1>#</th></tr></thead><tbody data-v-a085a4e1><!--[-->`);
			ssrRenderList(unref(topPromoters), (p, i) => {
				_push(`<tr data-v-a085a4e1><td data-v-a085a4e1>${ssrInterpolate(fmtNum(p.orders))}</td><td data-v-a085a4e1>${ssrInterpolate(fmtMoney(p.commission))} ${ssrInterpolate(unref(currency))}</td><td data-v-a085a4e1>${ssrInterpolate(fmtMoney(p.sales))} ${ssrInterpolate(unref(currency))}</td><td class="font-weight-bold" data-v-a085a4e1>${ssrInterpolate(p.name)}</td><td data-v-a085a4e1><span class="${ssrRenderClass([rankClass(i + 1), "rank-circle"])}" data-v-a085a4e1>${ssrInterpolate(i + 1)}</span></td></tr>`);
			});
			_push(`<!--]-->`);
			if (!unref(topPromoters).length) _push(`<tr data-v-a085a4e1><td colspan="5" class="dash-empty-cell" data-v-a085a4e1>لا توجد مبيعات عبر المسوقين في هذه الفترة</td></tr>`);
			else _push(`<!---->`);
			_push(`</tbody></table></div></div><div class="dash-box table-box" data-v-a085a4e1><div class="dash-box-head d-flex align-center justify-space-between mb-3" data-v-a085a4e1>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/admin/stores",
				class: "btn-box-more"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`إدارة المتاجر &lt;`);
					else return [createTextVNode("إدارة المتاجر <")];
				}),
				_: 1
			}, _parent));
			_push(`<div class="d-flex align-center ga-1" data-v-a085a4e1>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-crown-outline",
				size: "18",
				color: "#C9A227"
			}, null, _parent));
			_push(`<h3 class="dash-box-title" data-v-a085a4e1>أكثر المنتجات مبيعاَ</h3></div></div><div class="dash-table-wrap" data-v-a085a4e1><table class="dash-table" data-v-a085a4e1><thead data-v-a085a4e1><tr data-v-a085a4e1><th data-v-a085a4e1>الكمية</th><th data-v-a085a4e1>المبيعات</th><th data-v-a085a4e1>المنتج</th><th data-v-a085a4e1>#</th></tr></thead><tbody data-v-a085a4e1><!--[-->`);
			ssrRenderList(unref(topProducts), (p, i) => {
				_push(`<tr data-v-a085a4e1><td data-v-a085a4e1>${ssrInterpolate(fmtNum(p.quantity))}</td><td data-v-a085a4e1>${ssrInterpolate(fmtMoney(p.sales))} ${ssrInterpolate(unref(currency))}</td><td class="font-weight-bold" data-v-a085a4e1>${ssrInterpolate(p.name)}</td><td data-v-a085a4e1><span class="${ssrRenderClass([rankClass(i + 1), "rank-circle"])}" data-v-a085a4e1>${ssrInterpolate(i + 1)}</span></td></tr>`);
			});
			_push(`<!--]-->`);
			if (!unref(topProducts).length) _push(`<tr data-v-a085a4e1><td colspan="4" class="dash-empty-cell" data-v-a085a4e1>لا توجد مبيعات منتجات في هذه الفترة</td></tr>`);
			else _push(`<!---->`);
			_push(`</tbody></table></div></div></div><div class="dash-lower-row mb-5" data-v-a085a4e1><div class="dash-box" data-v-a085a4e1><div class="dash-box-head mb-3 text-end" data-v-a085a4e1><div class="d-flex align-center ga-1 justify-end" data-v-a085a4e1>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-earth",
				size: "18",
				color: "#C9A227"
			}, null, _parent));
			_push(`<h3 class="dash-box-title" data-v-a085a4e1>توزيع العملاء حسب الدولة</h3></div></div><div class="map-and-list d-flex align-center ga-3" data-v-a085a4e1><div class="country-list flex-grow-1" data-v-a085a4e1><!--[-->`);
			ssrRenderList(unref(countries), (c) => {
				_push(`<div class="country-item d-flex justify-space-between" data-v-a085a4e1><span data-v-a085a4e1>${ssrInterpolate(countryLabel(c))}</span> <strong data-v-a085a4e1>${ssrInterpolate(c.percent)}%</strong></div>`);
			});
			_push(`<!--]-->`);
			if (!unref(countries).length) _push(`<div class="country-item dash-empty-cell" data-v-a085a4e1>لا توجد طلبات في الفترة المحددة</div>`);
			else _push(`<!---->`);
			_push(`</div><div class="map-graphic" data-v-a085a4e1>`);
			_push(ssrRenderComponent(VImg, {
				src: "/images/dash-map.jpg",
				width: "130",
				height: "130",
				cover: "",
				class: "rounded-lg"
			}, null, _parent));
			_push(`</div></div></div><div class="dash-box" data-v-a085a4e1><div class="dash-box-head mb-3 text-end" data-v-a085a4e1><div class="d-flex align-center ga-1 justify-end" data-v-a085a4e1>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-account-switch-outline",
				size: "18",
				color: "#C9A227"
			}, null, _parent));
			_push(`<h3 class="dash-box-title" data-v-a085a4e1>سلوك العملاء</h3></div></div><div class="funnel-container" data-v-a085a4e1><div class="funnel-step f-step-1" data-v-a085a4e1><span data-v-a085a4e1>تصفح المنتجات ${ssrInterpolate(fmtNum(unref(stats)?.funnel?.views))}</span></div><div class="funnel-step f-step-2" data-v-a085a4e1><span data-v-a085a4e1>إضافة إلى السلة (${ssrInterpolate(fmtPct(unref(stats)?.funnel?.rates?.carts))}%) ${ssrInterpolate(fmtNum(unref(stats)?.funnel?.carts))}</span></div><div class="funnel-step f-step-3" data-v-a085a4e1><span data-v-a085a4e1>بدء الشراء (${ssrInterpolate(fmtPct(unref(stats)?.funnel?.rates?.checkouts))}%) ${ssrInterpolate(fmtNum(unref(stats)?.funnel?.checkouts))}</span></div><div class="funnel-step f-step-4" data-v-a085a4e1><span data-v-a085a4e1>إتمام الطلب (${ssrInterpolate(fmtPct(unref(stats)?.funnel?.rates?.purchases))}%) ${ssrInterpolate(fmtNum(unref(stats)?.funnel?.purchases))}</span></div></div></div><div class="dash-box" data-v-a085a4e1><div class="dash-box-head mb-3 text-end" data-v-a085a4e1><div class="d-flex align-center ga-1 justify-end" data-v-a085a4e1>`);
			_push(ssrRenderComponent(VIcon, {
				icon: "mdi-star-outline",
				size: "18",
				color: "#C9A227"
			}, null, _parent));
			_push(`<h3 class="dash-box-title" data-v-a085a4e1>تقييم المنصة</h3></div></div><div class="store-rating-summary text-center mb-3" data-v-a085a4e1><div class="d-flex align-center justify-center ga-1" data-v-a085a4e1><span class="rating-large-num" data-v-a085a4e1>${ssrInterpolate(unref(ratingValue) != null ? unref(ratingValue).toFixed(1) : "—")}</span><span class="text-slate-400" data-v-a085a4e1>/ 5</span></div><div class="stars-gold my-1" data-v-a085a4e1><!--[-->`);
			ssrRenderList(5, (i) => {
				_push(ssrRenderComponent(VIcon, {
					key: i,
					icon: i <= unref(ratingFloor) ? "mdi-star" : "mdi-star-outline",
					size: "16",
					color: "#FFD700"
				}, null, _parent));
			});
			_push(`<!--]--></div><div class="text-caption text-slate-500" data-v-a085a4e1>(${ssrInterpolate(fmtNum(unref(stats)?.rating?.count))} تقييم)</div></div><div class="rating-breakdown" data-v-a085a4e1><!--[-->`);
			ssrRenderList(unref(ratingBars), (bar) => {
				_push(`<div class="${ssrRenderClass([{ mb: bar.rating > 1 ? "mb-1" : "" }, "rating-bar-line d-flex align-center ga-2"])}" data-v-a085a4e1><span class="bar-lbl" data-v-a085a4e1>${ssrInterpolate(starLabel(bar.rating))}</span><div class="bar-track" data-v-a085a4e1><div class="bar-fill" style="${ssrRenderStyle({ width: `${bar.percent}%` })}" data-v-a085a4e1></div></div><span class="bar-pct" data-v-a085a4e1>${ssrInterpolate(bar.percent)}%</span></div>`);
			});
			_push(`<!--]--></div></div></div><div class="dash-actions-grid" data-v-a085a4e1>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/admin/stores",
				class: "action-card"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-store-plus-outline",
							size: "24",
							color: "#C9A227"
						}, null, _parent, _scopeId));
						_push(`<div class="action-title" data-v-a085a4e1${_scopeId}>إدارة المتاجر</div><div class="action-desc" data-v-a085a4e1${_scopeId}>اعتماد وإدارة المتاجر</div>`);
					} else return [
						createVNode(VIcon, {
							icon: "mdi-store-plus-outline",
							size: "24",
							color: "#C9A227"
						}),
						createVNode("div", { class: "action-title" }, "إدارة المتاجر"),
						createVNode("div", { class: "action-desc" }, "اعتماد وإدارة المتاجر")
					];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/admin/influencers",
				class: "action-card"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-account-star-plus-outline",
							size: "24",
							color: "#C9A227"
						}, null, _parent, _scopeId));
						_push(`<div class="action-title" data-v-a085a4e1${_scopeId}>إدارة المشاهير</div><div class="action-desc" data-v-a085a4e1${_scopeId}>اعتماد المسوقين والتحقق</div>`);
					} else return [
						createVNode(VIcon, {
							icon: "mdi-account-star-plus-outline",
							size: "24",
							color: "#C9A227"
						}),
						createVNode("div", { class: "action-title" }, "إدارة المشاهير"),
						createVNode("div", { class: "action-desc" }, "اعتماد المسوقين والتحقق")
					];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/admin/withdrawals",
				class: "action-card"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-cash-remove",
							size: "24",
							color: "#C9A227"
						}, null, _parent, _scopeId));
						_push(`<div class="action-title" data-v-a085a4e1${_scopeId}>طلبات السحب</div><div class="action-desc" data-v-a085a4e1${_scopeId}>معالجة طلبات السحب</div>`);
					} else return [
						createVNode(VIcon, {
							icon: "mdi-cash-remove",
							size: "24",
							color: "#C9A227"
						}),
						createVNode("div", { class: "action-title" }, "طلبات السحب"),
						createVNode("div", { class: "action-desc" }, "معالجة طلبات السحب")
					];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/admin/reports",
				class: "action-card"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-flag-outline",
							size: "24",
							color: "#C9A227"
						}, null, _parent, _scopeId));
						_push(`<div class="action-title" data-v-a085a4e1${_scopeId}>البلاغات</div><div class="action-desc" data-v-a085a4e1${_scopeId}>مراجعة البلاغات والردود</div>`);
					} else return [
						createVNode(VIcon, {
							icon: "mdi-flag-outline",
							size: "24",
							color: "#C9A227"
						}),
						createVNode("div", { class: "action-title" }, "البلاغات"),
						createVNode("div", { class: "action-desc" }, "مراجعة البلاغات والردود")
					];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/admin/coupons",
				class: "action-card"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-ticket-percent-outline",
							size: "24",
							color: "#C9A227"
						}, null, _parent, _scopeId));
						_push(`<div class="action-title" data-v-a085a4e1${_scopeId}>الكوبونات</div><div class="action-desc" data-v-a085a4e1${_scopeId}>خصومات وكوبونات المنصة</div>`);
					} else return [
						createVNode(VIcon, {
							icon: "mdi-ticket-percent-outline",
							size: "24",
							color: "#C9A227"
						}),
						createVNode("div", { class: "action-title" }, "الكوبونات"),
						createVNode("div", { class: "action-desc" }, "خصومات وكوبونات المنصة")
					];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/admin/settings",
				class: "action-card"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(VIcon, {
							icon: "mdi-cog-outline",
							size: "24",
							color: "#C9A227"
						}, null, _parent, _scopeId));
						_push(`<div class="action-title" data-v-a085a4e1${_scopeId}>الإعدادات</div><div class="action-desc" data-v-a085a4e1${_scopeId}>الإعدادات العامة للمنصة</div>`);
					} else return [
						createVNode(VIcon, {
							icon: "mdi-cog-outline",
							size: "24",
							color: "#C9A227"
						}),
						createVNode("div", { class: "action-title" }, "الإعدادات"),
						createVNode("div", { class: "action-desc" }, "الإعدادات العامة للمنصة")
					];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
			if (unref(statsLoading) && !unref(stats)) {
				_push(`<div class="dash-box mt-5 text-center" data-v-a085a4e1>`);
				_push(ssrRenderComponent(VProgressCircular, {
					indeterminate: "",
					color: "primary",
					size: "36",
					class: "mb-2"
				}, null, _parent));
				_push(`<span class="text-caption text-slate-500" data-v-a085a4e1>جارٍ تحميل إحصائيات المنصة…</span></div>`);
			} else if (unref(statsError) && !unref(stats)) {
				_push(`<div class="dash-box mt-5 text-center" data-v-a085a4e1>`);
				_push(ssrRenderComponent(VIcon, {
					icon: "mdi-alert-circle-outline",
					size: "28",
					color: "error",
					class: "mb-2"
				}, null, _parent));
				_push(`<div class="font-weight-bold text-ink mb-1" data-v-a085a4e1>تعذّر تحميل الإحصائيات</div><div class="text-caption text-slate-500 mb-3" data-v-a085a4e1>${ssrInterpolate(unref(statsError))}</div>`);
				_push(ssrRenderComponent(_component_BaseButton, {
					label: "إعادة المحاولة",
					color: "primary",
					size: "small",
					onClick: loadStats
				}, null, _parent));
				_push(`</div>`);
			} else _push(`<!---->`);
			_push(`</main></div></div>`);
		};
	}
});
//#endregion
//#region app/pages/admin/stats.vue
var _sfc_setup = stats_vue_vue_type_script_setup_true_lang_default.setup;
stats_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/stats.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var stats_default = /*#__PURE__*/ _plugin_vue_export_helper_default(stats_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-a085a4e1"]]);

export { stats_default as default };
//# sourceMappingURL=stats-DLk8PDu8.mjs.map
