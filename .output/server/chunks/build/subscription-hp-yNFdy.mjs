import { V as VList, a as VListItem } from './VList-Cl9exoxr.mjs';
import { u as useHead$1 } from '../virtual/entry.mjs';
import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { V as VDivider } from './VDivider-BADHi5Jd.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { B as BaseDialog_default } from './BaseDialog-DC7b0kaz.mjs';
import { B as BaseAlert_default } from './BaseAlert-DTdRi7AL.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { B as BaseCard_default } from './BaseCard-DVVmWzxZ.mjs';
import { B as BaseErrorState_default, a as BaseBadge_default } from './BaseErrorState-JZSLSdsi.mjs';
import { defineComponent, ref, computed, unref, withCtx, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, Fragment, renderList, createTextVNode, isRef, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderStyle, ssrRenderClass } from 'vue/server-renderer';
import './intersect-CAzPcS77.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './ripple-CvOu6p4v.mjs';
import './tag-1e3wh9iN.mjs';
import './reveal-CFjm-CMq.mjs';
import './density-DwNrJ-q5.mjs';
import './transitions-B-gL5Oud.mjs';
import './ssrBoot-D5Sn8-vF.mjs';
import './VAvatar-BATixjWT.mjs';
import './VBadge-D78xtx_J.mjs';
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
import './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import './VBtn-Bt6xQv9L.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './VCard-DcnrgeKe.mjs';
import './VDialog-DKTNQXq5.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './VOverlay-o7S2VmWV.mjs';
import './lazy-Dn7hnJ-7.mjs';
import './dialog-transition-DeHCs_RN.mjs';
import './VAlert-DfwXkw-b.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './BaseEmptyState-BMK3Vgsh.mjs';
import './VChip-8qkSIbgE.mjs';

//#region app/pages/account/store/subscription.vue?vue&type=script&setup=true&lang.ts
var subscription_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "subscription",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "باقات واشتراكات متجرك — شبكني" });
		const loading = ref(true);
		const error = ref("");
		const alert = ref("");
		const alertType = ref("success");
		const busy = ref(false);
		const subscriptions = ref([]);
		const packages = ref([]);
		const storeIds = ref([]);
		const invoices = ref([]);
		const activeSubscription = computed(() => subscriptions.value.find((s) => s.is_active && s.status === "active") ?? null);
		const storeOptions = computed(() => subscriptions.value.map((s) => s.store).filter((st) => st !== null));
		const canChooseStore = computed(() => storeOptions.value.length > 0);
		const daysLeft = computed(() => {
			const end = activeSubscription.value?.ends_at;
			if (!end) return null;
			const diff = new Date(end).getTime() - Date.now();
			return Math.max(0, Math.ceil(diff / 864e5));
		});
		let pendingPackageId = null;
		function choosePackage(packageId) {
			const single = storeOptions.value.length === 1 ? storeOptions.value[0] : void 0;
			if (single) act(single.id, packageId);
			else {
				pendingPackageId = packageId;
				storeDialog.value = true;
			}
		}
		function confirmForStore(storeId) {
			storeDialog.value = false;
			if (pendingPackageId !== null) act(storeId, pendingPackageId);
			pendingPackageId = null;
		}
		function statusLabel(status) {
			return {
				active: "فعّال",
				cancelled: "ملغى",
				expired: "منتهي"
			}[status] ?? status;
		}
		function statusColor(status) {
			return {
				active: "success",
				cancelled: "warning",
				expired: "error"
			}[status] ?? "info";
		}
		function isCurrentPackage(packageId) {
			return activeSubscription.value?.package?.id === packageId;
		}
		function formatDate(value) {
			return value ? new Date(value).toLocaleDateString("ar-EG", {
				year: "numeric",
				month: "short",
				day: "numeric"
			}) : "—";
		}
		function idempotencyKey() {
			return crypto.randomUUID().replace(/-/g, "").slice(0, 32);
		}
		function setAlert(message, type) {
			alert.value = message;
			alertType.value = type;
		}
		async function load() {
			loading.value = true;
			error.value = "";
			try {
				const [subRes, invRes] = await Promise.all([api("/api/v1/account/subscriptions"), api("/api/v1/account/subscription-invoices")]);
				subscriptions.value = subRes.data.subscriptions ?? [];
				packages.value = subRes.data.packages ?? [];
				storeIds.value = subRes.data.store_ids ?? [];
				invoices.value = (invRes.data ?? []).slice(0, 12);
			} catch (err) {
				error.value = mapFetchError(err).message;
			} finally {
				loading.value = false;
			}
		}
		async function act(storeId, packageId) {
			if (!confirm("سيتم تحصيل اشتراك الباقة (دفع تجريبي حاليًا). هل تريد المتابعة؟")) return;
			busy.value = true;
			try {
				if (activeSubscription.value) {
					await api(`/api/v1/account/subscriptions/${activeSubscription.value.id}/change`, {
						method: "POST",
						headers: { "Idempotency-Key": idempotencyKey() },
						body: { package_id: packageId }
					});
					setAlert("تمّ تغيير الباقة مع احتساب أيام اشتراكك السابق.", "success");
				} else {
					await api("/api/v1/account/subscriptions", {
						method: "POST",
						headers: { "Idempotency-Key": idempotencyKey() },
						body: {
							store_id: storeId,
							package_id: packageId
						}
					});
					setAlert("تم الاشتراك في الباقة بنجاح.", "success");
				}
				await load();
			} catch (err) {
				setAlert(mapFetchError(err).message, "error");
			} finally {
				busy.value = false;
			}
		}
		function confirmCancel() {
			if (!activeSubscription.value) return;
			if (!confirm("سيبقى اشتراكك ساريًا حتى نهاية المدة ثم يعود متجرك للمزايا الأساسية. متابعة؟")) return;
			busy.value = true;
			api(`/api/v1/account/subscriptions/${activeSubscription.value.id}/cancel`, {
				method: "POST",
				headers: { "Idempotency-Key": idempotencyKey() }
			}).then(() => {
				setAlert("تم إلغاء التجديد. تبقى المزايا حتى نهاية المدة.", "success");
				return load();
			}).catch((err) => {
				setAlert(mapFetchError(err).message, "error");
			}).finally(() => {
				busy.value = false;
			});
		}
		const storeDialog = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseAlert = BaseAlert_default;
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseCard = BaseCard_default;
			const _component_BaseBadge = BaseBadge_default;
			const _component_BaseButton = BaseButton_default;
			const _component_BaseDialog = BaseDialog_default;
			_push(`<div${ssrRenderAttrs(_attrs)}><div class="d-flex align-center justify-space-between flex-wrap gap-3 mb-5" data-aos="fade-down"><div><h1 class="text-h5 font-weight-bold text-ink mb-1">باقات واشتراكات متجرك</h1><p class="text-body-2 text-slate-600 mb-0">قارن الباقات، اشترك أو ترقّ، وتابع فواتير الاشتراك.</p></div></div>`);
			if (unref(alert)) _push(ssrRenderComponent(_component_BaseAlert, {
				"model-value": !!unref(alert),
				type: unref(alertType),
				title: unref(alertType) === "success" ? "تمت العملية" : "حدث خطأ",
				text: unref(alert),
				dismissible: "",
				class: "mb-4",
				"onUpdate:modelValue": ($event) => alert.value = ""
			}, null, _parent));
			else _push(`<!---->`);
			if (unref(loading)) _push(ssrRenderComponent(_component_BaseSkeleton, {
				type: "card",
				lines: 6
			}, null, _parent));
			else if (unref(error)) _push(ssrRenderComponent(_component_BaseErrorState, {
				title: "تعذّر التحميل",
				description: unref(error),
				onRetry: load
			}, null, _parent));
			else {
				_push(`<div><section class="mb-8"><h2 class="text-subtitle-1 font-weight-bold text-ink mb-3">اشتراكك الحالي</h2>`);
				if (unref(activeSubscription)) _push(ssrRenderComponent(_component_BaseCard, {
					class: "pa-5",
					"data-aos": "fade-up"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<div class="d-flex align-center justify-space-between flex-wrap gap-3 mb-4"${_scopeId}><div class="d-flex align-center gap-3"${_scopeId}>`);
							_push(ssrRenderComponent(VIcon, {
								icon: "mdi-package-variant",
								size: "28",
								class: "text-primary"
							}, null, _parent, _scopeId));
							_push(`<div${_scopeId}><div class="text-h6 font-weight-bold text-ink"${_scopeId}>${ssrInterpolate(unref(activeSubscription).package?.name)}</div><div class="text-caption text-slate-500"${_scopeId}> المتجر: ${ssrInterpolate(unref(activeSubscription).store?.name ?? "—")}</div></div></div><div class="d-flex align-center gap-3"${_scopeId}>`);
							_push(ssrRenderComponent(_component_BaseBadge, {
								label: statusLabel(unref(activeSubscription).status),
								color: statusColor(unref(activeSubscription).status),
								size: "small"
							}, null, _parent, _scopeId));
							if (unref(activeSubscription).status === "active") _push(ssrRenderComponent(_component_BaseButton, {
								label: "إلغاء الاشتراك",
								variant: "outline",
								color: "error",
								loading: unref(busy),
								onClick: confirmCancel
							}, null, _parent, _scopeId));
							else _push(`<!---->`);
							_push(`</div></div><div class="d-flex flex-wrap gap-6 text-body-2"${_scopeId}><div${_scopeId}><div class="text-caption text-slate-500"${_scopeId}>بداية الاشتراك</div><div class="font-weight-bold" dir="ltr"${_scopeId}>${ssrInterpolate(formatDate(unref(activeSubscription).starts_at))}</div></div><div${_scopeId}><div class="text-caption text-slate-500"${_scopeId}>ينتهي في</div><div class="font-weight-bold" dir="ltr"${_scopeId}>${ssrInterpolate(formatDate(unref(activeSubscription).ends_at))}</div></div>`);
							if (unref(daysLeft) !== null) _push(`<div${_scopeId}><div class="text-caption text-slate-500"${_scopeId}>المتبقي</div><div class="font-weight-bold"${_scopeId}>${ssrInterpolate(unref(daysLeft))} يومًا</div></div>`);
							else _push(`<!---->`);
							_push(`</div>`);
						} else return [createVNode("div", { class: "d-flex align-center justify-space-between flex-wrap gap-3 mb-4" }, [createVNode("div", { class: "d-flex align-center gap-3" }, [createVNode(VIcon, {
							icon: "mdi-package-variant",
							size: "28",
							class: "text-primary"
						}), createVNode("div", null, [createVNode("div", { class: "text-h6 font-weight-bold text-ink" }, toDisplayString(unref(activeSubscription).package?.name), 1), createVNode("div", { class: "text-caption text-slate-500" }, " المتجر: " + toDisplayString(unref(activeSubscription).store?.name ?? "—"), 1)])]), createVNode("div", { class: "d-flex align-center gap-3" }, [createVNode(_component_BaseBadge, {
							label: statusLabel(unref(activeSubscription).status),
							color: statusColor(unref(activeSubscription).status),
							size: "small"
						}, null, 8, ["label", "color"]), unref(activeSubscription).status === "active" ? (openBlock(), createBlock(_component_BaseButton, {
							key: 0,
							label: "إلغاء الاشتراك",
							variant: "outline",
							color: "error",
							loading: unref(busy),
							onClick: confirmCancel
						}, null, 8, ["loading"])) : createCommentVNode("", true)])]), createVNode("div", { class: "d-flex flex-wrap gap-6 text-body-2" }, [
							createVNode("div", null, [createVNode("div", { class: "text-caption text-slate-500" }, "بداية الاشتراك"), createVNode("div", {
								class: "font-weight-bold",
								dir: "ltr"
							}, toDisplayString(formatDate(unref(activeSubscription).starts_at)), 1)]),
							createVNode("div", null, [createVNode("div", { class: "text-caption text-slate-500" }, "ينتهي في"), createVNode("div", {
								class: "font-weight-bold",
								dir: "ltr"
							}, toDisplayString(formatDate(unref(activeSubscription).ends_at)), 1)]),
							unref(daysLeft) !== null ? (openBlock(), createBlock("div", { key: 0 }, [createVNode("div", { class: "text-caption text-slate-500" }, "المتبقي"), createVNode("div", { class: "font-weight-bold" }, toDisplayString(unref(daysLeft)) + " يومًا", 1)])) : createCommentVNode("", true)
						])];
					}),
					_: 1
				}, _parent));
				else _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<div class="d-flex align-center gap-3"${_scopeId}>`);
							_push(ssrRenderComponent(VIcon, {
								icon: "mdi-account-details",
								size: "28",
								class: "text-slate-400"
							}, null, _parent, _scopeId));
							_push(`<div${_scopeId}><div class="font-weight-bold text-ink"${_scopeId}>لا يوجد اشتراك فعّال</div><div class="text-body-2 text-slate-600"${_scopeId}>متجرك يعمل بالمزايا الأساسية. اختر باقة بالأسفل لفتح ميزات أكثر.</div></div></div>`);
						} else return [createVNode("div", { class: "d-flex align-center gap-3" }, [createVNode(VIcon, {
							icon: "mdi-account-details",
							size: "28",
							class: "text-slate-400"
						}), createVNode("div", null, [createVNode("div", { class: "font-weight-bold text-ink" }, "لا يوجد اشتراك فعّال"), createVNode("div", { class: "text-body-2 text-slate-600" }, "متجرك يعمل بالمزايا الأساسية. اختر باقة بالأسفل لفتح ميزات أكثر.")])])];
					}),
					_: 1
				}, _parent));
				_push(`</section><section><h2 class="text-subtitle-1 font-weight-bold text-ink mb-3">الباقات المتاحة</h2><div class="row gap-4"><!--[-->`);
				ssrRenderList(unref(packages), (pkg) => {
					_push(ssrRenderComponent(_component_BaseCard, {
						key: pkg.id,
						class: "col-12 col-md",
						style: {
							"height": "100%",
							"display": "flex",
							"flex-direction": "column"
						},
						"data-aos": "fade-up"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="pa-5 flex-grow-1 d-flex flex-column" style="${ssrRenderStyle({ "height": "100%" })}"${_scopeId}><div class="d-flex align-center justify-space-between mb-2"${_scopeId}><div class="text-h6 font-weight-bold text-ink"${_scopeId}>${ssrInterpolate(pkg.name)}</div>`);
								if (isCurrentPackage(pkg.id)) _push(ssrRenderComponent(_component_BaseBadge, {
									label: "باقتك",
									color: "primary",
									size: "small"
								}, null, _parent, _scopeId));
								else _push(`<!---->`);
								_push(`</div><div class="text-caption text-slate-500 mb-3" style="${ssrRenderStyle({ "min-height": "2.5em" })}"${_scopeId}>${ssrInterpolate(pkg.description)}</div><div class="d-flex align-baseline gap-1 mb-1"${_scopeId}><span class="text-h4 font-weight-bold text-primary"${_scopeId}>${ssrInterpolate(pkg.price)}</span><span class="text-body-2 text-slate-500"${_scopeId}>/ ${ssrInterpolate(pkg.duration_days)} يومًا</span></div><div class="text-caption text-slate-500 mb-3"${_scopeId}>${ssrInterpolate(pkg.price === 0 ? "مجانية" : `المسبوق بالدفع — عملة ${pkg.currency}`)}</div>`);
								_push(ssrRenderComponent(VDivider, { class: "my-2" }, null, _parent, _scopeId));
								_push(`<ul class="ga-2 my-3"${_scopeId}><!--[-->`);
								ssrRenderList(pkg.features, (feature) => {
									_push(`<li class="d-flex align-center ga-2 text-body-2"${_scopeId}>`);
									_push(ssrRenderComponent(VIcon, {
										icon: feature.enabled ? "mdi-check-circle" : "mdi-minus-circle-outline",
										size: "18",
										class: feature.enabled ? "text-success" : "text-slate-400"
									}, null, _parent, _scopeId));
									_push(`<span class="${ssrRenderClass(feature.enabled ? "text-ink" : "text-slate-400")}"${_scopeId}>${ssrInterpolate(feature.label)} `);
									if (feature.limit !== null && feature.enabled) _push(`<span class="text-caption"${_scopeId}>(حتى ${ssrInterpolate(feature.limit)})</span>`);
									else _push(`<!---->`);
									_push(`</span></li>`);
								});
								_push(`<!--]--></ul><div class="mt-auto"${_scopeId}>`);
								if (!isCurrentPackage(pkg.id)) _push(ssrRenderComponent(_component_BaseButton, {
									label: unref(activeSubscription) ? "الانتقال إلى هذه الباقة" : "اشترك الآن",
									color: unref(activeSubscription) ? "primary" : pkg.price === 0 ? "success" : "primary",
									loading: unref(busy),
									disabled: !unref(canChooseStore),
									onClick: ($event) => choosePackage(pkg.id)
								}, null, _parent, _scopeId));
								else _push(`<p class="text-caption text-slate-500 mb-0 text-center"${_scopeId}>أنت مشترك في هذه الباقة.</p>`);
								_push(`</div></div>`);
							} else return [createVNode("div", {
								class: "pa-5 flex-grow-1 d-flex flex-column",
								style: { "height": "100%" }
							}, [
								createVNode("div", { class: "d-flex align-center justify-space-between mb-2" }, [createVNode("div", { class: "text-h6 font-weight-bold text-ink" }, toDisplayString(pkg.name), 1), isCurrentPackage(pkg.id) ? (openBlock(), createBlock(_component_BaseBadge, {
									key: 0,
									label: "باقتك",
									color: "primary",
									size: "small"
								})) : createCommentVNode("", true)]),
								createVNode("div", {
									class: "text-caption text-slate-500 mb-3",
									style: { "min-height": "2.5em" }
								}, toDisplayString(pkg.description), 1),
								createVNode("div", { class: "d-flex align-baseline gap-1 mb-1" }, [createVNode("span", { class: "text-h4 font-weight-bold text-primary" }, toDisplayString(pkg.price), 1), createVNode("span", { class: "text-body-2 text-slate-500" }, "/ " + toDisplayString(pkg.duration_days) + " يومًا", 1)]),
								createVNode("div", { class: "text-caption text-slate-500 mb-3" }, toDisplayString(pkg.price === 0 ? "مجانية" : `المسبوق بالدفع — عملة ${pkg.currency}`), 1),
								createVNode(VDivider, { class: "my-2" }),
								createVNode("ul", { class: "ga-2 my-3" }, [(openBlock(true), createBlock(Fragment, null, renderList(pkg.features, (feature) => {
									return openBlock(), createBlock("li", {
										key: feature.key,
										class: "d-flex align-center ga-2 text-body-2"
									}, [createVNode(VIcon, {
										icon: feature.enabled ? "mdi-check-circle" : "mdi-minus-circle-outline",
										size: "18",
										class: feature.enabled ? "text-success" : "text-slate-400"
									}, null, 8, ["icon", "class"]), createVNode("span", { class: feature.enabled ? "text-ink" : "text-slate-400" }, [createTextVNode(toDisplayString(feature.label) + " ", 1), feature.limit !== null && feature.enabled ? (openBlock(), createBlock("span", {
										key: 0,
										class: "text-caption"
									}, "(حتى " + toDisplayString(feature.limit) + ")", 1)) : createCommentVNode("", true)], 2)]);
								}), 128))]),
								createVNode("div", { class: "mt-auto" }, [!isCurrentPackage(pkg.id) ? (openBlock(), createBlock(_component_BaseButton, {
									key: 0,
									label: unref(activeSubscription) ? "الانتقال إلى هذه الباقة" : "اشترك الآن",
									color: unref(activeSubscription) ? "primary" : pkg.price === 0 ? "success" : "primary",
									loading: unref(busy),
									disabled: !unref(canChooseStore),
									onClick: ($event) => choosePackage(pkg.id)
								}, null, 8, [
									"label",
									"color",
									"loading",
									"disabled",
									"onClick"
								])) : (openBlock(), createBlock("p", {
									key: 1,
									class: "text-caption text-slate-500 mb-0 text-center"
								}, "أنت مشترك في هذه الباقة."))])
							])];
						}),
						_: 2
					}, _parent));
				});
				_push(`<!--]--></div>`);
				if (!unref(packages).length) _push(`<p class="text-slate-600 mt-4">لا توجد باقات معروضة حاليًا.</p>`);
				else _push(`<!---->`);
				_push(`</section><section class="mt-8"><h2 class="text-subtitle-1 font-weight-bold text-ink mb-3">فواتير الاشتراك</h2>`);
				if (!unref(invoices).length) _push(ssrRenderComponent(_component_BaseCard, { class: "pa-5" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="text-slate-600"${_scopeId}>لا توجد فواتير اشتراك بعد.</div>`);
						else return [createVNode("div", { class: "text-slate-600" }, "لا توجد فواتير اشتراك بعد.")];
					}),
					_: 1
				}, _parent));
				else _push(`<!---->`);
				_push(`<!--[-->`);
				ssrRenderList(unref(invoices), (inv) => {
					_push(ssrRenderComponent(_component_BaseCard, {
						key: inv.id,
						class: "pa-4 mb-2"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="d-flex align-center justify-space-between flex-wrap gap-2"${_scopeId}><div${_scopeId}><div class="font-weight-bold text-ink" dir="ltr"${_scopeId}>${ssrInterpolate(inv.number)}</div><div class="text-caption text-slate-500"${_scopeId}>${ssrInterpolate(inv.description ?? "اشتراك باقة")} • ${ssrInterpolate(formatDate(inv.issued_at))}</div></div><div class="d-flex align-center gap-3"${_scopeId}><div class="font-weight-bold text-primary"${_scopeId}>${ssrInterpolate(inv.amount)}</div>`);
								_push(ssrRenderComponent(_component_BaseBadge, {
									label: inv.status === "paid" ? "مدفوع" : inv.status,
									color: inv.status === "paid" ? "success" : "warning",
									size: "small"
								}, null, _parent, _scopeId));
								_push(`</div></div>`);
							} else return [createVNode("div", { class: "d-flex align-center justify-space-between flex-wrap gap-2" }, [createVNode("div", null, [createVNode("div", {
								class: "font-weight-bold text-ink",
								dir: "ltr"
							}, toDisplayString(inv.number), 1), createVNode("div", { class: "text-caption text-slate-500" }, toDisplayString(inv.description ?? "اشتراك باقة") + " • " + toDisplayString(formatDate(inv.issued_at)), 1)]), createVNode("div", { class: "d-flex align-center gap-3" }, [createVNode("div", { class: "font-weight-bold text-primary" }, toDisplayString(inv.amount), 1), createVNode(_component_BaseBadge, {
								label: inv.status === "paid" ? "مدفوع" : inv.status,
								color: inv.status === "paid" ? "success" : "warning",
								size: "small"
							}, null, 8, ["label", "color"])])])];
						}),
						_: 2
					}, _parent));
				});
				_push(`<!--]--></section></div>`);
			}
			_push(ssrRenderComponent(_component_BaseDialog, {
				modelValue: unref(storeDialog),
				"onUpdate:modelValue": ($event) => isRef(storeDialog) ? storeDialog.value = $event : null,
				"max-width": "440",
				title: "اختر المتجر"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="pa-2 text-body-2 text-slate-600 mb-3"${_scopeId}>لديك أكثر من متجر — اختر المتجر المطلوب الاشتراك له.</div>`);
						_push(ssrRenderComponent(VList, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<!--[-->`);
									ssrRenderList(unref(storeOptions), (st) => {
										_push(ssrRenderComponent(VListItem, {
											key: st.id,
											title: st.name,
											onClick: ($event) => confirmForStore(st.id)
										}, null, _parent, _scopeId));
									});
									_push(`<!--]-->`);
								} else return [(openBlock(true), createBlock(Fragment, null, renderList(unref(storeOptions), (st) => {
									return openBlock(), createBlock(VListItem, {
										key: st.id,
										title: st.name,
										onClick: ($event) => confirmForStore(st.id)
									}, null, 8, ["title", "onClick"]);
								}), 128))];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode("div", { class: "pa-2 text-body-2 text-slate-600 mb-3" }, "لديك أكثر من متجر — اختر المتجر المطلوب الاشتراك له."), createVNode(VList, null, {
						default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(unref(storeOptions), (st) => {
							return openBlock(), createBlock(VListItem, {
								key: st.id,
								title: st.name,
								onClick: ($event) => confirmForStore(st.id)
							}, null, 8, ["title", "onClick"]);
						}), 128))]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/account/store/subscription.vue
var _sfc_setup = subscription_vue_vue_type_script_setup_true_lang_default.setup;
subscription_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/account/store/subscription.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var subscription_default = subscription_vue_vue_type_script_setup_true_lang_default;

export { subscription_default as default };
//# sourceMappingURL=subscription-hp-yNFdy.mjs.map
