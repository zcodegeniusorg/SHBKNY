import { g as genericComponent, x as provideTheme, S as useRtl, z as provideDefaults, f as useRender, j as convertToUnit, p as propsFactory, m as makeThemeProps, k as makeComponentProps, a8 as pick, I as IconValue } from '../virtual/entry.mjs';
import { a as useRounded, m as makeRoundedProps } from './intersect-CAzPcS77.mjs';
import { a as useElevation, V as VDefaultsProvider, l as makeElevationProps } from './ripple-CvOu6p4v.mjs';
import { m as makeTagProps, u as useSize, c as useBackgroundColor, b as makeSizeProps } from './tag-1e3wh9iN.mjs';
import { u as useDimension, V as VIcon, m as makeDimensionProps } from './dimensions-BH5nq_OX.mjs';
import { _ as _plugin_vue_export_helper_default } from './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import { u as useDensity, m as makeDensityProps } from './density-DwNrJ-q5.mjs';
import { a as BaseBadge_default } from './BaseErrorState-JZSLSdsi.mjs';
import { o as orderStatusColor, b as orderStatusLabel, f as formatOrderDate } from './orders-CdgmGvr8.mjs';
import { defineComponent, mergeProps, withCtx, unref, createVNode, toDisplayString, openBlock, createBlock, Fragment, createCommentVNode, renderList, toRef, computed, normalizeStyle, normalizeClass, shallowRef, ref, watch, createElementVNode, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';

//#region node_modules/vuetify/lib/components/VTimeline/VTimelineDivider.js
var makeVTimelineDividerProps = propsFactory({
	dotColor: String,
	fillDot: Boolean,
	hideDot: Boolean,
	icon: IconValue,
	iconColor: String,
	lineColor: String,
	...makeComponentProps(),
	...makeRoundedProps(),
	...makeSizeProps(),
	...makeElevationProps()
}, "VTimelineDivider");
var VTimelineDivider = genericComponent()({
	name: "VTimelineDivider",
	props: makeVTimelineDividerProps(),
	setup(props, { slots }) {
		const { sizeClasses, sizeStyles } = useSize(props, "v-timeline-divider__dot");
		const { backgroundColorStyles, backgroundColorClasses } = useBackgroundColor(() => props.dotColor);
		const { roundedClasses, roundedStyles } = useRounded(props, "v-timeline-divider__dot");
		const { elevationClasses } = useElevation(props);
		const { backgroundColorClasses: lineColorClasses, backgroundColorStyles: lineColorStyles } = useBackgroundColor(() => props.lineColor);
		useRender(() => createElementVNode("div", {
			"class": normalizeClass([
				"v-timeline-divider",
				{ "v-timeline-divider--fill-dot": props.fillDot },
				props.class
			]),
			"style": normalizeStyle(props.style)
		}, [
			createElementVNode("div", {
				"class": normalizeClass(["v-timeline-divider__before", lineColorClasses.value]),
				"style": normalizeStyle(lineColorStyles.value)
			}, null),
			!props.hideDot && createElementVNode("div", {
				"key": "dot",
				"class": normalizeClass([
					"v-timeline-divider__dot",
					elevationClasses.value,
					roundedClasses.value,
					sizeClasses.value
				]),
				"style": normalizeStyle([sizeStyles.value, roundedStyles.value])
			}, [createElementVNode("div", {
				"class": normalizeClass([
					"v-timeline-divider__inner-dot",
					backgroundColorClasses.value,
					roundedClasses.value
				]),
				"style": normalizeStyle([backgroundColorStyles.value, roundedStyles.value])
			}, [!slots.default ? createVNode(VIcon, {
				"key": "icon",
				"color": props.iconColor,
				"icon": props.icon,
				"size": props.size
			}, null) : createVNode(VDefaultsProvider, {
				"key": "icon-defaults",
				"disabled": !props.icon,
				"defaults": { VIcon: {
					color: props.iconColor,
					icon: props.icon,
					size: props.size
				} }
			}, slots.default)])]),
			createElementVNode("div", {
				"class": normalizeClass(["v-timeline-divider__after", lineColorClasses.value]),
				"style": normalizeStyle(lineColorStyles.value)
			}, null)
		]));
		return {};
	}
});
//#endregion
//#region node_modules/vuetify/lib/components/VTimeline/VTimelineItem.js
var makeVTimelineItemProps = propsFactory({
	density: String,
	dotColor: String,
	fillDot: Boolean,
	hideDot: Boolean,
	hideOpposite: {
		type: Boolean,
		default: void 0
	},
	icon: IconValue,
	iconColor: String,
	lineInset: [Number, String],
	side: {
		type: String,
		validator: (v) => v == null || ["start", "end"].includes(v)
	},
	...makeComponentProps(),
	...makeDimensionProps(),
	...makeElevationProps(),
	...makeRoundedProps(),
	...makeSizeProps(),
	...makeTagProps()
}, "VTimelineItem");
var VTimelineItem = genericComponent()({
	name: "VTimelineItem",
	props: makeVTimelineItemProps(),
	setup(props, { slots }) {
		const { dimensionStyles } = useDimension(props);
		const dotSize = shallowRef(0);
		const dotRef = ref();
		watch(dotRef, (newValue) => {
			if (!newValue) return;
			dotSize.value = newValue.$el.querySelector(".v-timeline-divider__dot")?.getBoundingClientRect().width ?? 0;
		}, { flush: "post" });
		useRender(() => createElementVNode("div", {
			"class": normalizeClass([
				"v-timeline-item",
				{
					"v-timeline-item--fill-dot": props.fillDot,
					"v-timeline-item--side-start": props.side === "start",
					"v-timeline-item--side-end": props.side === "end"
				},
				props.class
			]),
			"style": normalizeStyle([{
				"--v-timeline-dot-size": convertToUnit(dotSize.value),
				"--v-timeline-line-inset": props.lineInset ? `calc(var(--v-timeline-dot-size) / 2 + ${convertToUnit(props.lineInset)})` : convertToUnit(0)
			}, props.style])
		}, [
			createElementVNode("div", {
				"class": "v-timeline-item__body",
				"style": normalizeStyle(dimensionStyles.value)
			}, [slots.default?.()]),
			createVNode(VTimelineDivider, {
				"ref": dotRef,
				"hideDot": props.hideDot,
				"icon": props.icon,
				"iconColor": props.iconColor,
				"size": props.size,
				"elevation": props.elevation,
				"dotColor": props.dotColor,
				"fillDot": props.fillDot,
				"rounded": props.rounded
			}, { default: slots.icon }),
			props.density !== "compact" && createElementVNode("div", { "class": "v-timeline-item__opposite" }, [!props.hideOpposite && slots.opposite?.()])
		]));
		return {};
	}
});
//#endregion
//#region node_modules/vuetify/lib/components/VTimeline/VTimeline.js
var makeVTimelineProps = propsFactory({
	align: {
		type: String,
		default: "center",
		validator: (v) => ["center", "start"].includes(v)
	},
	direction: {
		type: String,
		default: "vertical",
		validator: (v) => ["vertical", "horizontal"].includes(v)
	},
	justify: {
		type: String,
		default: "auto",
		validator: (v) => ["auto", "center"].includes(v)
	},
	side: {
		type: String,
		validator: (v) => v == null || ["start", "end"].includes(v)
	},
	lineThickness: {
		type: [String, Number],
		default: 2
	},
	lineColor: String,
	truncateLine: {
		type: String,
		validator: (v) => [
			"start",
			"end",
			"both"
		].includes(v)
	},
	...pick(makeVTimelineItemProps({ lineInset: 0 }), [
		"dotColor",
		"fillDot",
		"hideOpposite",
		"iconColor",
		"lineInset",
		"size"
	]),
	...makeComponentProps(),
	...makeDensityProps(),
	...makeTagProps(),
	...makeThemeProps()
}, "VTimeline");
var VTimeline = genericComponent()({
	name: "VTimeline",
	props: makeVTimelineProps(),
	setup(props, { slots }) {
		const { themeClasses } = provideTheme(props);
		const { densityClasses } = useDensity(props);
		const { rtlClasses } = useRtl();
		provideDefaults({
			VTimelineDivider: { lineColor: toRef(() => props.lineColor) },
			VTimelineItem: {
				density: toRef(() => props.density),
				dotColor: toRef(() => props.dotColor),
				fillDot: toRef(() => props.fillDot),
				hideOpposite: toRef(() => props.hideOpposite),
				iconColor: toRef(() => props.iconColor),
				lineColor: toRef(() => props.lineColor),
				lineInset: toRef(() => props.lineInset),
				size: toRef(() => props.size)
			}
		});
		const sideClasses = computed(() => {
			const side = props.side ? props.side : props.density !== "default" ? "end" : null;
			return side && `v-timeline--side-${side}`;
		});
		const truncateClasses = computed(() => {
			const classes = ["v-timeline--truncate-line-start", "v-timeline--truncate-line-end"];
			switch (props.truncateLine) {
				case "both": return classes;
				case "start": return classes[0];
				case "end": return classes[1];
				default: return null;
			}
		});
		useRender(() => createVNode(props.tag, {
			"class": normalizeClass([
				"v-timeline",
				`v-timeline--${props.direction}`,
				`v-timeline--align-${props.align}`,
				`v-timeline--justify-${props.justify}`,
				truncateClasses.value,
				{ "v-timeline--inset-line": !!props.lineInset },
				themeClasses.value,
				densityClasses.value,
				sideClasses.value,
				rtlClasses.value,
				props.class
			]),
			"style": normalizeStyle([{ "--v-timeline-line-thickness": convertToUnit(props.lineThickness) }, props.style])
		}, slots));
		return {};
	}
});
//#endregion
//#region app/components/feature/OrderStatusTimeline.vue?vue&type=script&setup=true&lang.ts
var OrderStatusTimeline_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "OrderStatusTimeline",
	__ssrInlineRender: true,
	props: {
		entries: {},
		storeNames: { default: void 0 }
	},
	setup(__props) {
		const props = __props;
		const ACTOR_LABELS = {
			customer: "العميل",
			merchant: "التاجر",
			admin: "الإدارة",
			system: "النظام"
		};
		function actorLabel(actor) {
			return ACTOR_LABELS[actor] ?? actor;
		}
		function storeName(entry) {
			if (entry.sub_order_id === null || !props.storeNames) return null;
			return props.storeNames[entry.sub_order_id] ?? null;
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BaseBadge = BaseBadge_default;
			if (__props.entries.length > 0) _push(ssrRenderComponent(VTimeline, mergeProps({
				density: "compact",
				side: "end",
				align: "start",
				"truncate-line": "both",
				class: "order-status-timeline",
				"data-testid": "order-status-timeline"
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<!--[-->`);
						ssrRenderList(__props.entries, (entry) => {
							_push(ssrRenderComponent(VTimelineItem, {
								key: entry.id,
								"dot-color": unref(orderStatusColor)(entry.to_status),
								size: "x-small",
								class: "order-status-timeline__item"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<div class="d-flex flex-wrap align-center ga-2" data-v-8ea29921${_scopeId}>`);
										_push(ssrRenderComponent(_component_BaseBadge, {
											label: unref(orderStatusLabel)(entry.to_status),
											color: unref(orderStatusColor)(entry.to_status),
											size: "small"
										}, null, _parent, _scopeId));
										_push(`<span class="text-caption text-slate-500" data-v-8ea29921${_scopeId}>${ssrInterpolate(unref(formatOrderDate)(entry.created_at))}</span></div><div class="text-caption text-slate-600 mt-1" data-v-8ea29921${_scopeId}><span class="order-status-timeline__actor" data-v-8ea29921${_scopeId}>${ssrInterpolate(actorLabel(entry.actor))}</span>`);
										if (storeName(entry)) _push(`<!--[--><span class="mx-1" aria-hidden="true" data-v-8ea29921${_scopeId}>•</span><span class="order-status-timeline__store" data-v-8ea29921${_scopeId}>${ssrInterpolate(storeName(entry))}</span><!--]-->`);
										else _push(`<!---->`);
										_push(`</div>`);
										if (entry.note) _push(`<p class="order-status-timeline__note text-caption text-slate-600 mt-2 mb-0" data-v-8ea29921${_scopeId}>${ssrInterpolate(entry.note)}</p>`);
										else _push(`<!---->`);
									} else return [
										createVNode("div", { class: "d-flex flex-wrap align-center ga-2" }, [createVNode(_component_BaseBadge, {
											label: unref(orderStatusLabel)(entry.to_status),
											color: unref(orderStatusColor)(entry.to_status),
											size: "small"
										}, null, 8, ["label", "color"]), createVNode("span", { class: "text-caption text-slate-500" }, toDisplayString(unref(formatOrderDate)(entry.created_at)), 1)]),
										createVNode("div", { class: "text-caption text-slate-600 mt-1" }, [createVNode("span", { class: "order-status-timeline__actor" }, toDisplayString(actorLabel(entry.actor)), 1), storeName(entry) ? (openBlock(), createBlock(Fragment, { key: 0 }, [createVNode("span", {
											class: "mx-1",
											"aria-hidden": "true"
										}, "•"), createVNode("span", { class: "order-status-timeline__store" }, toDisplayString(storeName(entry)), 1)], 64)) : createCommentVNode("", true)]),
										entry.note ? (openBlock(), createBlock("p", {
											key: 0,
											class: "order-status-timeline__note text-caption text-slate-600 mt-2 mb-0"
										}, toDisplayString(entry.note), 1)) : createCommentVNode("", true)
									];
								}),
								_: 2
							}, _parent, _scopeId));
						});
						_push(`<!--]-->`);
					} else return [(openBlock(true), createBlock(Fragment, null, renderList(__props.entries, (entry) => {
						return openBlock(), createBlock(VTimelineItem, {
							key: entry.id,
							"dot-color": unref(orderStatusColor)(entry.to_status),
							size: "x-small",
							class: "order-status-timeline__item"
						}, {
							default: withCtx(() => [
								createVNode("div", { class: "d-flex flex-wrap align-center ga-2" }, [createVNode(_component_BaseBadge, {
									label: unref(orderStatusLabel)(entry.to_status),
									color: unref(orderStatusColor)(entry.to_status),
									size: "small"
								}, null, 8, ["label", "color"]), createVNode("span", { class: "text-caption text-slate-500" }, toDisplayString(unref(formatOrderDate)(entry.created_at)), 1)]),
								createVNode("div", { class: "text-caption text-slate-600 mt-1" }, [createVNode("span", { class: "order-status-timeline__actor" }, toDisplayString(actorLabel(entry.actor)), 1), storeName(entry) ? (openBlock(), createBlock(Fragment, { key: 0 }, [createVNode("span", {
									class: "mx-1",
									"aria-hidden": "true"
								}, "•"), createVNode("span", { class: "order-status-timeline__store" }, toDisplayString(storeName(entry)), 1)], 64)) : createCommentVNode("", true)]),
								entry.note ? (openBlock(), createBlock("p", {
									key: 0,
									class: "order-status-timeline__note text-caption text-slate-600 mt-2 mb-0"
								}, toDisplayString(entry.note), 1)) : createCommentVNode("", true)
							]),
							_: 2
						}, 1032, ["dot-color"]);
					}), 128))];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
		};
	}
});
//#endregion
//#region app/components/feature/OrderStatusTimeline.vue
var _sfc_setup = OrderStatusTimeline_vue_vue_type_script_setup_true_lang_default.setup;
OrderStatusTimeline_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/feature/OrderStatusTimeline.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var OrderStatusTimeline_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(OrderStatusTimeline_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-8ea29921"]]), { __name: "OrderStatusTimeline" });

export { OrderStatusTimeline_default as O };
//# sourceMappingURL=OrderStatusTimeline-7wO6XaFX.mjs.map
