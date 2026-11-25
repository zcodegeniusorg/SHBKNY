import { o as getCurrentInstanceName, g as genericComponent, K as useProxiedModel, S as useRtl, x as provideTheme, j as convertToUnit, U as clamp, H as isObject, V as useToggleScope, f as useRender, z as provideDefaults, i as isString, W as isNullOrUndefined, X as hasEvent, G as getCurrentInstance$1, p as propsFactory, m as makeThemeProps, k as makeComponentProps, Y as isPrimitive, y as isBoolean, Z as Box, _ as getTargetBox, $ as isUndefined, t as isNumber, a0 as isNull, M as wrapInArray, a1 as findChildrenWithProvide, a2 as consoleWarn, a3 as useResizeObserver } from '../virtual/entry.mjs';
import { u as useLocation, a as useRounded, m as makeRoundedProps, b as makeLocationProps } from './intersect-CAzPcS77.mjs';
import { d as useColor, a as useTextColor, c as useBackgroundColor, m as makeTagProps } from './tag-1e3wh9iN.mjs';
import { u as useIntersectionObserver, a as useReveal, m as makeRevealProps } from './reveal-CFjm-CMq.mjs';
import { toRef, toValue, createElementVNode, Fragment, normalizeClass, ref, computed, shallowRef, watchEffect, createVNode, normalizeStyle, Transition, toRefs, isRef, resolveDynamicComponent, reactive, useId, provide, inject, watch, unref } from 'vue';

//#region node_modules/vuetify/lib/util/deepEqual.js
function updateRecursionCache(a, b, cache, result) {
	if (!cache || isPrimitive(a) || isPrimitive(b)) return;
	const visitedObject = cache.get(a);
	if (visitedObject) visitedObject.set(b, result);
	else {
		const newCacheItem = /* @__PURE__ */ new WeakMap();
		newCacheItem.set(b, result);
		cache.set(a, newCacheItem);
	}
}
function findCachedComparison(a, b, cache) {
	if (!cache || isPrimitive(a) || isPrimitive(b)) return null;
	const r1 = cache.get(a)?.get(b);
	if (isBoolean(r1)) return r1;
	const r2 = cache.get(b)?.get(a);
	if (isBoolean(r2)) return r2;
	return null;
}
function deepEqual(a, b, recursionCache = /* @__PURE__ */ new WeakMap()) {
	if (a === b) return true;
	if (a instanceof Date && b instanceof Date && a.getTime() !== b.getTime()) return false;
	if (a !== Object(a) || b !== Object(b)) return false;
	const props = Object.keys(a);
	if (props.length !== Object.keys(b).length) return false;
	const cachedComparisonResult = findCachedComparison(a, b, recursionCache);
	if (cachedComparisonResult) return cachedComparisonResult;
	updateRecursionCache(a, b, recursionCache, true);
	return props.every((p) => deepEqual(a[p], b[p], recursionCache));
}
//#endregion
//#region node_modules/vuetify/lib/components/VDefaultsProvider/VDefaultsProvider.js
var makeVDefaultsProviderProps = propsFactory({
	defaults: Object,
	disabled: Boolean,
	reset: [Number, String],
	root: [Boolean, String],
	scoped: Boolean
}, "VDefaultsProvider");
var VDefaultsProvider = genericComponent(false)({
	name: "VDefaultsProvider",
	props: makeVDefaultsProviderProps(),
	setup(props, { slots }) {
		const { defaults, disabled, reset, root, scoped } = toRefs(props);
		provideDefaults(defaults, {
			reset,
			root,
			scoped,
			disabled
		});
		return () => slots.default?.();
	}
});
//#endregion
//#region node_modules/vuetify/lib/components/VProgressLinear/chunks.js
var makeChunksProps = propsFactory({
	chunkCount: {
		type: [Number, String],
		default: null
	},
	chunkWidth: {
		type: [Number, String],
		default: null
	},
	chunkGap: {
		type: [Number, String],
		default: 4
	},
	variant: {
		type: String,
		default: void 0,
		validator: (v) => ["split"].includes(v)
	}
}, "chunks");
function useChunks(props, containerWidth, value, bufferValue, reversed) {
	const isSplit = toRef(() => props.variant === "split");
	const chunkCount = toRef(() => isSplit.value ? 2 : Number(props.chunkCount) || 0);
	const hasChunks = toRef(() => !isSplit.value && (!!chunkCount.value || !!props.chunkWidth));
	const chunkWidth = computed(() => {
		const containerSize = toValue(containerWidth);
		if (!containerSize) return 0;
		if (chunkCount.value) return (containerSize - Number(props.chunkGap) * (chunkCount.value - 1)) / chunkCount.value;
		return Number(props.chunkWidth);
	});
	const chunkGap = toRef(() => Number(props.chunkGap));
	const chunksMaskStyles = computed(() => {
		if (!hasChunks.value) return {};
		const chunkGapPx = convertToUnit(chunkGap.value);
		const chunkWidthPx = convertToUnit(chunkWidth.value);
		return {
			maskRepeat: "repeat-x",
			maskImage: `linear-gradient(90deg, #000, #000 ${chunkWidthPx}, transparent ${chunkWidthPx}, transparent)`,
			maskSize: `calc(${chunkWidthPx} + ${chunkGapPx}) 100%`
		};
	});
	const splitStyles = computed(() => {
		if (!isSplit.value) return void 0;
		const halfGap = convertToUnit(chunkGap.value / 2);
		const position = toValue(reversed) ? "right" : "left";
		const val = toValue(value);
		if (val <= 0 || val >= 100) return void 0;
		const buffer = toValue(bufferValue);
		const split = convertToUnit(val, "%");
		const hasBuffer = buffer > val && buffer < 100;
		const bufferSplit = convertToUnit(buffer, "%");
		return {
			bar: { width: `calc(${split} - ${halfGap})` },
			buffer: hasBuffer ? {
				[position]: `calc(${split} + ${halfGap})`,
				width: `calc(${bufferSplit} - ${split} - ${convertToUnit(chunkGap.value)})`
			} : void 0,
			background: {
				[position]: `calc(${hasBuffer ? bufferSplit : split} + ${halfGap})`,
				width: `calc(100% - ${hasBuffer ? bufferSplit : split} - ${halfGap})`
			}
		};
	});
	function snapValueToChunk(val) {
		if (isSplit.value) return val;
		const containerSize = toValue(containerWidth);
		if (!containerSize) return val;
		const gapRelativeSize = 100 * chunkGap.value / containerSize;
		const chunkRelativeSize = 100 * (chunkWidth.value + chunkGap.value) / containerSize;
		const filledChunks = Math.floor((val + gapRelativeSize) / chunkRelativeSize + 1e-9);
		return clamp(filledChunks * chunkRelativeSize - gapRelativeSize / 2, 0, 100);
	}
	return {
		hasChunks: toRef(() => hasChunks.value || isSplit.value),
		isSplit,
		chunkCount,
		chunksMaskStyles,
		splitStyles,
		snapValueToChunk
	};
}
//#endregion
//#region node_modules/vuetify/lib/components/VProgressLinear/VProgressLinear.js
var makeVProgressLinearProps = propsFactory({
	absolute: Boolean,
	active: {
		type: Boolean,
		default: true
	},
	bgColor: String,
	bgOpacity: [Number, String],
	bufferValue: {
		type: [Number, String],
		default: 0
	},
	bufferColor: String,
	bufferOpacity: [Number, String],
	clickable: Boolean,
	color: String,
	height: {
		type: [Number, String],
		default: 4
	},
	indeterminate: Boolean,
	max: {
		type: [Number, String],
		default: 100
	},
	modelValue: {
		type: [Number, String],
		default: 0
	},
	opacity: [Number, String],
	reverse: Boolean,
	stream: Boolean,
	striped: Boolean,
	roundedBar: Boolean,
	transition: {
		type: [Boolean, Object],
		default: void 0
	},
	...makeChunksProps(),
	...makeComponentProps(),
	...makeLocationProps({ location: "top" }),
	...makeRevealProps(),
	...makeRoundedProps(),
	...makeTagProps(),
	...makeThemeProps()
}, "VProgressLinear");
var VProgressLinear = genericComponent()({
	name: "VProgressLinear",
	props: makeVProgressLinearProps(),
	emits: { "update:modelValue": (value) => true },
	setup(props, { slots }) {
		const root = ref();
		const progress = useProxiedModel(props, "modelValue");
		const { isRtl, rtlClasses } = useRtl();
		const { themeClasses } = provideTheme(props);
		const { locationStyles } = useLocation(props);
		const { textColorClasses, textColorStyles } = useTextColor(() => props.color);
		const { backgroundColorClasses, backgroundColorStyles } = useBackgroundColor(() => props.bgColor || props.color);
		const { backgroundColorClasses: bufferColorClasses, backgroundColorStyles: bufferColorStyles } = useBackgroundColor(() => props.bufferColor || props.bgColor || props.color);
		const { backgroundColorClasses: barColorClasses, backgroundColorStyles: barColorStyles } = useBackgroundColor(() => props.color);
		const { roundedClasses, roundedStyles } = useRounded(props);
		const { intersectionRef, isIntersecting } = useIntersectionObserver();
		const { state: revealState, duration: revealDuration } = useReveal(props);
		const max = computed(() => parseFloat(props.max));
		const height = computed(() => convertToUnit(props.height));
		const normalizedBuffer = computed(() => clamp(parseFloat(props.bufferValue) / max.value * 100, 0, 100));
		const normalizedValue = computed(() => revealState.value === "initial" ? 0 : clamp(parseFloat(progress.value) / max.value * 100, 0, 100));
		const isReversed = computed(() => isRtl.value !== props.reverse);
		const transitionDuration = computed(() => props.transition === false ? void 0 : convertToUnit(isObject(props.transition) ? props.transition.duration : void 0, "ms"));
		const transitionName = computed(() => props.indeterminate ? "fade-transition" : "slide-x-transition");
		const containerWidth = shallowRef(0);
		const { hasChunks, splitStyles, chunksMaskStyles, snapValueToChunk } = useChunks(props, containerWidth, normalizedValue, normalizedBuffer, isReversed);
		useToggleScope(hasChunks, () => {
			const { resizeRef } = useResizeObserver();
			watchEffect(() => resizeRef.value = root.value);
		});
		const bufferWidth = computed(() => {
			return hasChunks.value ? snapValueToChunk(normalizedBuffer.value) : normalizedBuffer.value;
		});
		const barWidth = computed(() => {
			return hasChunks.value ? snapValueToChunk(normalizedValue.value) : normalizedValue.value;
		});
		function handleClick(e) {
			if (!intersectionRef.value) return;
			const { left, right, width } = intersectionRef.value.getBoundingClientRect();
			const value = isReversed.value ? width - e.clientX + (right - width) : e.clientX - left;
			progress.value = Math.round(value / width * max.value);
		}
		watchEffect(() => {
			intersectionRef.value = root.value;
		});
		function renderBackgroundBar() {
			return createElementVNode("div", {
				"class": normalizeClass(["v-progress-linear__background", backgroundColorClasses.value]),
				"style": normalizeStyle([
					backgroundColorStyles.value,
					{
						opacity: props.bgOpacity != null ? parseFloat(props.bgOpacity) : void 0,
						width: props.stream ? 0 : void 0
					},
					props.indeterminate ? {} : splitStyles.value?.background
				])
			}, null);
		}
		useRender(() => createVNode(props.tag, {
			"ref": root,
			"class": normalizeClass([
				"v-progress-linear",
				{
					"v-progress-linear--absolute": props.absolute,
					"v-progress-linear--active": props.active && isIntersecting.value,
					"v-progress-linear--reverse": isReversed.value,
					"v-progress-linear--rounded": props.rounded,
					"v-progress-linear--rounded-bar": props.roundedBar,
					"v-progress-linear--striped": props.striped,
					"v-progress-linear--clickable": props.clickable,
					"v-progress-linear--no-transition": props.transition === false,
					"v-progress-linear--revealing": ["initial", "pending"].includes(revealState.value),
					"v-progress-linear--variant-split": props.variant === "split"
				},
				roundedClasses.value,
				themeClasses.value,
				rtlClasses.value,
				props.class
			]),
			"style": normalizeStyle([
				{
					bottom: props.location === "bottom" ? 0 : void 0,
					top: props.location === "top" ? 0 : void 0,
					height: props.active ? height.value : 0,
					"--v-progress-linear-height": height.value,
					"--v-progress-linear-transition-duration": transitionDuration.value,
					"--v-progress-reveal-duration": `${revealDuration.value}ms`,
					"--v-progress-chunk-gap": convertToUnit(props.chunkGap),
					...props.absolute ? locationStyles.value : {}
				},
				chunksMaskStyles.value,
				roundedStyles.value,
				props.style
			]),
			"role": "progressbar",
			"aria-hidden": props.active ? "false" : "true",
			"aria-valuemin": "0",
			"aria-valuemax": props.max,
			"aria-valuenow": props.indeterminate ? void 0 : Math.min(parseFloat(progress.value), max.value),
			"onClick": props.clickable && handleClick
		}, { default: () => [
			props.stream && createElementVNode("div", {
				"key": "stream",
				"class": normalizeClass(["v-progress-linear__stream", textColorClasses.value]),
				"style": {
					...textColorStyles.value,
					[isReversed.value ? "left" : "right"]: `calc(${height.value} * -1)`,
					borderTop: `calc(${height.value} / 2) dotted`,
					opacity: props.bufferOpacity != null ? parseFloat(props.bufferOpacity) : void 0,
					top: `calc(50% - ${height.value} / 4)`,
					width: convertToUnit(100 - normalizedBuffer.value, "%"),
					"--v-progress-linear-stream-to": `calc(${height.value} * ${isReversed.value ? 1 : -1})`
				}
			}, null),
			(props.variant !== "split" || !props.indeterminate) && renderBackgroundBar(),
			createElementVNode("div", {
				"class": normalizeClass(["v-progress-linear__buffer", bufferColorClasses.value]),
				"style": normalizeStyle([
					bufferColorStyles.value,
					{
						opacity: props.bufferOpacity != null ? parseFloat(props.bufferOpacity) : void 0,
						width: convertToUnit(bufferWidth.value, "%")
					},
					splitStyles.value?.buffer
				])
			}, null),
			createVNode(Transition, { "name": transitionName.value }, { default: () => [!props.indeterminate ? createElementVNode("div", {
				"class": normalizeClass(["v-progress-linear__determinate", barColorClasses.value]),
				"style": normalizeStyle([
					barColorStyles.value,
					{ width: convertToUnit(barWidth.value, "%") },
					splitStyles.value?.bar
				])
			}, null) : createElementVNode("div", { "class": "v-progress-linear__indeterminate" }, [props.variant === "split" && createElementVNode(Fragment, null, [
				renderBackgroundBar(),
				renderBackgroundBar(),
				renderBackgroundBar()
			]), ["long", "short"].map((bar) => createElementVNode("div", {
				"key": bar,
				"class": normalizeClass([
					"v-progress-linear__indeterminate",
					bar,
					barColorClasses.value
				]),
				"style": normalizeStyle(barColorStyles.value)
			}, null))])] }),
			slots.default && createElementVNode("div", { "class": "v-progress-linear__content" }, [slots.default({
				value: normalizedValue.value,
				buffer: normalizedBuffer.value
			})])
		] }));
		return {};
	}
});
//#endregion
//#region node_modules/vuetify/lib/composables/loader.js
var makeLoaderProps = propsFactory({ loading: [Boolean, String] }, "loader");
function useLoader(props, name = getCurrentInstanceName()) {
	return { loaderClasses: toRef(() => ({ [`${name}--loading`]: props.loading })) };
}
function LoaderSlot(props, { slots }) {
	return createElementVNode("div", { "class": normalizeClass(`${props.name}__loader`) }, [slots.default?.({
		color: props.color,
		isActive: props.active
	}) || createVNode(VProgressLinear, {
		"absolute": props.absolute,
		"active": props.active,
		"color": props.color,
		"height": "2",
		"indeterminate": true
	}, null)]);
}
//#endregion
//#region node_modules/vuetify/lib/composables/border.js
var makeBorderProps = propsFactory({ border: [
	Boolean,
	Number,
	String
] }, "border");
function useBorder(props, name = getCurrentInstanceName()) {
	return { borderClasses: computed(() => {
		const border = props.border;
		if (border === true || border === "") return `${name}--border`;
		else if (isString(border) || border === 0) return String(border).split(" ").map((v) => `border-${v}`);
		return [];
	}) };
}
//#endregion
//#region node_modules/vuetify/lib/composables/elevation.js
var makeElevationProps = propsFactory({
	elevation: {
		type: [Number, String],
		validator: (value) => parseInt(value) >= 0
	},
	hoverElevation: {
		type: [Number, String],
		validator: (value) => parseInt(value) >= 0
	}
}, "elevation");
function useElevation(props) {
	return { elevationClasses: toRef(() => {
		const elevation = isRef(props) ? props.value : props.elevation;
		const hoverElevation = isRef(props) ? null : props.hoverElevation;
		return [...isNullOrUndefined(elevation) ? [] : [`elevation-${parseInt(elevation)}`], ...isNullOrUndefined(hoverElevation) ? [] : [`hover-elevation-${parseInt(hoverElevation)}`]];
	}) };
}
//#endregion
//#region node_modules/vuetify/lib/composables/variant.js
var allowedVariants = [
	"elevated",
	"flat",
	"tonal",
	"outlined",
	"text",
	"plain"
];
function genOverlays(isClickable, name) {
	return createElementVNode(Fragment, null, [isClickable && createElementVNode("span", {
		"key": "overlay",
		"class": normalizeClass(`${name}__overlay`)
	}, null), createElementVNode("span", {
		"key": "underlay",
		"class": normalizeClass(`${name}__underlay`)
	}, null)]);
}
var makeVariantProps = propsFactory({
	color: String,
	variant: {
		type: String,
		default: "elevated",
		validator: (v) => allowedVariants.includes(v)
	}
}, "variant");
function useVariant(props, name = getCurrentInstanceName()) {
	const variantClasses = toRef(() => {
		const { variant } = toValue(props);
		return `${name}--variant-${variant}`;
	});
	const { colorClasses, colorStyles } = useColor(() => {
		const { variant, color } = toValue(props);
		return { [["elevated", "flat"].includes(variant) ? "background" : "text"]: color };
	});
	return {
		colorClasses,
		colorStyles,
		variantClasses
	};
}
//#endregion
//#region node_modules/vuetify/lib/composables/group.js
var makeGroupProps = propsFactory({
	modelValue: {
		type: null,
		default: void 0
	},
	multiple: Boolean,
	mandatory: [Boolean, String],
	max: Number,
	selectedClass: String,
	disabled: Boolean
}, "group");
var makeGroupItemProps = propsFactory({
	value: null,
	disabled: Boolean,
	selectedClass: String
}, "group-item");
function useGroupItem(props, injectKey, required = true) {
	const vm = getCurrentInstance$1("useGroupItem");
	if (!vm) throw new Error("[Vuetify] useGroupItem composable must be used inside a component setup function");
	const id = useId();
	provide(Symbol.for(`${injectKey.description}:id`), id);
	const group = inject(injectKey, null);
	if (!group) {
		if (!required) return group;
		throw new Error(`[Vuetify] Could not find useGroup injection with symbol ${injectKey.description}`);
	}
	const value = toRef(() => props.value);
	const disabled = computed(() => !!(group.disabled.value || props.disabled));
	function register() {
		group?.register({
			id,
			value,
			disabled
		}, vm);
	}
	function unregister() {
		group?.unregister(id);
	}
	register();
	const isSelected = computed(() => {
		return group.isSelected(id);
	});
	const isFirst = computed(() => {
		return group.items.value[0].id === id;
	});
	const isLast = computed(() => {
		return group.items.value[group.items.value.length - 1].id === id;
	});
	const selectedClass = computed(() => isSelected.value && [group.selectedClass.value, props.selectedClass]);
	watch(isSelected, (value) => {
		vm.emit("group:selected", { value });
	}, { flush: "sync" });
	return {
		id,
		isSelected,
		isFirst,
		isLast,
		toggle: () => group.select(id, !isSelected.value),
		select: (value) => group.select(id, value),
		selectedClass,
		value,
		disabled,
		group,
		register,
		unregister
	};
}
function useGroup(props, injectKey) {
	const items = reactive([]);
	const selected = useProxiedModel(props, "modelValue", [], (v) => {
		if (isUndefined(v)) return [];
		return getIds(items, isNull(v) ? [null] : wrapInArray(v));
	}, (v) => {
		const arr = getValues(items, v);
		return props.multiple ? arr : arr[0];
	});
	const groupVm = getCurrentInstance$1("useGroup");
	function register(item, vm) {
		const unwrapped = item;
		const key = Symbol.for(`${injectKey.description}:id`);
		const index = findChildrenWithProvide(key, groupVm?.vnode).indexOf(vm);
		if (isUndefined(unref(unwrapped.value))) {
			unwrapped.value = index;
			unwrapped.useIndexAsValue = true;
		}
		if (index > -1) items.splice(index, 0, unwrapped);
		else items.push(unwrapped);
	}
	function unregister(id) {
		forceMandatoryValue();
		const index = items.findIndex((item) => item.id === id);
		items.splice(index, 1);
	}
	function forceMandatoryValue() {
		const item = items.find((item) => !item.disabled);
		if (item && props.mandatory === "force" && !selected.value.length) selected.value = [item.id];
	}
	function select(id, value) {
		const item = items.find((item) => item.id === id);
		if (value && item?.disabled) return;
		if (props.multiple) {
			const internalValue = selected.value.slice();
			const index = internalValue.findIndex((v) => v === id);
			const isSelected = ~index;
			value = value ?? !isSelected;
			if (isSelected && props.mandatory && internalValue.length <= 1) return;
			if (!isSelected && isNumber(props.max) && internalValue.length + 1 > props.max) return;
			if (index < 0 && value) internalValue.push(id);
			else if (index >= 0 && !value) internalValue.splice(index, 1);
			selected.value = internalValue;
		} else {
			const isSelected = selected.value.includes(id);
			if (props.mandatory && isSelected) return;
			if (!isSelected && !value) return;
			selected.value = value ?? !isSelected ? [id] : [];
		}
	}
	function step(offset) {
		if (props.multiple) consoleWarn("This method is not supported when using \"multiple\" prop");
		if (!selected.value.length) {
			const item = items.find((item) => !item.disabled);
			item && (selected.value = [item.id]);
		} else {
			const currentId = selected.value[0];
			const currentIndex = items.findIndex((i) => i.id === currentId);
			let newIndex = (currentIndex + offset) % items.length;
			let newItem = items[newIndex];
			while (newItem.disabled && newIndex !== currentIndex) {
				newIndex = (newIndex + offset) % items.length;
				newItem = items[newIndex];
			}
			if (newItem.disabled) return;
			selected.value = [items[newIndex].id];
		}
	}
	const state = {
		register,
		unregister,
		selected,
		select,
		disabled: toRef(() => props.disabled),
		prev: () => step(items.length - 1),
		next: () => step(1),
		isSelected: (id) => selected.value.includes(id),
		selectedClass: toRef(() => props.selectedClass),
		items: toRef(() => items),
		getItemIndex: (value) => getItemIndex(items, value)
	};
	provide(injectKey, state);
	return state;
}
function getItemIndex(items, value) {
	const ids = getIds(items, [value]);
	if (!ids.length) return -1;
	return items.findIndex((item) => item.id === ids[0]);
}
function getIds(items, modelValue) {
	const ids = [];
	modelValue.forEach((value) => {
		const item = items.find((item) => deepEqual(value, item.value));
		const itemByIndex = items[value];
		if (!isUndefined(item?.value)) ids.push(item.id);
		else if (itemByIndex?.useIndexAsValue) ids.push(itemByIndex.id);
	});
	return ids;
}
function getValues(items, ids) {
	const values = [];
	ids.forEach((id) => {
		const itemIndex = items.findIndex((item) => item.id === id);
		if (~itemIndex) {
			const item = items[itemIndex];
			values.push(!isUndefined(item.value) ? item.value : itemIndex);
		}
	});
	return values;
}
//#endregion
//#region node_modules/vuetify/lib/composables/position.js
var positionValues = [
	"static",
	"relative",
	"fixed",
	"absolute",
	"sticky"
];
var makePositionProps = propsFactory({ position: {
	type: String,
	validator: /* istanbul ignore next */ (v) => positionValues.includes(v)
} }, "position");
function usePosition(props, name = getCurrentInstanceName()) {
	return { positionClasses: toRef(() => {
		return props.position ? `${name}--${props.position}` : void 0;
	}) };
}
//#endregion
//#region node_modules/vuetify/lib/composables/router.js
function useRoute() {
	const vm = getCurrentInstance$1("useRoute");
	return computed(() => vm?.proxy?.$route);
}
function useRouter() {
	return getCurrentInstance$1("useRouter")?.proxy?.$router;
}
function useLink(props, attrs) {
	const RouterLink = resolveDynamicComponent("RouterLink");
	const isLink = toRef(() => !!(props.href || props.to));
	const isClickable = computed(() => {
		return isLink?.value || hasEvent(attrs, "click") || hasEvent(props, "click");
	});
	if (isString(RouterLink) || !("useLink" in RouterLink)) {
		const href = toRef(() => props.href);
		return {
			isLink,
			isRouterLink: toRef(() => false),
			isClickable,
			href,
			linkProps: reactive({ href }),
			route: toRef(() => void 0),
			navigate: toRef(() => void 0)
		};
	}
	const routerLink = RouterLink.useLink({
		to: toRef(() => props.to || ""),
		replace: toRef(() => props.replace)
	});
	const link = computed(() => props.to ? routerLink : void 0);
	const route = useRoute();
	const isActive = computed(() => {
		if (!link.value) return false;
		if (route.value && route.value.matched.length === 0 && route.value.name == null) return link.value.isExactActive?.value ?? false;
		if (!props.exact) return link.value.isActive?.value ?? false;
		if (!route.value) return link.value.isExactActive?.value ?? false;
		return link.value.isExactActive?.value && deepEqual(link.value.route.value.query, route.value.query);
	});
	const href = computed(() => props.to ? link.value?.route.value.href : props.href);
	return {
		isLink,
		isRouterLink: toRef(() => !!props.to),
		isClickable,
		isActive,
		route: toRef(() => link.value?.route.value),
		navigate: toRef(() => link.value?.navigate),
		href,
		linkProps: reactive({
			href,
			"aria-current": toRef(() => isActive.value ? "page" : void 0),
			"aria-disabled": toRef(() => props.disabled && isLink.value ? "true" : void 0),
			tabindex: toRef(() => props.disabled && isLink.value ? "-1" : void 0)
		})
	};
}
var makeRouterProps = propsFactory({
	href: String,
	replace: Boolean,
	to: [String, Object],
	exact: Boolean
}, "router");
//#endregion
//#region node_modules/vuetify/lib/directives/ripple/index.js
var stopSymbol = Symbol("rippleStop");
var DELAY_RIPPLE = 80;
function transform(el, value) {
	el.style.transform = value;
	el.style.webkitTransform = value;
}
function isTouchEvent(e) {
	return e.constructor.name === "TouchEvent";
}
function isKeyboardEvent(e) {
	return e.constructor.name === "KeyboardEvent";
}
var calculate = (e, el, value = {}) => {
	let localX = 0;
	let localY = 0;
	if (!isKeyboardEvent(e)) {
		const offset = new Box(el);
		const target = isTouchEvent(e) ? e.touches[e.touches.length - 1] : e;
		const point = getTargetBox([target.clientX, target.clientY]);
		localX = point.x - offset.left;
		localY = point.y - offset.top;
	}
	let radius = 0;
	let scale = .3;
	if (el._ripple?.circle) {
		scale = .15;
		radius = el.clientWidth / 2;
		radius = value.center ? radius : radius + Math.sqrt((localX - radius) ** 2 + (localY - radius) ** 2) / 4;
	} else radius = Math.sqrt(el.clientWidth ** 2 + el.clientHeight ** 2) / 2;
	const centerX = `${(el.clientWidth - radius * 2) / 2}px`;
	const centerY = `${(el.clientHeight - radius * 2) / 2}px`;
	const x = value.center ? centerX : `${localX - radius}px`;
	const y = value.center ? centerY : `${localY - radius}px`;
	return {
		radius,
		scale,
		x,
		y,
		centerX,
		centerY
	};
};
var ripples = {
	show(e, el, value = {}) {
		if (!el?._ripple?.enabled) return;
		const container = (void 0).createElement("span");
		const animation = (void 0).createElement("span");
		container.appendChild(animation);
		container.className = "v-ripple__container";
		if (value.class) container.className += ` ${value.class}`;
		const { radius, scale, x, y, centerX, centerY } = calculate(e, el, value);
		const size = `${radius * 2}px`;
		animation.className = "v-ripple__animation";
		animation.style.width = size;
		animation.style.height = size;
		el.appendChild(container);
		const computed = (void 0).getComputedStyle(el);
		if (computed && computed.position === "static") {
			el.style.position = "relative";
			el.dataset.previousPosition = "static";
		}
		animation.classList.add("v-ripple__animation--enter");
		animation.classList.add("v-ripple__animation--visible");
		transform(animation, `translate(${x}, ${y}) scale3d(${scale},${scale},${scale})`);
		animation.dataset.activated = String(performance.now());
		requestAnimationFrame(() => {
			requestAnimationFrame(() => {
				animation.classList.remove("v-ripple__animation--enter");
				animation.classList.add("v-ripple__animation--in");
				transform(animation, `translate(${centerX}, ${centerY}) scale3d(1,1,1)`);
			});
		});
	},
	hide(el) {
		if (!el?._ripple?.enabled) return;
		const ripples = el.getElementsByClassName("v-ripple__animation");
		if (ripples.length === 0) return;
		const animation = Array.from(ripples).findLast((ripple) => !ripple.dataset.isHiding);
		if (!animation) return;
		else animation.dataset.isHiding = "true";
		const diff = performance.now() - Number(animation.dataset.activated);
		const delay = Math.max(250 - diff, 0);
		setTimeout(() => {
			animation.classList.remove("v-ripple__animation--in");
			animation.classList.add("v-ripple__animation--out");
			setTimeout(() => {
				if (el.getElementsByClassName("v-ripple__animation").length === 1 && el.dataset.previousPosition) {
					el.style.position = el.dataset.previousPosition;
					delete el.dataset.previousPosition;
				}
				if (animation.parentNode?.parentNode === el) el.removeChild(animation.parentNode);
			}, 300);
		}, delay);
	}
};
function isRippleEnabled(value) {
	return typeof value === "undefined" || !!value;
}
function rippleShow(e) {
	const value = {};
	const element = e.currentTarget;
	if (!element?._ripple || element._ripple.touched || e[stopSymbol]) return;
	e[stopSymbol] = true;
	if (isTouchEvent(e)) {
		element._ripple.touched = true;
		element._ripple.isTouch = true;
	} else if (element._ripple.isTouch) return;
	value.center = element._ripple.centered || isKeyboardEvent(e);
	if (element._ripple.class) value.class = element._ripple.class;
	if (isTouchEvent(e)) {
		if (element._ripple.showTimerCommit) return;
		element._ripple.showTimerCommit = () => {
			ripples.show(e, element, value);
		};
		element._ripple.showTimer = (void 0).setTimeout(() => {
			if (element?._ripple?.showTimerCommit) {
				element._ripple.showTimerCommit();
				element._ripple.showTimerCommit = null;
			}
		}, DELAY_RIPPLE);
	} else ripples.show(e, element, value);
}
function rippleStop(e) {
	e[stopSymbol] = true;
}
function rippleHide(e) {
	const element = e.currentTarget;
	if (!element?._ripple) return;
	(void 0).clearTimeout(element._ripple.showTimer);
	if (e.type === "touchend" && element._ripple.showTimerCommit) {
		element._ripple.showTimerCommit();
		element._ripple.showTimerCommit = null;
		element._ripple.showTimer = (void 0).setTimeout(() => {
			rippleHide(e);
		});
		return;
	}
	(void 0).setTimeout(() => {
		if (element._ripple) element._ripple.touched = false;
	});
	ripples.hide(element);
}
function rippleCancelShow(e) {
	const element = e.currentTarget;
	if (!element?._ripple) return;
	if (element._ripple.showTimerCommit) element._ripple.showTimerCommit = null;
	(void 0).clearTimeout(element._ripple.showTimer);
}
var keyboardRipple = false;
function keyboardRippleShow(e, keys) {
	if (!keyboardRipple && keys.includes(e.key)) {
		keyboardRipple = true;
		rippleShow(e);
	}
}
function keyboardRippleHide(e) {
	keyboardRipple = false;
	rippleHide(e);
}
function focusRippleHide(e) {
	if (keyboardRipple) {
		keyboardRipple = false;
		rippleHide(e);
	}
}
function updateRipple(el, binding, wasEnabled) {
	const { value, modifiers } = binding;
	const enabled = isRippleEnabled(value);
	if (!enabled) ripples.hide(el);
	el._ripple = el._ripple ?? {};
	el._ripple.enabled = enabled;
	el._ripple.centered = modifiers.center;
	el._ripple.circle = modifiers.circle;
	const bindingValue = isObject(value) ? value : {};
	if (bindingValue.class) el._ripple.class = bindingValue.class;
	const allowedKeys = bindingValue.keys ?? ["Enter", "Space"];
	el._ripple.keyDownHandler = (e) => keyboardRippleShow(e, allowedKeys);
	if (enabled && !wasEnabled) {
		if (modifiers.stop) {
			el.addEventListener("touchstart", rippleStop, { passive: true });
			el.addEventListener("mousedown", rippleStop);
			return;
		}
		el.addEventListener("touchstart", rippleShow, { passive: true });
		el.addEventListener("touchend", rippleHide, { passive: true });
		el.addEventListener("touchmove", rippleCancelShow, { passive: true });
		el.addEventListener("touchcancel", rippleHide);
		el.addEventListener("mousedown", rippleShow);
		el.addEventListener("mouseup", rippleHide);
		el.addEventListener("mouseleave", rippleHide);
		el.addEventListener("keydown", el._ripple.keyDownHandler);
		el.addEventListener("keyup", keyboardRippleHide);
		el.addEventListener("blur", focusRippleHide);
		el.addEventListener("dragstart", rippleHide, { passive: true });
	} else if (!enabled && wasEnabled) removeListeners(el);
}
function removeListeners(el) {
	el.removeEventListener("touchstart", rippleStop);
	el.removeEventListener("mousedown", rippleStop);
	el.removeEventListener("touchstart", rippleShow);
	el.removeEventListener("touchend", rippleHide);
	el.removeEventListener("touchmove", rippleCancelShow);
	el.removeEventListener("touchcancel", rippleHide);
	el.removeEventListener("mousedown", rippleShow);
	el.removeEventListener("mouseup", rippleHide);
	el.removeEventListener("mouseleave", rippleHide);
	if (el._ripple?.keyDownHandler) el.removeEventListener("keydown", el._ripple.keyDownHandler);
	el.removeEventListener("keyup", keyboardRippleHide);
	el.removeEventListener("blur", focusRippleHide);
	el.removeEventListener("dragstart", rippleHide);
}
function mounted(el, binding) {
	updateRipple(el, binding, false);
}
function unmounted(el) {
	removeListeners(el);
	delete el._ripple;
}
function updated(el, binding) {
	if (binding.value === binding.oldValue) return;
	updateRipple(el, binding, isRippleEnabled(binding.oldValue));
}
var Ripple = {
	mounted,
	unmounted,
	updated
};

export { LoaderSlot as L, Ripple as R, VDefaultsProvider as V, useElevation as a, useLoader as b, usePosition as c, useGroupItem as d, useLink as e, useVariant as f, genOverlays as g, makeRouterProps as h, makePositionProps as i, makeLoaderProps as j, makeGroupItemProps as k, makeElevationProps as l, makeVariantProps as m, makeBorderProps as n, makeGroupProps as o, useGroup as p, deepEqual as q, useRouter as r, VProgressLinear as s, useBorder as u };
//# sourceMappingURL=ripple-CvOu6p4v.mjs.map
