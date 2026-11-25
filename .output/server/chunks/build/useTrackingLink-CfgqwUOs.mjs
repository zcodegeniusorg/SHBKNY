import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { V as VSpacer } from './VSpacer-BH1aQJW2.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { V as VCard, b as VCardTitle, a as VCardText, c as VCardActions } from './VCard-DcnrgeKe.mjs';
import { V as VDialog } from './VDialog-DKTNQXq5.mjs';
import { ref, defineComponent, watch, mergeProps, withCtx, createVNode, unref, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';

//#region app/components/feature/TrackingLinkDialog.vue?vue&type=script&setup=true&lang.ts
var TrackingLinkDialog_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "TrackingLinkDialog",
	__ssrInlineRender: true,
	props: {
		modelValue: {
			type: Boolean,
			default: false
		},
		url: { default: null }
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		/**
		* حوار نتيجة إنشاء رابط التتبع، مشترك بين قسم الفرص بالصفحة الرئيسية وصفحة الحملات.
		*
		* النسخ إلى الحافظة يحدث هنا لا عند الإنشاء، فينسخ مرتين بنفس النتيجة: تلقائياً
		* عند فتح الحوار، وبالزر اليدوي. وقد يمنع المتصفح النداء ( Permissions ) فنُبتلع
		* الأخطاء ويبقى الرابط ظاهرًا ليُنسخ يدويًا.
		*/
		const props = __props;
		const emit = __emit;
		const copied = ref(false);
		let copyTimer;
		watch(() => props.modelValue, (open) => {
			if (open) copy();
		});
		function update(value) {
			emit("update:modelValue", value);
		}
		async function copy() {
			if (!props.url) return;
			await (void 0).clipboard.writeText(props.url).catch(() => {});
			copied.value = true;
			if (copyTimer) clearTimeout(copyTimer);
			copyTimer = setTimeout(() => {
				copied.value = false;
			}, 2e3);
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(VDialog, mergeProps({
				"model-value": __props.modelValue,
				"max-width": "480",
				rounded: "xl",
				"onUpdate:modelValue": update
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(VCard, {
						rounded: "xl",
						elevation: "0",
						border: ""
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(VCardTitle, { class: "pa-5 pb-2 d-flex align-center ga-2" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(VIcon, {
												icon: "mdi-check-circle",
												color: "success",
												size: "24"
											}, null, _parent, _scopeId));
											_push(`<span data-v-93848709${_scopeId}>تم إنشاء رابط التتبع!</span>`);
										} else return [createVNode(VIcon, {
											icon: "mdi-check-circle",
											color: "success",
											size: "24"
										}), createVNode("span", null, "تم إنشاء رابط التتبع!")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(VCardText, { class: "pa-5 pt-2" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(`<p class="text-body-2 text-slate-500 mb-4" data-v-93848709${_scopeId}> انسخ الرابط وشاركه مع جمهورك. ستُسجَّل كل نقرة تلقائياً. </p><div class="link-box d-flex align-center ga-2 pa-3 rounded-lg" data-v-93848709${_scopeId}><code class="text-caption flex-grow-1 text-truncate" data-v-93848709${_scopeId}>${ssrInterpolate(__props.url)}</code>`);
											_push(ssrRenderComponent(VBtn, {
												icon: "",
												size: "small",
												variant: "tonal",
												color: "primary",
												title: "نسخ",
												onClick: copy
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(VIcon, { size: "18" }, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(`${ssrInterpolate(unref(copied) ? "mdi-check" : "mdi-content-copy")}`);
															else return [createTextVNode(toDisplayString(unref(copied) ? "mdi-check" : "mdi-content-copy"), 1)];
														}),
														_: 1
													}, _parent, _scopeId));
													else return [createVNode(VIcon, { size: "18" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(unref(copied) ? "mdi-check" : "mdi-content-copy"), 1)]),
														_: 1
													})];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(`</div>`);
										} else return [createVNode("p", { class: "text-body-2 text-slate-500 mb-4" }, " انسخ الرابط وشاركه مع جمهورك. ستُسجَّل كل نقرة تلقائياً. "), createVNode("div", { class: "link-box d-flex align-center ga-2 pa-3 rounded-lg" }, [createVNode("code", { class: "text-caption flex-grow-1 text-truncate" }, toDisplayString(__props.url), 1), createVNode(VBtn, {
											icon: "",
											size: "small",
											variant: "tonal",
											color: "primary",
											title: "نسخ",
											onClick: copy
										}, {
											default: withCtx(() => [createVNode(VIcon, { size: "18" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(unref(copied) ? "mdi-check" : "mdi-content-copy"), 1)]),
												_: 1
											})]),
											_: 1
										})])];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(VCardActions, { class: "pa-5 pt-0" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(VSpacer, null, null, _parent, _scopeId));
											_push(ssrRenderComponent(VBtn, {
												variant: "flat",
												color: "primary",
												onClick: ($event) => update(false)
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`تم`);
													else return [createTextVNode("تم")];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(VSpacer), createVNode(VBtn, {
											variant: "flat",
											color: "primary",
											onClick: ($event) => update(false)
										}, {
											default: withCtx(() => [createTextVNode("تم")]),
											_: 1
										}, 8, ["onClick"])];
									}),
									_: 1
								}, _parent, _scopeId));
							} else return [
								createVNode(VCardTitle, { class: "pa-5 pb-2 d-flex align-center ga-2" }, {
									default: withCtx(() => [createVNode(VIcon, {
										icon: "mdi-check-circle",
										color: "success",
										size: "24"
									}), createVNode("span", null, "تم إنشاء رابط التتبع!")]),
									_: 1
								}),
								createVNode(VCardText, { class: "pa-5 pt-2" }, {
									default: withCtx(() => [createVNode("p", { class: "text-body-2 text-slate-500 mb-4" }, " انسخ الرابط وشاركه مع جمهورك. ستُسجَّل كل نقرة تلقائياً. "), createVNode("div", { class: "link-box d-flex align-center ga-2 pa-3 rounded-lg" }, [createVNode("code", { class: "text-caption flex-grow-1 text-truncate" }, toDisplayString(__props.url), 1), createVNode(VBtn, {
										icon: "",
										size: "small",
										variant: "tonal",
										color: "primary",
										title: "نسخ",
										onClick: copy
									}, {
										default: withCtx(() => [createVNode(VIcon, { size: "18" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(unref(copied) ? "mdi-check" : "mdi-content-copy"), 1)]),
											_: 1
										})]),
										_: 1
									})])]),
									_: 1
								}),
								createVNode(VCardActions, { class: "pa-5 pt-0" }, {
									default: withCtx(() => [createVNode(VSpacer), createVNode(VBtn, {
										variant: "flat",
										color: "primary",
										onClick: ($event) => update(false)
									}, {
										default: withCtx(() => [createTextVNode("تم")]),
										_: 1
									}, 8, ["onClick"])]),
									_: 1
								})
							];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(VCard, {
						rounded: "xl",
						elevation: "0",
						border: ""
					}, {
						default: withCtx(() => [
							createVNode(VCardTitle, { class: "pa-5 pb-2 d-flex align-center ga-2" }, {
								default: withCtx(() => [createVNode(VIcon, {
									icon: "mdi-check-circle",
									color: "success",
									size: "24"
								}), createVNode("span", null, "تم إنشاء رابط التتبع!")]),
								_: 1
							}),
							createVNode(VCardText, { class: "pa-5 pt-2" }, {
								default: withCtx(() => [createVNode("p", { class: "text-body-2 text-slate-500 mb-4" }, " انسخ الرابط وشاركه مع جمهورك. ستُسجَّل كل نقرة تلقائياً. "), createVNode("div", { class: "link-box d-flex align-center ga-2 pa-3 rounded-lg" }, [createVNode("code", { class: "text-caption flex-grow-1 text-truncate" }, toDisplayString(__props.url), 1), createVNode(VBtn, {
									icon: "",
									size: "small",
									variant: "tonal",
									color: "primary",
									title: "نسخ",
									onClick: copy
								}, {
									default: withCtx(() => [createVNode(VIcon, { size: "18" }, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(copied) ? "mdi-check" : "mdi-content-copy"), 1)]),
										_: 1
									})]),
									_: 1
								})])]),
								_: 1
							}),
							createVNode(VCardActions, { class: "pa-5 pt-0" }, {
								default: withCtx(() => [createVNode(VSpacer), createVNode(VBtn, {
									variant: "flat",
									color: "primary",
									onClick: ($event) => update(false)
								}, {
									default: withCtx(() => [createTextVNode("تم")]),
									_: 1
								}, 8, ["onClick"])]),
								_: 1
							})
						]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/feature/TrackingLinkDialog.vue
var _sfc_setup = TrackingLinkDialog_vue_vue_type_script_setup_true_lang_default.setup;
TrackingLinkDialog_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/feature/TrackingLinkDialog.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var TrackingLinkDialog_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(TrackingLinkDialog_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-93848709"]]), { __name: "TrackingLinkDialog" });
//#endregion
//#region app/composables/useTrackingLink.ts
/**
* إنشاء رابط التتبع لحملة واحدة.
*
* كان الـPOST وحوار النتيجة مكرّرَين في صفحة الحملات، وكان قسم الفرص بالصفحة
* الرئيسية يعتمد على `<a href>` كامل التحميل بدلًا من إنشاء الرابط. هذا المصدر
* الوحيد حتى لا يتغيّر سلوك الإنشاء في مكان دون الآخر.
*
* حالة كل نداء مستقلة (لا حالة مشتركة) لأن كل زر يفتح حواره الخاص.
*/
function useTrackingLink() {
	/** معرّف الحملة قيد الإنشاء الآن، لعرض اللودنغ على زرها وحده. */
	const pendingId = ref(null);
	const createdUrl = ref(null);
	const dialog = ref(false);
	const errorMessage = ref("");
	/**
	* ينشئ رابط التتبع ويحوّل `dialog` إلى `true` لعرضه.
	* يعيد الرابط عند النجاح و`null` عند الفشل (والرسالة في `errorMessage`).
	*/
	async function create(campaignId) {
		pendingId.value = campaignId;
		errorMessage.value = "";
		try {
			const url = (await api("/api/v1/account/influencer/tracking-links", {
				method: "POST",
				body: { campaign_id: campaignId }
			})).data?.url ?? null;
			if (!url) return null;
			createdUrl.value = url;
			dialog.value = true;
			return url;
		} catch (e) {
			errorMessage.value = mapFetchError(e).message;
			return null;
		} finally {
			pendingId.value = null;
		}
	}
	return {
		pendingId,
		createdUrl,
		dialog,
		errorMessage,
		create
	};
}

export { TrackingLinkDialog_default as T, useTrackingLink as u };
//# sourceMappingURL=useTrackingLink-CfgqwUOs.mjs.map
