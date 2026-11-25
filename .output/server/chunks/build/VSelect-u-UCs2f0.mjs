import { g as genericComponent, E as useLocale, K as useProxiedModel, M as wrapInArray, a5 as isFunction, t as isNumber, O as injectNestedDefaults, f as useRender, af as camelizeProps, ag as ensureValidVNode, $ as isUndefined, ah as checkPrintable, aa as matchesSelector, R as getActiveElement, x as provideTheme, G as getCurrentInstance$1, V as useToggleScope, j as convertToUnit, ai as defineComponent$1, p as propsFactory, L as omit, H as isObject, aj as getPropertyFromItem, i as isString, ad as focusableChildren, m as makeThemeProps, k as makeComponentProps, ab as useDisplay, a3 as useResizeObserver, U as clamp, I as IconValue, W as isNullOrUndefined, y as isBoolean, ak as debounce, al as findMatchRanges, a0 as isNull, am as isArray } from '../virtual/entry.mjs';
import { u as useLocation, a as useRounded, c as makeTransitionProps, m as makeRoundedProps, b as makeLocationProps } from './intersect-CAzPcS77.mjs';
import { f as forwardRefs } from './forwardRefs-cpBbnYnl.mjs';
import { q as deepEqual, V as VDefaultsProvider, u as useBorder, a as useElevation, c as usePosition, i as makePositionProps, l as makeElevationProps, n as makeBorderProps } from './ripple-CvOu6p4v.mjs';
import { u as useItems, V as VList, a as VListItem, b as VListSubheader, m as makeItemsProps } from './VList-Cl9exoxr.mjs';
import { h as useForm, i as useInputIcon } from './autofocus-D_ZFaLKW.mjs';
import { V as VDivider } from './VDivider-BADHi5Jd.mjs';
import { c as useBackgroundColor, a as useTextColor, m as makeTagProps } from './tag-1e3wh9iN.mjs';
import { V as VIcon, u as useDimension, m as makeDimensionProps } from './dimensions-BH5nq_OX.mjs';
import { V as VDialogTransition } from './dialog-transition-DeHCs_RN.mjs';
import { V as VTextField, m as makeVTextFieldProps } from './VTextField-XB_xfb4H.mjs';
import { V as VAvatar } from './VAvatar-BATixjWT.mjs';
import { V as VMenu } from './VMenu-nzdOoZcP.mjs';
import { V as VChip } from './VChip-8qkSIbgE.mjs';
import { V as VCheckboxBtn } from './VCheckboxBtn-BqrsItZG.mjs';
import { ref, computed, shallowRef, toRef, watch, createVNode, mergeProps, createElementVNode, Fragment, createTextVNode, unref, watchEffect, toValue, useId, normalizeStyle, normalizeClass, onScopeDispose, nextTick } from 'vue';

//#region node_modules/@vuetify/v0/dist/globals-DVcr1oW0.mjs
/* v8 ignore next -- build-time constant, __DEV__ short-circuits in tests */
typeof process.env.VITE_LOGGER_ENABLED !== "undefined" && process.env.VITE_LOGGER_ENABLED === "true";
//#endregion
//#region node_modules/vuetify/lib/components/VSheet/VSheet.js
var makeVSheetProps = propsFactory({
	color: String,
	...makeBorderProps(),
	...makeComponentProps(),
	...makeDimensionProps(),
	...makeElevationProps(),
	...makeLocationProps(),
	...makePositionProps(),
	...makeRoundedProps(),
	...makeTagProps(),
	...makeThemeProps()
}, "VSheet");
var VSheet = genericComponent()({
	name: "VSheet",
	props: makeVSheetProps(),
	setup(props, { slots }) {
		const { themeClasses } = provideTheme(props);
		const { backgroundColorClasses, backgroundColorStyles } = useBackgroundColor(() => props.color);
		const { borderClasses } = useBorder(props);
		const { dimensionStyles } = useDimension(props);
		const { elevationClasses } = useElevation(props);
		const { locationStyles } = useLocation(props);
		const { positionClasses } = usePosition(props);
		const { roundedClasses, roundedStyles } = useRounded(props);
		useRender(() => createVNode(props.tag, {
			"class": normalizeClass([
				"v-sheet",
				themeClasses.value,
				backgroundColorClasses.value,
				borderClasses.value,
				elevationClasses.value,
				positionClasses.value,
				roundedClasses.value,
				props.class
			]),
			"style": normalizeStyle([
				backgroundColorStyles.value,
				dimensionStyles.value,
				locationStyles.value,
				roundedStyles.value,
				props.style
			])
		}, slots));
		return {};
	}
});
//#endregion
//#region node_modules/vuetify/lib/components/VVirtualScroll/VVirtualScrollItem.js
var makeVVirtualScrollItemProps = propsFactory({
	renderless: Boolean,
	...makeComponentProps()
}, "VVirtualScrollItem");
var VVirtualScrollItem = genericComponent()({
	name: "VVirtualScrollItem",
	inheritAttrs: false,
	props: makeVVirtualScrollItemProps(),
	emits: { "update:height": (height) => true },
	setup(props, { attrs, emit, slots }) {
		const { resizeRef, contentRect } = useResizeObserver(void 0, "border");
		watch(() => contentRect.value?.height, (height) => {
			if (height != null) emit("update:height", height);
		});
		useRender(() => props.renderless ? createElementVNode(Fragment, null, [slots.default?.({ itemRef: resizeRef })]) : createElementVNode("div", mergeProps({
			"ref": resizeRef,
			"class": ["v-virtual-scroll__item", props.class],
			"style": props.style
		}, attrs), [slots.default?.()]));
	}
});
//#endregion
//#region node_modules/vuetify/lib/composables/virtual.js
var UP = -1;
var DOWN = 1;
/** Determines how large each batch of items should be */
var BUFFER_PX = 100;
var makeVirtualProps = propsFactory({
	itemHeight: {
		type: [Number, String],
		default: null
	},
	itemKey: {
		type: [
			String,
			Array,
			Function
		],
		default: null
	},
	height: [Number, String]
}, "virtual");
function useVirtual(props, items) {
	const display = useDisplay();
	const itemHeight = shallowRef(0);
	watchEffect(() => {
		itemHeight.value = parseFloat(props.itemHeight || 0);
	});
	const first = shallowRef(0);
	const last = shallowRef(Math.ceil((parseInt(props.height) || display.height.value) / (itemHeight.value || 16)) || 1);
	const paddingTop = shallowRef(0);
	const paddingBottom = shallowRef(0);
	/** The scrollable element */
	const containerRef = ref();
	/** An element marking the top of the scrollable area,
	* used to add an offset if there's padding or other elements above the virtual list */
	const markerRef = ref();
	/** markerRef's offsetTop, lazily evaluated */
	let markerOffset = 0;
	const { resizeRef, contentRect } = useResizeObserver();
	watchEffect(() => {
		resizeRef.value = containerRef.value;
	});
	const viewportHeight = computed(() => {
		return containerRef.value === (void 0).documentElement ? display.height.value : contentRect.value?.height || parseInt(props.height) || 0;
	});
	/** All static elements have been rendered and we have an assumed item height */
	const hasInitialRender = computed(() => {
		return !!(containerRef.value && markerRef.value && viewportHeight.value && itemHeight.value);
	});
	let sizes = Array.from({ length: items.value.length });
	let offsets = Array.from({ length: items.value.length });
	let heights = /* @__PURE__ */ new Map();
	const updateTime = shallowRef(0);
	let targetScrollIndex = -1;
	let targetScrollHeight = 0;
	function getSize(index) {
		return sizes[index] || itemHeight.value;
	}
	const updateOffsets = debounce(() => {
		const start = performance.now();
		offsets[0] = 0;
		const length = items.value.length;
		for (let i = 1; i <= length; i++) offsets[i] = (offsets[i - 1] || 0) + getSize(i - 1);
		updateTime.value = Math.max(updateTime.value, performance.now() - start);
		calculateVisibleItems();
	}, updateTime);
	const unwatch = watch(hasInitialRender, (v) => {
		if (!v) return;
		unwatch();
		markerOffset = markerRef.value.offsetTop;
		updateOffsets.immediate();
		calculateVisibleItems();
		if (!~targetScrollIndex) return;
		nextTick(() => {});
	});
	onScopeDispose(() => {
		updateOffsets.clear();
	});
	function estimateItemHeight() {
		let total = 0;
		for (const count of heights.values()) total += count;
		let seen = 0;
		for (const height of [...heights.keys()].sort((a, b) => a - b)) {
			seen += heights.get(height);
			if (seen * 2 >= total) return height;
		}
		return itemHeight.value;
	}
	function handleItemResize(index, height) {
		const prevHeight = sizes[index];
		const prevItemHeight = itemHeight.value;
		if (height > 0) {
			if (prevHeight) {
				const count = heights.get(prevHeight) - 1;
				count ? heights.set(prevHeight, count) : heights.delete(prevHeight);
			}
			heights.set(height, (heights.get(height) ?? 0) + 1);
			itemHeight.value = estimateItemHeight();
		}
		if (prevHeight !== height || prevItemHeight !== itemHeight.value) {
			sizes[index] = height;
			updateOffsets();
		}
	}
	function calculateOffset(index) {
		index = clamp(index, 0, items.value.length);
		const whole = Math.floor(index);
		const fraction = index % 1;
		const next = whole + 1;
		const wholeOffset = offsets[whole] || 0;
		return wholeOffset + ((offsets[next] || wholeOffset) - wholeOffset) * fraction;
	}
	function calculateIndex(scrollTop) {
		return binaryClosest(offsets, scrollTop);
	}
	let lastScrollTop = 0;
	let scrollVelocity = 0;
	let lastScrollTime = 0;
	watch(viewportHeight, (val, oldVal) => {
		calculateVisibleItems();
		if (val < oldVal) requestAnimationFrame(() => {
			scrollVelocity = 0;
			calculateVisibleItems();
		});
	});
	let scrollTimeout = -1;
	function handleScroll() {
		if (!containerRef.value || !markerRef.value) return;
		const scrollTop = containerRef.value.scrollTop;
		const scrollTime = performance.now();
		if (scrollTime - lastScrollTime > 500) {
			scrollVelocity = Math.sign(scrollTop - lastScrollTop);
			markerOffset = markerRef.value.offsetTop;
		} else scrollVelocity = scrollTop - lastScrollTop;
		lastScrollTop = scrollTop;
		lastScrollTime = scrollTime;
		(void 0).clearTimeout(scrollTimeout);
		scrollTimeout = (void 0).setTimeout(handleScrollend, 500);
		calculateVisibleItems();
	}
	function handleScrollend() {
		if (!containerRef.value || !markerRef.value) return;
		scrollVelocity = 0;
		lastScrollTime = 0;
		(void 0).clearTimeout(scrollTimeout);
		calculateVisibleItems();
	}
	let raf = -1;
	function calculateVisibleItems() {
		cancelAnimationFrame(raf);
		raf = requestAnimationFrame(_calculateVisibleItems);
	}
	function _calculateVisibleItems() {
		if (!containerRef.value || !viewportHeight.value || !itemHeight.value) return;
		const scrollTop = lastScrollTop - markerOffset;
		const direction = Math.sign(scrollVelocity);
		const startPx = Math.max(0, scrollTop - BUFFER_PX);
		const start = clamp(calculateIndex(startPx), 0, items.value.length);
		const endPx = scrollTop + viewportHeight.value + BUFFER_PX;
		const end = clamp(calculateIndex(endPx) + 1, start + 1, items.value.length);
		if ((direction !== UP || start < first.value) && (direction !== DOWN || end > last.value)) {
			const topOverflow = calculateOffset(first.value) - calculateOffset(start);
			const bottomOverflow = calculateOffset(end) - calculateOffset(last.value);
			if (Math.max(topOverflow, bottomOverflow) > BUFFER_PX) {
				first.value = start;
				last.value = end;
			} else {
				if (start <= 0) first.value = start;
				if (end >= items.value.length) {
					last.value = end;
					first.value = start;
				}
			}
		}
		paddingTop.value = calculateOffset(first.value);
		paddingBottom.value = calculateOffset(items.value.length) - calculateOffset(last.value);
	}
	function calculateScrollTop(index, position) {
		const offset = calculateOffset(index);
		if (position === "center") return Math.max(0, offset - viewportHeight.value / 2 + getSize(index) / 2);
		if (position === "end") {
			const scrollport = containerRef.value?.clientHeight || viewportHeight.value;
			return Math.max(0, offset + markerOffset - scrollport + getSize(index));
		}
		return offset;
	}
	function scrollToIndex(index, position = "start") {
		if (targetScrollIndex !== index) targetScrollHeight = 0;
		const offset = calculateOffset(index);
		if (!containerRef.value || index && !offset) {
			targetScrollIndex = index;
			return;
		}
		const itemSize = itemHeight.value || 16;
		const buffer = Math.ceil(BUFFER_PX / itemSize);
		const viewport = Math.max(1, Math.ceil((viewportHeight.value || 0) / itemSize));
		const lead = position === "center" ? Math.ceil(viewport / 2) : position === "end" ? viewport : 0;
		first.value = clamp(index - lead - buffer, 0, Math.max(0, items.value.length - 1));
		last.value = clamp(index - lead + viewport + buffer, first.value + 1, items.value.length);
		paddingTop.value = calculateOffset(first.value);
		paddingBottom.value = calculateOffset(items.value.length) - calculateOffset(last.value);
		scrollVelocity = 0;
		lastScrollTime = 0;
		targetScrollIndex = index;
		nextTick(() => {
			const el = containerRef.value;
			if (!el || !~targetScrollIndex || targetScrollIndex !== index) return;
			const top = calculateScrollTop(index, position);
			el.scrollTop = top;
			lastScrollTop = el.scrollTop;
			if (index && el.scrollTop < top - 1 && el.scrollHeight > targetScrollHeight) targetScrollHeight = el.scrollHeight;
			else {
				targetScrollIndex = -1;
				calculateVisibleItems();
			}
		});
	}
	const computedItems = computed(() => {
		return items.value.slice(first.value, last.value).map((item, index) => {
			const _index = index + first.value;
			return {
				raw: item,
				index: _index,
				key: getPropertyFromItem(item, props.itemKey, _index)
			};
		});
	});
	watch(items, () => {
		sizes = Array.from({ length: items.value.length });
		offsets = Array.from({ length: items.value.length });
		heights = /* @__PURE__ */ new Map();
		updateOffsets.immediate();
		calculateVisibleItems();
	}, { deep: 1 });
	return {
		calculateVisibleItems,
		containerRef,
		markerRef,
		computedItems,
		paddingTop,
		paddingBottom,
		scrollToIndex,
		handleScroll,
		handleScrollend,
		handleItemResize
	};
}
function binaryClosest(arr, val) {
	let high = arr.length - 1;
	let low = 0;
	let mid = 0;
	let item = null;
	let target = -1;
	if (arr[high] < val) return high;
	while (low <= high) {
		mid = low + high >> 1;
		item = arr[mid];
		if (item > val) high = mid - 1;
		else if (item < val) {
			target = mid;
			low = mid + 1;
		} else if (item === val) return mid;
		else return low;
	}
	return target;
}
//#endregion
//#region node_modules/vuetify/lib/components/VVirtualScroll/VVirtualScroll.js
var makeVVirtualScrollProps = propsFactory({
	items: {
		type: Array,
		default: () => []
	},
	renderless: Boolean,
	...makeVirtualProps(),
	...makeComponentProps(),
	...makeDimensionProps()
}, "VVirtualScroll");
var VVirtualScroll = genericComponent()({
	name: "VVirtualScroll",
	props: makeVVirtualScrollProps(),
	setup(props, { slots }) {
		getCurrentInstance$1("VVirtualScroll");
		const { dimensionStyles } = useDimension(props);
		const { calculateVisibleItems, containerRef, markerRef, handleScroll, handleScrollend, handleItemResize, scrollToIndex, paddingTop, paddingBottom, computedItems } = useVirtual(props, toRef(() => props.items));
		useToggleScope(() => props.renderless, () => {
			function handleListeners(add = false) {}
			onScopeDispose(handleListeners);
		});
		useRender(() => {
			const children = computedItems.value.map((item) => createVNode(VVirtualScrollItem, {
				"key": item.key,
				"renderless": props.renderless,
				"onUpdate:height": (height) => handleItemResize(item.index, height)
			}, { default: (slotProps) => slots.default?.({
				item: item.raw,
				index: item.index,
				...slotProps
			}) }));
			return props.renderless ? createElementVNode(Fragment, null, [
				createElementVNode("div", {
					"ref": markerRef,
					"class": "v-virtual-scroll__spacer",
					"style": { paddingTop: convertToUnit(paddingTop.value) }
				}, null),
				children,
				createElementVNode("div", {
					"class": "v-virtual-scroll__spacer",
					"style": { paddingBottom: convertToUnit(paddingBottom.value) }
				}, null)
			]) : createElementVNode("div", {
				"ref": containerRef,
				"class": normalizeClass(["v-virtual-scroll", props.class]),
				"onScrollPassive": handleScroll,
				"onScrollend": handleScrollend,
				"style": normalizeStyle([dimensionStyles.value, props.style])
			}, [createElementVNode("div", {
				"ref": markerRef,
				"class": "v-virtual-scroll__container",
				"style": {
					paddingTop: convertToUnit(paddingTop.value),
					paddingBottom: convertToUnit(paddingBottom.value)
				}
			}, [children])]);
		});
		return {
			calculateVisibleItems,
			scrollToIndex
		};
	}
});
//#endregion
//#region node_modules/@vuetify/v0/dist/toArray-DCZRopC6.mjs
/**
* @module toArray
*
* @see https://0.vuetifyjs.com/composables/transformers/to-array
*
* @remarks
* Utility function to normalize single values and arrays into arrays.
*
* Converts single values into single-element arrays, passes arrays through unchanged,
* and handles null/undefined by returning empty arrays. Perfect for functions that
* accept both single values and arrays as input (e.g., ID | ID[]).
*
* @example
* ```ts
* import { toArray } from '@vuetify/v0'
*
* toArray('hello') // ['hello']
* toArray(['a', 'b']) // ['a', 'b']
* toArray(null) // []
* ```
*/
/**
* Converts a value to an array.
*
* @param value The value to convert.
* @template Z The type of the value.
* @returns The converted array.
*
* @see https://0.vuetifyjs.com/composables/transformers/to-array
*
* @example
* ```ts
* import { toArray } from '@vuetify/v0'
*
* const value = 'Example Value'
* const valueAsArray = toArray(value)
*
* console.log(valueAsArray) // ['Example Value']
* ```
*/
/* #__NO_SIDE_EFFECTS__ */
function toArray(value) {
	return /* @__PURE__ */ isNullOrUndefined(value) ? [] : /* @__PURE__ */ isArray(value) ? value : [value];
}
//#endregion
//#region node_modules/@vuetify/v0/dist/composables-CLNFa1uu.mjs
/**
* @module toHighlight
*
* @see https://0.vuetifyjs.com/composables/transformers/to-highlight
*
* @remarks
* Pure transformer — no DOM, no state, no registry, no reactivity. Splits text
* into matched and unmatched chunks given a query string, an array of query
* strings, or pre-computed `[start, end]` match ranges (e.g., from createFilter).
* Returns a plain array; wrap the call in `computed()` for reactive recomputation.
*
* @example
* ```ts
* import { toHighlight } from '@vuetify/v0'
*
* const chunks = toHighlight('Hello World', 'World')
* // [{ text: 'Hello ', match: false }, { text: 'World', match: true }]
* ```
*/
function merge(ranges) {
	const sorted = ranges.filter((span) => span[0] < span[1]).toSorted((a, b) => a[0] - b[0]);
	const merged = [];
	for (const span of sorted) {
		const last = merged.at(-1);
		if (last && span[0] <= last[1]) last[1] = Math.max(last[1], span[1]);
		else merged.push([span[0], span[1]]);
	}
	return merged;
}
function chunk(text, ranges) {
	const chunks = [];
	let cursor = 0;
	for (const [start, end] of ranges) {
		if (cursor < start) chunks.push({
			text: text.slice(cursor, start),
			match: false
		});
		chunks.push({
			text: text.slice(start, end),
			match: true
		});
		cursor = end;
	}
	if (cursor < text.length) chunks.push({
		text: text.slice(cursor),
		match: false
	});
	return chunks;
}
function find(text, query, options) {
	const spans = [];
	for (const term of (/* @__PURE__ */ toArray(query)).filter(Boolean)) spans.push(.../* @__PURE__ */ findMatchRanges(text, term, options));
	return merge(spans);
}
/**
* Splits text into matched and unmatched chunks.
*
* Pure transformer — returns a plain array. Wrap the call in `computed()` for
* reactive recomputation.
*
* Priority: `options.matches` (when non-empty) → `query` → no-match fallback.
*
* @param text The source string to split.
* @param query One or more search terms. Empty strings are ignored. Case sensitivity controlled by `options.ignoreCase`.
* @param options Optional `matches`, `matchAll`, `ignoreCase`, `ignoreAccents`.
* @returns A `HighlightChunk[]` array.
*
* @see https://0.vuetifyjs.com/composables/transformers/to-highlight
*
* @example
* ```ts
* import { computed, shallowRef } from 'vue'
* import { toHighlight } from '@vuetify/v0'
*
* const query = shallowRef('World')
* const chunks = computed(() => toHighlight('Hello World', query))
*
* console.log(chunks.value)
* // [{ text: 'Hello ', match: false }, { text: 'World', match: true }]
* ```
*/
/* #__NO_SIDE_EFFECTS__ */
function toHighlight(text, query, options = {}) {
	const _text = toValue(text);
	const _query = toValue(query);
	const _matches = toValue(options.matches);
	const matchAll = toValue(options.matchAll) ?? false;
	const ignoreCase = toValue(options.ignoreCase) ?? false;
	const ignoreAccents = toValue(options.ignoreAccents) ?? false;
	if (_matches?.length) return chunk(_text, merge(_matches));
	if (_query) {
		const ranges = find(_text, _query, {
			matchAll,
			ignoreCase,
			ignoreAccents
		});
		return ranges.length > 0 ? chunk(_text, ranges) : [{
			text: _text,
			match: false
		}];
	}
	return [{
		text: _text,
		match: false
	}];
}
//#endregion
//#region node_modules/vuetify/lib/labs/VHighlight/VHighlight.js
var makeVHighlightProps = propsFactory({
	text: {
		type: String,
		default: ""
	},
	query: [String, Array],
	matches: Array,
	matchAll: Boolean,
	ignoreCase: Boolean,
	ignoreAccents: [Boolean, String],
	color: String,
	opacity: [String, Number],
	markClass: String,
	...makeTagProps({ tag: "span" })
}, "VHighlight");
var VHighlight = defineComponent$1({
	name: "VHighlight",
	props: makeVHighlightProps(),
	setup(props) {
		const chunks = computed(() => /* @__PURE__ */ toHighlight(() => props.text, () => props.query, {
			matches: () => props.matches,
			matchAll: () => props.matchAll,
			ignoreCase: () => props.ignoreCase,
			ignoreAccents: () => props.ignoreAccents ?? false
		}));
		const { textColorClasses, textColorStyles } = useTextColor(() => props.color);
		return () => createVNode(props.tag, { "class": "v-highlight" }, { default: () => [chunks.value.map((chunk, i) => chunk.match ? createElementVNode("mark", {
			"key": i,
			"class": normalizeClass([
				"v-highlight__mark",
				textColorClasses.value,
				props.markClass
			]),
			"style": normalizeStyle([textColorStyles.value, { "--v-highlight-opacity": props.opacity }])
		}, [chunk.text]) : createElementVNode("span", { "key": i }, [chunk.text]))] });
	}
});
//#endregion
//#region node_modules/vuetify/lib/components/VSelect/useFocusRepair.js
function useFocusRepair(active, content, fallback) {
	return function repairOrphanedFocus(e) {
		if (!e.relatedTarget && (void 0).activeElement === (void 0).body && active.value) {
			requestAnimationFrame(() => {
				if (!active.value) return;
				const el = content();
				((el && focusableChildren(el)[0]) ?? fallback())?.focus({ preventScroll: true });
			});
			return true;
		}
		return false;
	};
}
//#endregion
//#region node_modules/vuetify/lib/components/VSelect/useScrolling.js
function isNavigable(item) {
	return !!item && item.type !== "divider" && item.type !== "subheader" && !item.props?.disabled;
}
function findNavigableIndex(items, from, step) {
	const count = items.length;
	for (let offset = 0; offset < count; offset++) {
		const index = ((from + offset * step) % count + count) % count;
		if (isNavigable(items[index])) return index;
	}
	return -1;
}
function useScrolling(listRef, textFieldRef, virtualScrollRef, displayItems, options = {}) {
	const isScrolling = shallowRef(false);
	let scrollTimeout;
	let focusToken = 0;
	let pendingOpenStep = null;
	function onListScroll(e) {
		cancelAnimationFrame(scrollTimeout);
		isScrolling.value = true;
		scrollTimeout = requestAnimationFrame(() => {
			scrollTimeout = requestAnimationFrame(() => {
				isScrolling.value = false;
			});
		});
	}
	async function finishScrolling() {
		await new Promise((resolve) => requestAnimationFrame(resolve));
		await new Promise((resolve) => requestAnimationFrame(resolve));
		await new Promise((resolve) => requestAnimationFrame(resolve));
		await new Promise((resolve) => {
			if (isScrolling.value) {
				const stop = watch(isScrolling, () => {
					stop();
					resolve();
				});
			} else resolve();
		});
	}
	function getListEl() {
		return listRef.value?.$el;
	}
	function findItemEl(index) {
		return getListEl()?.querySelector(`[aria-posinset="${index + 1}"]`) ?? null;
	}
	async function focusItem(index, scroll = true, position = "center") {
		if (index < 0) return false;
		if (!scroll) {
			const mounted = findItemEl(index);
			mounted?.focus({ preventScroll: true });
			return !!mounted;
		}
		const token = ++focusToken;
		const listEl = getListEl();
		if (listEl?.contains(getActiveElement())) listEl.focus({ preventScroll: true });
		virtualScrollRef.value?.scrollToIndex(index, position);
		let el = findItemEl(index);
		const deadline = performance.now() + 500;
		while (!el && performance.now() < deadline) {
			await new Promise((resolve) => requestAnimationFrame(resolve));
			if (token !== focusToken) return true;
			el = findItemEl(index);
		}
		el?.focus({ preventScroll: true });
		if (el && listEl) alignItem(listEl, el, position);
		return !!el;
	}
	function alignItem(listEl, el, position) {
		const viewTop = listEl.getBoundingClientRect().top + listEl.clientTop;
		const viewHeight = listEl.clientHeight;
		const { top, height } = el.getBoundingClientRect();
		const delta = position === "start" ? top - viewTop : position === "end" ? top + height - (viewTop + viewHeight) : top + height / 2 - (viewTop + viewHeight / 2);
		if (Math.abs(delta) > 1) listEl.scrollTop += delta;
	}
	async function focusFirstItem() {
		if (!await focusItem(findNavigableIndex(toValue(displayItems), 0, 1))) listRef.value?.focus("first");
	}
	async function focusLastItem() {
		const items = toValue(displayItems);
		if (!await focusItem(findNavigableIndex(items, items.length - 1, -1))) listRef.value?.focus("last");
	}
	/**
	* ArrowUp/ArrowDown pressed while focus is still on the field.
	* `landOnSelected` targets the selection itself (opening the menu); otherwise
	* the item adjacent to it (menu was already open).
	*/
	async function focusFromActivator(step, landOnSelected = false) {
		if (!toValue(options.noAutoScroll)) {
			const selected = options.selectedIndex?.() ?? -1;
			if (selected >= 0) {
				const target = landOnSelected ? selected : findNavigableIndex(toValue(displayItems), selected + step, step);
				return await focusItem(target, false) || focusItem(target);
			}
		}
		if (step === 1) {
			const header = options.headerEl?.();
			const firstInHeader = header && focusableChildren(header)[0];
			if (firstInHeader) return firstInHeader.focus();
		}
		if (findNavigableIndex(toValue(displayItems), 0, 1) < 0) {
			const content = options.menuContentEl?.();
			const children = content ? focusableChildren(content) : [];
			return (step === 1 ? children[0] : children.at(-1))?.focus();
		}
		return step === 1 ? focusFirstItem() : focusLastItem();
	}
	/**
	* ArrowUp/ArrowDown on the field: open the menu and move into the list.
	* Returns true when focus moved, false when it was armed for the transition.
	*/
	function onActivatorKeydown(e, menu) {
		const step = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : null;
		if (!step) return false;
		const wasOpen = menu.value;
		menu.value = true;
		if (getListEl()?.contains(getActiveElement())) return false;
		if (!wasOpen) {
			setPendingFocus(step);
			return false;
		}
		e.stopImmediatePropagation();
		focusFromActivator(step);
		return true;
	}
	/** Arrow key opened the menu — the list only exists once the transition ends. */
	function setPendingFocus(step) {
		pendingOpenStep = step;
	}
	function flushPendingFocus() {
		if (!pendingOpenStep) return false;
		const step = pendingOpenStep;
		pendingOpenStep = null;
		focusFromActivator(step, true);
		return true;
	}
	function onListKeydownCapture(e) {
		if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
		const listEl = getListEl();
		const active = getActiveElement();
		if (!listEl || !active || !listEl.contains(active)) return;
		const itemEl = active.closest("[aria-posinset]");
		if (!itemEl || !listEl.contains(itemEl)) return;
		const mounted = listEl.querySelectorAll("[aria-posinset]");
		if (!(itemEl === (e.key === "ArrowUp" ? mounted[0] : mounted[mounted.length - 1]))) return;
		const position = Number(itemEl.getAttribute("aria-posinset"));
		if (!position) return;
		const step = e.key === "ArrowUp" ? -1 : 1;
		const index = findNavigableIndex(toValue(displayItems), position - 1 + step, step);
		if (index < 0 || index === position - 1) return;
		e.preventDefault();
		e.stopImmediatePropagation();
		focusItem(index, true, step === 1 ? "end" : "start");
	}
	async function onListKeydown(e) {
		if (e.key === "Tab") {
			textFieldRef.value?.focus();
			return;
		}
		if (e.key === "Home" || e.key === "End") {
			e.preventDefault();
			e.stopImmediatePropagation();
			await (e.key === "Home" ? focusFirstItem() : focusLastItem());
			return;
		}
		if (e.key !== "PageDown" && e.key !== "PageUp") return;
		const list = getListEl();
		if (!list) return;
		await finishScrolling();
		const children = list.querySelectorAll(":scope > :not(.v-virtual-scroll__spacer)");
		if (e.key === "PageDown") {
			const top = list.getBoundingClientRect().top;
			for (const child of children) if (child.getBoundingClientRect().top >= top) {
				child.focus();
				break;
			}
		} else {
			const bottom = list.getBoundingClientRect().bottom;
			for (const child of [...children].reverse()) if (child.getBoundingClientRect().bottom <= bottom) {
				child.focus();
				break;
			}
		}
	}
	return {
		listEvents: {
			onScrollPassive: onListScroll,
			onKeydownCapture: onListKeydownCapture,
			onKeydown: onListKeydown
		},
		focusItem,
		focusFirstItem,
		focusLastItem,
		focusFromActivator,
		onActivatorKeydown,
		setPendingFocus,
		flushPendingFocus
	};
}
//#endregion
//#region node_modules/vuetify/lib/composables/openOnFocus.js
function useOpenOnFocus(menu, isFocused, enabled) {
	let returningFocus = false;
	watch(menu, (val) => {
		if (val) return;
		returningFocus = true;
		nextTick(() => returningFocus = false);
	});
	watch(isFocused, (val) => {
		if (!val || returningFocus) returningFocus = false;
		else if (toValue(enabled)) menu.value = true;
	});
}
//#endregion
//#region node_modules/vuetify/lib/components/VSelect/useSelectionMenu.js
function useSelectionMenu(props, options) {
	const _menu = useProxiedModel(props, "menu");
	const menu = computed({
		get: () => _menu.value,
		set: (v) => {
			if (_menu.value && !v && options.vMenuRef.value?.ΨopenChildren.size) return;
			if (!v && props.menuProps?.persistent) return;
			if (v && toValue(options.menuDisabled)) return;
			_menu.value = v;
		}
	});
	useOpenOnFocus(menu, options.isFocused, () => props.openOnFocus);
	function closeOnSelect() {
		if (props.multiple || props.menuProps?.closeOnContentClick === false) return;
		menu.value = false;
	}
	return {
		menu,
		closeOnSelect
	};
}
//#endregion
//#region node_modules/vuetify/lib/composables/focusGroups.js
function useFocusGroups({ groups, onLeave }) {
	function getContentRef(group) {
		return group.type === "list" ? group.contentRef.value?.$el : group.contentRef.value;
	}
	function getChildren(group) {
		const contentRef = getContentRef(group);
		return contentRef ? focusableChildren(contentRef) : [];
	}
	function onTabKeydown(e) {
		const target = e.target;
		const direction = e.shiftKey ? "backward" : "forward";
		const children = groups.map(getChildren);
		const currentGroupIndex = groups.map((g) => g.type === "list" ? g.contentRef.value?.$el : g.contentRef.value).findIndex((el) => el?.contains(target));
		const nextIndex = nextFocusGroup(children, currentGroupIndex, direction, target);
		if (isNull(nextIndex)) {
			const originGroup = groups[currentGroupIndex];
			const origin = children[currentGroupIndex];
			if (originGroup.type === "list" || (direction === "forward" ? origin.at(-1) === e.target : origin.at(0) === e.target)) {
				onLeave();
				const refocused = getActiveElement();
				if (refocused) {
					const relayed = new KeyboardEvent("keydown", {
						key: "Tab",
						shiftKey: e.shiftKey,
						bubbles: true,
						cancelable: true
					});
					refocused.dispatchEvent(relayed);
					if (relayed.defaultPrevented) e.preventDefault();
				}
			}
		} else {
			e.preventDefault();
			e.stopImmediatePropagation();
			const nextGroup = groups[nextIndex];
			if (nextGroup.type === "list" && toValue(nextGroup.displayItemsCount) > 0) nextGroup.contentRef.value?.focus(0);
			else {
				const fromBefore = direction === "forward";
				children[nextIndex].at(fromBefore ? 0 : -1).focus();
			}
		}
	}
	function nextFocusGroup(children, currentIndex, direction, target) {
		const originGroup = groups[currentIndex];
		const origin = children[currentIndex];
		if (originGroup.type !== "list") {
			if (!(direction === "forward" ? origin.at(-1) === target : origin.at(0) === target)) return null;
		}
		const step = direction === "forward" ? 1 : -1;
		for (let i = currentIndex + step; i >= 0 && i < groups.length; i += step) {
			const group = groups[i];
			if (children[i].length > 0 || group.type === "list" && toValue(group.displayItemsCount) > 0) return i;
		}
		return null;
	}
	return { onTabKeydown };
}
//#endregion
//#region node_modules/vuetify/lib/composables/filter.js
/**
* - boolean: match without highlight
* - number: single match (index), length already known
* - []: single match (start, end)
* - [][]: multiple matches (start, end), shouldn't overlap
*/
function createDefaultFilter(ignoreAccents) {
	return (value, query) => {
		if (isNullOrUndefined(value) || isNullOrUndefined(query)) return -1;
		if (!query.length) return 0;
		const ranges = findMatchRanges(value.toString(), query.toString(), {
			ignoreCase: true,
			ignoreAccents,
			matchAll: true
		});
		return ranges.length ? ranges : -1;
	};
}
function normaliseMatch(match, query) {
	if (isNullOrUndefined(match) || isBoolean(match) || match === -1) return;
	if (isNumber(match)) return [[match, match + query.length]];
	if (Array.isArray(match[0])) return match;
	return [match];
}
var makeFilterProps = propsFactory({
	customFilter: Function,
	customKeyFilter: Object,
	filterKeys: [Array, String],
	filterMode: {
		type: String,
		default: "intersection"
	},
	ignoreAccents: [Boolean, String],
	noFilter: Boolean
}, "filter");
function filterItems(items, query, options) {
	const array = [];
	const filter = options?.default ?? createDefaultFilter(options?.ignoreAccents);
	const keys = options?.filterKeys ? wrapInArray(options.filterKeys) : false;
	const customFiltersLength = Object.keys(options?.customKeyFilter ?? {}).length;
	if (!items?.length) return array;
	let lookAheadItems = [];
	loop: for (let i = 0; i < items.length; i++) {
		const [item, transformed = item] = wrapInArray(items[i]);
		const customMatches = {};
		const defaultMatches = {};
		let match = -1;
		if ((query || customFiltersLength > 0) && !options?.noFilter) {
			let hasOnlyCustomFilters = false;
			if (isObject(item)) {
				if (item.type === "divider" || item.type === "subheader") {
					if (lookAheadItems.at(-1)?.type !== "divider" || item.type !== "subheader") lookAheadItems = [];
					lookAheadItems.push({
						index: i,
						matches: {},
						type: item.type
					});
					continue;
				}
				const filterKeys = keys || Object.keys(transformed);
				hasOnlyCustomFilters = filterKeys.length === customFiltersLength;
				for (const key of filterKeys) {
					const value = getPropertyFromItem(transformed, key);
					const keyFilter = options?.customKeyFilter?.[key];
					match = keyFilter ? keyFilter(value, query, item) : filter(value, query, item);
					if (match !== -1 && match !== false) {
						if (keyFilter) customMatches[key] = normaliseMatch(match, query);
						else defaultMatches[key] = normaliseMatch(match, query);
					} else if (options?.filterMode === "every") continue loop;
				}
			} else {
				match = filter(item, query, item);
				if (match !== -1 && match !== false) defaultMatches.title = normaliseMatch(match, query);
			}
			const defaultMatchesLength = Object.keys(defaultMatches).length;
			const customMatchesLength = Object.keys(customMatches).length;
			if (!defaultMatchesLength && !customMatchesLength) continue;
			if (options?.filterMode === "union" && customMatchesLength !== customFiltersLength && !defaultMatchesLength) continue;
			if (options?.filterMode === "intersection" && (customMatchesLength !== customFiltersLength || !defaultMatchesLength && customFiltersLength > 0 && !hasOnlyCustomFilters)) continue;
		}
		if (lookAheadItems.length) {
			array.push(...lookAheadItems);
			lookAheadItems = [];
		}
		array.push({
			index: i,
			matches: {
				...defaultMatches,
				...customMatches
			}
		});
	}
	return array;
}
function useFilter(props, items, query, options) {
	const filteredItems = shallowRef([]);
	const filteredMatches = shallowRef(/* @__PURE__ */ new Map());
	const transformedItems = computed(() => unref(items));
	watchEffect(() => {
		const _query = isFunction(query) ? query() : unref(query);
		const strQuery = !isString(_query) && !isNumber(_query) ? "" : String(_query);
		const results = filterItems(transformedItems.value, strQuery, {
			customKeyFilter: {
				...props.customKeyFilter,
				...unref(options?.customKeyFilter)
			},
			default: props.customFilter,
			filterKeys: props.filterKeys,
			filterMode: props.filterMode,
			ignoreAccents: props.ignoreAccents,
			noFilter: props.noFilter
		});
		const originalItems = unref(items);
		const _filteredItems = [];
		const _filteredMatches = /* @__PURE__ */ new Map();
		results.forEach(({ index, matches }) => {
			const item = originalItems[index];
			_filteredItems.push(item);
			if (!isUndefined(item.value)) _filteredMatches.set(item.value, matches);
		});
		filteredItems.value = _filteredItems;
		filteredMatches.value = _filteredMatches;
	});
	function getMatches(item) {
		return filteredMatches.value.get(item.value);
	}
	return {
		filteredItems,
		filteredMatches,
		getMatches
	};
}
//#endregion
//#region node_modules/vuetify/lib/composables/menuActivator.js
var makeMenuActivatorProps = propsFactory({
	closeText: {
		type: String,
		default: "$vuetify.close"
	},
	openText: {
		type: String,
		default: "$vuetify.open"
	}
}, "autocomplete");
function useMenuActivator(props, isOpen) {
	const uid = useId();
	const menuId = computed(() => `menu-${uid}`);
	return {
		menuId,
		ariaExpanded: toRef(() => toValue(isOpen)),
		ariaControls: toRef(() => menuId.value)
	};
}
//#endregion
//#region node_modules/vuetify/lib/components/VSelect/VSelect.js
var makeSelectProps = propsFactory({
	chips: Boolean,
	closableChips: Boolean,
	eager: Boolean,
	form: String,
	hideNoData: Boolean,
	hideSelected: Boolean,
	listProps: { type: Object },
	menu: Boolean,
	menuElevation: [Number, String],
	menuIcon: {
		type: IconValue,
		default: "$dropdown"
	},
	menuProps: { type: Object },
	multiple: Boolean,
	noDataText: {
		type: String,
		default: "$vuetify.noDataText"
	},
	openOnClear: Boolean,
	openOnFocus: Boolean,
	itemColor: String,
	noAutoScroll: Boolean,
	...makeMenuActivatorProps(),
	...makeItemsProps({ itemChildren: false })
}, "Select");
var makeVSelectProps = propsFactory({
	search: String,
	...makeFilterProps({ filterKeys: ["title"] }),
	...makeSelectProps(),
	...omit(makeVTextFieldProps({
		modelValue: null,
		role: "combobox"
	}), ["validationValue", "dirty"]),
	...makeTransitionProps({ transition: { component: VDialogTransition } })
}, "VSelect");
var VSelect = genericComponent()({
	name: "VSelect",
	props: makeVSelectProps(),
	emits: {
		"update:focused": (focused) => true,
		"update:modelValue": (value) => true,
		"update:menu": (ue) => true,
		"update:search": (value) => true,
		"item:added": (item) => true,
		"item:removed": (item) => true
	},
	setup(props, { emit, slots }) {
		const { t } = useLocale();
		const vTextFieldRef = ref();
		const vMenuRef = ref();
		const listRef = ref();
		const headerRef = ref();
		const footerRef = ref();
		const vVirtualScrollRef = ref();
		const { items, transformIn, transformOut } = useItems(props);
		const search = useProxiedModel(props, "search", "");
		const { filteredItems, getMatches } = useFilter(props, items, () => search.value);
		const model = useProxiedModel(props, "modelValue", [], (v) => transformIn(v === null ? [null] : wrapInArray(v)), (v) => {
			const transformed = transformOut(v);
			return props.multiple ? transformed : transformed[0] ?? null;
		});
		const counterValue = computed(() => {
			return isFunction(props.counterValue) ? props.counterValue(model.value) : isNumber(props.counterValue) ? props.counterValue : model.value.length;
		});
		const form = useForm(props);
		const selectedValues = computed(() => model.value.map((selection) => selection.value));
		const isFocused = shallowRef(false);
		const closableChips = toRef(() => props.closableChips && !form.isReadonly.value && !form.isDisabled.value);
		const chipDefaults = injectNestedDefaults("VChip");
		const { InputIcon } = useInputIcon(props);
		let keyboardLookupPrefix = "";
		let keyboardLookupIndex = 0;
		let keyboardLookupLastTime;
		let openedByKeyboard = false;
		const displayItems = computed(() => {
			const baseItems = search.value ? filteredItems.value : items.value;
			if (props.hideSelected) return baseItems.filter((item) => !model.value.some((s) => (props.valueComparator || deepEqual)(s, item)));
			return baseItems;
		});
		const menuDisabled = computed(() => props.hideNoData && !displayItems.value.length || form.isReadonly.value || form.isDisabled.value);
		const { menu, closeOnSelect } = useSelectionMenu(props, {
			vMenuRef,
			menuDisabled,
			isFocused
		});
		const { menuId, ariaExpanded, ariaControls } = useMenuActivator(props, menu);
		const computedMenuProps = computed(() => {
			return {
				...props.menuProps,
				activatorProps: {
					...props.menuProps?.activatorProps || {},
					"aria-haspopup": "listbox"
				}
			};
		});
		const { listEvents, focusItem, focusFirstItem, focusLastItem, onActivatorKeydown, setPendingFocus, flushPendingFocus } = useScrolling(listRef, vTextFieldRef, vVirtualScrollRef, displayItems, {
			selectedIndex: getSelectedIndex,
			menuContentEl: () => vMenuRef.value?.contentEl,
			noAutoScroll: () => props.noAutoScroll
		});
		const repairOrphanedFocus = useFocusRepair(menu, () => vMenuRef.value?.contentEl, () => vTextFieldRef.value?.controlRef);
		const { onTabKeydown } = useFocusGroups({
			groups: [
				{
					type: "element",
					contentRef: headerRef
				},
				{
					type: "list",
					contentRef: listRef,
					displayItemsCount: () => displayItems.value.length
				},
				{
					type: "element",
					contentRef: footerRef
				}
			],
			onLeave: () => {
				menu.value = false;
				vTextFieldRef.value?.focus();
			}
		});
		function onClear(e) {
			if (props.openOnClear) menu.value = true;
		}
		function onMousedownControl() {
			if (menuDisabled.value) return;
			openedByKeyboard = false;
			setPendingFocus(null);
			menu.value = !menu.value;
		}
		function onMenuKeydown(e) {
			if (e.key === "Tab") onTabKeydown(e);
			if (listRef.value?.$el.contains(e.target) && checkPrintable(e)) onKeydown(e);
		}
		function onKeydown(e) {
			if (!e.key || form.isReadonly.value) return;
			switch (e.key) {
				case "Escape":
				case "Tab":
					menu.value = false;
					break;
				case "Enter":
				case " ":
					e.preventDefault();
					openedByKeyboard = true;
					menu.value = true;
					break;
				case "ArrowDown":
				case "ArrowUp":
					e.preventDefault();
					openedByKeyboard = true;
					if (onActivatorKeydown(e, menu)) return;
					break;
				case "Home":
					e.preventDefault();
					if (menu.value) focusFirstItem();
					break;
				case "End":
					e.preventDefault();
					if (menu.value) focusLastItem();
					break;
				case "Backspace":
					if (!props.clearable) break;
					e.preventDefault();
					for (const item of model.value) emit("item:removed", item);
					model.value = [];
					onClear();
					return;
			}
			const KEYBOARD_LOOKUP_THRESHOLD = 1e3;
			if (!checkPrintable(e)) return;
			const now = performance.now();
			if (now - keyboardLookupLastTime > KEYBOARD_LOOKUP_THRESHOLD) {
				keyboardLookupPrefix = "";
				keyboardLookupIndex = 0;
			}
			keyboardLookupPrefix += e.key.toLowerCase();
			keyboardLookupLastTime = now;
			const items = displayItems.value;
			function findItem() {
				let result = findItemBase();
				if (result) return result;
				if (keyboardLookupPrefix.at(-1) === keyboardLookupPrefix.at(-2)) {
					keyboardLookupPrefix = keyboardLookupPrefix.slice(0, -1);
					keyboardLookupIndex++;
					result = findItemBase();
					if (result) return result;
				}
				keyboardLookupIndex = 0;
				result = findItemBase();
				if (result) return result;
				keyboardLookupPrefix = e.key.toLowerCase();
				return findItemBase();
			}
			function findItemBase() {
				for (let i = keyboardLookupIndex; i < items.length; i++) {
					const _item = items[i];
					if (_item.title.toLowerCase().startsWith(keyboardLookupPrefix)) return [_item, i];
				}
			}
			const result = findItem();
			if (!result) return;
			const [item, index] = result;
			keyboardLookupIndex = index;
			if (menu.value) {
				if (!props.multiple) select(item, true, false);
				focusItem(index);
			} else if (!props.multiple) select(item, true);
		}
		/** @param set - null means toggle */
		function select(item, set = true, closeMenu = true) {
			if (item.props.disabled) return;
			const comparator = props.valueComparator || deepEqual;
			if (props.multiple) {
				const index = model.value.findIndex((selection) => comparator(selection.value, item.value));
				const add = set == null ? !~index : set;
				if (~index) {
					const value = add ? [...model.value, item] : [...model.value];
					const [removed] = value.splice(index, 1);
					if (!add) emit("item:removed", removed);
					model.value = value;
				} else if (add) {
					emit("item:added", item);
					model.value = [...model.value, item];
				}
			} else {
				const add = set !== false;
				const old = model.value[0];
				if (add) {
					if (old && !comparator(old.value, item.value)) {
						emit("item:removed", old);
						emit("item:added", item);
					} else if (!old) emit("item:added", item);
					model.value = [item];
				} else {
					if (old) emit("item:removed", old);
					model.value = [];
				}
				if (closeMenu) nextTick(() => closeOnSelect());
			}
		}
		let mousedownInsideContentAt = 0;
		function onMousedownContent() {
			mousedownInsideContentAt = performance.now();
		}
		function onBlur(e) {
			const target = e.target;
			if (!vTextFieldRef.value?.$el.contains(target)) menu.value = false;
			const next = e.relatedTarget;
			if (vMenuRef.value?.contentEl?.contains(next) || !next && performance.now() - mousedownInsideContentAt < 10) isFocused.value = true;
		}
		function getSelectedIndex() {
			return displayItems.value.findIndex((item) => model.value.some((s) => (props.valueComparator || deepEqual)(s.value, item.value)));
		}
		async function onAfterEnter() {
			if (props.eager) vVirtualScrollRef.value?.calculateVisibleItems();
			if (!listRef.value || !isFocused.value) return;
			if (flushPendingFocus()) return;
			if (listRef.value.$el?.contains(getActiveElement())) return;
			const selected = getSelectedIndex();
			if (selected >= 0 && await focusItem(selected, !props.noAutoScroll)) return;
			if (openedByKeyboard) focusFirstItem();
		}
		function onAfterLeave() {
			search.value = "";
			if (isFocused.value) {
				if (vMenuRef.value?.contentEl?._clickOutside?.lastMousedownWasOutside) isFocused.value = false;
				else vTextFieldRef.value?.focus();
			}
		}
		function onFocusin(e) {
			isFocused.value = true;
		}
		function onFocusout(e) {
			if (!vTextFieldRef.value?.$el.contains(e.relatedTarget) && !e.currentTarget.contains(e.relatedTarget)) {
				if (repairOrphanedFocus(e)) return;
				isFocused.value = false;
			}
		}
		function onModelUpdate(v) {
			if (v == null) {
				for (const item of model.value) emit("item:removed", item);
				model.value = [];
			} else if (matchesSelector(vTextFieldRef.value) || matchesSelector(vTextFieldRef.value)) ; else if (vTextFieldRef.value) vTextFieldRef.value.value = "";
		}
		watch(menu, (val) => {
			if (!val) {
				openedByKeyboard = false;
				setPendingFocus(null);
			}
			if (!props.hideSelected && menu.value && model.value.length) getSelectedIndex();
		});
		watch(items, (newVal, oldVal) => {
			if (menu.value) return;
			if (isFocused.value && props.hideNoData && !oldVal.length && newVal.length) menu.value = true;
		});
		useRender(() => {
			const hasChips = !!(props.chips || slots.chip);
			const hasList = !!(!props.hideNoData || displayItems.value.length || slots["prepend-item"] || slots["append-item"] || slots["no-data"]);
			const isDirty = model.value.length > 0;
			const textFieldProps = VTextField.filterProps(props);
			const placeholder = isDirty || !isFocused.value && props.label && !props.persistentPlaceholder ? void 0 : props.placeholder;
			const menuSlotProps = {
				search,
				filteredItems: filteredItems.value
			};
			return createVNode(VTextField, mergeProps({ "ref": vTextFieldRef }, textFieldProps, {
				"modelValue": model.value.map((v) => v.props.title).join(", "),
				"name": void 0,
				"onUpdate:modelValue": onModelUpdate,
				"focused": isFocused.value,
				"onUpdate:focused": ($event) => isFocused.value = $event,
				"validationValue": model.externalValue,
				"counterValue": counterValue.value,
				"dirty": isDirty,
				"class": [
					"v-select",
					{
						"v-select--active-menu": menu.value,
						"v-select--chips": !!props.chips,
						[`v-select--${props.multiple ? "multiple" : "single"}`]: true,
						"v-select--selected": model.value.length,
						"v-select--selection-slot": !!slots.selection
					},
					props.class
				],
				"style": props.style,
				"inputmode": "none",
				"placeholder": placeholder,
				"onClick:clear": onClear,
				"onMousedown:control": onMousedownControl,
				"onBlur": onBlur,
				"onKeydown": onKeydown,
				"aria-expanded": ariaExpanded.value,
				"aria-controls": ariaControls.value
			}), {
				...slots,
				default: ({ id }) => createElementVNode(Fragment, null, [
					selectedValues.value.map((value, i) => createElementVNode("input", {
						"key": i,
						"type": "hidden",
						"name": props.name,
						"value": value,
						"form": props.form
					}, null)),
					createVNode(VMenu, mergeProps({
						"id": menuId.value,
						"ref": vMenuRef,
						"modelValue": menu.value,
						"onUpdate:modelValue": ($event) => menu.value = $event,
						"activator": "parent",
						"captureFocus": false,
						"openOnArrow": false,
						"disabled": menuDisabled.value,
						"_disableKeys": true,
						"eager": props.eager,
						"maxHeight": 310,
						"openOnClick": false,
						"closeOnContentClick": false,
						"transition": props.transition,
						"onAfterEnter": onAfterEnter,
						"onAfterLeave": onAfterLeave
					}, computedMenuProps.value, { "contentClass": ["v-select__content", computedMenuProps.value.contentClass] }), { default: () => [createVNode(VSheet, {
						"elevation": props.menuElevation,
						"onFocusin": onFocusin,
						"onFocusout": onFocusout,
						"onKeydown": onMenuKeydown,
						"onMousedown": onMousedownContent
					}, { default: () => [
						slots["menu-header"] && createElementVNode("header", { "ref": headerRef }, [slots["menu-header"](menuSlotProps)]),
						hasList && createVNode(VList, mergeProps({
							"key": "select-list",
							"ref": listRef,
							"class": "v-list--navigable",
							"selected": selectedValues.value,
							"selectStrategy": props.multiple ? "independent" : "single-independent",
							"tabindex": "-1",
							"selectable": !!displayItems.value.length,
							"aria-live": "polite",
							"aria-labelledby": `${id.value}-label`,
							"aria-multiselectable": props.multiple,
							"color": props.itemColor ?? props.color
						}, listEvents, props.listProps), { default: () => [
							slots["prepend-item"]?.(),
							!displayItems.value.length && !props.hideNoData && (slots["no-data"]?.() ?? createVNode(VListItem, {
								"key": "no-data",
								"title": t(props.noDataText)
							}, null)),
							createVNode(VVirtualScroll, {
								"ref": vVirtualScrollRef,
								"renderless": true,
								"items": displayItems.value,
								"itemKey": "value"
							}, { default: ({ item, index, itemRef }) => {
								const camelizedProps = camelizeProps(item.props);
								const itemProps = mergeProps(item.props, {
									ref: itemRef,
									key: item.value,
									onClick: () => select(item, null),
									"aria-posinset": index + 1,
									"aria-setsize": displayItems.value.length
								});
								if (item.type === "divider") return slots.divider?.({
									props: item.raw,
									index
								}) ?? createVNode(VDivider, mergeProps(item.props, {
									"ref": itemRef,
									"key": `divider-${index}`
								}), null);
								if (item.type === "subheader") return slots.subheader?.({
									props: item.raw,
									index
								}) ?? createVNode(VListSubheader, mergeProps(item.props, {
									"ref": itemRef,
									"key": `subheader-${index}`
								}), null);
								return slots.item?.({
									item: item.raw,
									internalItem: item,
									index,
									props: itemProps
								}) ?? createVNode(VListItem, mergeProps(itemProps, { "role": "option" }), {
									prepend: ({ isSelected }) => createElementVNode(Fragment, null, [
										props.multiple && !props.hideSelected ? createVNode(VCheckboxBtn, {
											"key": item.value,
											"modelValue": isSelected,
											"ripple": false,
											"tabindex": "-1",
											"aria-hidden": true,
											"onClick": (event) => event.preventDefault()
										}, null) : void 0,
										camelizedProps.prependAvatar && createVNode(VAvatar, { "image": camelizedProps.prependAvatar }, null),
										camelizedProps.prependIcon && createVNode(VIcon, { "icon": camelizedProps.prependIcon }, null)
									]),
									title: () => {
										return search.value ? createVNode(VHighlight, {
											"text": item.title,
											"matches": getMatches(item)?.title,
											"markClass": "v-select__mask",
											"matchAll": true,
											"ignoreCase": true
										}, null) : item.title;
									}
								});
							} }),
							slots["append-item"]?.()
						] }),
						slots["menu-footer"] && createElementVNode("footer", { "ref": footerRef }, [slots["menu-footer"](menuSlotProps)])
					] })] }),
					model.value.map((item, index) => {
						function onChipClose(e) {
							e.stopPropagation();
							e.preventDefault();
							select(item, false);
						}
						const slotProps = mergeProps(VChip.filterProps(item.props), {
							"onClick:close": onChipClose,
							onKeydown(e) {
								if (e.key !== "Enter" && e.key !== " ") return;
								e.preventDefault();
								e.stopPropagation();
								onChipClose(e);
							},
							onMousedown(e) {
								e.preventDefault();
								e.stopPropagation();
							},
							modelValue: true,
							"onUpdate:modelValue": void 0
						});
						const hasSlot = hasChips ? !!slots.chip : !!slots.selection;
						const slotContent = hasSlot ? ensureValidVNode(hasChips ? slots.chip({
							item: item.raw,
							internalItem: item,
							index,
							props: slotProps
						}) : slots.selection({
							item: item.raw,
							internalItem: item,
							index
						})) : void 0;
						if (hasSlot && !slotContent) return void 0;
						return createElementVNode("div", {
							"key": item.value,
							"class": "v-select__selection"
						}, [hasChips ? !slots.chip ? createVNode(VChip, mergeProps({
							"key": "chip",
							"closable": closableChips.value,
							"size": chipDefaults.value?.size ?? "small",
							"text": item.title,
							"disabled": item.props.disabled
						}, slotProps), null) : createVNode(VDefaultsProvider, {
							"key": "chip-defaults",
							"defaults": { VChip: {
								closable: closableChips.value,
								size: chipDefaults.value?.size ?? "small",
								text: item.title
							} }
						}, { default: () => [slotContent] }) : slotContent ?? createElementVNode("span", { "class": "v-select__selection-text" }, [item.title, props.multiple && index < model.value.length - 1 && createElementVNode("span", { "class": "v-select__selection-comma" }, [createTextVNode(",")])])]);
					})
				]),
				"append-inner": (...args) => createElementVNode(Fragment, null, [
					slots["append-inner"]?.(...args),
					props.menuIcon ? createVNode(VIcon, {
						"class": "v-select__menu-icon",
						"color": vTextFieldRef.value?.fieldIconColor,
						"icon": props.menuIcon,
						"aria-hidden": true
					}, null) : void 0,
					props.appendInnerIcon && createVNode(InputIcon, {
						"key": "append-icon",
						"name": "appendInner",
						"color": args[0].iconColor.value
					}, null)
				])
			});
		});
		return forwardRefs({
			isFocused,
			menu,
			search,
			filteredItems,
			select
		}, vTextFieldRef);
	}
});

export { VSelect as V, useSelectionMenu as a, useMenuActivator as b, useScrolling as c, VSheet as d, VVirtualScroll as e, VHighlight as f, makeFilterProps as g, useFocusGroups as h, useFocusRepair as i, makeSelectProps as m, useFilter as u };
//# sourceMappingURL=VSelect-u-UCs2f0.mjs.map
