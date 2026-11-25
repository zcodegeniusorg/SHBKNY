import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VContainer } from './VContainer-CY_RKhVu.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { V as VExpansionPanels, a as VExpansionPanel, c as VExpansionPanelText } from './VExpansionPanels-CbuBNDUx.mjs';
import { defineComponent, mergeProps, withCtx, unref, createVNode, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
import '../virtual/entry.mjs';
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
import './VCard-DcnrgeKe.mjs';
import './intersect-CAzPcS77.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './ripple-CvOu6p4v.mjs';
import './reveal-CFjm-CMq.mjs';
import './VBadge-D78xtx_J.mjs';
import './VAvatar-BATixjWT.mjs';
import './transitions-B-gL5Oud.mjs';
import './lazy-Dn7hnJ-7.mjs';

//#region app/pages/guide.vue?vue&type=script&setup=true&lang.ts
var guide_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "guide",
	__ssrInlineRender: true,
	setup(__props) {
		const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseCard = BaseCard_default;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "shk-page" }, _attrs))} data-v-f8a44234>`);
			_push(ssrRenderComponent(VContainer, {
				"max-width": "var(--shk-container-max-width)",
				class: "py-8"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="d-flex align-center gap-2 mb-2" data-aos="fade-down" data-aos-duration="800" data-v-f8a44234${_scopeId}><div class="store-section-bar" data-v-f8a44234${_scopeId}></div><h1 class="text-h4 font-weight-bold text-ink" data-v-f8a44234${_scopeId}>دليل استخدام منصة شبكني</h1></div><p class="text-body-1 text-slate-600 mb-8" data-v-f8a44234${_scopeId}> شرح كامل لكل ما وصلت إليه المنصة حتى يوم ${ssrInterpolate(unref(today))} — لكل الأدوار: العميل، صاحب المتجر، والإدارة. </p>`);
						_push(ssrRenderComponent(_component_BaseCard, {
							class: "pa-6 mb-8",
							"data-aos": "fade-up"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<h2 class="text-h6 font-weight-bold mb-4" data-v-f8a44234${_scopeId}>محتويات الدليل</h2><div class="d-flex flex-column ga-2" data-v-f8a44234${_scopeId}><a href="#roles" class="guide-toc-link" data-v-f8a44234${_scopeId}>١. أنواع الحسابات والأدوار</a><a href="#customer" class="guide-toc-link" data-v-f8a44234${_scopeId}>٢. رحلة العميل (تسوّق وشراء)</a><a href="#store" class="guide-toc-link" data-v-f8a44234${_scopeId}>٣. حساب صاحب المتجر</a><a href="#home" class="guide-toc-link" data-v-f8a44234${_scopeId}>٤. أقسام الصفحة الرئيسية</a><a href="#admin" class="guide-toc-link" data-v-f8a44234${_scopeId}>٥. لوحة الإدارة</a><a href="#payments" class="guide-toc-link" data-v-f8a44234${_scopeId}>٦. الدفع وحالات الطلب</a><a href="#accounts" class="guide-toc-link" data-v-f8a44234${_scopeId}>٧. إدارة الحساب</a><a href="#influencers" class="guide-toc-link guide-toc-highlight" data-v-f8a44234${_scopeId}>٨. نظام المشاهير — الدورة الكاملة ✦</a><a href="#faq" class="guide-toc-link" data-v-f8a44234${_scopeId}>٩. أسئلة شائعة أثناء الاختبار</a></div>`);
								else return [createVNode("h2", { class: "text-h6 font-weight-bold mb-4" }, "محتويات الدليل"), createVNode("div", { class: "d-flex flex-column ga-2" }, [
									createVNode("a", {
										href: "#roles",
										class: "guide-toc-link"
									}, "١. أنواع الحسابات والأدوار"),
									createVNode("a", {
										href: "#customer",
										class: "guide-toc-link"
									}, "٢. رحلة العميل (تسوّق وشراء)"),
									createVNode("a", {
										href: "#store",
										class: "guide-toc-link"
									}, "٣. حساب صاحب المتجر"),
									createVNode("a", {
										href: "#home",
										class: "guide-toc-link"
									}, "٤. أقسام الصفحة الرئيسية"),
									createVNode("a", {
										href: "#admin",
										class: "guide-toc-link"
									}, "٥. لوحة الإدارة"),
									createVNode("a", {
										href: "#payments",
										class: "guide-toc-link"
									}, "٦. الدفع وحالات الطلب"),
									createVNode("a", {
										href: "#accounts",
										class: "guide-toc-link"
									}, "٧. إدارة الحساب"),
									createVNode("a", {
										href: "#influencers",
										class: "guide-toc-link guide-toc-highlight"
									}, "٨. نظام المشاهير — الدورة الكاملة ✦"),
									createVNode("a", {
										href: "#faq",
										class: "guide-toc-link"
									}, "٩. أسئلة شائعة أثناء الاختبار")
								])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`<section id="roles" class="guide-section" data-aos="fade-up" data-v-f8a44234${_scopeId}><h2 class="text-h5 font-weight-bold mb-4" data-v-f8a44234${_scopeId}>١. أنواع الحسابات والأدوار</h2>`);
						_push(ssrRenderComponent(VRow, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5 h-100" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(`<div class="d-flex align-center gap-2 mb-3" data-v-f8a44234${_scopeId}>`);
														_push(ssrRenderComponent(VIcon, { color: "accent" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`mdi-account`);
																else return [createTextVNode("mdi-account")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(`<h3 class="font-weight-bold" data-v-f8a44234${_scopeId}>عميل</h3></div><p class="text-body-2 text-slate-600 mb-3" data-v-f8a44234${_scopeId}>حساب افتراضي عند التسجيل.</p><ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}>تصفح المنتجات والمتاجر والتصنيفات</li><li data-v-f8a44234${_scopeId}>البحث والاقتراحات التلقائية</li><li data-v-f8a44234${_scopeId}>إضافة للسلة وإتمام الطلب</li><li data-v-f8a44234${_scopeId}>متابعة طلباته وإلغاءها/النزاع</li><li data-v-f8a44234${_scopeId}>إدارة ملفه وعناوينه وإعداداته</li><li data-v-f8a44234${_scopeId}>الموافقة على سياسات الاستخدام</li></ul>`);
													} else return [
														createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, { color: "accent" }, {
															default: withCtx(() => [createTextVNode("mdi-account")]),
															_: 1
														}), createVNode("h3", { class: "font-weight-bold" }, "عميل")]),
														createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, "حساب افتراضي عند التسجيل."),
														createVNode("ul", { class: "guide-list" }, [
															createVNode("li", null, "تصفح المنتجات والمتاجر والتصنيفات"),
															createVNode("li", null, "البحث والاقتراحات التلقائية"),
															createVNode("li", null, "إضافة للسلة وإتمام الطلب"),
															createVNode("li", null, "متابعة طلباته وإلغاءها/النزاع"),
															createVNode("li", null, "إدارة ملفه وعناوينه وإعداداته"),
															createVNode("li", null, "الموافقة على سياسات الاستخدام")
														])
													];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
												default: withCtx(() => [
													createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, { color: "accent" }, {
														default: withCtx(() => [createTextVNode("mdi-account")]),
														_: 1
													}), createVNode("h3", { class: "font-weight-bold" }, "عميل")]),
													createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, "حساب افتراضي عند التسجيل."),
													createVNode("ul", { class: "guide-list" }, [
														createVNode("li", null, "تصفح المنتجات والمتاجر والتصنيفات"),
														createVNode("li", null, "البحث والاقتراحات التلقائية"),
														createVNode("li", null, "إضافة للسلة وإتمام الطلب"),
														createVNode("li", null, "متابعة طلباته وإلغاءها/النزاع"),
														createVNode("li", null, "إدارة ملفه وعناوينه وإعداداته"),
														createVNode("li", null, "الموافقة على سياسات الاستخدام")
													])
												]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5 h-100" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(`<div class="d-flex align-center gap-2 mb-3" data-v-f8a44234${_scopeId}>`);
														_push(ssrRenderComponent(VIcon, { color: "primary" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`mdi-store`);
																else return [createTextVNode("mdi-store")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(`<h3 class="font-weight-bold" data-v-f8a44234${_scopeId}>صاحب متجر</h3></div><p class="text-body-2 text-slate-600 mb-3" data-v-f8a44234${_scopeId}>يُنشئ متجرًا من «انضم كمتجر»، ويُعتمد من الإدارة.</p><ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}>إدارة منتجاته (إنشاء/تعديل/نسخ/نشر/أرشفة/مخزون)</li><li data-v-f8a44234${_scopeId}>استلام طلباته الفرعية وتغيير حالاتها</li><li data-v-f8a44234${_scopeId}>رفع بانرات وشرائط ترويج للمتجر</li><li data-v-f8a44234${_scopeId}>التحكم بأقسام صفحة متجره (إظهار/إخفاء/ترتيب)</li><li data-v-f8a44234${_scopeId}>رفع شعار وصورة غلاف المتجر</li><li data-v-f8a44234${_scopeId}>تحديد سياسات الشحن والاسترجاع والضمان</li></ul>`);
													} else return [
														createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, { color: "primary" }, {
															default: withCtx(() => [createTextVNode("mdi-store")]),
															_: 1
														}), createVNode("h3", { class: "font-weight-bold" }, "صاحب متجر")]),
														createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, "يُنشئ متجرًا من «انضم كمتجر»، ويُعتمد من الإدارة."),
														createVNode("ul", { class: "guide-list" }, [
															createVNode("li", null, "إدارة منتجاته (إنشاء/تعديل/نسخ/نشر/أرشفة/مخزون)"),
															createVNode("li", null, "استلام طلباته الفرعية وتغيير حالاتها"),
															createVNode("li", null, "رفع بانرات وشرائط ترويج للمتجر"),
															createVNode("li", null, "التحكم بأقسام صفحة متجره (إظهار/إخفاء/ترتيب)"),
															createVNode("li", null, "رفع شعار وصورة غلاف المتجر"),
															createVNode("li", null, "تحديد سياسات الشحن والاسترجاع والضمان")
														])
													];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
												default: withCtx(() => [
													createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, { color: "primary" }, {
														default: withCtx(() => [createTextVNode("mdi-store")]),
														_: 1
													}), createVNode("h3", { class: "font-weight-bold" }, "صاحب متجر")]),
													createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, "يُنشئ متجرًا من «انضم كمتجر»، ويُعتمد من الإدارة."),
													createVNode("ul", { class: "guide-list" }, [
														createVNode("li", null, "إدارة منتجاته (إنشاء/تعديل/نسخ/نشر/أرشفة/مخزون)"),
														createVNode("li", null, "استلام طلباته الفرعية وتغيير حالاتها"),
														createVNode("li", null, "رفع بانرات وشرائط ترويج للمتجر"),
														createVNode("li", null, "التحكم بأقسام صفحة متجره (إظهار/إخفاء/ترتيب)"),
														createVNode("li", null, "رفع شعار وصورة غلاف المتجر"),
														createVNode("li", null, "تحديد سياسات الشحن والاسترجاع والضمان")
													])
												]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5 h-100" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(`<div class="d-flex align-center gap-2 mb-3" data-v-f8a44234${_scopeId}>`);
														_push(ssrRenderComponent(VIcon, { color: "info" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`mdi-shield-crown`);
																else return [createTextVNode("mdi-shield-crown")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(`<h3 class="font-weight-bold" data-v-f8a44234${_scopeId}>الإدارة</h3></div><p class="text-body-2 text-slate-600 mb-3" data-v-f8a44234${_scopeId}>دور <code data-v-f8a44234${_scopeId}>admin</code> — يُمنح داخليًا للفريق.</p><ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}>لوحة تحكم كاملة من <code data-v-f8a44234${_scopeId}>/admin</code></li><li data-v-f8a44234${_scopeId}>إدارة المستخدمين والأدوار والصلاحيات</li><li data-v-f8a44234${_scopeId}>إدارة المتاجر واعتمادها وتعليقها</li><li data-v-f8a44234${_scopeId}>إدارة أقسام الصفحة الرئيسية يدويًا</li><li data-v-f8a44234${_scopeId}>إدارة التصنيفات والبراندات والبنرات</li><li data-v-f8a44234${_scopeId}>سجل تدقيق + إعدادات + Feature Flags</li><li data-v-f8a44234${_scopeId}>إدارة البلاغات والصفحات القانونية</li></ul>`);
													} else return [
														createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, { color: "info" }, {
															default: withCtx(() => [createTextVNode("mdi-shield-crown")]),
															_: 1
														}), createVNode("h3", { class: "font-weight-bold" }, "الإدارة")]),
														createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, [
															createTextVNode("دور "),
															createVNode("code", null, "admin"),
															createTextVNode(" — يُمنح داخليًا للفريق.")
														]),
														createVNode("ul", { class: "guide-list" }, [
															createVNode("li", null, [createTextVNode("لوحة تحكم كاملة من "), createVNode("code", null, "/admin")]),
															createVNode("li", null, "إدارة المستخدمين والأدوار والصلاحيات"),
															createVNode("li", null, "إدارة المتاجر واعتمادها وتعليقها"),
															createVNode("li", null, "إدارة أقسام الصفحة الرئيسية يدويًا"),
															createVNode("li", null, "إدارة التصنيفات والبراندات والبنرات"),
															createVNode("li", null, "سجل تدقيق + إعدادات + Feature Flags"),
															createVNode("li", null, "إدارة البلاغات والصفحات القانونية")
														])
													];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
												default: withCtx(() => [
													createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, { color: "info" }, {
														default: withCtx(() => [createTextVNode("mdi-shield-crown")]),
														_: 1
													}), createVNode("h3", { class: "font-weight-bold" }, "الإدارة")]),
													createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, [
														createTextVNode("دور "),
														createVNode("code", null, "admin"),
														createTextVNode(" — يُمنح داخليًا للفريق.")
													]),
													createVNode("ul", { class: "guide-list" }, [
														createVNode("li", null, [createTextVNode("لوحة تحكم كاملة من "), createVNode("code", null, "/admin")]),
														createVNode("li", null, "إدارة المستخدمين والأدوار والصلاحيات"),
														createVNode("li", null, "إدارة المتاجر واعتمادها وتعليقها"),
														createVNode("li", null, "إدارة أقسام الصفحة الرئيسية يدويًا"),
														createVNode("li", null, "إدارة التصنيفات والبراندات والبنرات"),
														createVNode("li", null, "سجل تدقيق + إعدادات + Feature Flags"),
														createVNode("li", null, "إدارة البلاغات والصفحات القانونية")
													])
												]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5 h-100" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(`<div class="d-flex align-center gap-2 mb-3" data-v-f8a44234${_scopeId}>`);
														_push(ssrRenderComponent(VIcon, { color: "secondary" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`mdi-bullhorn`);
																else return [createTextVNode("mdi-bullhorn")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(`<h3 class="font-weight-bold" data-v-f8a44234${_scopeId}>المسوق</h3></div><p class="text-body-2 text-slate-600 mb-3" data-v-f8a44234${_scopeId}>صفحة «المسوقون» حاليًا تحت التطوير.</p><ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}>رابط «المسوقون» آخر رابط في النافبار</li><li data-v-f8a44234${_scopeId}>يظهر للزائر برسالة «قريبًا»</li><li data-v-f8a44234${_scopeId}>سيُبنى لاحقًا (عمولات، حملات، إحالات)</li></ul>`);
													} else return [
														createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, { color: "secondary" }, {
															default: withCtx(() => [createTextVNode("mdi-bullhorn")]),
															_: 1
														}), createVNode("h3", { class: "font-weight-bold" }, "المسوق")]),
														createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, "صفحة «المسوقون» حاليًا تحت التطوير."),
														createVNode("ul", { class: "guide-list" }, [
															createVNode("li", null, "رابط «المسوقون» آخر رابط في النافبار"),
															createVNode("li", null, "يظهر للزائر برسالة «قريبًا»"),
															createVNode("li", null, "سيُبنى لاحقًا (عمولات، حملات، إحالات)")
														])
													];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
												default: withCtx(() => [
													createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, { color: "secondary" }, {
														default: withCtx(() => [createTextVNode("mdi-bullhorn")]),
														_: 1
													}), createVNode("h3", { class: "font-weight-bold" }, "المسوق")]),
													createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, "صفحة «المسوقون» حاليًا تحت التطوير."),
													createVNode("ul", { class: "guide-list" }, [
														createVNode("li", null, "رابط «المسوقون» آخر رابط في النافبار"),
														createVNode("li", null, "يظهر للزائر برسالة «قريبًا»"),
														createVNode("li", null, "سيُبنى لاحقًا (عمولات، حملات، إحالات)")
													])
												]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
											default: withCtx(() => [
												createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, { color: "accent" }, {
													default: withCtx(() => [createTextVNode("mdi-account")]),
													_: 1
												}), createVNode("h3", { class: "font-weight-bold" }, "عميل")]),
												createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, "حساب افتراضي عند التسجيل."),
												createVNode("ul", { class: "guide-list" }, [
													createVNode("li", null, "تصفح المنتجات والمتاجر والتصنيفات"),
													createVNode("li", null, "البحث والاقتراحات التلقائية"),
													createVNode("li", null, "إضافة للسلة وإتمام الطلب"),
													createVNode("li", null, "متابعة طلباته وإلغاءها/النزاع"),
													createVNode("li", null, "إدارة ملفه وعناوينه وإعداداته"),
													createVNode("li", null, "الموافقة على سياسات الاستخدام")
												])
											]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
											default: withCtx(() => [
												createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, { color: "primary" }, {
													default: withCtx(() => [createTextVNode("mdi-store")]),
													_: 1
												}), createVNode("h3", { class: "font-weight-bold" }, "صاحب متجر")]),
												createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, "يُنشئ متجرًا من «انضم كمتجر»، ويُعتمد من الإدارة."),
												createVNode("ul", { class: "guide-list" }, [
													createVNode("li", null, "إدارة منتجاته (إنشاء/تعديل/نسخ/نشر/أرشفة/مخزون)"),
													createVNode("li", null, "استلام طلباته الفرعية وتغيير حالاتها"),
													createVNode("li", null, "رفع بانرات وشرائط ترويج للمتجر"),
													createVNode("li", null, "التحكم بأقسام صفحة متجره (إظهار/إخفاء/ترتيب)"),
													createVNode("li", null, "رفع شعار وصورة غلاف المتجر"),
													createVNode("li", null, "تحديد سياسات الشحن والاسترجاع والضمان")
												])
											]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
											default: withCtx(() => [
												createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, { color: "info" }, {
													default: withCtx(() => [createTextVNode("mdi-shield-crown")]),
													_: 1
												}), createVNode("h3", { class: "font-weight-bold" }, "الإدارة")]),
												createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, [
													createTextVNode("دور "),
													createVNode("code", null, "admin"),
													createTextVNode(" — يُمنح داخليًا للفريق.")
												]),
												createVNode("ul", { class: "guide-list" }, [
													createVNode("li", null, [createTextVNode("لوحة تحكم كاملة من "), createVNode("code", null, "/admin")]),
													createVNode("li", null, "إدارة المستخدمين والأدوار والصلاحيات"),
													createVNode("li", null, "إدارة المتاجر واعتمادها وتعليقها"),
													createVNode("li", null, "إدارة أقسام الصفحة الرئيسية يدويًا"),
													createVNode("li", null, "إدارة التصنيفات والبراندات والبنرات"),
													createVNode("li", null, "سجل تدقيق + إعدادات + Feature Flags"),
													createVNode("li", null, "إدارة البلاغات والصفحات القانونية")
												])
											]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
											default: withCtx(() => [
												createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, { color: "secondary" }, {
													default: withCtx(() => [createTextVNode("mdi-bullhorn")]),
													_: 1
												}), createVNode("h3", { class: "font-weight-bold" }, "المسوق")]),
												createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, "صفحة «المسوقون» حاليًا تحت التطوير."),
												createVNode("ul", { class: "guide-list" }, [
													createVNode("li", null, "رابط «المسوقون» آخر رابط في النافبار"),
													createVNode("li", null, "يظهر للزائر برسالة «قريبًا»"),
													createVNode("li", null, "سيُبنى لاحقًا (عمولات، حملات، إحالات)")
												])
											]),
											_: 1
										})]),
										_: 1
									})
								];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</section><section id="customer" class="guide-section" data-aos="fade-up" data-v-f8a44234${_scopeId}><h2 class="text-h5 font-weight-bold mb-4" data-v-f8a44234${_scopeId}>٢. رحلة العميل</h2>`);
						_push(ssrRenderComponent(VRow, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "4"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`<h3 class="font-weight-bold mb-2" data-v-f8a44234${_scopeId}>التصفح</h3><ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}>الرئيسية: بانر + تصنيفات + أقسام منتجات + متاجر + علامات</li><li data-v-f8a44234${_scopeId}>قائمة المنتجات <code data-v-f8a44234${_scopeId}>/products</code> مع بحث وفلاتر سعر/تصنيف/براند</li><li data-v-f8a44234${_scopeId}>تصنيفات <code data-v-f8a44234${_scopeId}>/categories</code> وقسم خاص لكل تصنيف</li><li data-v-f8a44234${_scopeId}>صفحات المتاجر <code data-v-f8a44234${_scopeId}>/stores/{slug}</code></li><li data-v-f8a44234${_scopeId}>صفحتا «العروض» <code data-v-f8a44234${_scopeId}>/offers</code> و«الأكثر مبيعًا» <code data-v-f8a44234${_scopeId}>/best-sellers</code></li></ul>`);
													else return [createVNode("h3", { class: "font-weight-bold mb-2" }, "التصفح"), createVNode("ul", { class: "guide-list" }, [
														createVNode("li", null, "الرئيسية: بانر + تصنيفات + أقسام منتجات + متاجر + علامات"),
														createVNode("li", null, [
															createTextVNode("قائمة المنتجات "),
															createVNode("code", null, "/products"),
															createTextVNode(" مع بحث وفلاتر سعر/تصنيف/براند")
														]),
														createVNode("li", null, [
															createTextVNode("تصنيفات "),
															createVNode("code", null, "/categories"),
															createTextVNode(" وقسم خاص لكل تصنيف")
														]),
														createVNode("li", null, [createTextVNode("صفحات المتاجر "), createVNode("code", null, "/stores/{slug}")]),
														createVNode("li", null, [
															createTextVNode("صفحتا «العروض» "),
															createVNode("code", null, "/offers"),
															createTextVNode(" و«الأكثر مبيعًا» "),
															createVNode("code", null, "/best-sellers")
														])
													])];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "التصفح"), createVNode("ul", { class: "guide-list" }, [
													createVNode("li", null, "الرئيسية: بانر + تصنيفات + أقسام منتجات + متاجر + علامات"),
													createVNode("li", null, [
														createTextVNode("قائمة المنتجات "),
														createVNode("code", null, "/products"),
														createTextVNode(" مع بحث وفلاتر سعر/تصنيف/براند")
													]),
													createVNode("li", null, [
														createTextVNode("تصنيفات "),
														createVNode("code", null, "/categories"),
														createTextVNode(" وقسم خاص لكل تصنيف")
													]),
													createVNode("li", null, [createTextVNode("صفحات المتاجر "), createVNode("code", null, "/stores/{slug}")]),
													createVNode("li", null, [
														createTextVNode("صفحتا «العروض» "),
														createVNode("code", null, "/offers"),
														createTextVNode(" و«الأكثر مبيعًا» "),
														createVNode("code", null, "/best-sellers")
													])
												])]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "4"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`<h3 class="font-weight-bold mb-2" data-v-f8a44234${_scopeId}>البحث</h3><ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}>اقتراحات فورية أثناء الكتابة <code data-v-f8a44234${_scopeId}>/api/v1/search/suggest</code></li><li data-v-f8a44234${_scopeId}>نتائج مجمّعة (منتجات/متاجر/تصنيفات/علامات) أو نوع محدد</li><li data-v-f8a44234${_scopeId}>ترتيب: الملاءمة، السعر ↑↓، الأحدث، الأكثر مبيعًا</li><li data-v-f8a44234${_scopeId}>سجل بحث المستخدم و«الكلمات الشائعة» (للزوار)</li><li data-v-f8a44234${_scopeId}>كل عملية بحث تُسجَّل للتحليلات</li></ul>`);
													else return [createVNode("h3", { class: "font-weight-bold mb-2" }, "البحث"), createVNode("ul", { class: "guide-list" }, [
														createVNode("li", null, [createTextVNode("اقتراحات فورية أثناء الكتابة "), createVNode("code", null, "/api/v1/search/suggest")]),
														createVNode("li", null, "نتائج مجمّعة (منتجات/متاجر/تصنيفات/علامات) أو نوع محدد"),
														createVNode("li", null, "ترتيب: الملاءمة، السعر ↑↓، الأحدث، الأكثر مبيعًا"),
														createVNode("li", null, "سجل بحث المستخدم و«الكلمات الشائعة» (للزوار)"),
														createVNode("li", null, "كل عملية بحث تُسجَّل للتحليلات")
													])];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "البحث"), createVNode("ul", { class: "guide-list" }, [
													createVNode("li", null, [createTextVNode("اقتراحات فورية أثناء الكتابة "), createVNode("code", null, "/api/v1/search/suggest")]),
													createVNode("li", null, "نتائج مجمّعة (منتجات/متاجر/تصنيفات/علامات) أو نوع محدد"),
													createVNode("li", null, "ترتيب: الملاءمة، السعر ↑↓، الأحدث، الأكثر مبيعًا"),
													createVNode("li", null, "سجل بحث المستخدم و«الكلمات الشائعة» (للزوار)"),
													createVNode("li", null, "كل عملية بحث تُسجَّل للتحليلات")
												])]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "4"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`<h3 class="font-weight-bold mb-2" data-v-f8a44234${_scopeId}>السلة والطلب</h3><ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}>السلة محفوظة في الحساب (تعرض للزائر عدد العناصر فقط)</li><li data-v-f8a44234${_scopeId}>الدفع: بطاقة عند الاستلام (COD) أو بطاقة إلكترونية</li><li data-v-f8a44234${_scopeId}>الطلب يُقسَّم تلقائيًا إلى طلب فرعي لكل متجر</li><li data-v-f8a44234${_scopeId}>كود الطلب <code data-v-f8a44234${_scopeId}>ORD-...</code> للتتبع</li><li data-v-f8a44234${_scopeId}>للعميل: عرض طلباته، إلغاء (قبل الشحن)، تأكيد استلام، فتح نزاع</li></ul>`);
													else return [createVNode("h3", { class: "font-weight-bold mb-2" }, "السلة والطلب"), createVNode("ul", { class: "guide-list" }, [
														createVNode("li", null, "السلة محفوظة في الحساب (تعرض للزائر عدد العناصر فقط)"),
														createVNode("li", null, "الدفع: بطاقة عند الاستلام (COD) أو بطاقة إلكترونية"),
														createVNode("li", null, "الطلب يُقسَّم تلقائيًا إلى طلب فرعي لكل متجر"),
														createVNode("li", null, [
															createTextVNode("كود الطلب "),
															createVNode("code", null, "ORD-..."),
															createTextVNode(" للتتبع")
														]),
														createVNode("li", null, "للعميل: عرض طلباته، إلغاء (قبل الشحن)، تأكيد استلام، فتح نزاع")
													])];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "السلة والطلب"), createVNode("ul", { class: "guide-list" }, [
													createVNode("li", null, "السلة محفوظة في الحساب (تعرض للزائر عدد العناصر فقط)"),
													createVNode("li", null, "الدفع: بطاقة عند الاستلام (COD) أو بطاقة إلكترونية"),
													createVNode("li", null, "الطلب يُقسَّم تلقائيًا إلى طلب فرعي لكل متجر"),
													createVNode("li", null, [
														createTextVNode("كود الطلب "),
														createVNode("code", null, "ORD-..."),
														createTextVNode(" للتتبع")
													]),
													createVNode("li", null, "للعميل: عرض طلباته، إلغاء (قبل الشحن)، تأكيد استلام، فتح نزاع")
												])]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [
									createVNode(VCol, {
										cols: "12",
										md: "4"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
											default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "التصفح"), createVNode("ul", { class: "guide-list" }, [
												createVNode("li", null, "الرئيسية: بانر + تصنيفات + أقسام منتجات + متاجر + علامات"),
												createVNode("li", null, [
													createTextVNode("قائمة المنتجات "),
													createVNode("code", null, "/products"),
													createTextVNode(" مع بحث وفلاتر سعر/تصنيف/براند")
												]),
												createVNode("li", null, [
													createTextVNode("تصنيفات "),
													createVNode("code", null, "/categories"),
													createTextVNode(" وقسم خاص لكل تصنيف")
												]),
												createVNode("li", null, [createTextVNode("صفحات المتاجر "), createVNode("code", null, "/stores/{slug}")]),
												createVNode("li", null, [
													createTextVNode("صفحتا «العروض» "),
													createVNode("code", null, "/offers"),
													createTextVNode(" و«الأكثر مبيعًا» "),
													createVNode("code", null, "/best-sellers")
												])
											])]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "4"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
											default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "البحث"), createVNode("ul", { class: "guide-list" }, [
												createVNode("li", null, [createTextVNode("اقتراحات فورية أثناء الكتابة "), createVNode("code", null, "/api/v1/search/suggest")]),
												createVNode("li", null, "نتائج مجمّعة (منتجات/متاجر/تصنيفات/علامات) أو نوع محدد"),
												createVNode("li", null, "ترتيب: الملاءمة، السعر ↑↓، الأحدث، الأكثر مبيعًا"),
												createVNode("li", null, "سجل بحث المستخدم و«الكلمات الشائعة» (للزوار)"),
												createVNode("li", null, "كل عملية بحث تُسجَّل للتحليلات")
											])]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "4"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
											default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "السلة والطلب"), createVNode("ul", { class: "guide-list" }, [
												createVNode("li", null, "السلة محفوظة في الحساب (تعرض للزائر عدد العناصر فقط)"),
												createVNode("li", null, "الدفع: بطاقة عند الاستلام (COD) أو بطاقة إلكترونية"),
												createVNode("li", null, "الطلب يُقسَّم تلقائيًا إلى طلب فرعي لكل متجر"),
												createVNode("li", null, [
													createTextVNode("كود الطلب "),
													createVNode("code", null, "ORD-..."),
													createTextVNode(" للتتبع")
												]),
												createVNode("li", null, "للعميل: عرض طلباته، إلغاء (قبل الشحن)، تأكيد استلام، فتح نزاع")
											])]),
											_: 1
										})]),
										_: 1
									})
								];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</section><section id="store" class="guide-section" data-aos="fade-up" data-v-f8a44234${_scopeId}><h2 class="text-h5 font-weight-bold mb-4" data-v-f8a44234${_scopeId}>٣. حساب صاحب المتجر</h2>`);
						_push(ssrRenderComponent(VRow, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`<h3 class="font-weight-bold mb-2" data-v-f8a44234${_scopeId}>إنشاء المتجر</h3><p class="text-body-2 text-slate-600" data-v-f8a44234${_scopeId}> من زر «انضم كمتجر» في الرئيسية → نموذج إنشاء (اسم، رابط، وصف، شعار، غلاف، سياسات). الحالة تبدأ <code data-v-f8a44234${_scopeId}>pending</code> حتى يعتمدها الأدمن، ثم <code data-v-f8a44234${_scopeId}>active</code>. </p>`);
													else return [createVNode("h3", { class: "font-weight-bold mb-2" }, "إنشاء المتجر"), createVNode("p", { class: "text-body-2 text-slate-600" }, [
														createTextVNode(" من زر «انضم كمتجر» في الرئيسية → نموذج إنشاء (اسم، رابط، وصف، شعار، غلاف، سياسات). الحالة تبدأ "),
														createVNode("code", null, "pending"),
														createTextVNode(" حتى يعتمدها الأدمن، ثم "),
														createVNode("code", null, "active"),
														createTextVNode(". ")
													])];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "إنشاء المتجر"), createVNode("p", { class: "text-body-2 text-slate-600" }, [
													createTextVNode(" من زر «انضم كمتجر» في الرئيسية → نموذج إنشاء (اسم، رابط، وصف، شعار، غلاف، سياسات). الحالة تبدأ "),
													createVNode("code", null, "pending"),
													createTextVNode(" حتى يعتمدها الأدمن، ثم "),
													createVNode("code", null, "active"),
													createTextVNode(". ")
												])]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`<h3 class="font-weight-bold mb-2" data-v-f8a44234${_scopeId}>إدارة المنتجات</h3><ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}>من <code data-v-f8a44234${_scopeId}>/account/store/products</code></li><li data-v-f8a44234${_scopeId}>إنشاء منتج بتركيبات (مقاسات/ألوان) ومخزون لكل تركيبة</li><li data-v-f8a44234${_scopeId}>صور متعددة مع صورة رئيسية</li><li data-v-f8a44234${_scopeId}>نسخ منتج، نشر/أرشفة، تعديل سعر ومخزون بسرعة</li><li data-v-f8a44234${_scopeId}>خصم يظهر تلقائيًا في قسم العروض</li></ul>`);
													else return [createVNode("h3", { class: "font-weight-bold mb-2" }, "إدارة المنتجات"), createVNode("ul", { class: "guide-list" }, [
														createVNode("li", null, [createTextVNode("من "), createVNode("code", null, "/account/store/products")]),
														createVNode("li", null, "إنشاء منتج بتركيبات (مقاسات/ألوان) ومخزون لكل تركيبة"),
														createVNode("li", null, "صور متعددة مع صورة رئيسية"),
														createVNode("li", null, "نسخ منتج، نشر/أرشفة، تعديل سعر ومخزون بسرعة"),
														createVNode("li", null, "خصم يظهر تلقائيًا في قسم العروض")
													])];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "إدارة المنتجات"), createVNode("ul", { class: "guide-list" }, [
													createVNode("li", null, [createTextVNode("من "), createVNode("code", null, "/account/store/products")]),
													createVNode("li", null, "إنشاء منتج بتركيبات (مقاسات/ألوان) ومخزون لكل تركيبة"),
													createVNode("li", null, "صور متعددة مع صورة رئيسية"),
													createVNode("li", null, "نسخ منتج، نشر/أرشفة، تعديل سعر ومخزون بسرعة"),
													createVNode("li", null, "خصم يظهر تلقائيًا في قسم العروض")
												])]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`<h3 class="font-weight-bold mb-2" data-v-f8a44234${_scopeId}>طلبات المتجر</h3><ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}>من <code data-v-f8a44234${_scopeId}>/account/store/orders</code></li><li data-v-f8a44234${_scopeId}>كل متجر يرى طلباته الفرعية فقط (عزل المتاجر)</li><li data-v-f8a44234${_scopeId}>تغيير الحالة: مدفوع → قيد التجهيز → مشحون → مسلّم → مكتمل</li><li data-v-f8a44234${_scopeId}>إلغاء/استرداد يعيد المخزون ويخصم العدّاد</li><li data-v-f8a44234${_scopeId}>تحديث الحالة يُسجَّل في سجل + تدقيق</li></ul>`);
													else return [createVNode("h3", { class: "font-weight-bold mb-2" }, "طلبات المتجر"), createVNode("ul", { class: "guide-list" }, [
														createVNode("li", null, [createTextVNode("من "), createVNode("code", null, "/account/store/orders")]),
														createVNode("li", null, "كل متجر يرى طلباته الفرعية فقط (عزل المتاجر)"),
														createVNode("li", null, "تغيير الحالة: مدفوع → قيد التجهيز → مشحون → مسلّم → مكتمل"),
														createVNode("li", null, "إلغاء/استرداد يعيد المخزون ويخصم العدّاد"),
														createVNode("li", null, "تحديث الحالة يُسجَّل في سجل + تدقيق")
													])];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "طلبات المتجر"), createVNode("ul", { class: "guide-list" }, [
													createVNode("li", null, [createTextVNode("من "), createVNode("code", null, "/account/store/orders")]),
													createVNode("li", null, "كل متجر يرى طلباته الفرعية فقط (عزل المتاجر)"),
													createVNode("li", null, "تغيير الحالة: مدفوع → قيد التجهيز → مشحون → مسلّم → مكتمل"),
													createVNode("li", null, "إلغاء/استرداد يعيد المخزون ويخصم العدّاد"),
													createVNode("li", null, "تحديث الحالة يُسجَّل في سجل + تدقيق")
												])]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`<h3 class="font-weight-bold mb-2" data-v-f8a44234${_scopeId}>بانرات وترويج المتجر</h3><ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}>بانرات متجر من <code data-v-f8a44234${_scopeId}>/account/store/banners</code></li><li data-v-f8a44234${_scopeId}>شرائط ترويج بنافذة زمنية من <code data-v-f8a44234${_scopeId}>/account/store/promo-strips</code></li><li data-v-f8a44234${_scopeId}>شعار وغلاف وسياسات من إعدادات المتجر</li></ul>`);
													else return [createVNode("h3", { class: "font-weight-bold mb-2" }, "بانرات وترويج المتجر"), createVNode("ul", { class: "guide-list" }, [
														createVNode("li", null, [createTextVNode("بانرات متجر من "), createVNode("code", null, "/account/store/banners")]),
														createVNode("li", null, [createTextVNode("شرائط ترويج بنافذة زمنية من "), createVNode("code", null, "/account/store/promo-strips")]),
														createVNode("li", null, "شعار وغلاف وسياسات من إعدادات المتجر")
													])];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "بانرات وترويج المتجر"), createVNode("ul", { class: "guide-list" }, [
													createVNode("li", null, [createTextVNode("بانرات متجر من "), createVNode("code", null, "/account/store/banners")]),
													createVNode("li", null, [createTextVNode("شرائط ترويج بنافذة زمنية من "), createVNode("code", null, "/account/store/promo-strips")]),
													createVNode("li", null, "شعار وغلاف وسياسات من إعدادات المتجر")
												])]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, { cols: "12" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(`<h3 class="font-weight-bold mb-2" data-v-f8a44234${_scopeId}>أقسام صفحة متجرك — التحكم</h3><p class="text-body-2 text-slate-600 mb-3" data-v-f8a44234${_scopeId}> في «إعدادات المتجر» ← «أقسام صفحة المتجر» تتحكم في ثلاثة أقسام تلقائية فوق منتجاتك: </p>`);
														_push(ssrRenderComponent(VRow, null, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) {
																	_push(ssrRenderComponent(VCol, {
																		cols: "12",
																		md: "4"
																	}, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(`<ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}><strong data-v-f8a44234${_scopeId}>الأكثر مبيعًا</strong>: منتجاتك مرتبة بمبيعات آخر 30 يومًا</li></ul>`);
																			else return [createVNode("ul", { class: "guide-list" }, [createVNode("li", null, [createVNode("strong", null, "الأكثر مبيعًا"), createTextVNode(": منتجاتك مرتبة بمبيعات آخر 30 يومًا")])])];
																		}),
																		_: 1
																	}, _parent, _scopeId));
																	_push(ssrRenderComponent(VCol, {
																		cols: "12",
																		md: "4"
																	}, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(`<ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}><strong data-v-f8a44234${_scopeId}>العروض</strong>: منتجاتك المخفّضة السعر</li></ul>`);
																			else return [createVNode("ul", { class: "guide-list" }, [createVNode("li", null, [createVNode("strong", null, "العروض"), createTextVNode(": منتجاتك المخفّضة السعر")])])];
																		}),
																		_: 1
																	}, _parent, _scopeId));
																	_push(ssrRenderComponent(VCol, {
																		cols: "12",
																		md: "4"
																	}, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(`<ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}><strong data-v-f8a44234${_scopeId}>وصل حديثًا</strong>: أحدث منتجات متجرك</li></ul>`);
																			else return [createVNode("ul", { class: "guide-list" }, [createVNode("li", null, [createVNode("strong", null, "وصل حديثًا"), createTextVNode(": أحدث منتجات متجرك")])])];
																		}),
																		_: 1
																	}, _parent, _scopeId));
																} else return [
																	createVNode(VCol, {
																		cols: "12",
																		md: "4"
																	}, {
																		default: withCtx(() => [createVNode("ul", { class: "guide-list" }, [createVNode("li", null, [createVNode("strong", null, "الأكثر مبيعًا"), createTextVNode(": منتجاتك مرتبة بمبيعات آخر 30 يومًا")])])]),
																		_: 1
																	}),
																	createVNode(VCol, {
																		cols: "12",
																		md: "4"
																	}, {
																		default: withCtx(() => [createVNode("ul", { class: "guide-list" }, [createVNode("li", null, [createVNode("strong", null, "العروض"), createTextVNode(": منتجاتك المخفّضة السعر")])])]),
																		_: 1
																	}),
																	createVNode(VCol, {
																		cols: "12",
																		md: "4"
																	}, {
																		default: withCtx(() => [createVNode("ul", { class: "guide-list" }, [createVNode("li", null, [createVNode("strong", null, "وصل حديثًا"), createTextVNode(": أحدث منتجات متجرك")])])]),
																		_: 1
																	})
																];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(`<p class="text-caption text-slate-600" data-v-f8a44234${_scopeId}> قرّر إظهار/إخفاء وترتيب كل قسم. القسم المخفي لا يظهر حتى لو كان المحتوى متاحًا. إن لم تضبط شيئًا تظهر الأقسام الثلاثة بالترتيب الافتراضي. </p>`);
													} else return [
														createVNode("h3", { class: "font-weight-bold mb-2" }, "أقسام صفحة متجرك — التحكم"),
														createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, " في «إعدادات المتجر» ← «أقسام صفحة المتجر» تتحكم في ثلاثة أقسام تلقائية فوق منتجاتك: "),
														createVNode(VRow, null, {
															default: withCtx(() => [
																createVNode(VCol, {
																	cols: "12",
																	md: "4"
																}, {
																	default: withCtx(() => [createVNode("ul", { class: "guide-list" }, [createVNode("li", null, [createVNode("strong", null, "الأكثر مبيعًا"), createTextVNode(": منتجاتك مرتبة بمبيعات آخر 30 يومًا")])])]),
																	_: 1
																}),
																createVNode(VCol, {
																	cols: "12",
																	md: "4"
																}, {
																	default: withCtx(() => [createVNode("ul", { class: "guide-list" }, [createVNode("li", null, [createVNode("strong", null, "العروض"), createTextVNode(": منتجاتك المخفّضة السعر")])])]),
																	_: 1
																}),
																createVNode(VCol, {
																	cols: "12",
																	md: "4"
																}, {
																	default: withCtx(() => [createVNode("ul", { class: "guide-list" }, [createVNode("li", null, [createVNode("strong", null, "وصل حديثًا"), createTextVNode(": أحدث منتجات متجرك")])])]),
																	_: 1
																})
															]),
															_: 1
														}),
														createVNode("p", { class: "text-caption text-slate-600" }, " قرّر إظهار/إخفاء وترتيب كل قسم. القسم المخفي لا يظهر حتى لو كان المحتوى متاحًا. إن لم تضبط شيئًا تظهر الأقسام الثلاثة بالترتيب الافتراضي. ")
													];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx(() => [
													createVNode("h3", { class: "font-weight-bold mb-2" }, "أقسام صفحة متجرك — التحكم"),
													createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, " في «إعدادات المتجر» ← «أقسام صفحة المتجر» تتحكم في ثلاثة أقسام تلقائية فوق منتجاتك: "),
													createVNode(VRow, null, {
														default: withCtx(() => [
															createVNode(VCol, {
																cols: "12",
																md: "4"
															}, {
																default: withCtx(() => [createVNode("ul", { class: "guide-list" }, [createVNode("li", null, [createVNode("strong", null, "الأكثر مبيعًا"), createTextVNode(": منتجاتك مرتبة بمبيعات آخر 30 يومًا")])])]),
																_: 1
															}),
															createVNode(VCol, {
																cols: "12",
																md: "4"
															}, {
																default: withCtx(() => [createVNode("ul", { class: "guide-list" }, [createVNode("li", null, [createVNode("strong", null, "العروض"), createTextVNode(": منتجاتك المخفّضة السعر")])])]),
																_: 1
															}),
															createVNode(VCol, {
																cols: "12",
																md: "4"
															}, {
																default: withCtx(() => [createVNode("ul", { class: "guide-list" }, [createVNode("li", null, [createVNode("strong", null, "وصل حديثًا"), createTextVNode(": أحدث منتجات متجرك")])])]),
																_: 1
															})
														]),
														_: 1
													}),
													createVNode("p", { class: "text-caption text-slate-600" }, " قرّر إظهار/إخفاء وترتيب كل قسم. القسم المخفي لا يظهر حتى لو كان المحتوى متاحًا. إن لم تضبط شيئًا تظهر الأقسام الثلاثة بالترتيب الافتراضي. ")
												]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
											default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "إنشاء المتجر"), createVNode("p", { class: "text-body-2 text-slate-600" }, [
												createTextVNode(" من زر «انضم كمتجر» في الرئيسية → نموذج إنشاء (اسم، رابط، وصف، شعار، غلاف، سياسات). الحالة تبدأ "),
												createVNode("code", null, "pending"),
												createTextVNode(" حتى يعتمدها الأدمن، ثم "),
												createVNode("code", null, "active"),
												createTextVNode(". ")
											])]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
											default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "إدارة المنتجات"), createVNode("ul", { class: "guide-list" }, [
												createVNode("li", null, [createTextVNode("من "), createVNode("code", null, "/account/store/products")]),
												createVNode("li", null, "إنشاء منتج بتركيبات (مقاسات/ألوان) ومخزون لكل تركيبة"),
												createVNode("li", null, "صور متعددة مع صورة رئيسية"),
												createVNode("li", null, "نسخ منتج، نشر/أرشفة، تعديل سعر ومخزون بسرعة"),
												createVNode("li", null, "خصم يظهر تلقائيًا في قسم العروض")
											])]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
											default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "طلبات المتجر"), createVNode("ul", { class: "guide-list" }, [
												createVNode("li", null, [createTextVNode("من "), createVNode("code", null, "/account/store/orders")]),
												createVNode("li", null, "كل متجر يرى طلباته الفرعية فقط (عزل المتاجر)"),
												createVNode("li", null, "تغيير الحالة: مدفوع → قيد التجهيز → مشحون → مسلّم → مكتمل"),
												createVNode("li", null, "إلغاء/استرداد يعيد المخزون ويخصم العدّاد"),
												createVNode("li", null, "تحديث الحالة يُسجَّل في سجل + تدقيق")
											])]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
											default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "بانرات وترويج المتجر"), createVNode("ul", { class: "guide-list" }, [
												createVNode("li", null, [createTextVNode("بانرات متجر من "), createVNode("code", null, "/account/store/banners")]),
												createVNode("li", null, [createTextVNode("شرائط ترويج بنافذة زمنية من "), createVNode("code", null, "/account/store/promo-strips")]),
												createVNode("li", null, "شعار وغلاف وسياسات من إعدادات المتجر")
											])]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VCol, { cols: "12" }, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
											default: withCtx(() => [
												createVNode("h3", { class: "font-weight-bold mb-2" }, "أقسام صفحة متجرك — التحكم"),
												createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, " في «إعدادات المتجر» ← «أقسام صفحة المتجر» تتحكم في ثلاثة أقسام تلقائية فوق منتجاتك: "),
												createVNode(VRow, null, {
													default: withCtx(() => [
														createVNode(VCol, {
															cols: "12",
															md: "4"
														}, {
															default: withCtx(() => [createVNode("ul", { class: "guide-list" }, [createVNode("li", null, [createVNode("strong", null, "الأكثر مبيعًا"), createTextVNode(": منتجاتك مرتبة بمبيعات آخر 30 يومًا")])])]),
															_: 1
														}),
														createVNode(VCol, {
															cols: "12",
															md: "4"
														}, {
															default: withCtx(() => [createVNode("ul", { class: "guide-list" }, [createVNode("li", null, [createVNode("strong", null, "العروض"), createTextVNode(": منتجاتك المخفّضة السعر")])])]),
															_: 1
														}),
														createVNode(VCol, {
															cols: "12",
															md: "4"
														}, {
															default: withCtx(() => [createVNode("ul", { class: "guide-list" }, [createVNode("li", null, [createVNode("strong", null, "وصل حديثًا"), createTextVNode(": أحدث منتجات متجرك")])])]),
															_: 1
														})
													]),
													_: 1
												}),
												createVNode("p", { class: "text-caption text-slate-600" }, " قرّر إظهار/إخفاء وترتيب كل قسم. القسم المخفي لا يظهر حتى لو كان المحتوى متاحًا. إن لم تضبط شيئًا تظهر الأقسام الثلاثة بالترتيب الافتراضي. ")
											]),
											_: 1
										})]),
										_: 1
									})
								];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</section><section id="home" class="guide-section" data-aos="fade-up" data-v-f8a44234${_scopeId}><h2 class="text-h5 font-weight-bold mb-4" data-v-f8a44234${_scopeId}>٤. أقسام الصفحة الرئيسية</h2>`);
						_push(ssrRenderComponent(VRow, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`<h3 class="font-weight-bold mb-2" data-v-f8a44234${_scopeId}>أقسام تلقائية (من الخوارزمية)</h3><ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}><strong data-v-f8a44234${_scopeId}>العروض</strong>: كل منتج عليه خصم فعلي من كل المتاجر</li><li data-v-f8a44234${_scopeId}><strong data-v-f8a44234${_scopeId}>الأحدث</strong>: وصل حديثًا — أحدث المنتجات المنشورة</li><li data-v-f8a44234${_scopeId}><strong data-v-f8a44234${_scopeId}>الرائج</strong>: الأكثر بحثًا هذا الأسبوع</li><li data-v-f8a44234${_scopeId}><strong data-v-f8a44234${_scopeId}>الأكثر مبيعًا</strong>: مبيعات آخر 30 يومًا من كل المنصة</li></ul><p class="text-caption text-slate-600 mt-2" data-v-f8a44234${_scopeId}> هذه الأقسام تتجاهل أي عناصر يدوية — لا يقفل القسم كله على منتج واحد. </p>`);
													else return [
														createVNode("h3", { class: "font-weight-bold mb-2" }, "أقسام تلقائية (من الخوارزمية)"),
														createVNode("ul", { class: "guide-list" }, [
															createVNode("li", null, [createVNode("strong", null, "العروض"), createTextVNode(": كل منتج عليه خصم فعلي من كل المتاجر")]),
															createVNode("li", null, [createVNode("strong", null, "الأحدث"), createTextVNode(": وصل حديثًا — أحدث المنتجات المنشورة")]),
															createVNode("li", null, [createVNode("strong", null, "الرائج"), createTextVNode(": الأكثر بحثًا هذا الأسبوع")]),
															createVNode("li", null, [createVNode("strong", null, "الأكثر مبيعًا"), createTextVNode(": مبيعات آخر 30 يومًا من كل المنصة")])
														]),
														createVNode("p", { class: "text-caption text-slate-600 mt-2" }, " هذه الأقسام تتجاهل أي عناصر يدوية — لا يقفل القسم كله على منتج واحد. ")
													];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx(() => [
													createVNode("h3", { class: "font-weight-bold mb-2" }, "أقسام تلقائية (من الخوارزمية)"),
													createVNode("ul", { class: "guide-list" }, [
														createVNode("li", null, [createVNode("strong", null, "العروض"), createTextVNode(": كل منتج عليه خصم فعلي من كل المتاجر")]),
														createVNode("li", null, [createVNode("strong", null, "الأحدث"), createTextVNode(": وصل حديثًا — أحدث المنتجات المنشورة")]),
														createVNode("li", null, [createVNode("strong", null, "الرائج"), createTextVNode(": الأكثر بحثًا هذا الأسبوع")]),
														createVNode("li", null, [createVNode("strong", null, "الأكثر مبيعًا"), createTextVNode(": مبيعات آخر 30 يومًا من كل المنصة")])
													]),
													createVNode("p", { class: "text-caption text-slate-600 mt-2" }, " هذه الأقسام تتجاهل أي عناصر يدوية — لا يقفل القسم كله على منتج واحد. ")
												]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`<h3 class="font-weight-bold mb-2" data-v-f8a44234${_scopeId}>أقسام يدوية (يتحكم بها الأدمن)</h3><ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}><strong data-v-f8a44234${_scopeId}>مختاراتك</strong>: اختيار يدوي من لوحة الإدارة (حتى توفر التقييمات)</li><li data-v-f8a44234${_scopeId}>أقسام المتاجر والتصنيفات: تُملأ تلقائيًا عند عدم وجود تخصيص</li></ul><h3 class="font-weight-bold mb-2 mt-4" data-v-f8a44234${_scopeId}>ترتيب العرض</h3><ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}>شريط ترويجي علوي</li><li data-v-f8a44234${_scopeId}>قسم النبذة والسياسات + البانر</li><li data-v-f8a44234${_scopeId}>المنتجات (أول قسم)</li><li data-v-f8a44234${_scopeId}>الأقسام التلقائية</li><li data-v-f8a44234${_scopeId}>العلامات التجارية</li><li data-v-f8a44234${_scopeId}>روابط «عرض المزيد» تنقل للصفحات المخصصة</li></ul>`);
													else return [
														createVNode("h3", { class: "font-weight-bold mb-2" }, "أقسام يدوية (يتحكم بها الأدمن)"),
														createVNode("ul", { class: "guide-list" }, [createVNode("li", null, [createVNode("strong", null, "مختاراتك"), createTextVNode(": اختيار يدوي من لوحة الإدارة (حتى توفر التقييمات)")]), createVNode("li", null, "أقسام المتاجر والتصنيفات: تُملأ تلقائيًا عند عدم وجود تخصيص")]),
														createVNode("h3", { class: "font-weight-bold mb-2 mt-4" }, "ترتيب العرض"),
														createVNode("ul", { class: "guide-list" }, [
															createVNode("li", null, "شريط ترويجي علوي"),
															createVNode("li", null, "قسم النبذة والسياسات + البانر"),
															createVNode("li", null, "المنتجات (أول قسم)"),
															createVNode("li", null, "الأقسام التلقائية"),
															createVNode("li", null, "العلامات التجارية"),
															createVNode("li", null, "روابط «عرض المزيد» تنقل للصفحات المخصصة")
														])
													];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx(() => [
													createVNode("h3", { class: "font-weight-bold mb-2" }, "أقسام يدوية (يتحكم بها الأدمن)"),
													createVNode("ul", { class: "guide-list" }, [createVNode("li", null, [createVNode("strong", null, "مختاراتك"), createTextVNode(": اختيار يدوي من لوحة الإدارة (حتى توفر التقييمات)")]), createVNode("li", null, "أقسام المتاجر والتصنيفات: تُملأ تلقائيًا عند عدم وجود تخصيص")]),
													createVNode("h3", { class: "font-weight-bold mb-2 mt-4" }, "ترتيب العرض"),
													createVNode("ul", { class: "guide-list" }, [
														createVNode("li", null, "شريط ترويجي علوي"),
														createVNode("li", null, "قسم النبذة والسياسات + البانر"),
														createVNode("li", null, "المنتجات (أول قسم)"),
														createVNode("li", null, "الأقسام التلقائية"),
														createVNode("li", null, "العلامات التجارية"),
														createVNode("li", null, "روابط «عرض المزيد» تنقل للصفحات المخصصة")
													])
												]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(VCol, {
									cols: "12",
									md: "6"
								}, {
									default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
										default: withCtx(() => [
											createVNode("h3", { class: "font-weight-bold mb-2" }, "أقسام تلقائية (من الخوارزمية)"),
											createVNode("ul", { class: "guide-list" }, [
												createVNode("li", null, [createVNode("strong", null, "العروض"), createTextVNode(": كل منتج عليه خصم فعلي من كل المتاجر")]),
												createVNode("li", null, [createVNode("strong", null, "الأحدث"), createTextVNode(": وصل حديثًا — أحدث المنتجات المنشورة")]),
												createVNode("li", null, [createVNode("strong", null, "الرائج"), createTextVNode(": الأكثر بحثًا هذا الأسبوع")]),
												createVNode("li", null, [createVNode("strong", null, "الأكثر مبيعًا"), createTextVNode(": مبيعات آخر 30 يومًا من كل المنصة")])
											]),
											createVNode("p", { class: "text-caption text-slate-600 mt-2" }, " هذه الأقسام تتجاهل أي عناصر يدوية — لا يقفل القسم كله على منتج واحد. ")
										]),
										_: 1
									})]),
									_: 1
								}), createVNode(VCol, {
									cols: "12",
									md: "6"
								}, {
									default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
										default: withCtx(() => [
											createVNode("h3", { class: "font-weight-bold mb-2" }, "أقسام يدوية (يتحكم بها الأدمن)"),
											createVNode("ul", { class: "guide-list" }, [createVNode("li", null, [createVNode("strong", null, "مختاراتك"), createTextVNode(": اختيار يدوي من لوحة الإدارة (حتى توفر التقييمات)")]), createVNode("li", null, "أقسام المتاجر والتصنيفات: تُملأ تلقائيًا عند عدم وجود تخصيص")]),
											createVNode("h3", { class: "font-weight-bold mb-2 mt-4" }, "ترتيب العرض"),
											createVNode("ul", { class: "guide-list" }, [
												createVNode("li", null, "شريط ترويجي علوي"),
												createVNode("li", null, "قسم النبذة والسياسات + البانر"),
												createVNode("li", null, "المنتجات (أول قسم)"),
												createVNode("li", null, "الأقسام التلقائية"),
												createVNode("li", null, "العلامات التجارية"),
												createVNode("li", null, "روابط «عرض المزيد» تنقل للصفحات المخصصة")
											])
										]),
										_: 1
									})]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</section><section id="admin" class="guide-section" data-aos="fade-up" data-v-f8a44234${_scopeId}><h2 class="text-h5 font-weight-bold mb-4" data-v-f8a44234${_scopeId}>٥. لوحة الإدارة</h2>`);
						_push(ssrRenderComponent(VRow, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "4"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`<h3 class="font-weight-bold mb-2" data-v-f8a44234${_scopeId}>الوصول</h3><p class="text-body-2 text-slate-600" data-v-f8a44234${_scopeId}> من قائمة المستخدم ← «لوحة الإدارة» أو مباشرة <code data-v-f8a44234${_scopeId}>/admin</code>. تظهر الشارة في النافبار للأدمن فقط. </p>`);
													else return [createVNode("h3", { class: "font-weight-bold mb-2" }, "الوصول"), createVNode("p", { class: "text-body-2 text-slate-600" }, [
														createTextVNode(" من قائمة المستخدم ← «لوحة الإدارة» أو مباشرة "),
														createVNode("code", null, "/admin"),
														createTextVNode(". تظهر الشارة في النافبار للأدمن فقط. ")
													])];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "الوصول"), createVNode("p", { class: "text-body-2 text-slate-600" }, [
													createTextVNode(" من قائمة المستخدم ← «لوحة الإدارة» أو مباشرة "),
													createVNode("code", null, "/admin"),
													createTextVNode(". تظهر الشارة في النافبار للأدمن فقط. ")
												])]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "8"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`<h3 class="font-weight-bold mb-2" data-v-f8a44234${_scopeId}>الأقسام</h3><ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}><strong data-v-f8a44234${_scopeId}>لوحة التحكم</strong>: ملخصات وإحصائيات</li><li data-v-f8a44234${_scopeId}><strong data-v-f8a44234${_scopeId}>المستخدمون</strong>: بحث، تعديل، تعطيل، أدوار</li><li data-v-f8a44234${_scopeId}><strong data-v-f8a44234${_scopeId}>المتاجر</strong>: اعتماد/تعليق، تفاصيل، تسجيل دخول كصاحب المتجر</li><li data-v-f8a44234${_scopeId}><strong data-v-f8a44234${_scopeId}>أقسام الرئيسية</strong>: إنشاء/تعديل/حذف/إظهار/إخفاء الأقسام يدويًا</li><li data-v-f8a44234${_scopeId}><strong data-v-f8a44234${_scopeId}>التصنيفات والبراندات</strong> مع رفع صور</li><li data-v-f8a44234${_scopeId}><strong data-v-f8a44234${_scopeId}>البنرات والشرائط</strong> لكل المنصة والتاجر</li><li data-v-f8a44234${_scopeId}><strong data-v-f8a44234${_scopeId}>البلاغات</strong>: من المستخدمين ضد منتج/متجر</li><li data-v-f8a44234${_scopeId}><strong data-v-f8a44234${_scopeId}>سجل التدقيق</strong> و<strong data-v-f8a44234${_scopeId}>الإعدادات</strong> و<strong data-v-f8a44234${_scopeId}>Feature Flags</strong></li><li data-v-f8a44234${_scopeId}><strong data-v-f8a44234${_scopeId}>الصفحات القانونية</strong> و<strong data-v-f8a44234${_scopeId}>الأدوار والصلاحيات</strong></li></ul>`);
													else return [createVNode("h3", { class: "font-weight-bold mb-2" }, "الأقسام"), createVNode("ul", { class: "guide-list" }, [
														createVNode("li", null, [createVNode("strong", null, "لوحة التحكم"), createTextVNode(": ملخصات وإحصائيات")]),
														createVNode("li", null, [createVNode("strong", null, "المستخدمون"), createTextVNode(": بحث، تعديل، تعطيل، أدوار")]),
														createVNode("li", null, [createVNode("strong", null, "المتاجر"), createTextVNode(": اعتماد/تعليق، تفاصيل، تسجيل دخول كصاحب المتجر")]),
														createVNode("li", null, [createVNode("strong", null, "أقسام الرئيسية"), createTextVNode(": إنشاء/تعديل/حذف/إظهار/إخفاء الأقسام يدويًا")]),
														createVNode("li", null, [createVNode("strong", null, "التصنيفات والبراندات"), createTextVNode(" مع رفع صور")]),
														createVNode("li", null, [createVNode("strong", null, "البنرات والشرائط"), createTextVNode(" لكل المنصة والتاجر")]),
														createVNode("li", null, [createVNode("strong", null, "البلاغات"), createTextVNode(": من المستخدمين ضد منتج/متجر")]),
														createVNode("li", null, [
															createVNode("strong", null, "سجل التدقيق"),
															createTextVNode(" و"),
															createVNode("strong", null, "الإعدادات"),
															createTextVNode(" و"),
															createVNode("strong", null, "Feature Flags")
														]),
														createVNode("li", null, [
															createVNode("strong", null, "الصفحات القانونية"),
															createTextVNode(" و"),
															createVNode("strong", null, "الأدوار والصلاحيات")
														])
													])];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "الأقسام"), createVNode("ul", { class: "guide-list" }, [
													createVNode("li", null, [createVNode("strong", null, "لوحة التحكم"), createTextVNode(": ملخصات وإحصائيات")]),
													createVNode("li", null, [createVNode("strong", null, "المستخدمون"), createTextVNode(": بحث، تعديل، تعطيل، أدوار")]),
													createVNode("li", null, [createVNode("strong", null, "المتاجر"), createTextVNode(": اعتماد/تعليق، تفاصيل، تسجيل دخول كصاحب المتجر")]),
													createVNode("li", null, [createVNode("strong", null, "أقسام الرئيسية"), createTextVNode(": إنشاء/تعديل/حذف/إظهار/إخفاء الأقسام يدويًا")]),
													createVNode("li", null, [createVNode("strong", null, "التصنيفات والبراندات"), createTextVNode(" مع رفع صور")]),
													createVNode("li", null, [createVNode("strong", null, "البنرات والشرائط"), createTextVNode(" لكل المنصة والتاجر")]),
													createVNode("li", null, [createVNode("strong", null, "البلاغات"), createTextVNode(": من المستخدمين ضد منتج/متجر")]),
													createVNode("li", null, [
														createVNode("strong", null, "سجل التدقيق"),
														createTextVNode(" و"),
														createVNode("strong", null, "الإعدادات"),
														createTextVNode(" و"),
														createVNode("strong", null, "Feature Flags")
													]),
													createVNode("li", null, [
														createVNode("strong", null, "الصفحات القانونية"),
														createTextVNode(" و"),
														createVNode("strong", null, "الأدوار والصلاحيات")
													])
												])]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(VCol, {
									cols: "12",
									md: "4"
								}, {
									default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
										default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "الوصول"), createVNode("p", { class: "text-body-2 text-slate-600" }, [
											createTextVNode(" من قائمة المستخدم ← «لوحة الإدارة» أو مباشرة "),
											createVNode("code", null, "/admin"),
											createTextVNode(". تظهر الشارة في النافبار للأدمن فقط. ")
										])]),
										_: 1
									})]),
									_: 1
								}), createVNode(VCol, {
									cols: "12",
									md: "8"
								}, {
									default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
										default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "الأقسام"), createVNode("ul", { class: "guide-list" }, [
											createVNode("li", null, [createVNode("strong", null, "لوحة التحكم"), createTextVNode(": ملخصات وإحصائيات")]),
											createVNode("li", null, [createVNode("strong", null, "المستخدمون"), createTextVNode(": بحث، تعديل، تعطيل، أدوار")]),
											createVNode("li", null, [createVNode("strong", null, "المتاجر"), createTextVNode(": اعتماد/تعليق، تفاصيل، تسجيل دخول كصاحب المتجر")]),
											createVNode("li", null, [createVNode("strong", null, "أقسام الرئيسية"), createTextVNode(": إنشاء/تعديل/حذف/إظهار/إخفاء الأقسام يدويًا")]),
											createVNode("li", null, [createVNode("strong", null, "التصنيفات والبراندات"), createTextVNode(" مع رفع صور")]),
											createVNode("li", null, [createVNode("strong", null, "البنرات والشرائط"), createTextVNode(" لكل المنصة والتاجر")]),
											createVNode("li", null, [createVNode("strong", null, "البلاغات"), createTextVNode(": من المستخدمين ضد منتج/متجر")]),
											createVNode("li", null, [
												createVNode("strong", null, "سجل التدقيق"),
												createTextVNode(" و"),
												createVNode("strong", null, "الإعدادات"),
												createTextVNode(" و"),
												createVNode("strong", null, "Feature Flags")
											]),
											createVNode("li", null, [
												createVNode("strong", null, "الصفحات القانونية"),
												createTextVNode(" و"),
												createVNode("strong", null, "الأدوار والصلاحيات")
											])
										])]),
										_: 1
									})]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</section><section id="payments" class="guide-section" data-aos="fade-up" data-v-f8a44234${_scopeId}><h2 class="text-h5 font-weight-bold mb-4" data-v-f8a44234${_scopeId}>٦. الدفع وحالات الطلب</h2>`);
						_push(ssrRenderComponent(VRow, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`<h3 class="font-weight-bold mb-2" data-v-f8a44234${_scopeId}>طرق الدفع</h3><ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}><strong data-v-f8a44234${_scopeId}>بطاقة عند الاستلام (COD)</strong>: يُحصَّل الدفع عند التسليم</li><li data-v-f8a44234${_scopeId}><strong data-v-f8a44234${_scopeId}>بطاقة إلكترونية</strong>: دفع فوري عبر بوابة الدفع (محاكاة حاليًا)</li><li data-v-f8a44234${_scopeId}><strong data-v-f8a44234${_scopeId}>محفظة شبكني</strong>: خصم فوري من رصيد المحفظة</li></ul><p class="text-caption text-slate-600 mt-2" data-v-f8a44234${_scopeId}> عند فشل الدفع يُلغى الطلب الفرعي ويُعاد مخزونه تلقائيًا؛ ويبقى الطلب الملغى في سجلك مع سبب الفشل. </p>`);
													else return [
														createVNode("h3", { class: "font-weight-bold mb-2" }, "طرق الدفع"),
														createVNode("ul", { class: "guide-list" }, [
															createVNode("li", null, [createVNode("strong", null, "بطاقة عند الاستلام (COD)"), createTextVNode(": يُحصَّل الدفع عند التسليم")]),
															createVNode("li", null, [createVNode("strong", null, "بطاقة إلكترونية"), createTextVNode(": دفع فوري عبر بوابة الدفع (محاكاة حاليًا)")]),
															createVNode("li", null, [createVNode("strong", null, "محفظة شبكني"), createTextVNode(": خصم فوري من رصيد المحفظة")])
														]),
														createVNode("p", { class: "text-caption text-slate-600 mt-2" }, " عند فشل الدفع يُلغى الطلب الفرعي ويُعاد مخزونه تلقائيًا؛ ويبقى الطلب الملغى في سجلك مع سبب الفشل. ")
													];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx(() => [
													createVNode("h3", { class: "font-weight-bold mb-2" }, "طرق الدفع"),
													createVNode("ul", { class: "guide-list" }, [
														createVNode("li", null, [createVNode("strong", null, "بطاقة عند الاستلام (COD)"), createTextVNode(": يُحصَّل الدفع عند التسليم")]),
														createVNode("li", null, [createVNode("strong", null, "بطاقة إلكترونية"), createTextVNode(": دفع فوري عبر بوابة الدفع (محاكاة حاليًا)")]),
														createVNode("li", null, [createVNode("strong", null, "محفظة شبكني"), createTextVNode(": خصم فوري من رصيد المحفظة")])
													]),
													createVNode("p", { class: "text-caption text-slate-600 mt-2" }, " عند فشل الدفع يُلغى الطلب الفرعي ويُعاد مخزونه تلقائيًا؛ ويبقى الطلب الملغى في سجلك مع سبب الفشل. ")
												]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`<h3 class="font-weight-bold mb-2" data-v-f8a44234${_scopeId}>دورة حياة الطلب</h3><ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}><code data-v-f8a44234${_scopeId}>draft</code> → <code data-v-f8a44234${_scopeId}>pending_payment</code> → <code data-v-f8a44234${_scopeId}>paid</code></li><li data-v-f8a44234${_scopeId}><code data-v-f8a44234${_scopeId}>processing</code> → <code data-v-f8a44234${_scopeId}>shipped</code> → <code data-v-f8a44234${_scopeId}>delivered</code> → <code data-v-f8a44234${_scopeId}>completed</code></li><li data-v-f8a44234${_scopeId}>حالات جانبية: <code data-v-f8a44234${_scopeId}>cancelled</code>، <code data-v-f8a44234${_scopeId}>refunded</code>، <code data-v-f8a44234${_scopeId}>partially_refunded</code>، <code data-v-f8a44234${_scopeId}>disputed</code></li></ul><p class="text-caption text-slate-600 mt-2" data-v-f8a44234${_scopeId}> الطلب الأب يُشتق تلقائيًا من أقل الطلبات الفرعية تقدمًا. الدفع يُختم بتاريخ فعلي (<code data-v-f8a44234${_scopeId}>paid_at</code>) عند أول احتساب. </p>`);
													else return [
														createVNode("h3", { class: "font-weight-bold mb-2" }, "دورة حياة الطلب"),
														createVNode("ul", { class: "guide-list" }, [
															createVNode("li", null, [
																createVNode("code", null, "draft"),
																createTextVNode(" → "),
																createVNode("code", null, "pending_payment"),
																createTextVNode(" → "),
																createVNode("code", null, "paid")
															]),
															createVNode("li", null, [
																createVNode("code", null, "processing"),
																createTextVNode(" → "),
																createVNode("code", null, "shipped"),
																createTextVNode(" → "),
																createVNode("code", null, "delivered"),
																createTextVNode(" → "),
																createVNode("code", null, "completed")
															]),
															createVNode("li", null, [
																createTextVNode("حالات جانبية: "),
																createVNode("code", null, "cancelled"),
																createTextVNode("، "),
																createVNode("code", null, "refunded"),
																createTextVNode("، "),
																createVNode("code", null, "partially_refunded"),
																createTextVNode("، "),
																createVNode("code", null, "disputed")
															])
														]),
														createVNode("p", { class: "text-caption text-slate-600 mt-2" }, [
															createTextVNode(" الطلب الأب يُشتق تلقائيًا من أقل الطلبات الفرعية تقدمًا. الدفع يُختم بتاريخ فعلي ("),
															createVNode("code", null, "paid_at"),
															createTextVNode(") عند أول احتساب. ")
														])
													];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx(() => [
													createVNode("h3", { class: "font-weight-bold mb-2" }, "دورة حياة الطلب"),
													createVNode("ul", { class: "guide-list" }, [
														createVNode("li", null, [
															createVNode("code", null, "draft"),
															createTextVNode(" → "),
															createVNode("code", null, "pending_payment"),
															createTextVNode(" → "),
															createVNode("code", null, "paid")
														]),
														createVNode("li", null, [
															createVNode("code", null, "processing"),
															createTextVNode(" → "),
															createVNode("code", null, "shipped"),
															createTextVNode(" → "),
															createVNode("code", null, "delivered"),
															createTextVNode(" → "),
															createVNode("code", null, "completed")
														]),
														createVNode("li", null, [
															createTextVNode("حالات جانبية: "),
															createVNode("code", null, "cancelled"),
															createTextVNode("، "),
															createVNode("code", null, "refunded"),
															createTextVNode("، "),
															createVNode("code", null, "partially_refunded"),
															createTextVNode("، "),
															createVNode("code", null, "disputed")
														])
													]),
													createVNode("p", { class: "text-caption text-slate-600 mt-2" }, [
														createTextVNode(" الطلب الأب يُشتق تلقائيًا من أقل الطلبات الفرعية تقدمًا. الدفع يُختم بتاريخ فعلي ("),
														createVNode("code", null, "paid_at"),
														createTextVNode(") عند أول احتساب. ")
													])
												]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(VCol, {
									cols: "12",
									md: "6"
								}, {
									default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
										default: withCtx(() => [
											createVNode("h3", { class: "font-weight-bold mb-2" }, "طرق الدفع"),
											createVNode("ul", { class: "guide-list" }, [
												createVNode("li", null, [createVNode("strong", null, "بطاقة عند الاستلام (COD)"), createTextVNode(": يُحصَّل الدفع عند التسليم")]),
												createVNode("li", null, [createVNode("strong", null, "بطاقة إلكترونية"), createTextVNode(": دفع فوري عبر بوابة الدفع (محاكاة حاليًا)")]),
												createVNode("li", null, [createVNode("strong", null, "محفظة شبكني"), createTextVNode(": خصم فوري من رصيد المحفظة")])
											]),
											createVNode("p", { class: "text-caption text-slate-600 mt-2" }, " عند فشل الدفع يُلغى الطلب الفرعي ويُعاد مخزونه تلقائيًا؛ ويبقى الطلب الملغى في سجلك مع سبب الفشل. ")
										]),
										_: 1
									})]),
									_: 1
								}), createVNode(VCol, {
									cols: "12",
									md: "6"
								}, {
									default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
										default: withCtx(() => [
											createVNode("h3", { class: "font-weight-bold mb-2" }, "دورة حياة الطلب"),
											createVNode("ul", { class: "guide-list" }, [
												createVNode("li", null, [
													createVNode("code", null, "draft"),
													createTextVNode(" → "),
													createVNode("code", null, "pending_payment"),
													createTextVNode(" → "),
													createVNode("code", null, "paid")
												]),
												createVNode("li", null, [
													createVNode("code", null, "processing"),
													createTextVNode(" → "),
													createVNode("code", null, "shipped"),
													createTextVNode(" → "),
													createVNode("code", null, "delivered"),
													createTextVNode(" → "),
													createVNode("code", null, "completed")
												]),
												createVNode("li", null, [
													createTextVNode("حالات جانبية: "),
													createVNode("code", null, "cancelled"),
													createTextVNode("، "),
													createVNode("code", null, "refunded"),
													createTextVNode("، "),
													createVNode("code", null, "partially_refunded"),
													createTextVNode("، "),
													createVNode("code", null, "disputed")
												])
											]),
											createVNode("p", { class: "text-caption text-slate-600 mt-2" }, [
												createTextVNode(" الطلب الأب يُشتق تلقائيًا من أقل الطلبات الفرعية تقدمًا. الدفع يُختم بتاريخ فعلي ("),
												createVNode("code", null, "paid_at"),
												createTextVNode(") عند أول احتساب. ")
											])
										]),
										_: 1
									})]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</section><section id="accounts" class="guide-section" data-aos="fade-up" data-v-f8a44234${_scopeId}><h2 class="text-h5 font-weight-bold mb-4" data-v-f8a44234${_scopeId}>٧. إدارة الحساب</h2>`);
						_push(ssrRenderComponent(VRow, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "4"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`<h3 class="font-weight-bold mb-2" data-v-f8a44234${_scopeId}>من قائمة المستخدم</h3><ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}>الملف الشخصي</li><li data-v-f8a44234${_scopeId}>طلباتي (بعد تسجيل الدخول)</li><li data-v-f8a44234${_scopeId}>دفتر العناوين</li><li data-v-f8a44234${_scopeId}>الإعدادات + تغيير كلمة المرور</li><li data-v-f8a44234${_scopeId}>تسجيل الخروج</li></ul>`);
													else return [createVNode("h3", { class: "font-weight-bold mb-2" }, "من قائمة المستخدم"), createVNode("ul", { class: "guide-list" }, [
														createVNode("li", null, "الملف الشخصي"),
														createVNode("li", null, "طلباتي (بعد تسجيل الدخول)"),
														createVNode("li", null, "دفتر العناوين"),
														createVNode("li", null, "الإعدادات + تغيير كلمة المرور"),
														createVNode("li", null, "تسجيل الخروج")
													])];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "من قائمة المستخدم"), createVNode("ul", { class: "guide-list" }, [
													createVNode("li", null, "الملف الشخصي"),
													createVNode("li", null, "طلباتي (بعد تسجيل الدخول)"),
													createVNode("li", null, "دفتر العناوين"),
													createVNode("li", null, "الإعدادات + تغيير كلمة المرور"),
													createVNode("li", null, "تسجيل الخروج")
												])]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "4"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`<h3 class="font-weight-bold mb-2" data-v-f8a44234${_scopeId}>الموافقات</h3><ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}>عند أول دخول تُعرض السياسات الإلزامية للعميل</li><li data-v-f8a44234${_scopeId}>السياسات الاختيارية يمكن الموافقة أو الرفض</li><li data-v-f8a44234${_scopeId}>تغيير القرار لاحقًا من الملف الشخصي</li></ul>`);
													else return [createVNode("h3", { class: "font-weight-bold mb-2" }, "الموافقات"), createVNode("ul", { class: "guide-list" }, [
														createVNode("li", null, "عند أول دخول تُعرض السياسات الإلزامية للعميل"),
														createVNode("li", null, "السياسات الاختيارية يمكن الموافقة أو الرفض"),
														createVNode("li", null, "تغيير القرار لاحقًا من الملف الشخصي")
													])];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "الموافقات"), createVNode("ul", { class: "guide-list" }, [
													createVNode("li", null, "عند أول دخول تُعرض السياسات الإلزامية للعميل"),
													createVNode("li", null, "السياسات الاختيارية يمكن الموافقة أو الرفض"),
													createVNode("li", null, "تغيير القرار لاحقًا من الملف الشخصي")
												])]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "4"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`<h3 class="font-weight-bold mb-2" data-v-f8a44234${_scopeId}>الجلسات</h3><ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}>إدارة الأجهزة النشطة من الإعدادات</li><li data-v-f8a44234${_scopeId}>إنهاء جلسة جهاز واحد أو الكل</li><li data-v-f8a44234${_scopeId}>الجلسة تنتهي تلقائيًا بعد فترة خمول</li></ul>`);
													else return [createVNode("h3", { class: "font-weight-bold mb-2" }, "الجلسات"), createVNode("ul", { class: "guide-list" }, [
														createVNode("li", null, "إدارة الأجهزة النشطة من الإعدادات"),
														createVNode("li", null, "إنهاء جلسة جهاز واحد أو الكل"),
														createVNode("li", null, "الجلسة تنتهي تلقائيًا بعد فترة خمول")
													])];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "الجلسات"), createVNode("ul", { class: "guide-list" }, [
													createVNode("li", null, "إدارة الأجهزة النشطة من الإعدادات"),
													createVNode("li", null, "إنهاء جلسة جهاز واحد أو الكل"),
													createVNode("li", null, "الجلسة تنتهي تلقائيًا بعد فترة خمول")
												])]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [
									createVNode(VCol, {
										cols: "12",
										md: "4"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
											default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "من قائمة المستخدم"), createVNode("ul", { class: "guide-list" }, [
												createVNode("li", null, "الملف الشخصي"),
												createVNode("li", null, "طلباتي (بعد تسجيل الدخول)"),
												createVNode("li", null, "دفتر العناوين"),
												createVNode("li", null, "الإعدادات + تغيير كلمة المرور"),
												createVNode("li", null, "تسجيل الخروج")
											])]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "4"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
											default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "الموافقات"), createVNode("ul", { class: "guide-list" }, [
												createVNode("li", null, "عند أول دخول تُعرض السياسات الإلزامية للعميل"),
												createVNode("li", null, "السياسات الاختيارية يمكن الموافقة أو الرفض"),
												createVNode("li", null, "تغيير القرار لاحقًا من الملف الشخصي")
											])]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "4"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
											default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "الجلسات"), createVNode("ul", { class: "guide-list" }, [
												createVNode("li", null, "إدارة الأجهزة النشطة من الإعدادات"),
												createVNode("li", null, "إنهاء جلسة جهاز واحد أو الكل"),
												createVNode("li", null, "الجلسة تنتهي تلقائيًا بعد فترة خمول")
											])]),
											_: 1
										})]),
										_: 1
									})
								];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</section><section id="influencers" class="guide-section" data-aos="fade-up" data-v-f8a44234${_scopeId}><div class="d-flex align-center gap-3 mb-6" data-v-f8a44234${_scopeId}><div class="influencer-section-badge" data-v-f8a44234${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, {
							size: "28",
							color: "white"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`mdi-account-star`);
								else return [createTextVNode("mdi-account-star")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</div><div data-v-f8a44234${_scopeId}><h2 class="text-h5 font-weight-bold mb-0" data-v-f8a44234${_scopeId}>٨. نظام المشاهير — الدورة الكاملة</h2><p class="text-body-2 text-slate-600 mb-0" data-v-f8a44234${_scopeId}>كيف يعمل التسويق بالمؤثرين من البداية للنهاية — لكل الأدوار.</p></div></div>`);
						_push(ssrRenderComponent(_component_BaseCard, { class: "pa-5 mb-4 influencer-overview-card" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="d-flex align-center gap-2 mb-3" data-v-f8a44234${_scopeId}>`);
									_push(ssrRenderComponent(VIcon, {
										color: "accent",
										size: "20"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`mdi-information-outline`);
											else return [createTextVNode("mdi-information-outline")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`<h3 class="font-weight-bold" data-v-f8a44234${_scopeId}>ما هو المشهور في شبكني؟</h3></div><p class="text-body-2 text-slate-700 mb-0" data-v-f8a44234${_scopeId}> المشهور هو شخصية عامة أو مؤثر يروّج لمتاجر ومنتجات المنصة مقابل عمولة على كل عملية بيع تتم عبر رابط التتبع الخاص به. الملف العام مستقل تمامًا عن حساب المستخدم — له دورة حياة خاصة (<code data-v-f8a44234${_scopeId}>status</code>) وخصوصية عامة. يظهر في صفحة «المشاهير» <code data-v-f8a44234${_scopeId}>/influencers</code> وفي بطاقة كل متجر أو منتج يروّج له. </p>`);
								} else return [createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
									color: "accent",
									size: "20"
								}, {
									default: withCtx(() => [createTextVNode("mdi-information-outline")]),
									_: 1
								}), createVNode("h3", { class: "font-weight-bold" }, "ما هو المشهور في شبكني؟")]), createVNode("p", { class: "text-body-2 text-slate-700 mb-0" }, [
									createTextVNode(" المشهور هو شخصية عامة أو مؤثر يروّج لمتاجر ومنتجات المنصة مقابل عمولة على كل عملية بيع تتم عبر رابط التتبع الخاص به. الملف العام مستقل تمامًا عن حساب المستخدم — له دورة حياة خاصة ("),
									createVNode("code", null, "status"),
									createTextVNode(") وخصوصية عامة. يظهر في صفحة «المشاهير» "),
									createVNode("code", null, "/influencers"),
									createTextVNode(" وفي بطاقة كل متجر أو منتج يروّج له. ")
								])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`<div class="guide-flow-bar mb-4" data-v-f8a44234${_scopeId}><div class="guide-flow-step" data-v-f8a44234${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, {
							size: "18",
							color: "white"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`mdi-pencil-plus`);
								else return [createTextVNode("mdi-pencil-plus")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`<span data-v-f8a44234${_scopeId}>إنشاء الملف</span></div>`);
						_push(ssrRenderComponent(VIcon, {
							size: "16",
							color: "slate-400"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`mdi-chevron-left`);
								else return [createTextVNode("mdi-chevron-left")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`<div class="guide-flow-step" data-v-f8a44234${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, {
							size: "18",
							color: "white"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`mdi-check-decagram`);
								else return [createTextVNode("mdi-check-decagram")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`<span data-v-f8a44234${_scopeId}>اعتماد الأدمن</span></div>`);
						_push(ssrRenderComponent(VIcon, {
							size: "16",
							color: "slate-400"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`mdi-chevron-left`);
								else return [createTextVNode("mdi-chevron-left")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`<div class="guide-flow-step" data-v-f8a44234${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, {
							size: "18",
							color: "white"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`mdi-link-variant`);
								else return [createTextVNode("mdi-link-variant")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`<span data-v-f8a44234${_scopeId}>رابط تتبع</span></div>`);
						_push(ssrRenderComponent(VIcon, {
							size: "16",
							color: "slate-400"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`mdi-chevron-left`);
								else return [createTextVNode("mdi-chevron-left")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`<div class="guide-flow-step" data-v-f8a44234${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, {
							size: "18",
							color: "white"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`mdi-cart-arrow-right`);
								else return [createTextVNode("mdi-cart-arrow-right")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`<span data-v-f8a44234${_scopeId}>بيع عبر الرابط</span></div>`);
						_push(ssrRenderComponent(VIcon, {
							size: "16",
							color: "slate-400"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`mdi-chevron-left`);
								else return [createTextVNode("mdi-chevron-left")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`<div class="guide-flow-step" data-v-f8a44234${_scopeId}>`);
						_push(ssrRenderComponent(VIcon, {
							size: "18",
							color: "white"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`mdi-cash-multiple`);
								else return [createTextVNode("mdi-cash-multiple")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`<span data-v-f8a44234${_scopeId}>عمولة</span></div></div>`);
						_push(ssrRenderComponent(VRow, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5 h-100" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(`<div class="d-flex align-center gap-2 mb-3" data-v-f8a44234${_scopeId}>`);
														_push(ssrRenderComponent(VIcon, {
															color: "primary",
															size: "20"
														}, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`mdi-account-plus-outline`);
																else return [createTextVNode("mdi-account-plus-outline")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(`<h3 class="font-weight-bold" data-v-f8a44234${_scopeId}>١ — إنشاء الملف (الأدمن)</h3></div><p class="text-body-2 text-slate-600 mb-3" data-v-f8a44234${_scopeId}> المشهور لا يُنشأ بالتسجيل المعتاد — الأدمن يُنشئه من لوحة التحكم <code data-v-f8a44234${_scopeId}>/admin/influencers</code> ثم يُرسل رابط الاستلام للمشهور. </p><ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}>الأدمن يُدخل: الاسم، اليوزر، التخصص (niche)، المنصة الرئيسية، عدد المتابعين، نسبة التفاعل</li><li data-v-f8a44234${_scopeId}>الحالة تبدأ <code data-v-f8a44234${_scopeId}>pending</code> ثم تصبح <code data-v-f8a44234${_scopeId}>active</code> بعد الاعتماد</li><li data-v-f8a44234${_scopeId}>يمكن تمييز المشهور (<code data-v-f8a44234${_scopeId}>is_featured</code>) أو إخفاؤه (<code data-v-f8a44234${_scopeId}>is_hidden</code>) على مستوى المنصة</li><li data-v-f8a44234${_scopeId}>ترتيب العرض يدوي عبر <code data-v-f8a44234${_scopeId}>platform_rank</code></li></ul>`);
													} else return [
														createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
															color: "primary",
															size: "20"
														}, {
															default: withCtx(() => [createTextVNode("mdi-account-plus-outline")]),
															_: 1
														}), createVNode("h3", { class: "font-weight-bold" }, "١ — إنشاء الملف (الأدمن)")]),
														createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, [
															createTextVNode(" المشهور لا يُنشأ بالتسجيل المعتاد — الأدمن يُنشئه من لوحة التحكم "),
															createVNode("code", null, "/admin/influencers"),
															createTextVNode(" ثم يُرسل رابط الاستلام للمشهور. ")
														]),
														createVNode("ul", { class: "guide-list" }, [
															createVNode("li", null, "الأدمن يُدخل: الاسم، اليوزر، التخصص (niche)، المنصة الرئيسية، عدد المتابعين، نسبة التفاعل"),
															createVNode("li", null, [
																createTextVNode("الحالة تبدأ "),
																createVNode("code", null, "pending"),
																createTextVNode(" ثم تصبح "),
																createVNode("code", null, "active"),
																createTextVNode(" بعد الاعتماد")
															]),
															createVNode("li", null, [
																createTextVNode("يمكن تمييز المشهور ("),
																createVNode("code", null, "is_featured"),
																createTextVNode(") أو إخفاؤه ("),
																createVNode("code", null, "is_hidden"),
																createTextVNode(") على مستوى المنصة")
															]),
															createVNode("li", null, [createTextVNode("ترتيب العرض يدوي عبر "), createVNode("code", null, "platform_rank")])
														])
													];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
												default: withCtx(() => [
													createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
														color: "primary",
														size: "20"
													}, {
														default: withCtx(() => [createTextVNode("mdi-account-plus-outline")]),
														_: 1
													}), createVNode("h3", { class: "font-weight-bold" }, "١ — إنشاء الملف (الأدمن)")]),
													createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, [
														createTextVNode(" المشهور لا يُنشأ بالتسجيل المعتاد — الأدمن يُنشئه من لوحة التحكم "),
														createVNode("code", null, "/admin/influencers"),
														createTextVNode(" ثم يُرسل رابط الاستلام للمشهور. ")
													]),
													createVNode("ul", { class: "guide-list" }, [
														createVNode("li", null, "الأدمن يُدخل: الاسم، اليوزر، التخصص (niche)، المنصة الرئيسية، عدد المتابعين، نسبة التفاعل"),
														createVNode("li", null, [
															createTextVNode("الحالة تبدأ "),
															createVNode("code", null, "pending"),
															createTextVNode(" ثم تصبح "),
															createVNode("code", null, "active"),
															createTextVNode(" بعد الاعتماد")
														]),
														createVNode("li", null, [
															createTextVNode("يمكن تمييز المشهور ("),
															createVNode("code", null, "is_featured"),
															createTextVNode(") أو إخفاؤه ("),
															createVNode("code", null, "is_hidden"),
															createTextVNode(") على مستوى المنصة")
														]),
														createVNode("li", null, [createTextVNode("ترتيب العرض يدوي عبر "), createVNode("code", null, "platform_rank")])
													])
												]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5 h-100" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(`<div class="d-flex align-center gap-2 mb-3" data-v-f8a44234${_scopeId}>`);
														_push(ssrRenderComponent(VIcon, {
															color: "accent",
															size: "20"
														}, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`mdi-account-key-outline`);
																else return [createTextVNode("mdi-account-key-outline")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(`<h3 class="font-weight-bold" data-v-f8a44234${_scopeId}>٢ — استلام الملف (المشهور)</h3></div><p class="text-body-2 text-slate-600 mb-3" data-v-f8a44234${_scopeId}> المشهور يستلم ملفه بالدخول على <code data-v-f8a44234${_scopeId}>/account/influencer</code> والضغط على «استلام الملف». </p><ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}>ربط الملف بحساب المستخدم المسجّل (<code data-v-f8a44234${_scopeId}>claim</code>)</li><li data-v-f8a44234${_scopeId}>بعد الاستلام: تعديل البيو، الصورة الشخصية، الغلاف، الروابط الاجتماعية</li><li data-v-f8a44234${_scopeId}>ملف عام على <code data-v-f8a44234${_scopeId}>/{@username}</code> يظهر للجميع</li><li data-v-f8a44234${_scopeId}>الملف «غير مستلم» يظهر بمعلومات الأدمن حتى يستلمه صاحبه</li></ul>`);
													} else return [
														createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
															color: "accent",
															size: "20"
														}, {
															default: withCtx(() => [createTextVNode("mdi-account-key-outline")]),
															_: 1
														}), createVNode("h3", { class: "font-weight-bold" }, "٢ — استلام الملف (المشهور)")]),
														createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, [
															createTextVNode(" المشهور يستلم ملفه بالدخول على "),
															createVNode("code", null, "/account/influencer"),
															createTextVNode(" والضغط على «استلام الملف». ")
														]),
														createVNode("ul", { class: "guide-list" }, [
															createVNode("li", null, [
																createTextVNode("ربط الملف بحساب المستخدم المسجّل ("),
																createVNode("code", null, "claim"),
																createTextVNode(")")
															]),
															createVNode("li", null, "بعد الاستلام: تعديل البيو، الصورة الشخصية، الغلاف، الروابط الاجتماعية"),
															createVNode("li", null, [
																createTextVNode("ملف عام على "),
																createVNode("code", null, "/{@username}"),
																createTextVNode(" يظهر للجميع")
															]),
															createVNode("li", null, "الملف «غير مستلم» يظهر بمعلومات الأدمن حتى يستلمه صاحبه")
														])
													];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
												default: withCtx(() => [
													createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
														color: "accent",
														size: "20"
													}, {
														default: withCtx(() => [createTextVNode("mdi-account-key-outline")]),
														_: 1
													}), createVNode("h3", { class: "font-weight-bold" }, "٢ — استلام الملف (المشهور)")]),
													createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, [
														createTextVNode(" المشهور يستلم ملفه بالدخول على "),
														createVNode("code", null, "/account/influencer"),
														createTextVNode(" والضغط على «استلام الملف». ")
													]),
													createVNode("ul", { class: "guide-list" }, [
														createVNode("li", null, [
															createTextVNode("ربط الملف بحساب المستخدم المسجّل ("),
															createVNode("code", null, "claim"),
															createTextVNode(")")
														]),
														createVNode("li", null, "بعد الاستلام: تعديل البيو، الصورة الشخصية، الغلاف، الروابط الاجتماعية"),
														createVNode("li", null, [
															createTextVNode("ملف عام على "),
															createVNode("code", null, "/{@username}"),
															createTextVNode(" يظهر للجميع")
														]),
														createVNode("li", null, "الملف «غير مستلم» يظهر بمعلومات الأدمن حتى يستلمه صاحبه")
													])
												]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5 h-100" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(`<div class="d-flex align-center gap-2 mb-3" data-v-f8a44234${_scopeId}>`);
														_push(ssrRenderComponent(VIcon, {
															color: "secondary",
															size: "20"
														}, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`mdi-card-account-details-outline`);
																else return [createTextVNode("mdi-card-account-details-outline")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(`<h3 class="font-weight-bold" data-v-f8a44234${_scopeId}>٣ — الملف العام للمشهور</h3></div><p class="text-body-2 text-slate-600 mb-3" data-v-f8a44234${_scopeId}> صفحة <code data-v-f8a44234${_scopeId}>/{@username}</code> — تظهر لأي زائر إن كان الملف نشطًا وغير مخفي. </p><ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}>الاسم، البيو، الصورة، الغلاف، التخصص (niche)</li><li data-v-f8a44234${_scopeId}>شارة التوثيق <code data-v-f8a44234${_scopeId}>is_verified</code> إن اعتمدها الأدمن</li><li data-v-f8a44234${_scopeId}>عدد المتابعين ونسبة التفاعل والمنصة الرئيسية</li><li data-v-f8a44234${_scopeId}>روابط التواصل الاجتماعي (مولَّدة من معرّفات، لا تُخزَّن كروابط مباشرة)</li><li data-v-f8a44234${_scopeId}>مجموعات المنتجات (<strong data-v-f8a44234${_scopeId}>Collections</strong>) التي يُنشئها المشهور</li><li data-v-f8a44234${_scopeId}>التصنيفات المرتبطة بملفه</li></ul>`);
													} else return [
														createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
															color: "secondary",
															size: "20"
														}, {
															default: withCtx(() => [createTextVNode("mdi-card-account-details-outline")]),
															_: 1
														}), createVNode("h3", { class: "font-weight-bold" }, "٣ — الملف العام للمشهور")]),
														createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, [
															createTextVNode(" صفحة "),
															createVNode("code", null, "/{@username}"),
															createTextVNode(" — تظهر لأي زائر إن كان الملف نشطًا وغير مخفي. ")
														]),
														createVNode("ul", { class: "guide-list" }, [
															createVNode("li", null, "الاسم، البيو، الصورة، الغلاف، التخصص (niche)"),
															createVNode("li", null, [
																createTextVNode("شارة التوثيق "),
																createVNode("code", null, "is_verified"),
																createTextVNode(" إن اعتمدها الأدمن")
															]),
															createVNode("li", null, "عدد المتابعين ونسبة التفاعل والمنصة الرئيسية"),
															createVNode("li", null, "روابط التواصل الاجتماعي (مولَّدة من معرّفات، لا تُخزَّن كروابط مباشرة)"),
															createVNode("li", null, [
																createTextVNode("مجموعات المنتجات ("),
																createVNode("strong", null, "Collections"),
																createTextVNode(") التي يُنشئها المشهور")
															]),
															createVNode("li", null, "التصنيفات المرتبطة بملفه")
														])
													];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
												default: withCtx(() => [
													createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
														color: "secondary",
														size: "20"
													}, {
														default: withCtx(() => [createTextVNode("mdi-card-account-details-outline")]),
														_: 1
													}), createVNode("h3", { class: "font-weight-bold" }, "٣ — الملف العام للمشهور")]),
													createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, [
														createTextVNode(" صفحة "),
														createVNode("code", null, "/{@username}"),
														createTextVNode(" — تظهر لأي زائر إن كان الملف نشطًا وغير مخفي. ")
													]),
													createVNode("ul", { class: "guide-list" }, [
														createVNode("li", null, "الاسم، البيو، الصورة، الغلاف، التخصص (niche)"),
														createVNode("li", null, [
															createTextVNode("شارة التوثيق "),
															createVNode("code", null, "is_verified"),
															createTextVNode(" إن اعتمدها الأدمن")
														]),
														createVNode("li", null, "عدد المتابعين ونسبة التفاعل والمنصة الرئيسية"),
														createVNode("li", null, "روابط التواصل الاجتماعي (مولَّدة من معرّفات، لا تُخزَّن كروابط مباشرة)"),
														createVNode("li", null, [
															createTextVNode("مجموعات المنتجات ("),
															createVNode("strong", null, "Collections"),
															createTextVNode(") التي يُنشئها المشهور")
														]),
														createVNode("li", null, "التصنيفات المرتبطة بملفه")
													])
												]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5 h-100" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(`<div class="d-flex align-center gap-2 mb-3" data-v-f8a44234${_scopeId}>`);
														_push(ssrRenderComponent(VIcon, {
															color: "warning",
															size: "20"
														}, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`mdi-link-plus`);
																else return [createTextVNode("mdi-link-plus")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(`<h3 class="font-weight-bold" data-v-f8a44234${_scopeId}>٤ — رابط التتبع (Tracking Link)</h3></div><p class="text-body-2 text-slate-600 mb-3" data-v-f8a44234${_scopeId}> المشهور يُنشئ رابط تتبع مخصص لمتجر أو منتج محدد — هذا الرابط هو مصدر عمولته. </p><ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}>من <code data-v-f8a44234${_scopeId}>/account/influencer/tracking-links</code></li><li data-v-f8a44234${_scopeId}>رابط يخص متجرًا كاملًا أو منتجًا محددًا</li><li data-v-f8a44234${_scopeId}>كل نقرة تُسجَّل (<code data-v-f8a44234${_scopeId}>tracking_clicks</code>) مع: IP، جهاز، مصدر، كوكي لمدة 30 يومًا</li><li data-v-f8a44234${_scopeId}>إذا أتم المستخدم شراءً خلال 30 يومًا عبر هذا الرابط → تُحسب عمولة</li><li data-v-f8a44234${_scopeId}>بمجرد إنشاء الرابط: يظهر المشهور تلقائيًا في بطاقة المتجر / المنتج كـ«ينصح به»</li></ul>`);
													} else return [
														createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
															color: "warning",
															size: "20"
														}, {
															default: withCtx(() => [createTextVNode("mdi-link-plus")]),
															_: 1
														}), createVNode("h3", { class: "font-weight-bold" }, "٤ — رابط التتبع (Tracking Link)")]),
														createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, " المشهور يُنشئ رابط تتبع مخصص لمتجر أو منتج محدد — هذا الرابط هو مصدر عمولته. "),
														createVNode("ul", { class: "guide-list" }, [
															createVNode("li", null, [createTextVNode("من "), createVNode("code", null, "/account/influencer/tracking-links")]),
															createVNode("li", null, "رابط يخص متجرًا كاملًا أو منتجًا محددًا"),
															createVNode("li", null, [
																createTextVNode("كل نقرة تُسجَّل ("),
																createVNode("code", null, "tracking_clicks"),
																createTextVNode(") مع: IP، جهاز، مصدر، كوكي لمدة 30 يومًا")
															]),
															createVNode("li", null, "إذا أتم المستخدم شراءً خلال 30 يومًا عبر هذا الرابط → تُحسب عمولة"),
															createVNode("li", null, "بمجرد إنشاء الرابط: يظهر المشهور تلقائيًا في بطاقة المتجر / المنتج كـ«ينصح به»")
														])
													];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
												default: withCtx(() => [
													createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
														color: "warning",
														size: "20"
													}, {
														default: withCtx(() => [createTextVNode("mdi-link-plus")]),
														_: 1
													}), createVNode("h3", { class: "font-weight-bold" }, "٤ — رابط التتبع (Tracking Link)")]),
													createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, " المشهور يُنشئ رابط تتبع مخصص لمتجر أو منتج محدد — هذا الرابط هو مصدر عمولته. "),
													createVNode("ul", { class: "guide-list" }, [
														createVNode("li", null, [createTextVNode("من "), createVNode("code", null, "/account/influencer/tracking-links")]),
														createVNode("li", null, "رابط يخص متجرًا كاملًا أو منتجًا محددًا"),
														createVNode("li", null, [
															createTextVNode("كل نقرة تُسجَّل ("),
															createVNode("code", null, "tracking_clicks"),
															createTextVNode(") مع: IP، جهاز، مصدر، كوكي لمدة 30 يومًا")
														]),
														createVNode("li", null, "إذا أتم المستخدم شراءً خلال 30 يومًا عبر هذا الرابط → تُحسب عمولة"),
														createVNode("li", null, "بمجرد إنشاء الرابط: يظهر المشهور تلقائيًا في بطاقة المتجر / المنتج كـ«ينصح به»")
													])
												]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5 h-100" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(`<div class="d-flex align-center gap-2 mb-3" data-v-f8a44234${_scopeId}>`);
														_push(ssrRenderComponent(VIcon, {
															color: "error",
															size: "20"
														}, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`mdi-bullhorn-outline`);
																else return [createTextVNode("mdi-bullhorn-outline")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(`<h3 class="font-weight-bold" data-v-f8a44234${_scopeId}>٥ — الحملات التسويقية (Campaigns)</h3></div><p class="text-body-2 text-slate-600 mb-3" data-v-f8a44234${_scopeId}> التاجر يُنشئ حملة يدعو فيها المشاهير للترويج لمنتجات أو متجره مقابل عمولة محددة. </p><div class="mb-3" data-v-f8a44234${_scopeId}><p class="text-caption font-weight-bold text-primary mb-1" data-v-f8a44234${_scopeId}>التاجر يستطيع:</p><ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}>إنشاء حملة من <code data-v-f8a44234${_scopeId}>/account/store/campaigns</code></li><li data-v-f8a44234${_scopeId}>تحديد: العنوان، الوصف، نسبة العمولة %, نوع العمولة (ثابتة/نسبة), تاريخ الانتهاء</li><li data-v-f8a44234${_scopeId}>ربط منتجات محددة بالحملة أو جعلها لكل المتجر</li><li data-v-f8a44234${_scopeId}>تفعيل/إيقاف الحملة في أي وقت</li></ul></div><div data-v-f8a44234${_scopeId}><p class="text-caption font-weight-bold text-accent mb-1" data-v-f8a44234${_scopeId}>المشهور يستطيع:</p><ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}>تصفح الحملات المتاحة من <code data-v-f8a44234${_scopeId}>/account/influencer/campaigns</code></li><li data-v-f8a44234${_scopeId}>رؤية المنتجات المرتبطة بكل حملة</li><li data-v-f8a44234${_scopeId}>إنشاء رابط تتبع مرتبط بالحملة مباشرة</li></ul></div>`);
													} else return [
														createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
															color: "error",
															size: "20"
														}, {
															default: withCtx(() => [createTextVNode("mdi-bullhorn-outline")]),
															_: 1
														}), createVNode("h3", { class: "font-weight-bold" }, "٥ — الحملات التسويقية (Campaigns)")]),
														createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, " التاجر يُنشئ حملة يدعو فيها المشاهير للترويج لمنتجات أو متجره مقابل عمولة محددة. "),
														createVNode("div", { class: "mb-3" }, [createVNode("p", { class: "text-caption font-weight-bold text-primary mb-1" }, "التاجر يستطيع:"), createVNode("ul", { class: "guide-list" }, [
															createVNode("li", null, [createTextVNode("إنشاء حملة من "), createVNode("code", null, "/account/store/campaigns")]),
															createVNode("li", null, "تحديد: العنوان، الوصف، نسبة العمولة %, نوع العمولة (ثابتة/نسبة), تاريخ الانتهاء"),
															createVNode("li", null, "ربط منتجات محددة بالحملة أو جعلها لكل المتجر"),
															createVNode("li", null, "تفعيل/إيقاف الحملة في أي وقت")
														])]),
														createVNode("div", null, [createVNode("p", { class: "text-caption font-weight-bold text-accent mb-1" }, "المشهور يستطيع:"), createVNode("ul", { class: "guide-list" }, [
															createVNode("li", null, [createTextVNode("تصفح الحملات المتاحة من "), createVNode("code", null, "/account/influencer/campaigns")]),
															createVNode("li", null, "رؤية المنتجات المرتبطة بكل حملة"),
															createVNode("li", null, "إنشاء رابط تتبع مرتبط بالحملة مباشرة")
														])])
													];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
												default: withCtx(() => [
													createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
														color: "error",
														size: "20"
													}, {
														default: withCtx(() => [createTextVNode("mdi-bullhorn-outline")]),
														_: 1
													}), createVNode("h3", { class: "font-weight-bold" }, "٥ — الحملات التسويقية (Campaigns)")]),
													createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, " التاجر يُنشئ حملة يدعو فيها المشاهير للترويج لمنتجات أو متجره مقابل عمولة محددة. "),
													createVNode("div", { class: "mb-3" }, [createVNode("p", { class: "text-caption font-weight-bold text-primary mb-1" }, "التاجر يستطيع:"), createVNode("ul", { class: "guide-list" }, [
														createVNode("li", null, [createTextVNode("إنشاء حملة من "), createVNode("code", null, "/account/store/campaigns")]),
														createVNode("li", null, "تحديد: العنوان، الوصف، نسبة العمولة %, نوع العمولة (ثابتة/نسبة), تاريخ الانتهاء"),
														createVNode("li", null, "ربط منتجات محددة بالحملة أو جعلها لكل المتجر"),
														createVNode("li", null, "تفعيل/إيقاف الحملة في أي وقت")
													])]),
													createVNode("div", null, [createVNode("p", { class: "text-caption font-weight-bold text-accent mb-1" }, "المشهور يستطيع:"), createVNode("ul", { class: "guide-list" }, [
														createVNode("li", null, [createTextVNode("تصفح الحملات المتاحة من "), createVNode("code", null, "/account/influencer/campaigns")]),
														createVNode("li", null, "رؤية المنتجات المرتبطة بكل حملة"),
														createVNode("li", null, "إنشاء رابط تتبع مرتبط بالحملة مباشرة")
													])])
												]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5 h-100" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(`<div class="d-flex align-center gap-2 mb-3" data-v-f8a44234${_scopeId}>`);
														_push(ssrRenderComponent(VIcon, {
															color: "success",
															size: "20"
														}, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`mdi-cash-check`);
																else return [createTextVNode("mdi-cash-check")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(`<h3 class="font-weight-bold" data-v-f8a44234${_scopeId}>٦ — العمولات (Commissions)</h3></div><p class="text-body-2 text-slate-600 mb-3" data-v-f8a44234${_scopeId}> عند اكتمال بيع عبر رابط تتبع المشهور تُحسب عمولة تلقائيًا. </p><ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}>المشهور يرى عمولاته من <code data-v-f8a44234${_scopeId}>/account/influencer/commissions</code></li><li data-v-f8a44234${_scopeId}>كل عمولة مرتبطة بطلب محدد + رابط تتبع + حملة (إن وجدت)</li><li data-v-f8a44234${_scopeId}>الحالات: <code data-v-f8a44234${_scopeId}>pending</code> → <code data-v-f8a44234${_scopeId}>confirmed</code> → <code data-v-f8a44234${_scopeId}>paid</code></li><li data-v-f8a44234${_scopeId}>إن أُلغي الطلب أو استُرد: تُلغى العمولة تلقائيًا</li><li data-v-f8a44234${_scopeId}>التسوية المالية (السحب) مؤجّلة للمرحلة القادمة</li></ul>`);
													} else return [
														createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
															color: "success",
															size: "20"
														}, {
															default: withCtx(() => [createTextVNode("mdi-cash-check")]),
															_: 1
														}), createVNode("h3", { class: "font-weight-bold" }, "٦ — العمولات (Commissions)")]),
														createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, " عند اكتمال بيع عبر رابط تتبع المشهور تُحسب عمولة تلقائيًا. "),
														createVNode("ul", { class: "guide-list" }, [
															createVNode("li", null, [createTextVNode("المشهور يرى عمولاته من "), createVNode("code", null, "/account/influencer/commissions")]),
															createVNode("li", null, "كل عمولة مرتبطة بطلب محدد + رابط تتبع + حملة (إن وجدت)"),
															createVNode("li", null, [
																createTextVNode("الحالات: "),
																createVNode("code", null, "pending"),
																createTextVNode(" → "),
																createVNode("code", null, "confirmed"),
																createTextVNode(" → "),
																createVNode("code", null, "paid")
															]),
															createVNode("li", null, "إن أُلغي الطلب أو استُرد: تُلغى العمولة تلقائيًا"),
															createVNode("li", null, "التسوية المالية (السحب) مؤجّلة للمرحلة القادمة")
														])
													];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
												default: withCtx(() => [
													createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
														color: "success",
														size: "20"
													}, {
														default: withCtx(() => [createTextVNode("mdi-cash-check")]),
														_: 1
													}), createVNode("h3", { class: "font-weight-bold" }, "٦ — العمولات (Commissions)")]),
													createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, " عند اكتمال بيع عبر رابط تتبع المشهور تُحسب عمولة تلقائيًا. "),
													createVNode("ul", { class: "guide-list" }, [
														createVNode("li", null, [createTextVNode("المشهور يرى عمولاته من "), createVNode("code", null, "/account/influencer/commissions")]),
														createVNode("li", null, "كل عمولة مرتبطة بطلب محدد + رابط تتبع + حملة (إن وجدت)"),
														createVNode("li", null, [
															createTextVNode("الحالات: "),
															createVNode("code", null, "pending"),
															createTextVNode(" → "),
															createVNode("code", null, "confirmed"),
															createTextVNode(" → "),
															createVNode("code", null, "paid")
														]),
														createVNode("li", null, "إن أُلغي الطلب أو استُرد: تُلغى العمولة تلقائيًا"),
														createVNode("li", null, "التسوية المالية (السحب) مؤجّلة للمرحلة القادمة")
													])
												]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5 h-100" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(`<div class="d-flex align-center gap-2 mb-3" data-v-f8a44234${_scopeId}>`);
														_push(ssrRenderComponent(VIcon, {
															color: "purple",
															size: "20"
														}, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`mdi-collage`);
																else return [createTextVNode("mdi-collage")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(`<h3 class="font-weight-bold" data-v-f8a44234${_scopeId}>٧ — مجموعات المنتجات (Collections)</h3></div><p class="text-body-2 text-slate-600 mb-3" data-v-f8a44234${_scopeId}> المشهور يُنشئ مجموعات منتجات مُختارة تظهر في ملفه العام — كقوائم «توصياتي». </p><ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}>كل مجموعة لها عنوان ووصف وترتيب</li><li data-v-f8a44234${_scopeId}>يضيف لها منتجات من أي متجر في المنصة</li><li data-v-f8a44234${_scopeId}>تظهر في صفحة <code data-v-f8a44234${_scopeId}>/{@username}</code> للزوار</li><li data-v-f8a44234${_scopeId}>المشتري ينقر المنتج من مجموعة المشهور → يحتسب عبر رابط التتبع</li></ul>`);
													} else return [
														createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
															color: "purple",
															size: "20"
														}, {
															default: withCtx(() => [createTextVNode("mdi-collage")]),
															_: 1
														}), createVNode("h3", { class: "font-weight-bold" }, "٧ — مجموعات المنتجات (Collections)")]),
														createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, " المشهور يُنشئ مجموعات منتجات مُختارة تظهر في ملفه العام — كقوائم «توصياتي». "),
														createVNode("ul", { class: "guide-list" }, [
															createVNode("li", null, "كل مجموعة لها عنوان ووصف وترتيب"),
															createVNode("li", null, "يضيف لها منتجات من أي متجر في المنصة"),
															createVNode("li", null, [
																createTextVNode("تظهر في صفحة "),
																createVNode("code", null, "/{@username}"),
																createTextVNode(" للزوار")
															]),
															createVNode("li", null, "المشتري ينقر المنتج من مجموعة المشهور → يحتسب عبر رابط التتبع")
														])
													];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
												default: withCtx(() => [
													createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
														color: "purple",
														size: "20"
													}, {
														default: withCtx(() => [createTextVNode("mdi-collage")]),
														_: 1
													}), createVNode("h3", { class: "font-weight-bold" }, "٧ — مجموعات المنتجات (Collections)")]),
													createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, " المشهور يُنشئ مجموعات منتجات مُختارة تظهر في ملفه العام — كقوائم «توصياتي». "),
													createVNode("ul", { class: "guide-list" }, [
														createVNode("li", null, "كل مجموعة لها عنوان ووصف وترتيب"),
														createVNode("li", null, "يضيف لها منتجات من أي متجر في المنصة"),
														createVNode("li", null, [
															createTextVNode("تظهر في صفحة "),
															createVNode("code", null, "/{@username}"),
															createTextVNode(" للزوار")
														]),
														createVNode("li", null, "المشتري ينقر المنتج من مجموعة المشهور → يحتسب عبر رابط التتبع")
													])
												]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5 h-100" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(`<div class="d-flex align-center gap-2 mb-3" data-v-f8a44234${_scopeId}>`);
														_push(ssrRenderComponent(VIcon, {
															color: "primary",
															size: "20"
														}, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`mdi-store-eye-outline`);
																else return [createTextVNode("mdi-store-eye-outline")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(`<h3 class="font-weight-bold" data-v-f8a44234${_scopeId}>٨ — ما يراه التاجر</h3></div><p class="text-body-2 text-slate-600 mb-3" data-v-f8a44234${_scopeId}> التاجر لا يضيف ولا يحذف مشاهير — يرى فقط من روّج له تلقائيًا. </p><ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}><strong data-v-f8a44234${_scopeId}>صفحة «المشاهير المروّجون»</strong> من <code data-v-f8a44234${_scopeId}>/account/store/influencers</code>: يعرض كل مشهور أنشأ رابط تتبع للمتجر أو أي منتج فيه </li><li data-v-f8a44234${_scopeId}>نفس المشاهير الذين يظهرون في بطاقة المتجر العامة</li><li data-v-f8a44234${_scopeId}>يرى الاسم، اليوزر، التخصص، عدد المتابعين — <strong data-v-f8a44234${_scopeId}>عرض فقط</strong></li><li data-v-f8a44234${_scopeId}>إنشاء حملات من <code data-v-f8a44234${_scopeId}>/account/store/campaigns</code> لجذب مزيد من المشاهير</li></ul>`);
													} else return [
														createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
															color: "primary",
															size: "20"
														}, {
															default: withCtx(() => [createTextVNode("mdi-store-eye-outline")]),
															_: 1
														}), createVNode("h3", { class: "font-weight-bold" }, "٨ — ما يراه التاجر")]),
														createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, " التاجر لا يضيف ولا يحذف مشاهير — يرى فقط من روّج له تلقائيًا. "),
														createVNode("ul", { class: "guide-list" }, [
															createVNode("li", null, [
																createVNode("strong", null, "صفحة «المشاهير المروّجون»"),
																createTextVNode(" من "),
																createVNode("code", null, "/account/store/influencers"),
																createTextVNode(": يعرض كل مشهور أنشأ رابط تتبع للمتجر أو أي منتج فيه ")
															]),
															createVNode("li", null, "نفس المشاهير الذين يظهرون في بطاقة المتجر العامة"),
															createVNode("li", null, [createTextVNode("يرى الاسم، اليوزر، التخصص، عدد المتابعين — "), createVNode("strong", null, "عرض فقط")]),
															createVNode("li", null, [
																createTextVNode("إنشاء حملات من "),
																createVNode("code", null, "/account/store/campaigns"),
																createTextVNode(" لجذب مزيد من المشاهير")
															])
														])
													];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
												default: withCtx(() => [
													createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
														color: "primary",
														size: "20"
													}, {
														default: withCtx(() => [createTextVNode("mdi-store-eye-outline")]),
														_: 1
													}), createVNode("h3", { class: "font-weight-bold" }, "٨ — ما يراه التاجر")]),
													createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, " التاجر لا يضيف ولا يحذف مشاهير — يرى فقط من روّج له تلقائيًا. "),
													createVNode("ul", { class: "guide-list" }, [
														createVNode("li", null, [
															createVNode("strong", null, "صفحة «المشاهير المروّجون»"),
															createTextVNode(" من "),
															createVNode("code", null, "/account/store/influencers"),
															createTextVNode(": يعرض كل مشهور أنشأ رابط تتبع للمتجر أو أي منتج فيه ")
														]),
														createVNode("li", null, "نفس المشاهير الذين يظهرون في بطاقة المتجر العامة"),
														createVNode("li", null, [createTextVNode("يرى الاسم، اليوزر، التخصص، عدد المتابعين — "), createVNode("strong", null, "عرض فقط")]),
														createVNode("li", null, [
															createTextVNode("إنشاء حملات من "),
															createVNode("code", null, "/account/store/campaigns"),
															createTextVNode(" لجذب مزيد من المشاهير")
														])
													])
												]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, { cols: "12" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(`<div class="d-flex align-center gap-2 mb-3" data-v-f8a44234${_scopeId}>`);
														_push(ssrRenderComponent(VIcon, {
															color: "info",
															size: "20"
														}, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`mdi-shield-star-outline`);
																else return [createTextVNode("mdi-shield-star-outline")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(`<h3 class="font-weight-bold" data-v-f8a44234${_scopeId}>٩ — دور الأدمن في نظام المشاهير</h3></div>`);
														_push(ssrRenderComponent(VRow, null, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) {
																	_push(ssrRenderComponent(VCol, {
																		cols: "12",
																		md: "4"
																	}, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(`<p class="text-caption font-weight-bold text-primary mb-2" data-v-f8a44234${_scopeId}>إدارة الملفات</p><ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}>إنشاء ملف مشهور جديد من <code data-v-f8a44234${_scopeId}>/admin/influencers</code></li><li data-v-f8a44234${_scopeId}>تعديل بيانات أي مشهور (حالة، تصنيف، tier، نسبة تفاعل)</li><li data-v-f8a44234${_scopeId}>إخفاء/إظهار المشهور على مستوى المنصة كاملة</li><li data-v-f8a44234${_scopeId}>تمييز المشهور (<code data-v-f8a44234${_scopeId}>is_featured</code>) ليظهر أولًا</li><li data-v-f8a44234${_scopeId}>ضبط الترتيب اليدوي (<code data-v-f8a44234${_scopeId}>platform_rank</code>)</li><li data-v-f8a44234${_scopeId}>منح شارة التوثيق أو سحبها</li></ul>`);
																			else return [createVNode("p", { class: "text-caption font-weight-bold text-primary mb-2" }, "إدارة الملفات"), createVNode("ul", { class: "guide-list" }, [
																				createVNode("li", null, [createTextVNode("إنشاء ملف مشهور جديد من "), createVNode("code", null, "/admin/influencers")]),
																				createVNode("li", null, "تعديل بيانات أي مشهور (حالة، تصنيف، tier، نسبة تفاعل)"),
																				createVNode("li", null, "إخفاء/إظهار المشهور على مستوى المنصة كاملة"),
																				createVNode("li", null, [
																					createTextVNode("تمييز المشهور ("),
																					createVNode("code", null, "is_featured"),
																					createTextVNode(") ليظهر أولًا")
																				]),
																				createVNode("li", null, [
																					createTextVNode("ضبط الترتيب اليدوي ("),
																					createVNode("code", null, "platform_rank"),
																					createTextVNode(")")
																				]),
																				createVNode("li", null, "منح شارة التوثيق أو سحبها")
																			])];
																		}),
																		_: 1
																	}, _parent, _scopeId));
																	_push(ssrRenderComponent(VCol, {
																		cols: "12",
																		md: "4"
																	}, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(`<p class="text-caption font-weight-bold text-accent mb-2" data-v-f8a44234${_scopeId}>حالات المشهور</p><ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}><code data-v-f8a44234${_scopeId}>pending</code> — بانتظار الاعتماد</li><li data-v-f8a44234${_scopeId}><code data-v-f8a44234${_scopeId}>active</code> — مرئي، يستطيع الترويج</li><li data-v-f8a44234${_scopeId}><code data-v-f8a44234${_scopeId}>suspended</code> — موقوف مؤقتًا</li><li data-v-f8a44234${_scopeId}><code data-v-f8a44234${_scopeId}>rejected</code> — مرفوض</li><li data-v-f8a44234${_scopeId}>تغيير الحالة يُسجَّل في <code data-v-f8a44234${_scopeId}>influencer_status_history</code></li><li data-v-f8a44234${_scopeId}>الملف يظهر للعامة فقط عند <code data-v-f8a44234${_scopeId}>active + !is_hidden</code></li></ul>`);
																			else return [createVNode("p", { class: "text-caption font-weight-bold text-accent mb-2" }, "حالات المشهور"), createVNode("ul", { class: "guide-list" }, [
																				createVNode("li", null, [createVNode("code", null, "pending"), createTextVNode(" — بانتظار الاعتماد")]),
																				createVNode("li", null, [createVNode("code", null, "active"), createTextVNode(" — مرئي، يستطيع الترويج")]),
																				createVNode("li", null, [createVNode("code", null, "suspended"), createTextVNode(" — موقوف مؤقتًا")]),
																				createVNode("li", null, [createVNode("code", null, "rejected"), createTextVNode(" — مرفوض")]),
																				createVNode("li", null, [createTextVNode("تغيير الحالة يُسجَّل في "), createVNode("code", null, "influencer_status_history")]),
																				createVNode("li", null, [createTextVNode("الملف يظهر للعامة فقط عند "), createVNode("code", null, "active + !is_hidden")])
																			])];
																		}),
																		_: 1
																	}, _parent, _scopeId));
																	_push(ssrRenderComponent(VCol, {
																		cols: "12",
																		md: "4"
																	}, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(`<p class="text-caption font-weight-bold text-success mb-2" data-v-f8a44234${_scopeId}>ما يراه الأدمن فقط</p><ul class="guide-list" data-v-f8a44234${_scopeId}><li data-v-f8a44234${_scopeId}>قائمة كل المشاهير بما فيهم المخفيون والمعلّقون</li><li data-v-f8a44234${_scopeId}>سجل تغييرات الحالة بالتواريخ والأسباب</li><li data-v-f8a44234${_scopeId}>ملف المشهور قبل استلامه (unclaimed)</li><li data-v-f8a44234${_scopeId}>إعداد نسب العمولة الافتراضية</li></ul>`);
																			else return [createVNode("p", { class: "text-caption font-weight-bold text-success mb-2" }, "ما يراه الأدمن فقط"), createVNode("ul", { class: "guide-list" }, [
																				createVNode("li", null, "قائمة كل المشاهير بما فيهم المخفيون والمعلّقون"),
																				createVNode("li", null, "سجل تغييرات الحالة بالتواريخ والأسباب"),
																				createVNode("li", null, "ملف المشهور قبل استلامه (unclaimed)"),
																				createVNode("li", null, "إعداد نسب العمولة الافتراضية")
																			])];
																		}),
																		_: 1
																	}, _parent, _scopeId));
																} else return [
																	createVNode(VCol, {
																		cols: "12",
																		md: "4"
																	}, {
																		default: withCtx(() => [createVNode("p", { class: "text-caption font-weight-bold text-primary mb-2" }, "إدارة الملفات"), createVNode("ul", { class: "guide-list" }, [
																			createVNode("li", null, [createTextVNode("إنشاء ملف مشهور جديد من "), createVNode("code", null, "/admin/influencers")]),
																			createVNode("li", null, "تعديل بيانات أي مشهور (حالة، تصنيف، tier، نسبة تفاعل)"),
																			createVNode("li", null, "إخفاء/إظهار المشهور على مستوى المنصة كاملة"),
																			createVNode("li", null, [
																				createTextVNode("تمييز المشهور ("),
																				createVNode("code", null, "is_featured"),
																				createTextVNode(") ليظهر أولًا")
																			]),
																			createVNode("li", null, [
																				createTextVNode("ضبط الترتيب اليدوي ("),
																				createVNode("code", null, "platform_rank"),
																				createTextVNode(")")
																			]),
																			createVNode("li", null, "منح شارة التوثيق أو سحبها")
																		])]),
																		_: 1
																	}),
																	createVNode(VCol, {
																		cols: "12",
																		md: "4"
																	}, {
																		default: withCtx(() => [createVNode("p", { class: "text-caption font-weight-bold text-accent mb-2" }, "حالات المشهور"), createVNode("ul", { class: "guide-list" }, [
																			createVNode("li", null, [createVNode("code", null, "pending"), createTextVNode(" — بانتظار الاعتماد")]),
																			createVNode("li", null, [createVNode("code", null, "active"), createTextVNode(" — مرئي، يستطيع الترويج")]),
																			createVNode("li", null, [createVNode("code", null, "suspended"), createTextVNode(" — موقوف مؤقتًا")]),
																			createVNode("li", null, [createVNode("code", null, "rejected"), createTextVNode(" — مرفوض")]),
																			createVNode("li", null, [createTextVNode("تغيير الحالة يُسجَّل في "), createVNode("code", null, "influencer_status_history")]),
																			createVNode("li", null, [createTextVNode("الملف يظهر للعامة فقط عند "), createVNode("code", null, "active + !is_hidden")])
																		])]),
																		_: 1
																	}),
																	createVNode(VCol, {
																		cols: "12",
																		md: "4"
																	}, {
																		default: withCtx(() => [createVNode("p", { class: "text-caption font-weight-bold text-success mb-2" }, "ما يراه الأدمن فقط"), createVNode("ul", { class: "guide-list" }, [
																			createVNode("li", null, "قائمة كل المشاهير بما فيهم المخفيون والمعلّقون"),
																			createVNode("li", null, "سجل تغييرات الحالة بالتواريخ والأسباب"),
																			createVNode("li", null, "ملف المشهور قبل استلامه (unclaimed)"),
																			createVNode("li", null, "إعداد نسب العمولة الافتراضية")
																		])]),
																		_: 1
																	})
																];
															}),
															_: 1
														}, _parent, _scopeId));
													} else return [createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
														color: "info",
														size: "20"
													}, {
														default: withCtx(() => [createTextVNode("mdi-shield-star-outline")]),
														_: 1
													}), createVNode("h3", { class: "font-weight-bold" }, "٩ — دور الأدمن في نظام المشاهير")]), createVNode(VRow, null, {
														default: withCtx(() => [
															createVNode(VCol, {
																cols: "12",
																md: "4"
															}, {
																default: withCtx(() => [createVNode("p", { class: "text-caption font-weight-bold text-primary mb-2" }, "إدارة الملفات"), createVNode("ul", { class: "guide-list" }, [
																	createVNode("li", null, [createTextVNode("إنشاء ملف مشهور جديد من "), createVNode("code", null, "/admin/influencers")]),
																	createVNode("li", null, "تعديل بيانات أي مشهور (حالة، تصنيف، tier، نسبة تفاعل)"),
																	createVNode("li", null, "إخفاء/إظهار المشهور على مستوى المنصة كاملة"),
																	createVNode("li", null, [
																		createTextVNode("تمييز المشهور ("),
																		createVNode("code", null, "is_featured"),
																		createTextVNode(") ليظهر أولًا")
																	]),
																	createVNode("li", null, [
																		createTextVNode("ضبط الترتيب اليدوي ("),
																		createVNode("code", null, "platform_rank"),
																		createTextVNode(")")
																	]),
																	createVNode("li", null, "منح شارة التوثيق أو سحبها")
																])]),
																_: 1
															}),
															createVNode(VCol, {
																cols: "12",
																md: "4"
															}, {
																default: withCtx(() => [createVNode("p", { class: "text-caption font-weight-bold text-accent mb-2" }, "حالات المشهور"), createVNode("ul", { class: "guide-list" }, [
																	createVNode("li", null, [createVNode("code", null, "pending"), createTextVNode(" — بانتظار الاعتماد")]),
																	createVNode("li", null, [createVNode("code", null, "active"), createTextVNode(" — مرئي، يستطيع الترويج")]),
																	createVNode("li", null, [createVNode("code", null, "suspended"), createTextVNode(" — موقوف مؤقتًا")]),
																	createVNode("li", null, [createVNode("code", null, "rejected"), createTextVNode(" — مرفوض")]),
																	createVNode("li", null, [createTextVNode("تغيير الحالة يُسجَّل في "), createVNode("code", null, "influencer_status_history")]),
																	createVNode("li", null, [createTextVNode("الملف يظهر للعامة فقط عند "), createVNode("code", null, "active + !is_hidden")])
																])]),
																_: 1
															}),
															createVNode(VCol, {
																cols: "12",
																md: "4"
															}, {
																default: withCtx(() => [createVNode("p", { class: "text-caption font-weight-bold text-success mb-2" }, "ما يراه الأدمن فقط"), createVNode("ul", { class: "guide-list" }, [
																	createVNode("li", null, "قائمة كل المشاهير بما فيهم المخفيون والمعلّقون"),
																	createVNode("li", null, "سجل تغييرات الحالة بالتواريخ والأسباب"),
																	createVNode("li", null, "ملف المشهور قبل استلامه (unclaimed)"),
																	createVNode("li", null, "إعداد نسب العمولة الافتراضية")
																])]),
																_: 1
															})
														]),
														_: 1
													})];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, { class: "pa-5" }, {
												default: withCtx(() => [createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
													color: "info",
													size: "20"
												}, {
													default: withCtx(() => [createTextVNode("mdi-shield-star-outline")]),
													_: 1
												}), createVNode("h3", { class: "font-weight-bold" }, "٩ — دور الأدمن في نظام المشاهير")]), createVNode(VRow, null, {
													default: withCtx(() => [
														createVNode(VCol, {
															cols: "12",
															md: "4"
														}, {
															default: withCtx(() => [createVNode("p", { class: "text-caption font-weight-bold text-primary mb-2" }, "إدارة الملفات"), createVNode("ul", { class: "guide-list" }, [
																createVNode("li", null, [createTextVNode("إنشاء ملف مشهور جديد من "), createVNode("code", null, "/admin/influencers")]),
																createVNode("li", null, "تعديل بيانات أي مشهور (حالة، تصنيف، tier، نسبة تفاعل)"),
																createVNode("li", null, "إخفاء/إظهار المشهور على مستوى المنصة كاملة"),
																createVNode("li", null, [
																	createTextVNode("تمييز المشهور ("),
																	createVNode("code", null, "is_featured"),
																	createTextVNode(") ليظهر أولًا")
																]),
																createVNode("li", null, [
																	createTextVNode("ضبط الترتيب اليدوي ("),
																	createVNode("code", null, "platform_rank"),
																	createTextVNode(")")
																]),
																createVNode("li", null, "منح شارة التوثيق أو سحبها")
															])]),
															_: 1
														}),
														createVNode(VCol, {
															cols: "12",
															md: "4"
														}, {
															default: withCtx(() => [createVNode("p", { class: "text-caption font-weight-bold text-accent mb-2" }, "حالات المشهور"), createVNode("ul", { class: "guide-list" }, [
																createVNode("li", null, [createVNode("code", null, "pending"), createTextVNode(" — بانتظار الاعتماد")]),
																createVNode("li", null, [createVNode("code", null, "active"), createTextVNode(" — مرئي، يستطيع الترويج")]),
																createVNode("li", null, [createVNode("code", null, "suspended"), createTextVNode(" — موقوف مؤقتًا")]),
																createVNode("li", null, [createVNode("code", null, "rejected"), createTextVNode(" — مرفوض")]),
																createVNode("li", null, [createTextVNode("تغيير الحالة يُسجَّل في "), createVNode("code", null, "influencer_status_history")]),
																createVNode("li", null, [createTextVNode("الملف يظهر للعامة فقط عند "), createVNode("code", null, "active + !is_hidden")])
															])]),
															_: 1
														}),
														createVNode(VCol, {
															cols: "12",
															md: "4"
														}, {
															default: withCtx(() => [createVNode("p", { class: "text-caption font-weight-bold text-success mb-2" }, "ما يراه الأدمن فقط"), createVNode("ul", { class: "guide-list" }, [
																createVNode("li", null, "قائمة كل المشاهير بما فيهم المخفيون والمعلّقون"),
																createVNode("li", null, "سجل تغييرات الحالة بالتواريخ والأسباب"),
																createVNode("li", null, "ملف المشهور قبل استلامه (unclaimed)"),
																createVNode("li", null, "إعداد نسب العمولة الافتراضية")
															])]),
															_: 1
														})
													]),
													_: 1
												})]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCol, { cols: "12" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5 influencer-customer-card" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(`<div class="d-flex align-center gap-2 mb-3" data-v-f8a44234${_scopeId}>`);
														_push(ssrRenderComponent(VIcon, {
															color: "accent",
															size: "20"
														}, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`mdi-eye-outline`);
																else return [createTextVNode("mdi-eye-outline")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(`<h3 class="font-weight-bold" data-v-f8a44234${_scopeId}>١٠ — ما يراه العميل (الزائر)</h3></div>`);
														_push(ssrRenderComponent(VRow, null, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) {
																	_push(ssrRenderComponent(VCol, {
																		cols: "12",
																		md: "3"
																	}, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) {
																				_push(`<div class="guide-customer-block" data-v-f8a44234${_scopeId}>`);
																				_push(ssrRenderComponent(VIcon, {
																					color: "primary",
																					size: "18",
																					class: "mb-1"
																				}, {
																					default: withCtx((_, _push, _parent, _scopeId) => {
																						if (_push) _push(`mdi-home-outline`);
																						else return [createTextVNode("mdi-home-outline")];
																					}),
																					_: 1
																				}, _parent, _scopeId));
																				_push(`<p class="text-caption font-weight-bold mb-1" data-v-f8a44234${_scopeId}>الصفحة الرئيسية</p><p class="text-caption text-slate-600" data-v-f8a44234${_scopeId}>قسم «المشاهير» يعرض المشاهير النشطين المميّزين من الأدمن</p></div>`);
																			} else return [createVNode("div", { class: "guide-customer-block" }, [
																				createVNode(VIcon, {
																					color: "primary",
																					size: "18",
																					class: "mb-1"
																				}, {
																					default: withCtx(() => [createTextVNode("mdi-home-outline")]),
																					_: 1
																				}),
																				createVNode("p", { class: "text-caption font-weight-bold mb-1" }, "الصفحة الرئيسية"),
																				createVNode("p", { class: "text-caption text-slate-600" }, "قسم «المشاهير» يعرض المشاهير النشطين المميّزين من الأدمن")
																			])];
																		}),
																		_: 1
																	}, _parent, _scopeId));
																	_push(ssrRenderComponent(VCol, {
																		cols: "12",
																		md: "3"
																	}, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) {
																				_push(`<div class="guide-customer-block" data-v-f8a44234${_scopeId}>`);
																				_push(ssrRenderComponent(VIcon, {
																					color: "primary",
																					size: "18",
																					class: "mb-1"
																				}, {
																					default: withCtx((_, _push, _parent, _scopeId) => {
																						if (_push) _push(`mdi-store-outline`);
																						else return [createTextVNode("mdi-store-outline")];
																					}),
																					_: 1
																				}, _parent, _scopeId));
																				_push(`<p class="text-caption font-weight-bold mb-1" data-v-f8a44234${_scopeId}>بطاقة المتجر</p><p class="text-caption text-slate-600" data-v-f8a44234${_scopeId}>أيقونات المشاهير «ينصح به» في أسفل البطاقة — كل مشهور أنشأ رابطًا للمتجر</p></div>`);
																			} else return [createVNode("div", { class: "guide-customer-block" }, [
																				createVNode(VIcon, {
																					color: "primary",
																					size: "18",
																					class: "mb-1"
																				}, {
																					default: withCtx(() => [createTextVNode("mdi-store-outline")]),
																					_: 1
																				}),
																				createVNode("p", { class: "text-caption font-weight-bold mb-1" }, "بطاقة المتجر"),
																				createVNode("p", { class: "text-caption text-slate-600" }, "أيقونات المشاهير «ينصح به» في أسفل البطاقة — كل مشهور أنشأ رابطًا للمتجر")
																			])];
																		}),
																		_: 1
																	}, _parent, _scopeId));
																	_push(ssrRenderComponent(VCol, {
																		cols: "12",
																		md: "3"
																	}, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) {
																				_push(`<div class="guide-customer-block" data-v-f8a44234${_scopeId}>`);
																				_push(ssrRenderComponent(VIcon, {
																					color: "primary",
																					size: "18",
																					class: "mb-1"
																				}, {
																					default: withCtx((_, _push, _parent, _scopeId) => {
																						if (_push) _push(`mdi-package-variant-closed`);
																						else return [createTextVNode("mdi-package-variant-closed")];
																					}),
																					_: 1
																				}, _parent, _scopeId));
																				_push(`<p class="text-caption font-weight-bold mb-1" data-v-f8a44234${_scopeId}>صفحة المنتج</p><p class="text-caption text-slate-600" data-v-f8a44234${_scopeId}>قسم «ينصح به» يعرض بطاقات المشاهير الذين يروّجون لهذا المنتج بالتحديد</p></div>`);
																			} else return [createVNode("div", { class: "guide-customer-block" }, [
																				createVNode(VIcon, {
																					color: "primary",
																					size: "18",
																					class: "mb-1"
																				}, {
																					default: withCtx(() => [createTextVNode("mdi-package-variant-closed")]),
																					_: 1
																				}),
																				createVNode("p", { class: "text-caption font-weight-bold mb-1" }, "صفحة المنتج"),
																				createVNode("p", { class: "text-caption text-slate-600" }, "قسم «ينصح به» يعرض بطاقات المشاهير الذين يروّجون لهذا المنتج بالتحديد")
																			])];
																		}),
																		_: 1
																	}, _parent, _scopeId));
																	_push(ssrRenderComponent(VCol, {
																		cols: "12",
																		md: "3"
																	}, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) {
																				_push(`<div class="guide-customer-block" data-v-f8a44234${_scopeId}>`);
																				_push(ssrRenderComponent(VIcon, {
																					color: "primary",
																					size: "18",
																					class: "mb-1"
																				}, {
																					default: withCtx((_, _push, _parent, _scopeId) => {
																						if (_push) _push(`mdi-account-star-outline`);
																						else return [createTextVNode("mdi-account-star-outline")];
																					}),
																					_: 1
																				}, _parent, _scopeId));
																				_push(`<p class="text-caption font-weight-bold mb-1" data-v-f8a44234${_scopeId}>ملف المشهور</p><p class="text-caption text-slate-600" data-v-f8a44234${_scopeId}>الضغط على أيقونة المشهور → صفحة ملفه العام + مجموعاته + منتجاته الموصى بها</p></div>`);
																			} else return [createVNode("div", { class: "guide-customer-block" }, [
																				createVNode(VIcon, {
																					color: "primary",
																					size: "18",
																					class: "mb-1"
																				}, {
																					default: withCtx(() => [createTextVNode("mdi-account-star-outline")]),
																					_: 1
																				}),
																				createVNode("p", { class: "text-caption font-weight-bold mb-1" }, "ملف المشهور"),
																				createVNode("p", { class: "text-caption text-slate-600" }, "الضغط على أيقونة المشهور → صفحة ملفه العام + مجموعاته + منتجاته الموصى بها")
																			])];
																		}),
																		_: 1
																	}, _parent, _scopeId));
																} else return [
																	createVNode(VCol, {
																		cols: "12",
																		md: "3"
																	}, {
																		default: withCtx(() => [createVNode("div", { class: "guide-customer-block" }, [
																			createVNode(VIcon, {
																				color: "primary",
																				size: "18",
																				class: "mb-1"
																			}, {
																				default: withCtx(() => [createTextVNode("mdi-home-outline")]),
																				_: 1
																			}),
																			createVNode("p", { class: "text-caption font-weight-bold mb-1" }, "الصفحة الرئيسية"),
																			createVNode("p", { class: "text-caption text-slate-600" }, "قسم «المشاهير» يعرض المشاهير النشطين المميّزين من الأدمن")
																		])]),
																		_: 1
																	}),
																	createVNode(VCol, {
																		cols: "12",
																		md: "3"
																	}, {
																		default: withCtx(() => [createVNode("div", { class: "guide-customer-block" }, [
																			createVNode(VIcon, {
																				color: "primary",
																				size: "18",
																				class: "mb-1"
																			}, {
																				default: withCtx(() => [createTextVNode("mdi-store-outline")]),
																				_: 1
																			}),
																			createVNode("p", { class: "text-caption font-weight-bold mb-1" }, "بطاقة المتجر"),
																			createVNode("p", { class: "text-caption text-slate-600" }, "أيقونات المشاهير «ينصح به» في أسفل البطاقة — كل مشهور أنشأ رابطًا للمتجر")
																		])]),
																		_: 1
																	}),
																	createVNode(VCol, {
																		cols: "12",
																		md: "3"
																	}, {
																		default: withCtx(() => [createVNode("div", { class: "guide-customer-block" }, [
																			createVNode(VIcon, {
																				color: "primary",
																				size: "18",
																				class: "mb-1"
																			}, {
																				default: withCtx(() => [createTextVNode("mdi-package-variant-closed")]),
																				_: 1
																			}),
																			createVNode("p", { class: "text-caption font-weight-bold mb-1" }, "صفحة المنتج"),
																			createVNode("p", { class: "text-caption text-slate-600" }, "قسم «ينصح به» يعرض بطاقات المشاهير الذين يروّجون لهذا المنتج بالتحديد")
																		])]),
																		_: 1
																	}),
																	createVNode(VCol, {
																		cols: "12",
																		md: "3"
																	}, {
																		default: withCtx(() => [createVNode("div", { class: "guide-customer-block" }, [
																			createVNode(VIcon, {
																				color: "primary",
																				size: "18",
																				class: "mb-1"
																			}, {
																				default: withCtx(() => [createTextVNode("mdi-account-star-outline")]),
																				_: 1
																			}),
																			createVNode("p", { class: "text-caption font-weight-bold mb-1" }, "ملف المشهور"),
																			createVNode("p", { class: "text-caption text-slate-600" }, "الضغط على أيقونة المشهور → صفحة ملفه العام + مجموعاته + منتجاته الموصى بها")
																		])]),
																		_: 1
																	})
																];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(`<div class="mt-4 pa-3 influencer-tip-box" data-v-f8a44234${_scopeId}>`);
														_push(ssrRenderComponent(VIcon, {
															color: "warning",
															size: "16",
															class: "me-1"
														}, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`mdi-lightbulb-outline`);
																else return [createTextVNode("mdi-lightbulb-outline")];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(`<span class="text-caption text-slate-700" data-v-f8a44234${_scopeId}><strong data-v-f8a44234${_scopeId}>كيف تعمل الكوكي:</strong> عند نقر رابط التتبع تُخزَّن كوكي لمدة 30 يومًا — إن أكمل الزائر شراءً في هذه الفترة تُحسب العمولة للمشهور تلقائيًا حتى لو أغلق المتصفح وعاد لاحقًا. </span></div>`);
													} else return [
														createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
															color: "accent",
															size: "20"
														}, {
															default: withCtx(() => [createTextVNode("mdi-eye-outline")]),
															_: 1
														}), createVNode("h3", { class: "font-weight-bold" }, "١٠ — ما يراه العميل (الزائر)")]),
														createVNode(VRow, null, {
															default: withCtx(() => [
																createVNode(VCol, {
																	cols: "12",
																	md: "3"
																}, {
																	default: withCtx(() => [createVNode("div", { class: "guide-customer-block" }, [
																		createVNode(VIcon, {
																			color: "primary",
																			size: "18",
																			class: "mb-1"
																		}, {
																			default: withCtx(() => [createTextVNode("mdi-home-outline")]),
																			_: 1
																		}),
																		createVNode("p", { class: "text-caption font-weight-bold mb-1" }, "الصفحة الرئيسية"),
																		createVNode("p", { class: "text-caption text-slate-600" }, "قسم «المشاهير» يعرض المشاهير النشطين المميّزين من الأدمن")
																	])]),
																	_: 1
																}),
																createVNode(VCol, {
																	cols: "12",
																	md: "3"
																}, {
																	default: withCtx(() => [createVNode("div", { class: "guide-customer-block" }, [
																		createVNode(VIcon, {
																			color: "primary",
																			size: "18",
																			class: "mb-1"
																		}, {
																			default: withCtx(() => [createTextVNode("mdi-store-outline")]),
																			_: 1
																		}),
																		createVNode("p", { class: "text-caption font-weight-bold mb-1" }, "بطاقة المتجر"),
																		createVNode("p", { class: "text-caption text-slate-600" }, "أيقونات المشاهير «ينصح به» في أسفل البطاقة — كل مشهور أنشأ رابطًا للمتجر")
																	])]),
																	_: 1
																}),
																createVNode(VCol, {
																	cols: "12",
																	md: "3"
																}, {
																	default: withCtx(() => [createVNode("div", { class: "guide-customer-block" }, [
																		createVNode(VIcon, {
																			color: "primary",
																			size: "18",
																			class: "mb-1"
																		}, {
																			default: withCtx(() => [createTextVNode("mdi-package-variant-closed")]),
																			_: 1
																		}),
																		createVNode("p", { class: "text-caption font-weight-bold mb-1" }, "صفحة المنتج"),
																		createVNode("p", { class: "text-caption text-slate-600" }, "قسم «ينصح به» يعرض بطاقات المشاهير الذين يروّجون لهذا المنتج بالتحديد")
																	])]),
																	_: 1
																}),
																createVNode(VCol, {
																	cols: "12",
																	md: "3"
																}, {
																	default: withCtx(() => [createVNode("div", { class: "guide-customer-block" }, [
																		createVNode(VIcon, {
																			color: "primary",
																			size: "18",
																			class: "mb-1"
																		}, {
																			default: withCtx(() => [createTextVNode("mdi-account-star-outline")]),
																			_: 1
																		}),
																		createVNode("p", { class: "text-caption font-weight-bold mb-1" }, "ملف المشهور"),
																		createVNode("p", { class: "text-caption text-slate-600" }, "الضغط على أيقونة المشهور → صفحة ملفه العام + مجموعاته + منتجاته الموصى بها")
																	])]),
																	_: 1
																})
															]),
															_: 1
														}),
														createVNode("div", { class: "mt-4 pa-3 influencer-tip-box" }, [createVNode(VIcon, {
															color: "warning",
															size: "16",
															class: "me-1"
														}, {
															default: withCtx(() => [createTextVNode("mdi-lightbulb-outline")]),
															_: 1
														}), createVNode("span", { class: "text-caption text-slate-700" }, [createVNode("strong", null, "كيف تعمل الكوكي:"), createTextVNode(" عند نقر رابط التتبع تُخزَّن كوكي لمدة 30 يومًا — إن أكمل الزائر شراءً في هذه الفترة تُحسب العمولة للمشهور تلقائيًا حتى لو أغلق المتصفح وعاد لاحقًا. ")])])
													];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(_component_BaseCard, { class: "pa-5 influencer-customer-card" }, {
												default: withCtx(() => [
													createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
														color: "accent",
														size: "20"
													}, {
														default: withCtx(() => [createTextVNode("mdi-eye-outline")]),
														_: 1
													}), createVNode("h3", { class: "font-weight-bold" }, "١٠ — ما يراه العميل (الزائر)")]),
													createVNode(VRow, null, {
														default: withCtx(() => [
															createVNode(VCol, {
																cols: "12",
																md: "3"
															}, {
																default: withCtx(() => [createVNode("div", { class: "guide-customer-block" }, [
																	createVNode(VIcon, {
																		color: "primary",
																		size: "18",
																		class: "mb-1"
																	}, {
																		default: withCtx(() => [createTextVNode("mdi-home-outline")]),
																		_: 1
																	}),
																	createVNode("p", { class: "text-caption font-weight-bold mb-1" }, "الصفحة الرئيسية"),
																	createVNode("p", { class: "text-caption text-slate-600" }, "قسم «المشاهير» يعرض المشاهير النشطين المميّزين من الأدمن")
																])]),
																_: 1
															}),
															createVNode(VCol, {
																cols: "12",
																md: "3"
															}, {
																default: withCtx(() => [createVNode("div", { class: "guide-customer-block" }, [
																	createVNode(VIcon, {
																		color: "primary",
																		size: "18",
																		class: "mb-1"
																	}, {
																		default: withCtx(() => [createTextVNode("mdi-store-outline")]),
																		_: 1
																	}),
																	createVNode("p", { class: "text-caption font-weight-bold mb-1" }, "بطاقة المتجر"),
																	createVNode("p", { class: "text-caption text-slate-600" }, "أيقونات المشاهير «ينصح به» في أسفل البطاقة — كل مشهور أنشأ رابطًا للمتجر")
																])]),
																_: 1
															}),
															createVNode(VCol, {
																cols: "12",
																md: "3"
															}, {
																default: withCtx(() => [createVNode("div", { class: "guide-customer-block" }, [
																	createVNode(VIcon, {
																		color: "primary",
																		size: "18",
																		class: "mb-1"
																	}, {
																		default: withCtx(() => [createTextVNode("mdi-package-variant-closed")]),
																		_: 1
																	}),
																	createVNode("p", { class: "text-caption font-weight-bold mb-1" }, "صفحة المنتج"),
																	createVNode("p", { class: "text-caption text-slate-600" }, "قسم «ينصح به» يعرض بطاقات المشاهير الذين يروّجون لهذا المنتج بالتحديد")
																])]),
																_: 1
															}),
															createVNode(VCol, {
																cols: "12",
																md: "3"
															}, {
																default: withCtx(() => [createVNode("div", { class: "guide-customer-block" }, [
																	createVNode(VIcon, {
																		color: "primary",
																		size: "18",
																		class: "mb-1"
																	}, {
																		default: withCtx(() => [createTextVNode("mdi-account-star-outline")]),
																		_: 1
																	}),
																	createVNode("p", { class: "text-caption font-weight-bold mb-1" }, "ملف المشهور"),
																	createVNode("p", { class: "text-caption text-slate-600" }, "الضغط على أيقونة المشهور → صفحة ملفه العام + مجموعاته + منتجاته الموصى بها")
																])]),
																_: 1
															})
														]),
														_: 1
													}),
													createVNode("div", { class: "mt-4 pa-3 influencer-tip-box" }, [createVNode(VIcon, {
														color: "warning",
														size: "16",
														class: "me-1"
													}, {
														default: withCtx(() => [createTextVNode("mdi-lightbulb-outline")]),
														_: 1
													}), createVNode("span", { class: "text-caption text-slate-700" }, [createVNode("strong", null, "كيف تعمل الكوكي:"), createTextVNode(" عند نقر رابط التتبع تُخزَّن كوكي لمدة 30 يومًا — إن أكمل الزائر شراءً في هذه الفترة تُحسب العمولة للمشهور تلقائيًا حتى لو أغلق المتصفح وعاد لاحقًا. ")])])
												]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
											default: withCtx(() => [
												createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
													color: "primary",
													size: "20"
												}, {
													default: withCtx(() => [createTextVNode("mdi-account-plus-outline")]),
													_: 1
												}), createVNode("h3", { class: "font-weight-bold" }, "١ — إنشاء الملف (الأدمن)")]),
												createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, [
													createTextVNode(" المشهور لا يُنشأ بالتسجيل المعتاد — الأدمن يُنشئه من لوحة التحكم "),
													createVNode("code", null, "/admin/influencers"),
													createTextVNode(" ثم يُرسل رابط الاستلام للمشهور. ")
												]),
												createVNode("ul", { class: "guide-list" }, [
													createVNode("li", null, "الأدمن يُدخل: الاسم، اليوزر، التخصص (niche)، المنصة الرئيسية، عدد المتابعين، نسبة التفاعل"),
													createVNode("li", null, [
														createTextVNode("الحالة تبدأ "),
														createVNode("code", null, "pending"),
														createTextVNode(" ثم تصبح "),
														createVNode("code", null, "active"),
														createTextVNode(" بعد الاعتماد")
													]),
													createVNode("li", null, [
														createTextVNode("يمكن تمييز المشهور ("),
														createVNode("code", null, "is_featured"),
														createTextVNode(") أو إخفاؤه ("),
														createVNode("code", null, "is_hidden"),
														createTextVNode(") على مستوى المنصة")
													]),
													createVNode("li", null, [createTextVNode("ترتيب العرض يدوي عبر "), createVNode("code", null, "platform_rank")])
												])
											]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
											default: withCtx(() => [
												createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
													color: "accent",
													size: "20"
												}, {
													default: withCtx(() => [createTextVNode("mdi-account-key-outline")]),
													_: 1
												}), createVNode("h3", { class: "font-weight-bold" }, "٢ — استلام الملف (المشهور)")]),
												createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, [
													createTextVNode(" المشهور يستلم ملفه بالدخول على "),
													createVNode("code", null, "/account/influencer"),
													createTextVNode(" والضغط على «استلام الملف». ")
												]),
												createVNode("ul", { class: "guide-list" }, [
													createVNode("li", null, [
														createTextVNode("ربط الملف بحساب المستخدم المسجّل ("),
														createVNode("code", null, "claim"),
														createTextVNode(")")
													]),
													createVNode("li", null, "بعد الاستلام: تعديل البيو، الصورة الشخصية، الغلاف، الروابط الاجتماعية"),
													createVNode("li", null, [
														createTextVNode("ملف عام على "),
														createVNode("code", null, "/{@username}"),
														createTextVNode(" يظهر للجميع")
													]),
													createVNode("li", null, "الملف «غير مستلم» يظهر بمعلومات الأدمن حتى يستلمه صاحبه")
												])
											]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
											default: withCtx(() => [
												createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
													color: "secondary",
													size: "20"
												}, {
													default: withCtx(() => [createTextVNode("mdi-card-account-details-outline")]),
													_: 1
												}), createVNode("h3", { class: "font-weight-bold" }, "٣ — الملف العام للمشهور")]),
												createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, [
													createTextVNode(" صفحة "),
													createVNode("code", null, "/{@username}"),
													createTextVNode(" — تظهر لأي زائر إن كان الملف نشطًا وغير مخفي. ")
												]),
												createVNode("ul", { class: "guide-list" }, [
													createVNode("li", null, "الاسم، البيو، الصورة، الغلاف، التخصص (niche)"),
													createVNode("li", null, [
														createTextVNode("شارة التوثيق "),
														createVNode("code", null, "is_verified"),
														createTextVNode(" إن اعتمدها الأدمن")
													]),
													createVNode("li", null, "عدد المتابعين ونسبة التفاعل والمنصة الرئيسية"),
													createVNode("li", null, "روابط التواصل الاجتماعي (مولَّدة من معرّفات، لا تُخزَّن كروابط مباشرة)"),
													createVNode("li", null, [
														createTextVNode("مجموعات المنتجات ("),
														createVNode("strong", null, "Collections"),
														createTextVNode(") التي يُنشئها المشهور")
													]),
													createVNode("li", null, "التصنيفات المرتبطة بملفه")
												])
											]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
											default: withCtx(() => [
												createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
													color: "warning",
													size: "20"
												}, {
													default: withCtx(() => [createTextVNode("mdi-link-plus")]),
													_: 1
												}), createVNode("h3", { class: "font-weight-bold" }, "٤ — رابط التتبع (Tracking Link)")]),
												createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, " المشهور يُنشئ رابط تتبع مخصص لمتجر أو منتج محدد — هذا الرابط هو مصدر عمولته. "),
												createVNode("ul", { class: "guide-list" }, [
													createVNode("li", null, [createTextVNode("من "), createVNode("code", null, "/account/influencer/tracking-links")]),
													createVNode("li", null, "رابط يخص متجرًا كاملًا أو منتجًا محددًا"),
													createVNode("li", null, [
														createTextVNode("كل نقرة تُسجَّل ("),
														createVNode("code", null, "tracking_clicks"),
														createTextVNode(") مع: IP، جهاز، مصدر، كوكي لمدة 30 يومًا")
													]),
													createVNode("li", null, "إذا أتم المستخدم شراءً خلال 30 يومًا عبر هذا الرابط → تُحسب عمولة"),
													createVNode("li", null, "بمجرد إنشاء الرابط: يظهر المشهور تلقائيًا في بطاقة المتجر / المنتج كـ«ينصح به»")
												])
											]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
											default: withCtx(() => [
												createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
													color: "error",
													size: "20"
												}, {
													default: withCtx(() => [createTextVNode("mdi-bullhorn-outline")]),
													_: 1
												}), createVNode("h3", { class: "font-weight-bold" }, "٥ — الحملات التسويقية (Campaigns)")]),
												createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, " التاجر يُنشئ حملة يدعو فيها المشاهير للترويج لمنتجات أو متجره مقابل عمولة محددة. "),
												createVNode("div", { class: "mb-3" }, [createVNode("p", { class: "text-caption font-weight-bold text-primary mb-1" }, "التاجر يستطيع:"), createVNode("ul", { class: "guide-list" }, [
													createVNode("li", null, [createTextVNode("إنشاء حملة من "), createVNode("code", null, "/account/store/campaigns")]),
													createVNode("li", null, "تحديد: العنوان، الوصف، نسبة العمولة %, نوع العمولة (ثابتة/نسبة), تاريخ الانتهاء"),
													createVNode("li", null, "ربط منتجات محددة بالحملة أو جعلها لكل المتجر"),
													createVNode("li", null, "تفعيل/إيقاف الحملة في أي وقت")
												])]),
												createVNode("div", null, [createVNode("p", { class: "text-caption font-weight-bold text-accent mb-1" }, "المشهور يستطيع:"), createVNode("ul", { class: "guide-list" }, [
													createVNode("li", null, [createTextVNode("تصفح الحملات المتاحة من "), createVNode("code", null, "/account/influencer/campaigns")]),
													createVNode("li", null, "رؤية المنتجات المرتبطة بكل حملة"),
													createVNode("li", null, "إنشاء رابط تتبع مرتبط بالحملة مباشرة")
												])])
											]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
											default: withCtx(() => [
												createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
													color: "success",
													size: "20"
												}, {
													default: withCtx(() => [createTextVNode("mdi-cash-check")]),
													_: 1
												}), createVNode("h3", { class: "font-weight-bold" }, "٦ — العمولات (Commissions)")]),
												createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, " عند اكتمال بيع عبر رابط تتبع المشهور تُحسب عمولة تلقائيًا. "),
												createVNode("ul", { class: "guide-list" }, [
													createVNode("li", null, [createTextVNode("المشهور يرى عمولاته من "), createVNode("code", null, "/account/influencer/commissions")]),
													createVNode("li", null, "كل عمولة مرتبطة بطلب محدد + رابط تتبع + حملة (إن وجدت)"),
													createVNode("li", null, [
														createTextVNode("الحالات: "),
														createVNode("code", null, "pending"),
														createTextVNode(" → "),
														createVNode("code", null, "confirmed"),
														createTextVNode(" → "),
														createVNode("code", null, "paid")
													]),
													createVNode("li", null, "إن أُلغي الطلب أو استُرد: تُلغى العمولة تلقائيًا"),
													createVNode("li", null, "التسوية المالية (السحب) مؤجّلة للمرحلة القادمة")
												])
											]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
											default: withCtx(() => [
												createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
													color: "purple",
													size: "20"
												}, {
													default: withCtx(() => [createTextVNode("mdi-collage")]),
													_: 1
												}), createVNode("h3", { class: "font-weight-bold" }, "٧ — مجموعات المنتجات (Collections)")]),
												createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, " المشهور يُنشئ مجموعات منتجات مُختارة تظهر في ملفه العام — كقوائم «توصياتي». "),
												createVNode("ul", { class: "guide-list" }, [
													createVNode("li", null, "كل مجموعة لها عنوان ووصف وترتيب"),
													createVNode("li", null, "يضيف لها منتجات من أي متجر في المنصة"),
													createVNode("li", null, [
														createTextVNode("تظهر في صفحة "),
														createVNode("code", null, "/{@username}"),
														createTextVNode(" للزوار")
													]),
													createVNode("li", null, "المشتري ينقر المنتج من مجموعة المشهور → يحتسب عبر رابط التتبع")
												])
											]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
											default: withCtx(() => [
												createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
													color: "primary",
													size: "20"
												}, {
													default: withCtx(() => [createTextVNode("mdi-store-eye-outline")]),
													_: 1
												}), createVNode("h3", { class: "font-weight-bold" }, "٨ — ما يراه التاجر")]),
												createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, " التاجر لا يضيف ولا يحذف مشاهير — يرى فقط من روّج له تلقائيًا. "),
												createVNode("ul", { class: "guide-list" }, [
													createVNode("li", null, [
														createVNode("strong", null, "صفحة «المشاهير المروّجون»"),
														createTextVNode(" من "),
														createVNode("code", null, "/account/store/influencers"),
														createTextVNode(": يعرض كل مشهور أنشأ رابط تتبع للمتجر أو أي منتج فيه ")
													]),
													createVNode("li", null, "نفس المشاهير الذين يظهرون في بطاقة المتجر العامة"),
													createVNode("li", null, [createTextVNode("يرى الاسم، اليوزر، التخصص، عدد المتابعين — "), createVNode("strong", null, "عرض فقط")]),
													createVNode("li", null, [
														createTextVNode("إنشاء حملات من "),
														createVNode("code", null, "/account/store/campaigns"),
														createTextVNode(" لجذب مزيد من المشاهير")
													])
												])
											]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VCol, { cols: "12" }, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
											default: withCtx(() => [createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
												color: "info",
												size: "20"
											}, {
												default: withCtx(() => [createTextVNode("mdi-shield-star-outline")]),
												_: 1
											}), createVNode("h3", { class: "font-weight-bold" }, "٩ — دور الأدمن في نظام المشاهير")]), createVNode(VRow, null, {
												default: withCtx(() => [
													createVNode(VCol, {
														cols: "12",
														md: "4"
													}, {
														default: withCtx(() => [createVNode("p", { class: "text-caption font-weight-bold text-primary mb-2" }, "إدارة الملفات"), createVNode("ul", { class: "guide-list" }, [
															createVNode("li", null, [createTextVNode("إنشاء ملف مشهور جديد من "), createVNode("code", null, "/admin/influencers")]),
															createVNode("li", null, "تعديل بيانات أي مشهور (حالة، تصنيف، tier، نسبة تفاعل)"),
															createVNode("li", null, "إخفاء/إظهار المشهور على مستوى المنصة كاملة"),
															createVNode("li", null, [
																createTextVNode("تمييز المشهور ("),
																createVNode("code", null, "is_featured"),
																createTextVNode(") ليظهر أولًا")
															]),
															createVNode("li", null, [
																createTextVNode("ضبط الترتيب اليدوي ("),
																createVNode("code", null, "platform_rank"),
																createTextVNode(")")
															]),
															createVNode("li", null, "منح شارة التوثيق أو سحبها")
														])]),
														_: 1
													}),
													createVNode(VCol, {
														cols: "12",
														md: "4"
													}, {
														default: withCtx(() => [createVNode("p", { class: "text-caption font-weight-bold text-accent mb-2" }, "حالات المشهور"), createVNode("ul", { class: "guide-list" }, [
															createVNode("li", null, [createVNode("code", null, "pending"), createTextVNode(" — بانتظار الاعتماد")]),
															createVNode("li", null, [createVNode("code", null, "active"), createTextVNode(" — مرئي، يستطيع الترويج")]),
															createVNode("li", null, [createVNode("code", null, "suspended"), createTextVNode(" — موقوف مؤقتًا")]),
															createVNode("li", null, [createVNode("code", null, "rejected"), createTextVNode(" — مرفوض")]),
															createVNode("li", null, [createTextVNode("تغيير الحالة يُسجَّل في "), createVNode("code", null, "influencer_status_history")]),
															createVNode("li", null, [createTextVNode("الملف يظهر للعامة فقط عند "), createVNode("code", null, "active + !is_hidden")])
														])]),
														_: 1
													}),
													createVNode(VCol, {
														cols: "12",
														md: "4"
													}, {
														default: withCtx(() => [createVNode("p", { class: "text-caption font-weight-bold text-success mb-2" }, "ما يراه الأدمن فقط"), createVNode("ul", { class: "guide-list" }, [
															createVNode("li", null, "قائمة كل المشاهير بما فيهم المخفيون والمعلّقون"),
															createVNode("li", null, "سجل تغييرات الحالة بالتواريخ والأسباب"),
															createVNode("li", null, "ملف المشهور قبل استلامه (unclaimed)"),
															createVNode("li", null, "إعداد نسب العمولة الافتراضية")
														])]),
														_: 1
													})
												]),
												_: 1
											})]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VCol, { cols: "12" }, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5 influencer-customer-card" }, {
											default: withCtx(() => [
												createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
													color: "accent",
													size: "20"
												}, {
													default: withCtx(() => [createTextVNode("mdi-eye-outline")]),
													_: 1
												}), createVNode("h3", { class: "font-weight-bold" }, "١٠ — ما يراه العميل (الزائر)")]),
												createVNode(VRow, null, {
													default: withCtx(() => [
														createVNode(VCol, {
															cols: "12",
															md: "3"
														}, {
															default: withCtx(() => [createVNode("div", { class: "guide-customer-block" }, [
																createVNode(VIcon, {
																	color: "primary",
																	size: "18",
																	class: "mb-1"
																}, {
																	default: withCtx(() => [createTextVNode("mdi-home-outline")]),
																	_: 1
																}),
																createVNode("p", { class: "text-caption font-weight-bold mb-1" }, "الصفحة الرئيسية"),
																createVNode("p", { class: "text-caption text-slate-600" }, "قسم «المشاهير» يعرض المشاهير النشطين المميّزين من الأدمن")
															])]),
															_: 1
														}),
														createVNode(VCol, {
															cols: "12",
															md: "3"
														}, {
															default: withCtx(() => [createVNode("div", { class: "guide-customer-block" }, [
																createVNode(VIcon, {
																	color: "primary",
																	size: "18",
																	class: "mb-1"
																}, {
																	default: withCtx(() => [createTextVNode("mdi-store-outline")]),
																	_: 1
																}),
																createVNode("p", { class: "text-caption font-weight-bold mb-1" }, "بطاقة المتجر"),
																createVNode("p", { class: "text-caption text-slate-600" }, "أيقونات المشاهير «ينصح به» في أسفل البطاقة — كل مشهور أنشأ رابطًا للمتجر")
															])]),
															_: 1
														}),
														createVNode(VCol, {
															cols: "12",
															md: "3"
														}, {
															default: withCtx(() => [createVNode("div", { class: "guide-customer-block" }, [
																createVNode(VIcon, {
																	color: "primary",
																	size: "18",
																	class: "mb-1"
																}, {
																	default: withCtx(() => [createTextVNode("mdi-package-variant-closed")]),
																	_: 1
																}),
																createVNode("p", { class: "text-caption font-weight-bold mb-1" }, "صفحة المنتج"),
																createVNode("p", { class: "text-caption text-slate-600" }, "قسم «ينصح به» يعرض بطاقات المشاهير الذين يروّجون لهذا المنتج بالتحديد")
															])]),
															_: 1
														}),
														createVNode(VCol, {
															cols: "12",
															md: "3"
														}, {
															default: withCtx(() => [createVNode("div", { class: "guide-customer-block" }, [
																createVNode(VIcon, {
																	color: "primary",
																	size: "18",
																	class: "mb-1"
																}, {
																	default: withCtx(() => [createTextVNode("mdi-account-star-outline")]),
																	_: 1
																}),
																createVNode("p", { class: "text-caption font-weight-bold mb-1" }, "ملف المشهور"),
																createVNode("p", { class: "text-caption text-slate-600" }, "الضغط على أيقونة المشهور → صفحة ملفه العام + مجموعاته + منتجاته الموصى بها")
															])]),
															_: 1
														})
													]),
													_: 1
												}),
												createVNode("div", { class: "mt-4 pa-3 influencer-tip-box" }, [createVNode(VIcon, {
													color: "warning",
													size: "16",
													class: "me-1"
												}, {
													default: withCtx(() => [createTextVNode("mdi-lightbulb-outline")]),
													_: 1
												}), createVNode("span", { class: "text-caption text-slate-700" }, [createVNode("strong", null, "كيف تعمل الكوكي:"), createTextVNode(" عند نقر رابط التتبع تُخزَّن كوكي لمدة 30 يومًا — إن أكمل الزائر شراءً في هذه الفترة تُحسب العمولة للمشهور تلقائيًا حتى لو أغلق المتصفح وعاد لاحقًا. ")])])
											]),
											_: 1
										})]),
										_: 1
									})
								];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</section><section id="faq" class="guide-section" data-aos="fade-up" data-v-f8a44234${_scopeId}><h2 class="text-h5 font-weight-bold mb-4" data-v-f8a44234${_scopeId}>٩. أسئلة شائعة أثناء الاختبار</h2>`);
						_push(ssrRenderComponent(VExpansionPanels, { variant: "accordion" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VExpansionPanel, { title: "أين أتحكم بأقسام متجري؟" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(VExpansionPanelText, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(` من قائمة المستخدم ← «إعدادات المتجر» ← «أقسام صفحة المتجر». فعّل/عطّل وحدد ترتيب: الأكثر مبيعًا، العروض، وصل حديثًا. `);
													else return [createTextVNode(" من قائمة المستخدم ← «إعدادات المتجر» ← «أقسام صفحة المتجر». فعّل/عطّل وحدد ترتيب: الأكثر مبيعًا، العروض، وصل حديثًا. ")];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(VExpansionPanelText, null, {
												default: withCtx(() => [createTextVNode(" من قائمة المستخدم ← «إعدادات المتجر» ← «أقسام صفحة المتجر». فعّل/عطّل وحدد ترتيب: الأكثر مبيعًا، العروض، وصل حديثًا. ")]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VExpansionPanel, { title: "لماذا لا أرى قسم «الأكثر مبيعًا» في متجري؟" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(VExpansionPanelText, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(` القسم يظهر تلقائيًا فقط عند وجود مبيعات حقيقية مدفوعة/مسلّمة خلال آخر 30 يومًا. إن لم تبع يظهر القسم فارغًا برسالة. `);
													else return [createTextVNode(" القسم يظهر تلقائيًا فقط عند وجود مبيعات حقيقية مدفوعة/مسلّمة خلال آخر 30 يومًا. إن لم تبع يظهر القسم فارغًا برسالة. ")];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(VExpansionPanelText, null, {
												default: withCtx(() => [createTextVNode(" القسم يظهر تلقائيًا فقط عند وجود مبيعات حقيقية مدفوعة/مسلّمة خلال آخر 30 يومًا. إن لم تبع يظهر القسم فارغًا برسالة. ")]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VExpansionPanel, { title: "لماذا تظهر العروض على المنتجات التي ليس عليها خصم؟" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(VExpansionPanelText, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(` لا يجب ذلك بعد إصلاح الترتيب. قسم «العروض» يعرض فقط منتجات عليها <code data-v-f8a44234${_scopeId}>price_prev_minor &gt; price_minor</code> من كل المتاجر النشطة. `);
													else return [
														createTextVNode(" لا يجب ذلك بعد إصلاح الترتيب. قسم «العروض» يعرض فقط منتجات عليها "),
														createVNode("code", null, "price_prev_minor > price_minor"),
														createTextVNode(" من كل المتاجر النشطة. ")
													];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(VExpansionPanelText, null, {
												default: withCtx(() => [
													createTextVNode(" لا يجب ذلك بعد إصلاح الترتيب. قسم «العروض» يعرض فقط منتجات عليها "),
													createVNode("code", null, "price_prev_minor > price_minor"),
													createTextVNode(" من كل المتاجر النشطة. ")
												]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VExpansionPanel, { title: "كيف أضبط صور متجري؟" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(VExpansionPanelText, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(` من «إعدادات المتجر»: الشعار والغلاف في الأعلى، ثم البنرات من قسم «البنرات»، وشرائط الترويج من «شرائط الترويج». `);
													else return [createTextVNode(" من «إعدادات المتجر»: الشعار والغلاف في الأعلى، ثم البنرات من قسم «البنرات»، وشرائط الترويج من «شرائط الترويج». ")];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(VExpansionPanelText, null, {
												default: withCtx(() => [createTextVNode(" من «إعدادات المتجر»: الشعار والغلاف في الأعلى، ثم البنرات من قسم «البنرات»، وشرائط الترويج من «شرائط الترويج». ")]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VExpansionPanel, { title: "ماذا يحدث عند إلغاء طلب؟" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(VExpansionPanelText, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(` يُعاد المخزون تلقائيًا، يُخصم عدّاد المبيعات، وتُحدَّث حالة الطلب الأب تلقائيًا. كل تغيير حالة يُسجَّل في سجل الحالات والتدقيق. `);
													else return [createTextVNode(" يُعاد المخزون تلقائيًا، يُخصم عدّاد المبيعات، وتُحدَّث حالة الطلب الأب تلقائيًا. كل تغيير حالة يُسجَّل في سجل الحالات والتدقيق. ")];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(VExpansionPanelText, null, {
												default: withCtx(() => [createTextVNode(" يُعاد المخزون تلقائيًا، يُخصم عدّاد المبيعات، وتُحدَّث حالة الطلب الأب تلقائيًا. كل تغيير حالة يُسجَّل في سجل الحالات والتدقيق. ")]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VExpansionPanel, { title: "كيف أصل للوحة الإدارة؟" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(VExpansionPanelText, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(` من قائمة المستخدم أو مباشرة <code data-v-f8a44234${_scopeId}>/admin</code>. يجب أن تملك الدور <code data-v-f8a44234${_scopeId}>admin</code>. الأدمن يمكنه إنشاء متجر لأي مستخدم. `);
													else return [
														createTextVNode(" من قائمة المستخدم أو مباشرة "),
														createVNode("code", null, "/admin"),
														createTextVNode(". يجب أن تملك الدور "),
														createVNode("code", null, "admin"),
														createTextVNode(". الأدمن يمكنه إنشاء متجر لأي مستخدم. ")
													];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(VExpansionPanelText, null, {
												default: withCtx(() => [
													createTextVNode(" من قائمة المستخدم أو مباشرة "),
													createVNode("code", null, "/admin"),
													createTextVNode(". يجب أن تملك الدور "),
													createVNode("code", null, "admin"),
													createTextVNode(". الأدمن يمكنه إنشاء متجر لأي مستخدم. ")
												]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VExpansionPanel, { title: "أين أبحث عن منتج؟" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(VExpansionPanelText, null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(` صندوق البحث في النافبار يعرض اقتراحات فورية. النتائج مجمّعة أو محددة بنوع (منتجات/متاجر/تصنيفات/علامات) مع فلاتر سعر وتصنيف وبراند. `);
													else return [createTextVNode(" صندوق البحث في النافبار يعرض اقتراحات فورية. النتائج مجمّعة أو محددة بنوع (منتجات/متاجر/تصنيفات/علامات) مع فلاتر سعر وتصنيف وبراند. ")];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(VExpansionPanelText, null, {
												default: withCtx(() => [createTextVNode(" صندوق البحث في النافبار يعرض اقتراحات فورية. النتائج مجمّعة أو محددة بنوع (منتجات/متاجر/تصنيفات/علامات) مع فلاتر سعر وتصنيف وبراند. ")]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [
									createVNode(VExpansionPanel, { title: "أين أتحكم بأقسام متجري؟" }, {
										default: withCtx(() => [createVNode(VExpansionPanelText, null, {
											default: withCtx(() => [createTextVNode(" من قائمة المستخدم ← «إعدادات المتجر» ← «أقسام صفحة المتجر». فعّل/عطّل وحدد ترتيب: الأكثر مبيعًا، العروض، وصل حديثًا. ")]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VExpansionPanel, { title: "لماذا لا أرى قسم «الأكثر مبيعًا» في متجري؟" }, {
										default: withCtx(() => [createVNode(VExpansionPanelText, null, {
											default: withCtx(() => [createTextVNode(" القسم يظهر تلقائيًا فقط عند وجود مبيعات حقيقية مدفوعة/مسلّمة خلال آخر 30 يومًا. إن لم تبع يظهر القسم فارغًا برسالة. ")]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VExpansionPanel, { title: "لماذا تظهر العروض على المنتجات التي ليس عليها خصم؟" }, {
										default: withCtx(() => [createVNode(VExpansionPanelText, null, {
											default: withCtx(() => [
												createTextVNode(" لا يجب ذلك بعد إصلاح الترتيب. قسم «العروض» يعرض فقط منتجات عليها "),
												createVNode("code", null, "price_prev_minor > price_minor"),
												createTextVNode(" من كل المتاجر النشطة. ")
											]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VExpansionPanel, { title: "كيف أضبط صور متجري؟" }, {
										default: withCtx(() => [createVNode(VExpansionPanelText, null, {
											default: withCtx(() => [createTextVNode(" من «إعدادات المتجر»: الشعار والغلاف في الأعلى، ثم البنرات من قسم «البنرات»، وشرائط الترويج من «شرائط الترويج». ")]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VExpansionPanel, { title: "ماذا يحدث عند إلغاء طلب؟" }, {
										default: withCtx(() => [createVNode(VExpansionPanelText, null, {
											default: withCtx(() => [createTextVNode(" يُعاد المخزون تلقائيًا، يُخصم عدّاد المبيعات، وتُحدَّث حالة الطلب الأب تلقائيًا. كل تغيير حالة يُسجَّل في سجل الحالات والتدقيق. ")]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VExpansionPanel, { title: "كيف أصل للوحة الإدارة؟" }, {
										default: withCtx(() => [createVNode(VExpansionPanelText, null, {
											default: withCtx(() => [
												createTextVNode(" من قائمة المستخدم أو مباشرة "),
												createVNode("code", null, "/admin"),
												createTextVNode(". يجب أن تملك الدور "),
												createVNode("code", null, "admin"),
												createTextVNode(". الأدمن يمكنه إنشاء متجر لأي مستخدم. ")
											]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VExpansionPanel, { title: "أين أبحث عن منتج؟" }, {
										default: withCtx(() => [createVNode(VExpansionPanelText, null, {
											default: withCtx(() => [createTextVNode(" صندوق البحث في النافبار يعرض اقتراحات فورية. النتائج مجمّعة أو محددة بنوع (منتجات/متاجر/تصنيفات/علامات) مع فلاتر سعر وتصنيف وبراند. ")]),
											_: 1
										})]),
										_: 1
									})
								];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</section>`);
					} else return [
						createVNode("div", {
							class: "d-flex align-center gap-2 mb-2",
							"data-aos": "fade-down",
							"data-aos-duration": "800"
						}, [createVNode("div", { class: "store-section-bar" }), createVNode("h1", { class: "text-h4 font-weight-bold text-ink" }, "دليل استخدام منصة شبكني")]),
						createVNode("p", { class: "text-body-1 text-slate-600 mb-8" }, " شرح كامل لكل ما وصلت إليه المنصة حتى يوم " + toDisplayString(unref(today)) + " — لكل الأدوار: العميل، صاحب المتجر، والإدارة. ", 1),
						createVNode(_component_BaseCard, {
							class: "pa-6 mb-8",
							"data-aos": "fade-up"
						}, {
							default: withCtx(() => [createVNode("h2", { class: "text-h6 font-weight-bold mb-4" }, "محتويات الدليل"), createVNode("div", { class: "d-flex flex-column ga-2" }, [
								createVNode("a", {
									href: "#roles",
									class: "guide-toc-link"
								}, "١. أنواع الحسابات والأدوار"),
								createVNode("a", {
									href: "#customer",
									class: "guide-toc-link"
								}, "٢. رحلة العميل (تسوّق وشراء)"),
								createVNode("a", {
									href: "#store",
									class: "guide-toc-link"
								}, "٣. حساب صاحب المتجر"),
								createVNode("a", {
									href: "#home",
									class: "guide-toc-link"
								}, "٤. أقسام الصفحة الرئيسية"),
								createVNode("a", {
									href: "#admin",
									class: "guide-toc-link"
								}, "٥. لوحة الإدارة"),
								createVNode("a", {
									href: "#payments",
									class: "guide-toc-link"
								}, "٦. الدفع وحالات الطلب"),
								createVNode("a", {
									href: "#accounts",
									class: "guide-toc-link"
								}, "٧. إدارة الحساب"),
								createVNode("a", {
									href: "#influencers",
									class: "guide-toc-link guide-toc-highlight"
								}, "٨. نظام المشاهير — الدورة الكاملة ✦"),
								createVNode("a", {
									href: "#faq",
									class: "guide-toc-link"
								}, "٩. أسئلة شائعة أثناء الاختبار")
							])]),
							_: 1
						}),
						createVNode("section", {
							id: "roles",
							class: "guide-section",
							"data-aos": "fade-up"
						}, [createVNode("h2", { class: "text-h5 font-weight-bold mb-4" }, "١. أنواع الحسابات والأدوار"), createVNode(VRow, null, {
							default: withCtx(() => [
								createVNode(VCol, {
									cols: "12",
									md: "6"
								}, {
									default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
										default: withCtx(() => [
											createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, { color: "accent" }, {
												default: withCtx(() => [createTextVNode("mdi-account")]),
												_: 1
											}), createVNode("h3", { class: "font-weight-bold" }, "عميل")]),
											createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, "حساب افتراضي عند التسجيل."),
											createVNode("ul", { class: "guide-list" }, [
												createVNode("li", null, "تصفح المنتجات والمتاجر والتصنيفات"),
												createVNode("li", null, "البحث والاقتراحات التلقائية"),
												createVNode("li", null, "إضافة للسلة وإتمام الطلب"),
												createVNode("li", null, "متابعة طلباته وإلغاءها/النزاع"),
												createVNode("li", null, "إدارة ملفه وعناوينه وإعداداته"),
												createVNode("li", null, "الموافقة على سياسات الاستخدام")
											])
										]),
										_: 1
									})]),
									_: 1
								}),
								createVNode(VCol, {
									cols: "12",
									md: "6"
								}, {
									default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
										default: withCtx(() => [
											createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, { color: "primary" }, {
												default: withCtx(() => [createTextVNode("mdi-store")]),
												_: 1
											}), createVNode("h3", { class: "font-weight-bold" }, "صاحب متجر")]),
											createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, "يُنشئ متجرًا من «انضم كمتجر»، ويُعتمد من الإدارة."),
											createVNode("ul", { class: "guide-list" }, [
												createVNode("li", null, "إدارة منتجاته (إنشاء/تعديل/نسخ/نشر/أرشفة/مخزون)"),
												createVNode("li", null, "استلام طلباته الفرعية وتغيير حالاتها"),
												createVNode("li", null, "رفع بانرات وشرائط ترويج للمتجر"),
												createVNode("li", null, "التحكم بأقسام صفحة متجره (إظهار/إخفاء/ترتيب)"),
												createVNode("li", null, "رفع شعار وصورة غلاف المتجر"),
												createVNode("li", null, "تحديد سياسات الشحن والاسترجاع والضمان")
											])
										]),
										_: 1
									})]),
									_: 1
								}),
								createVNode(VCol, {
									cols: "12",
									md: "6"
								}, {
									default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
										default: withCtx(() => [
											createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, { color: "info" }, {
												default: withCtx(() => [createTextVNode("mdi-shield-crown")]),
												_: 1
											}), createVNode("h3", { class: "font-weight-bold" }, "الإدارة")]),
											createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, [
												createTextVNode("دور "),
												createVNode("code", null, "admin"),
												createTextVNode(" — يُمنح داخليًا للفريق.")
											]),
											createVNode("ul", { class: "guide-list" }, [
												createVNode("li", null, [createTextVNode("لوحة تحكم كاملة من "), createVNode("code", null, "/admin")]),
												createVNode("li", null, "إدارة المستخدمين والأدوار والصلاحيات"),
												createVNode("li", null, "إدارة المتاجر واعتمادها وتعليقها"),
												createVNode("li", null, "إدارة أقسام الصفحة الرئيسية يدويًا"),
												createVNode("li", null, "إدارة التصنيفات والبراندات والبنرات"),
												createVNode("li", null, "سجل تدقيق + إعدادات + Feature Flags"),
												createVNode("li", null, "إدارة البلاغات والصفحات القانونية")
											])
										]),
										_: 1
									})]),
									_: 1
								}),
								createVNode(VCol, {
									cols: "12",
									md: "6"
								}, {
									default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
										default: withCtx(() => [
											createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, { color: "secondary" }, {
												default: withCtx(() => [createTextVNode("mdi-bullhorn")]),
												_: 1
											}), createVNode("h3", { class: "font-weight-bold" }, "المسوق")]),
											createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, "صفحة «المسوقون» حاليًا تحت التطوير."),
											createVNode("ul", { class: "guide-list" }, [
												createVNode("li", null, "رابط «المسوقون» آخر رابط في النافبار"),
												createVNode("li", null, "يظهر للزائر برسالة «قريبًا»"),
												createVNode("li", null, "سيُبنى لاحقًا (عمولات، حملات، إحالات)")
											])
										]),
										_: 1
									})]),
									_: 1
								})
							]),
							_: 1
						})]),
						createVNode("section", {
							id: "customer",
							class: "guide-section",
							"data-aos": "fade-up"
						}, [createVNode("h2", { class: "text-h5 font-weight-bold mb-4" }, "٢. رحلة العميل"), createVNode(VRow, null, {
							default: withCtx(() => [
								createVNode(VCol, {
									cols: "12",
									md: "4"
								}, {
									default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
										default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "التصفح"), createVNode("ul", { class: "guide-list" }, [
											createVNode("li", null, "الرئيسية: بانر + تصنيفات + أقسام منتجات + متاجر + علامات"),
											createVNode("li", null, [
												createTextVNode("قائمة المنتجات "),
												createVNode("code", null, "/products"),
												createTextVNode(" مع بحث وفلاتر سعر/تصنيف/براند")
											]),
											createVNode("li", null, [
												createTextVNode("تصنيفات "),
												createVNode("code", null, "/categories"),
												createTextVNode(" وقسم خاص لكل تصنيف")
											]),
											createVNode("li", null, [createTextVNode("صفحات المتاجر "), createVNode("code", null, "/stores/{slug}")]),
											createVNode("li", null, [
												createTextVNode("صفحتا «العروض» "),
												createVNode("code", null, "/offers"),
												createTextVNode(" و«الأكثر مبيعًا» "),
												createVNode("code", null, "/best-sellers")
											])
										])]),
										_: 1
									})]),
									_: 1
								}),
								createVNode(VCol, {
									cols: "12",
									md: "4"
								}, {
									default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
										default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "البحث"), createVNode("ul", { class: "guide-list" }, [
											createVNode("li", null, [createTextVNode("اقتراحات فورية أثناء الكتابة "), createVNode("code", null, "/api/v1/search/suggest")]),
											createVNode("li", null, "نتائج مجمّعة (منتجات/متاجر/تصنيفات/علامات) أو نوع محدد"),
											createVNode("li", null, "ترتيب: الملاءمة، السعر ↑↓، الأحدث، الأكثر مبيعًا"),
											createVNode("li", null, "سجل بحث المستخدم و«الكلمات الشائعة» (للزوار)"),
											createVNode("li", null, "كل عملية بحث تُسجَّل للتحليلات")
										])]),
										_: 1
									})]),
									_: 1
								}),
								createVNode(VCol, {
									cols: "12",
									md: "4"
								}, {
									default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
										default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "السلة والطلب"), createVNode("ul", { class: "guide-list" }, [
											createVNode("li", null, "السلة محفوظة في الحساب (تعرض للزائر عدد العناصر فقط)"),
											createVNode("li", null, "الدفع: بطاقة عند الاستلام (COD) أو بطاقة إلكترونية"),
											createVNode("li", null, "الطلب يُقسَّم تلقائيًا إلى طلب فرعي لكل متجر"),
											createVNode("li", null, [
												createTextVNode("كود الطلب "),
												createVNode("code", null, "ORD-..."),
												createTextVNode(" للتتبع")
											]),
											createVNode("li", null, "للعميل: عرض طلباته، إلغاء (قبل الشحن)، تأكيد استلام، فتح نزاع")
										])]),
										_: 1
									})]),
									_: 1
								})
							]),
							_: 1
						})]),
						createVNode("section", {
							id: "store",
							class: "guide-section",
							"data-aos": "fade-up"
						}, [createVNode("h2", { class: "text-h5 font-weight-bold mb-4" }, "٣. حساب صاحب المتجر"), createVNode(VRow, null, {
							default: withCtx(() => [
								createVNode(VCol, {
									cols: "12",
									md: "6"
								}, {
									default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
										default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "إنشاء المتجر"), createVNode("p", { class: "text-body-2 text-slate-600" }, [
											createTextVNode(" من زر «انضم كمتجر» في الرئيسية → نموذج إنشاء (اسم، رابط، وصف، شعار، غلاف، سياسات). الحالة تبدأ "),
											createVNode("code", null, "pending"),
											createTextVNode(" حتى يعتمدها الأدمن، ثم "),
											createVNode("code", null, "active"),
											createTextVNode(". ")
										])]),
										_: 1
									})]),
									_: 1
								}),
								createVNode(VCol, {
									cols: "12",
									md: "6"
								}, {
									default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
										default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "إدارة المنتجات"), createVNode("ul", { class: "guide-list" }, [
											createVNode("li", null, [createTextVNode("من "), createVNode("code", null, "/account/store/products")]),
											createVNode("li", null, "إنشاء منتج بتركيبات (مقاسات/ألوان) ومخزون لكل تركيبة"),
											createVNode("li", null, "صور متعددة مع صورة رئيسية"),
											createVNode("li", null, "نسخ منتج، نشر/أرشفة، تعديل سعر ومخزون بسرعة"),
											createVNode("li", null, "خصم يظهر تلقائيًا في قسم العروض")
										])]),
										_: 1
									})]),
									_: 1
								}),
								createVNode(VCol, {
									cols: "12",
									md: "6"
								}, {
									default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
										default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "طلبات المتجر"), createVNode("ul", { class: "guide-list" }, [
											createVNode("li", null, [createTextVNode("من "), createVNode("code", null, "/account/store/orders")]),
											createVNode("li", null, "كل متجر يرى طلباته الفرعية فقط (عزل المتاجر)"),
											createVNode("li", null, "تغيير الحالة: مدفوع → قيد التجهيز → مشحون → مسلّم → مكتمل"),
											createVNode("li", null, "إلغاء/استرداد يعيد المخزون ويخصم العدّاد"),
											createVNode("li", null, "تحديث الحالة يُسجَّل في سجل + تدقيق")
										])]),
										_: 1
									})]),
									_: 1
								}),
								createVNode(VCol, {
									cols: "12",
									md: "6"
								}, {
									default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
										default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "بانرات وترويج المتجر"), createVNode("ul", { class: "guide-list" }, [
											createVNode("li", null, [createTextVNode("بانرات متجر من "), createVNode("code", null, "/account/store/banners")]),
											createVNode("li", null, [createTextVNode("شرائط ترويج بنافذة زمنية من "), createVNode("code", null, "/account/store/promo-strips")]),
											createVNode("li", null, "شعار وغلاف وسياسات من إعدادات المتجر")
										])]),
										_: 1
									})]),
									_: 1
								}),
								createVNode(VCol, { cols: "12" }, {
									default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
										default: withCtx(() => [
											createVNode("h3", { class: "font-weight-bold mb-2" }, "أقسام صفحة متجرك — التحكم"),
											createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, " في «إعدادات المتجر» ← «أقسام صفحة المتجر» تتحكم في ثلاثة أقسام تلقائية فوق منتجاتك: "),
											createVNode(VRow, null, {
												default: withCtx(() => [
													createVNode(VCol, {
														cols: "12",
														md: "4"
													}, {
														default: withCtx(() => [createVNode("ul", { class: "guide-list" }, [createVNode("li", null, [createVNode("strong", null, "الأكثر مبيعًا"), createTextVNode(": منتجاتك مرتبة بمبيعات آخر 30 يومًا")])])]),
														_: 1
													}),
													createVNode(VCol, {
														cols: "12",
														md: "4"
													}, {
														default: withCtx(() => [createVNode("ul", { class: "guide-list" }, [createVNode("li", null, [createVNode("strong", null, "العروض"), createTextVNode(": منتجاتك المخفّضة السعر")])])]),
														_: 1
													}),
													createVNode(VCol, {
														cols: "12",
														md: "4"
													}, {
														default: withCtx(() => [createVNode("ul", { class: "guide-list" }, [createVNode("li", null, [createVNode("strong", null, "وصل حديثًا"), createTextVNode(": أحدث منتجات متجرك")])])]),
														_: 1
													})
												]),
												_: 1
											}),
											createVNode("p", { class: "text-caption text-slate-600" }, " قرّر إظهار/إخفاء وترتيب كل قسم. القسم المخفي لا يظهر حتى لو كان المحتوى متاحًا. إن لم تضبط شيئًا تظهر الأقسام الثلاثة بالترتيب الافتراضي. ")
										]),
										_: 1
									})]),
									_: 1
								})
							]),
							_: 1
						})]),
						createVNode("section", {
							id: "home",
							class: "guide-section",
							"data-aos": "fade-up"
						}, [createVNode("h2", { class: "text-h5 font-weight-bold mb-4" }, "٤. أقسام الصفحة الرئيسية"), createVNode(VRow, null, {
							default: withCtx(() => [createVNode(VCol, {
								cols: "12",
								md: "6"
							}, {
								default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
									default: withCtx(() => [
										createVNode("h3", { class: "font-weight-bold mb-2" }, "أقسام تلقائية (من الخوارزمية)"),
										createVNode("ul", { class: "guide-list" }, [
											createVNode("li", null, [createVNode("strong", null, "العروض"), createTextVNode(": كل منتج عليه خصم فعلي من كل المتاجر")]),
											createVNode("li", null, [createVNode("strong", null, "الأحدث"), createTextVNode(": وصل حديثًا — أحدث المنتجات المنشورة")]),
											createVNode("li", null, [createVNode("strong", null, "الرائج"), createTextVNode(": الأكثر بحثًا هذا الأسبوع")]),
											createVNode("li", null, [createVNode("strong", null, "الأكثر مبيعًا"), createTextVNode(": مبيعات آخر 30 يومًا من كل المنصة")])
										]),
										createVNode("p", { class: "text-caption text-slate-600 mt-2" }, " هذه الأقسام تتجاهل أي عناصر يدوية — لا يقفل القسم كله على منتج واحد. ")
									]),
									_: 1
								})]),
								_: 1
							}), createVNode(VCol, {
								cols: "12",
								md: "6"
							}, {
								default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
									default: withCtx(() => [
										createVNode("h3", { class: "font-weight-bold mb-2" }, "أقسام يدوية (يتحكم بها الأدمن)"),
										createVNode("ul", { class: "guide-list" }, [createVNode("li", null, [createVNode("strong", null, "مختاراتك"), createTextVNode(": اختيار يدوي من لوحة الإدارة (حتى توفر التقييمات)")]), createVNode("li", null, "أقسام المتاجر والتصنيفات: تُملأ تلقائيًا عند عدم وجود تخصيص")]),
										createVNode("h3", { class: "font-weight-bold mb-2 mt-4" }, "ترتيب العرض"),
										createVNode("ul", { class: "guide-list" }, [
											createVNode("li", null, "شريط ترويجي علوي"),
											createVNode("li", null, "قسم النبذة والسياسات + البانر"),
											createVNode("li", null, "المنتجات (أول قسم)"),
											createVNode("li", null, "الأقسام التلقائية"),
											createVNode("li", null, "العلامات التجارية"),
											createVNode("li", null, "روابط «عرض المزيد» تنقل للصفحات المخصصة")
										])
									]),
									_: 1
								})]),
								_: 1
							})]),
							_: 1
						})]),
						createVNode("section", {
							id: "admin",
							class: "guide-section",
							"data-aos": "fade-up"
						}, [createVNode("h2", { class: "text-h5 font-weight-bold mb-4" }, "٥. لوحة الإدارة"), createVNode(VRow, null, {
							default: withCtx(() => [createVNode(VCol, {
								cols: "12",
								md: "4"
							}, {
								default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
									default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "الوصول"), createVNode("p", { class: "text-body-2 text-slate-600" }, [
										createTextVNode(" من قائمة المستخدم ← «لوحة الإدارة» أو مباشرة "),
										createVNode("code", null, "/admin"),
										createTextVNode(". تظهر الشارة في النافبار للأدمن فقط. ")
									])]),
									_: 1
								})]),
								_: 1
							}), createVNode(VCol, {
								cols: "12",
								md: "8"
							}, {
								default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
									default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "الأقسام"), createVNode("ul", { class: "guide-list" }, [
										createVNode("li", null, [createVNode("strong", null, "لوحة التحكم"), createTextVNode(": ملخصات وإحصائيات")]),
										createVNode("li", null, [createVNode("strong", null, "المستخدمون"), createTextVNode(": بحث، تعديل، تعطيل، أدوار")]),
										createVNode("li", null, [createVNode("strong", null, "المتاجر"), createTextVNode(": اعتماد/تعليق، تفاصيل، تسجيل دخول كصاحب المتجر")]),
										createVNode("li", null, [createVNode("strong", null, "أقسام الرئيسية"), createTextVNode(": إنشاء/تعديل/حذف/إظهار/إخفاء الأقسام يدويًا")]),
										createVNode("li", null, [createVNode("strong", null, "التصنيفات والبراندات"), createTextVNode(" مع رفع صور")]),
										createVNode("li", null, [createVNode("strong", null, "البنرات والشرائط"), createTextVNode(" لكل المنصة والتاجر")]),
										createVNode("li", null, [createVNode("strong", null, "البلاغات"), createTextVNode(": من المستخدمين ضد منتج/متجر")]),
										createVNode("li", null, [
											createVNode("strong", null, "سجل التدقيق"),
											createTextVNode(" و"),
											createVNode("strong", null, "الإعدادات"),
											createTextVNode(" و"),
											createVNode("strong", null, "Feature Flags")
										]),
										createVNode("li", null, [
											createVNode("strong", null, "الصفحات القانونية"),
											createTextVNode(" و"),
											createVNode("strong", null, "الأدوار والصلاحيات")
										])
									])]),
									_: 1
								})]),
								_: 1
							})]),
							_: 1
						})]),
						createVNode("section", {
							id: "payments",
							class: "guide-section",
							"data-aos": "fade-up"
						}, [createVNode("h2", { class: "text-h5 font-weight-bold mb-4" }, "٦. الدفع وحالات الطلب"), createVNode(VRow, null, {
							default: withCtx(() => [createVNode(VCol, {
								cols: "12",
								md: "6"
							}, {
								default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
									default: withCtx(() => [
										createVNode("h3", { class: "font-weight-bold mb-2" }, "طرق الدفع"),
										createVNode("ul", { class: "guide-list" }, [
											createVNode("li", null, [createVNode("strong", null, "بطاقة عند الاستلام (COD)"), createTextVNode(": يُحصَّل الدفع عند التسليم")]),
											createVNode("li", null, [createVNode("strong", null, "بطاقة إلكترونية"), createTextVNode(": دفع فوري عبر بوابة الدفع (محاكاة حاليًا)")]),
											createVNode("li", null, [createVNode("strong", null, "محفظة شبكني"), createTextVNode(": خصم فوري من رصيد المحفظة")])
										]),
										createVNode("p", { class: "text-caption text-slate-600 mt-2" }, " عند فشل الدفع يُلغى الطلب الفرعي ويُعاد مخزونه تلقائيًا؛ ويبقى الطلب الملغى في سجلك مع سبب الفشل. ")
									]),
									_: 1
								})]),
								_: 1
							}), createVNode(VCol, {
								cols: "12",
								md: "6"
							}, {
								default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
									default: withCtx(() => [
										createVNode("h3", { class: "font-weight-bold mb-2" }, "دورة حياة الطلب"),
										createVNode("ul", { class: "guide-list" }, [
											createVNode("li", null, [
												createVNode("code", null, "draft"),
												createTextVNode(" → "),
												createVNode("code", null, "pending_payment"),
												createTextVNode(" → "),
												createVNode("code", null, "paid")
											]),
											createVNode("li", null, [
												createVNode("code", null, "processing"),
												createTextVNode(" → "),
												createVNode("code", null, "shipped"),
												createTextVNode(" → "),
												createVNode("code", null, "delivered"),
												createTextVNode(" → "),
												createVNode("code", null, "completed")
											]),
											createVNode("li", null, [
												createTextVNode("حالات جانبية: "),
												createVNode("code", null, "cancelled"),
												createTextVNode("، "),
												createVNode("code", null, "refunded"),
												createTextVNode("، "),
												createVNode("code", null, "partially_refunded"),
												createTextVNode("، "),
												createVNode("code", null, "disputed")
											])
										]),
										createVNode("p", { class: "text-caption text-slate-600 mt-2" }, [
											createTextVNode(" الطلب الأب يُشتق تلقائيًا من أقل الطلبات الفرعية تقدمًا. الدفع يُختم بتاريخ فعلي ("),
											createVNode("code", null, "paid_at"),
											createTextVNode(") عند أول احتساب. ")
										])
									]),
									_: 1
								})]),
								_: 1
							})]),
							_: 1
						})]),
						createVNode("section", {
							id: "accounts",
							class: "guide-section",
							"data-aos": "fade-up"
						}, [createVNode("h2", { class: "text-h5 font-weight-bold mb-4" }, "٧. إدارة الحساب"), createVNode(VRow, null, {
							default: withCtx(() => [
								createVNode(VCol, {
									cols: "12",
									md: "4"
								}, {
									default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
										default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "من قائمة المستخدم"), createVNode("ul", { class: "guide-list" }, [
											createVNode("li", null, "الملف الشخصي"),
											createVNode("li", null, "طلباتي (بعد تسجيل الدخول)"),
											createVNode("li", null, "دفتر العناوين"),
											createVNode("li", null, "الإعدادات + تغيير كلمة المرور"),
											createVNode("li", null, "تسجيل الخروج")
										])]),
										_: 1
									})]),
									_: 1
								}),
								createVNode(VCol, {
									cols: "12",
									md: "4"
								}, {
									default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
										default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "الموافقات"), createVNode("ul", { class: "guide-list" }, [
											createVNode("li", null, "عند أول دخول تُعرض السياسات الإلزامية للعميل"),
											createVNode("li", null, "السياسات الاختيارية يمكن الموافقة أو الرفض"),
											createVNode("li", null, "تغيير القرار لاحقًا من الملف الشخصي")
										])]),
										_: 1
									})]),
									_: 1
								}),
								createVNode(VCol, {
									cols: "12",
									md: "4"
								}, {
									default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
										default: withCtx(() => [createVNode("h3", { class: "font-weight-bold mb-2" }, "الجلسات"), createVNode("ul", { class: "guide-list" }, [
											createVNode("li", null, "إدارة الأجهزة النشطة من الإعدادات"),
											createVNode("li", null, "إنهاء جلسة جهاز واحد أو الكل"),
											createVNode("li", null, "الجلسة تنتهي تلقائيًا بعد فترة خمول")
										])]),
										_: 1
									})]),
									_: 1
								})
							]),
							_: 1
						})]),
						createVNode("section", {
							id: "influencers",
							class: "guide-section",
							"data-aos": "fade-up"
						}, [
							createVNode("div", { class: "d-flex align-center gap-3 mb-6" }, [createVNode("div", { class: "influencer-section-badge" }, [createVNode(VIcon, {
								size: "28",
								color: "white"
							}, {
								default: withCtx(() => [createTextVNode("mdi-account-star")]),
								_: 1
							})]), createVNode("div", null, [createVNode("h2", { class: "text-h5 font-weight-bold mb-0" }, "٨. نظام المشاهير — الدورة الكاملة"), createVNode("p", { class: "text-body-2 text-slate-600 mb-0" }, "كيف يعمل التسويق بالمؤثرين من البداية للنهاية — لكل الأدوار.")])]),
							createVNode(_component_BaseCard, { class: "pa-5 mb-4 influencer-overview-card" }, {
								default: withCtx(() => [createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
									color: "accent",
									size: "20"
								}, {
									default: withCtx(() => [createTextVNode("mdi-information-outline")]),
									_: 1
								}), createVNode("h3", { class: "font-weight-bold" }, "ما هو المشهور في شبكني؟")]), createVNode("p", { class: "text-body-2 text-slate-700 mb-0" }, [
									createTextVNode(" المشهور هو شخصية عامة أو مؤثر يروّج لمتاجر ومنتجات المنصة مقابل عمولة على كل عملية بيع تتم عبر رابط التتبع الخاص به. الملف العام مستقل تمامًا عن حساب المستخدم — له دورة حياة خاصة ("),
									createVNode("code", null, "status"),
									createTextVNode(") وخصوصية عامة. يظهر في صفحة «المشاهير» "),
									createVNode("code", null, "/influencers"),
									createTextVNode(" وفي بطاقة كل متجر أو منتج يروّج له. ")
								])]),
								_: 1
							}),
							createVNode("div", { class: "guide-flow-bar mb-4" }, [
								createVNode("div", { class: "guide-flow-step" }, [createVNode(VIcon, {
									size: "18",
									color: "white"
								}, {
									default: withCtx(() => [createTextVNode("mdi-pencil-plus")]),
									_: 1
								}), createVNode("span", null, "إنشاء الملف")]),
								createVNode(VIcon, {
									size: "16",
									color: "slate-400"
								}, {
									default: withCtx(() => [createTextVNode("mdi-chevron-left")]),
									_: 1
								}),
								createVNode("div", { class: "guide-flow-step" }, [createVNode(VIcon, {
									size: "18",
									color: "white"
								}, {
									default: withCtx(() => [createTextVNode("mdi-check-decagram")]),
									_: 1
								}), createVNode("span", null, "اعتماد الأدمن")]),
								createVNode(VIcon, {
									size: "16",
									color: "slate-400"
								}, {
									default: withCtx(() => [createTextVNode("mdi-chevron-left")]),
									_: 1
								}),
								createVNode("div", { class: "guide-flow-step" }, [createVNode(VIcon, {
									size: "18",
									color: "white"
								}, {
									default: withCtx(() => [createTextVNode("mdi-link-variant")]),
									_: 1
								}), createVNode("span", null, "رابط تتبع")]),
								createVNode(VIcon, {
									size: "16",
									color: "slate-400"
								}, {
									default: withCtx(() => [createTextVNode("mdi-chevron-left")]),
									_: 1
								}),
								createVNode("div", { class: "guide-flow-step" }, [createVNode(VIcon, {
									size: "18",
									color: "white"
								}, {
									default: withCtx(() => [createTextVNode("mdi-cart-arrow-right")]),
									_: 1
								}), createVNode("span", null, "بيع عبر الرابط")]),
								createVNode(VIcon, {
									size: "16",
									color: "slate-400"
								}, {
									default: withCtx(() => [createTextVNode("mdi-chevron-left")]),
									_: 1
								}),
								createVNode("div", { class: "guide-flow-step" }, [createVNode(VIcon, {
									size: "18",
									color: "white"
								}, {
									default: withCtx(() => [createTextVNode("mdi-cash-multiple")]),
									_: 1
								}), createVNode("span", null, "عمولة")])
							]),
							createVNode(VRow, null, {
								default: withCtx(() => [
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
											default: withCtx(() => [
												createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
													color: "primary",
													size: "20"
												}, {
													default: withCtx(() => [createTextVNode("mdi-account-plus-outline")]),
													_: 1
												}), createVNode("h3", { class: "font-weight-bold" }, "١ — إنشاء الملف (الأدمن)")]),
												createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, [
													createTextVNode(" المشهور لا يُنشأ بالتسجيل المعتاد — الأدمن يُنشئه من لوحة التحكم "),
													createVNode("code", null, "/admin/influencers"),
													createTextVNode(" ثم يُرسل رابط الاستلام للمشهور. ")
												]),
												createVNode("ul", { class: "guide-list" }, [
													createVNode("li", null, "الأدمن يُدخل: الاسم، اليوزر، التخصص (niche)، المنصة الرئيسية، عدد المتابعين، نسبة التفاعل"),
													createVNode("li", null, [
														createTextVNode("الحالة تبدأ "),
														createVNode("code", null, "pending"),
														createTextVNode(" ثم تصبح "),
														createVNode("code", null, "active"),
														createTextVNode(" بعد الاعتماد")
													]),
													createVNode("li", null, [
														createTextVNode("يمكن تمييز المشهور ("),
														createVNode("code", null, "is_featured"),
														createTextVNode(") أو إخفاؤه ("),
														createVNode("code", null, "is_hidden"),
														createTextVNode(") على مستوى المنصة")
													]),
													createVNode("li", null, [createTextVNode("ترتيب العرض يدوي عبر "), createVNode("code", null, "platform_rank")])
												])
											]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
											default: withCtx(() => [
												createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
													color: "accent",
													size: "20"
												}, {
													default: withCtx(() => [createTextVNode("mdi-account-key-outline")]),
													_: 1
												}), createVNode("h3", { class: "font-weight-bold" }, "٢ — استلام الملف (المشهور)")]),
												createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, [
													createTextVNode(" المشهور يستلم ملفه بالدخول على "),
													createVNode("code", null, "/account/influencer"),
													createTextVNode(" والضغط على «استلام الملف». ")
												]),
												createVNode("ul", { class: "guide-list" }, [
													createVNode("li", null, [
														createTextVNode("ربط الملف بحساب المستخدم المسجّل ("),
														createVNode("code", null, "claim"),
														createTextVNode(")")
													]),
													createVNode("li", null, "بعد الاستلام: تعديل البيو، الصورة الشخصية، الغلاف، الروابط الاجتماعية"),
													createVNode("li", null, [
														createTextVNode("ملف عام على "),
														createVNode("code", null, "/{@username}"),
														createTextVNode(" يظهر للجميع")
													]),
													createVNode("li", null, "الملف «غير مستلم» يظهر بمعلومات الأدمن حتى يستلمه صاحبه")
												])
											]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
											default: withCtx(() => [
												createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
													color: "secondary",
													size: "20"
												}, {
													default: withCtx(() => [createTextVNode("mdi-card-account-details-outline")]),
													_: 1
												}), createVNode("h3", { class: "font-weight-bold" }, "٣ — الملف العام للمشهور")]),
												createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, [
													createTextVNode(" صفحة "),
													createVNode("code", null, "/{@username}"),
													createTextVNode(" — تظهر لأي زائر إن كان الملف نشطًا وغير مخفي. ")
												]),
												createVNode("ul", { class: "guide-list" }, [
													createVNode("li", null, "الاسم، البيو، الصورة، الغلاف، التخصص (niche)"),
													createVNode("li", null, [
														createTextVNode("شارة التوثيق "),
														createVNode("code", null, "is_verified"),
														createTextVNode(" إن اعتمدها الأدمن")
													]),
													createVNode("li", null, "عدد المتابعين ونسبة التفاعل والمنصة الرئيسية"),
													createVNode("li", null, "روابط التواصل الاجتماعي (مولَّدة من معرّفات، لا تُخزَّن كروابط مباشرة)"),
													createVNode("li", null, [
														createTextVNode("مجموعات المنتجات ("),
														createVNode("strong", null, "Collections"),
														createTextVNode(") التي يُنشئها المشهور")
													]),
													createVNode("li", null, "التصنيفات المرتبطة بملفه")
												])
											]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
											default: withCtx(() => [
												createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
													color: "warning",
													size: "20"
												}, {
													default: withCtx(() => [createTextVNode("mdi-link-plus")]),
													_: 1
												}), createVNode("h3", { class: "font-weight-bold" }, "٤ — رابط التتبع (Tracking Link)")]),
												createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, " المشهور يُنشئ رابط تتبع مخصص لمتجر أو منتج محدد — هذا الرابط هو مصدر عمولته. "),
												createVNode("ul", { class: "guide-list" }, [
													createVNode("li", null, [createTextVNode("من "), createVNode("code", null, "/account/influencer/tracking-links")]),
													createVNode("li", null, "رابط يخص متجرًا كاملًا أو منتجًا محددًا"),
													createVNode("li", null, [
														createTextVNode("كل نقرة تُسجَّل ("),
														createVNode("code", null, "tracking_clicks"),
														createTextVNode(") مع: IP، جهاز، مصدر، كوكي لمدة 30 يومًا")
													]),
													createVNode("li", null, "إذا أتم المستخدم شراءً خلال 30 يومًا عبر هذا الرابط → تُحسب عمولة"),
													createVNode("li", null, "بمجرد إنشاء الرابط: يظهر المشهور تلقائيًا في بطاقة المتجر / المنتج كـ«ينصح به»")
												])
											]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
											default: withCtx(() => [
												createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
													color: "error",
													size: "20"
												}, {
													default: withCtx(() => [createTextVNode("mdi-bullhorn-outline")]),
													_: 1
												}), createVNode("h3", { class: "font-weight-bold" }, "٥ — الحملات التسويقية (Campaigns)")]),
												createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, " التاجر يُنشئ حملة يدعو فيها المشاهير للترويج لمنتجات أو متجره مقابل عمولة محددة. "),
												createVNode("div", { class: "mb-3" }, [createVNode("p", { class: "text-caption font-weight-bold text-primary mb-1" }, "التاجر يستطيع:"), createVNode("ul", { class: "guide-list" }, [
													createVNode("li", null, [createTextVNode("إنشاء حملة من "), createVNode("code", null, "/account/store/campaigns")]),
													createVNode("li", null, "تحديد: العنوان، الوصف، نسبة العمولة %, نوع العمولة (ثابتة/نسبة), تاريخ الانتهاء"),
													createVNode("li", null, "ربط منتجات محددة بالحملة أو جعلها لكل المتجر"),
													createVNode("li", null, "تفعيل/إيقاف الحملة في أي وقت")
												])]),
												createVNode("div", null, [createVNode("p", { class: "text-caption font-weight-bold text-accent mb-1" }, "المشهور يستطيع:"), createVNode("ul", { class: "guide-list" }, [
													createVNode("li", null, [createTextVNode("تصفح الحملات المتاحة من "), createVNode("code", null, "/account/influencer/campaigns")]),
													createVNode("li", null, "رؤية المنتجات المرتبطة بكل حملة"),
													createVNode("li", null, "إنشاء رابط تتبع مرتبط بالحملة مباشرة")
												])])
											]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
											default: withCtx(() => [
												createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
													color: "success",
													size: "20"
												}, {
													default: withCtx(() => [createTextVNode("mdi-cash-check")]),
													_: 1
												}), createVNode("h3", { class: "font-weight-bold" }, "٦ — العمولات (Commissions)")]),
												createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, " عند اكتمال بيع عبر رابط تتبع المشهور تُحسب عمولة تلقائيًا. "),
												createVNode("ul", { class: "guide-list" }, [
													createVNode("li", null, [createTextVNode("المشهور يرى عمولاته من "), createVNode("code", null, "/account/influencer/commissions")]),
													createVNode("li", null, "كل عمولة مرتبطة بطلب محدد + رابط تتبع + حملة (إن وجدت)"),
													createVNode("li", null, [
														createTextVNode("الحالات: "),
														createVNode("code", null, "pending"),
														createTextVNode(" → "),
														createVNode("code", null, "confirmed"),
														createTextVNode(" → "),
														createVNode("code", null, "paid")
													]),
													createVNode("li", null, "إن أُلغي الطلب أو استُرد: تُلغى العمولة تلقائيًا"),
													createVNode("li", null, "التسوية المالية (السحب) مؤجّلة للمرحلة القادمة")
												])
											]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
											default: withCtx(() => [
												createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
													color: "purple",
													size: "20"
												}, {
													default: withCtx(() => [createTextVNode("mdi-collage")]),
													_: 1
												}), createVNode("h3", { class: "font-weight-bold" }, "٧ — مجموعات المنتجات (Collections)")]),
												createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, " المشهور يُنشئ مجموعات منتجات مُختارة تظهر في ملفه العام — كقوائم «توصياتي». "),
												createVNode("ul", { class: "guide-list" }, [
													createVNode("li", null, "كل مجموعة لها عنوان ووصف وترتيب"),
													createVNode("li", null, "يضيف لها منتجات من أي متجر في المنصة"),
													createVNode("li", null, [
														createTextVNode("تظهر في صفحة "),
														createVNode("code", null, "/{@username}"),
														createTextVNode(" للزوار")
													]),
													createVNode("li", null, "المشتري ينقر المنتج من مجموعة المشهور → يحتسب عبر رابط التتبع")
												])
											]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VCol, {
										cols: "12",
										md: "6"
									}, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5 h-100" }, {
											default: withCtx(() => [
												createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
													color: "primary",
													size: "20"
												}, {
													default: withCtx(() => [createTextVNode("mdi-store-eye-outline")]),
													_: 1
												}), createVNode("h3", { class: "font-weight-bold" }, "٨ — ما يراه التاجر")]),
												createVNode("p", { class: "text-body-2 text-slate-600 mb-3" }, " التاجر لا يضيف ولا يحذف مشاهير — يرى فقط من روّج له تلقائيًا. "),
												createVNode("ul", { class: "guide-list" }, [
													createVNode("li", null, [
														createVNode("strong", null, "صفحة «المشاهير المروّجون»"),
														createTextVNode(" من "),
														createVNode("code", null, "/account/store/influencers"),
														createTextVNode(": يعرض كل مشهور أنشأ رابط تتبع للمتجر أو أي منتج فيه ")
													]),
													createVNode("li", null, "نفس المشاهير الذين يظهرون في بطاقة المتجر العامة"),
													createVNode("li", null, [createTextVNode("يرى الاسم، اليوزر، التخصص، عدد المتابعين — "), createVNode("strong", null, "عرض فقط")]),
													createVNode("li", null, [
														createTextVNode("إنشاء حملات من "),
														createVNode("code", null, "/account/store/campaigns"),
														createTextVNode(" لجذب مزيد من المشاهير")
													])
												])
											]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VCol, { cols: "12" }, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5" }, {
											default: withCtx(() => [createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
												color: "info",
												size: "20"
											}, {
												default: withCtx(() => [createTextVNode("mdi-shield-star-outline")]),
												_: 1
											}), createVNode("h3", { class: "font-weight-bold" }, "٩ — دور الأدمن في نظام المشاهير")]), createVNode(VRow, null, {
												default: withCtx(() => [
													createVNode(VCol, {
														cols: "12",
														md: "4"
													}, {
														default: withCtx(() => [createVNode("p", { class: "text-caption font-weight-bold text-primary mb-2" }, "إدارة الملفات"), createVNode("ul", { class: "guide-list" }, [
															createVNode("li", null, [createTextVNode("إنشاء ملف مشهور جديد من "), createVNode("code", null, "/admin/influencers")]),
															createVNode("li", null, "تعديل بيانات أي مشهور (حالة، تصنيف، tier، نسبة تفاعل)"),
															createVNode("li", null, "إخفاء/إظهار المشهور على مستوى المنصة كاملة"),
															createVNode("li", null, [
																createTextVNode("تمييز المشهور ("),
																createVNode("code", null, "is_featured"),
																createTextVNode(") ليظهر أولًا")
															]),
															createVNode("li", null, [
																createTextVNode("ضبط الترتيب اليدوي ("),
																createVNode("code", null, "platform_rank"),
																createTextVNode(")")
															]),
															createVNode("li", null, "منح شارة التوثيق أو سحبها")
														])]),
														_: 1
													}),
													createVNode(VCol, {
														cols: "12",
														md: "4"
													}, {
														default: withCtx(() => [createVNode("p", { class: "text-caption font-weight-bold text-accent mb-2" }, "حالات المشهور"), createVNode("ul", { class: "guide-list" }, [
															createVNode("li", null, [createVNode("code", null, "pending"), createTextVNode(" — بانتظار الاعتماد")]),
															createVNode("li", null, [createVNode("code", null, "active"), createTextVNode(" — مرئي، يستطيع الترويج")]),
															createVNode("li", null, [createVNode("code", null, "suspended"), createTextVNode(" — موقوف مؤقتًا")]),
															createVNode("li", null, [createVNode("code", null, "rejected"), createTextVNode(" — مرفوض")]),
															createVNode("li", null, [createTextVNode("تغيير الحالة يُسجَّل في "), createVNode("code", null, "influencer_status_history")]),
															createVNode("li", null, [createTextVNode("الملف يظهر للعامة فقط عند "), createVNode("code", null, "active + !is_hidden")])
														])]),
														_: 1
													}),
													createVNode(VCol, {
														cols: "12",
														md: "4"
													}, {
														default: withCtx(() => [createVNode("p", { class: "text-caption font-weight-bold text-success mb-2" }, "ما يراه الأدمن فقط"), createVNode("ul", { class: "guide-list" }, [
															createVNode("li", null, "قائمة كل المشاهير بما فيهم المخفيون والمعلّقون"),
															createVNode("li", null, "سجل تغييرات الحالة بالتواريخ والأسباب"),
															createVNode("li", null, "ملف المشهور قبل استلامه (unclaimed)"),
															createVNode("li", null, "إعداد نسب العمولة الافتراضية")
														])]),
														_: 1
													})
												]),
												_: 1
											})]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(VCol, { cols: "12" }, {
										default: withCtx(() => [createVNode(_component_BaseCard, { class: "pa-5 influencer-customer-card" }, {
											default: withCtx(() => [
												createVNode("div", { class: "d-flex align-center gap-2 mb-3" }, [createVNode(VIcon, {
													color: "accent",
													size: "20"
												}, {
													default: withCtx(() => [createTextVNode("mdi-eye-outline")]),
													_: 1
												}), createVNode("h3", { class: "font-weight-bold" }, "١٠ — ما يراه العميل (الزائر)")]),
												createVNode(VRow, null, {
													default: withCtx(() => [
														createVNode(VCol, {
															cols: "12",
															md: "3"
														}, {
															default: withCtx(() => [createVNode("div", { class: "guide-customer-block" }, [
																createVNode(VIcon, {
																	color: "primary",
																	size: "18",
																	class: "mb-1"
																}, {
																	default: withCtx(() => [createTextVNode("mdi-home-outline")]),
																	_: 1
																}),
																createVNode("p", { class: "text-caption font-weight-bold mb-1" }, "الصفحة الرئيسية"),
																createVNode("p", { class: "text-caption text-slate-600" }, "قسم «المشاهير» يعرض المشاهير النشطين المميّزين من الأدمن")
															])]),
															_: 1
														}),
														createVNode(VCol, {
															cols: "12",
															md: "3"
														}, {
															default: withCtx(() => [createVNode("div", { class: "guide-customer-block" }, [
																createVNode(VIcon, {
																	color: "primary",
																	size: "18",
																	class: "mb-1"
																}, {
																	default: withCtx(() => [createTextVNode("mdi-store-outline")]),
																	_: 1
																}),
																createVNode("p", { class: "text-caption font-weight-bold mb-1" }, "بطاقة المتجر"),
																createVNode("p", { class: "text-caption text-slate-600" }, "أيقونات المشاهير «ينصح به» في أسفل البطاقة — كل مشهور أنشأ رابطًا للمتجر")
															])]),
															_: 1
														}),
														createVNode(VCol, {
															cols: "12",
															md: "3"
														}, {
															default: withCtx(() => [createVNode("div", { class: "guide-customer-block" }, [
																createVNode(VIcon, {
																	color: "primary",
																	size: "18",
																	class: "mb-1"
																}, {
																	default: withCtx(() => [createTextVNode("mdi-package-variant-closed")]),
																	_: 1
																}),
																createVNode("p", { class: "text-caption font-weight-bold mb-1" }, "صفحة المنتج"),
																createVNode("p", { class: "text-caption text-slate-600" }, "قسم «ينصح به» يعرض بطاقات المشاهير الذين يروّجون لهذا المنتج بالتحديد")
															])]),
															_: 1
														}),
														createVNode(VCol, {
															cols: "12",
															md: "3"
														}, {
															default: withCtx(() => [createVNode("div", { class: "guide-customer-block" }, [
																createVNode(VIcon, {
																	color: "primary",
																	size: "18",
																	class: "mb-1"
																}, {
																	default: withCtx(() => [createTextVNode("mdi-account-star-outline")]),
																	_: 1
																}),
																createVNode("p", { class: "text-caption font-weight-bold mb-1" }, "ملف المشهور"),
																createVNode("p", { class: "text-caption text-slate-600" }, "الضغط على أيقونة المشهور → صفحة ملفه العام + مجموعاته + منتجاته الموصى بها")
															])]),
															_: 1
														})
													]),
													_: 1
												}),
												createVNode("div", { class: "mt-4 pa-3 influencer-tip-box" }, [createVNode(VIcon, {
													color: "warning",
													size: "16",
													class: "me-1"
												}, {
													default: withCtx(() => [createTextVNode("mdi-lightbulb-outline")]),
													_: 1
												}), createVNode("span", { class: "text-caption text-slate-700" }, [createVNode("strong", null, "كيف تعمل الكوكي:"), createTextVNode(" عند نقر رابط التتبع تُخزَّن كوكي لمدة 30 يومًا — إن أكمل الزائر شراءً في هذه الفترة تُحسب العمولة للمشهور تلقائيًا حتى لو أغلق المتصفح وعاد لاحقًا. ")])])
											]),
											_: 1
										})]),
										_: 1
									})
								]),
								_: 1
							})
						]),
						createVNode("section", {
							id: "faq",
							class: "guide-section",
							"data-aos": "fade-up"
						}, [createVNode("h2", { class: "text-h5 font-weight-bold mb-4" }, "٩. أسئلة شائعة أثناء الاختبار"), createVNode(VExpansionPanels, { variant: "accordion" }, {
							default: withCtx(() => [
								createVNode(VExpansionPanel, { title: "أين أتحكم بأقسام متجري؟" }, {
									default: withCtx(() => [createVNode(VExpansionPanelText, null, {
										default: withCtx(() => [createTextVNode(" من قائمة المستخدم ← «إعدادات المتجر» ← «أقسام صفحة المتجر». فعّل/عطّل وحدد ترتيب: الأكثر مبيعًا، العروض، وصل حديثًا. ")]),
										_: 1
									})]),
									_: 1
								}),
								createVNode(VExpansionPanel, { title: "لماذا لا أرى قسم «الأكثر مبيعًا» في متجري؟" }, {
									default: withCtx(() => [createVNode(VExpansionPanelText, null, {
										default: withCtx(() => [createTextVNode(" القسم يظهر تلقائيًا فقط عند وجود مبيعات حقيقية مدفوعة/مسلّمة خلال آخر 30 يومًا. إن لم تبع يظهر القسم فارغًا برسالة. ")]),
										_: 1
									})]),
									_: 1
								}),
								createVNode(VExpansionPanel, { title: "لماذا تظهر العروض على المنتجات التي ليس عليها خصم؟" }, {
									default: withCtx(() => [createVNode(VExpansionPanelText, null, {
										default: withCtx(() => [
											createTextVNode(" لا يجب ذلك بعد إصلاح الترتيب. قسم «العروض» يعرض فقط منتجات عليها "),
											createVNode("code", null, "price_prev_minor > price_minor"),
											createTextVNode(" من كل المتاجر النشطة. ")
										]),
										_: 1
									})]),
									_: 1
								}),
								createVNode(VExpansionPanel, { title: "كيف أضبط صور متجري؟" }, {
									default: withCtx(() => [createVNode(VExpansionPanelText, null, {
										default: withCtx(() => [createTextVNode(" من «إعدادات المتجر»: الشعار والغلاف في الأعلى، ثم البنرات من قسم «البنرات»، وشرائط الترويج من «شرائط الترويج». ")]),
										_: 1
									})]),
									_: 1
								}),
								createVNode(VExpansionPanel, { title: "ماذا يحدث عند إلغاء طلب؟" }, {
									default: withCtx(() => [createVNode(VExpansionPanelText, null, {
										default: withCtx(() => [createTextVNode(" يُعاد المخزون تلقائيًا، يُخصم عدّاد المبيعات، وتُحدَّث حالة الطلب الأب تلقائيًا. كل تغيير حالة يُسجَّل في سجل الحالات والتدقيق. ")]),
										_: 1
									})]),
									_: 1
								}),
								createVNode(VExpansionPanel, { title: "كيف أصل للوحة الإدارة؟" }, {
									default: withCtx(() => [createVNode(VExpansionPanelText, null, {
										default: withCtx(() => [
											createTextVNode(" من قائمة المستخدم أو مباشرة "),
											createVNode("code", null, "/admin"),
											createTextVNode(". يجب أن تملك الدور "),
											createVNode("code", null, "admin"),
											createTextVNode(". الأدمن يمكنه إنشاء متجر لأي مستخدم. ")
										]),
										_: 1
									})]),
									_: 1
								}),
								createVNode(VExpansionPanel, { title: "أين أبحث عن منتج؟" }, {
									default: withCtx(() => [createVNode(VExpansionPanelText, null, {
										default: withCtx(() => [createTextVNode(" صندوق البحث في النافبار يعرض اقتراحات فورية. النتائج مجمّعة أو محددة بنوع (منتجات/متاجر/تصنيفات/علامات) مع فلاتر سعر وتصنيف وبراند. ")]),
										_: 1
									})]),
									_: 1
								})
							]),
							_: 1
						})])
					];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/guide.vue
var _sfc_setup = guide_vue_vue_type_script_setup_true_lang_default.setup;
guide_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/guide.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var guide_default = /*#__PURE__*/ _plugin_vue_export_helper_default(guide_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-f8a44234"]]);

export { guide_default as default };
//# sourceMappingURL=guide-Be2XBL-t.mjs.map
