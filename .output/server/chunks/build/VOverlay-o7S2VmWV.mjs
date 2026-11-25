import { G as getCurrentInstance$1, g as genericComponent, K as useProxiedModel, x as provideTheme, S as useRtl, R as getActiveElement, V as useToggleScope, f as useRender, j as convertToUnit, L as omit, as as templateRef, ad as focusableChildren, p as propsFactory, m as makeThemeProps, k as makeComponentProps, aa as matchesSelector, i as isString, a5 as isFunction, l as destructComputed, t as isNumber, at as getElementBox, Z as Box, _ as getTargetBox, ao as consoleError, au as getOverflow, av as defer, aw as CircularBuffer, U as clamp } from '../virtual/entry.mjs';
import { M as MaybeTransition, c as makeTransitionProps, p as parseAnchor, f as flipSide, d as flipAlign, e as flipCorner, g as getAxis } from './intersect-CAzPcS77.mjs';
import { a as animate, n as nullifyTransforms } from './forwardRefs-cpBbnYnl.mjs';
import { r as useRouter, q as deepEqual } from './ripple-CvOu6p4v.mjs';
import { c as useBackgroundColor } from './tag-1e3wh9iN.mjs';
import { u as useDimension, m as makeDimensionProps } from './dimensions-BH5nq_OX.mjs';
import { u as useLazy, m as makeLazyProps } from './lazy-Dn7hnJ-7.mjs';
import { ref, computed, watch, inject, provide, watchEffect, createElementVNode, Fragment, mergeProps, createVNode, Teleport, withDirectives, vShow, toRef, onScopeDispose, reactive, shallowRef, toValue, toRaw, readonly, nextTick, Transition } from 'vue';

//#endregion
//#region node_modules/vuetify/lib/util/dom.js
/**
* Returns:
*  - 'null' if the node is not attached to the DOM
*  - the root node (HTMLDocument | ShadowRoot) otherwise
*/
function attachedRoot(node) {
	/* istanbul ignore next */
	if (!isFunction(node.getRootNode)) {
		while (node.parentNode) node = node.parentNode;
		if (node !== void 0) return null;
		return;
	}
	const root = node.getRootNode();
	if (root !== void 0 && root.getRootNode({ composed: true }) !== void 0) return null;
	return root;
}
//#endregion
//#region node_modules/vuetify/lib/util/getScrollParent.js
function getScrollParent(el, includeHidden = false) {
	while (el) {
		if (includeHidden ? isPotentiallyScrollable(el) : hasScrollbar(el)) return el;
		el = el.parentElement;
	}
	return (void 0).scrollingElement;
}
function getScrollParents(el, stopAt) {
	const elements = [];
	if (stopAt && el && !stopAt.contains(el)) return elements;
	while (el) {
		if (hasScrollbar(el)) elements.push(el);
		if (el === stopAt) break;
		el = el.parentElement;
	}
	return elements;
}
function hasScrollbar(el) {
	if (!el || el.nodeType !== Node.ELEMENT_NODE) return false;
	const style = (void 0).getComputedStyle(el);
	const hasVerticalScrollbar = style.overflowY === "scroll" || style.overflowY === "auto" && el.scrollHeight > el.clientHeight;
	const hasHorizontalScrollbar = style.overflowX === "scroll" || style.overflowX === "auto" && el.scrollWidth > el.clientWidth;
	return hasVerticalScrollbar || hasHorizontalScrollbar;
}
function isPotentiallyScrollable(el) {
	if (!el || el.nodeType !== Node.ELEMENT_NODE) return false;
	const style = (void 0).getComputedStyle(el);
	return ["scroll", "auto"].includes(style.overflowY);
}
//#endregion
//#region node_modules/vuetify/lib/util/isFixedPosition.js
function isFixedPosition(el) {
	while (el) {
		if ((void 0).getComputedStyle(el).position === "fixed") return true;
		el = el.offsetParent;
	}
	return false;
}
//#endregion
//#region node_modules/vuetify/lib/components/VMenu/shared.js
var VMenuSymbol = Symbol.for("vuetify:v-menu");
//#endregion
//#region node_modules/vuetify/lib/components/VOverlay/util/point.js
/** Convert a point in local space to viewport space */
function elementToViewport(point, offset) {
	return {
		x: point.x + offset.x,
		y: point.y + offset.y
	};
}
/** Get the difference between two points */
function getOffset(a, b) {
	return {
		x: a.x - b.x,
		y: a.y - b.y
	};
}
/** Convert an anchor object to a point in local space */
function anchorToPoint(anchor, box) {
	if (anchor.side === "top" || anchor.side === "bottom") {
		const { side, align } = anchor;
		return elementToViewport({
			x: align === "left" ? 0 : align === "center" ? box.width / 2 : align === "right" ? box.width : align,
			y: side === "top" ? 0 : side === "bottom" ? box.height : side
		}, box);
	} else if (anchor.side === "left" || anchor.side === "right") {
		const { side, align } = anchor;
		return elementToViewport({
			x: side === "left" ? 0 : side === "right" ? box.width : side,
			y: align === "top" ? 0 : align === "center" ? box.height / 2 : align === "bottom" ? box.height : align
		}, box);
	}
	return elementToViewport({
		x: box.width / 2,
		y: box.height / 2
	}, box);
}
//#endregion
//#region node_modules/vuetify/lib/components/VOverlay/locationStrategies.js
var locationStrategies = {
	static: staticLocationStrategy,
	connected: connectedLocationStrategy
};
var makeLocationStrategyProps = propsFactory({
	locationStrategy: {
		type: [String, Function],
		default: "static",
		validator: (val) => isFunction(val) || val in locationStrategies
	},
	location: String,
	origin: {
		type: String,
		default: "auto"
	},
	offset: [
		Number,
		String,
		Array
	],
	stickToTarget: Boolean,
	viewportMargin: {
		type: [Number, String],
		default: 12
	}
}, "VOverlay-location-strategies");
function useLocationStrategies(props, data) {
	return {
		contentStyles: ref({}),
		updateLocation: ref()
	};
}
function getStaticLocationClasses(location) {
	if (!location) return void 0;
	const normalized = location.includes(" ") ? location : `${location} center`;
	let justify = "center";
	let align = "center";
	const inline = {
		left: "start",
		start: "start",
		right: "end",
		end: "end"
	};
	const block = {
		top: "start",
		bottom: "end"
	};
	for (const token of normalized.split(" ")) if (token in inline) justify = inline[token];
	else if (token in block) align = block[token];
	return {
		[`v-overlay--justify-${justify}`]: true,
		[`v-overlay--align-${align}`]: true
	};
}
function staticLocationStrategy(data, props, contentStyles) {
	function updateStyles() {
		if (props.origin !== "auto" && props.origin !== "overlap") {
			const { side, align } = parseAnchor(props.origin, data.isRtl.value);
			contentStyles.value = { transformOrigin: `${side} ${align}` };
		} else contentStyles.value = {};
	}
	watch([() => props.origin, data.isRtl], updateStyles, { immediate: true });
	return { updateLocation: () => {} };
}
/** Resolve a CSS length the browser understands (calc(), min(), vw, …) to pixels */
function resolveCssLength(value, container, isWidth) {
	const probe = (void 0).createElement("div");
	probe.style.position = "absolute";
	probe.style.visibility = "hidden";
	probe.style[isWidth ? "width" : "height"] = value;
	container.appendChild(probe);
	const size = isWidth ? probe.offsetWidth : probe.offsetHeight;
	container.removeChild(probe);
	return size > 0 ? size : Infinity;
}
/** Get size of element ignoring max-width/max-height */
function getIntrinsicSize(el, isRtl) {
	const contentBox = nullifyTransforms(el);
	const computed = getComputedStyle(el);
	function offset(side) {
		return el.style[side] ? parseFloat(computed[side]) || 0 : 0;
	}
	if (isRtl) contentBox.x += offset("right");
	else contentBox.x -= offset("left");
	contentBox.y -= offset("top");
	return contentBox;
}
function connectedLocationStrategy(data, props, contentStyles) {
	if (Array.isArray(data.target.value) || isFixedPosition(data.target.value)) Object.assign(contentStyles.value, {
		position: "fixed",
		top: 0,
		[data.isRtl.value ? "right" : "left"]: 0
	});
	const { preferredAnchor, preferredOrigin } = destructComputed(() => {
		const parsedAnchor = parseAnchor(props.location ?? "bottom", data.isRtl.value);
		const parsedOrigin = props.origin === "overlap" ? parsedAnchor : props.origin === "auto" ? flipSide(parsedAnchor) : parseAnchor(props.origin, data.isRtl.value);
		if (parsedAnchor.side === parsedOrigin.side && parsedAnchor.align === flipAlign(parsedOrigin).align) return {
			preferredAnchor: flipCorner(parsedAnchor),
			preferredOrigin: flipCorner(parsedOrigin)
		};
		else return {
			preferredAnchor: parsedAnchor,
			preferredOrigin: parsedOrigin
		};
	});
	const [getMinWidth, getMinHeight, getMaxWidth, getMaxHeight] = [
		"minWidth",
		"minHeight",
		"maxWidth",
		"maxHeight"
	].map((key) => {
		const isWidth = key.endsWith("Width");
		return () => {
			const raw = props[key];
			if (raw == null) return Infinity;
			const container = data.contentEl.value?.parentElement ?? (void 0).documentElement;
			if (isNumber(raw) || /^-?[\d.]+(?:px)?$/.test(raw.trim())) return parseFloat(raw);
			if (raw.endsWith("%")) {
				const box = getElementBox(container);
				return parseFloat(raw) * (isWidth ? box.width : box.height) / 100;
			}
			return resolveCssLength(raw, container, isWidth);
		};
	});
	const offset = computed(() => {
		if (Array.isArray(props.offset)) return props.offset;
		if (isString(props.offset)) {
			const offset = props.offset.split(" ").map(parseFloat);
			if (offset.length < 2) offset.push(0);
			return offset;
		}
		return isNumber(props.offset) ? [props.offset, 0] : [0, 0];
	});
	let observe = false;
	let lastFrame = -1;
	const flipped = new CircularBuffer(4);
	const observer = new ResizeObserver(() => {
		if (!observe) return;
		requestAnimationFrame((newTime) => {
			if (newTime !== lastFrame) flipped.clear();
			requestAnimationFrame((newNewTime) => {
				lastFrame = newNewTime;
			});
		});
		if (flipped.isFull) {
			const values = flipped.values();
			if (deepEqual(values.at(-1), values.at(-3)) && !deepEqual(values.at(-1), values.at(-2))) return;
		}
		const result = updateLocation();
		if (result) flipped.push(result.flipped);
	});
	let targetBox = new Box({
		x: 0,
		y: 0,
		width: 0,
		height: 0
	});
	watch(data.target, (newTarget, oldTarget) => {
		if (oldTarget && !Array.isArray(oldTarget)) observer.unobserve(oldTarget);
		if (!Array.isArray(newTarget)) {
			if (newTarget) observer.observe(newTarget);
		} else if (!deepEqual(newTarget, oldTarget)) updateLocation();
	}, { immediate: true });
	watch(data.contentEl, (newContentEl, oldContentEl) => {
		if (oldContentEl) observer.unobserve(oldContentEl);
		if (newContentEl) observer.observe(newContentEl);
	}, { immediate: true });
	onScopeDispose(() => {
		observer.disconnect();
	});
	function updateLocation() {
		observe = false;
		requestAnimationFrame(() => observe = true);
		if (!data.target.value || !data.contentEl.value) return;
		if (Array.isArray(data.target.value) || data.target.value.offsetParent || data.target.value.getClientRects().length) targetBox = getTargetBox(data.target.value);
		const contentBox = getIntrinsicSize(data.contentEl.value, data.isRtl.value);
		const scrollParents = getScrollParents(data.contentEl.value);
		const viewportMargin = Number(props.viewportMargin);
		const minWidth = getMinWidth();
		const minHeight = getMinHeight();
		const maxWidth = getMaxWidth();
		const maxHeight = getMaxHeight();
		if (!scrollParents.length) {
			scrollParents.push((void 0).documentElement);
			if (!(data.contentEl.value.style.top && data.contentEl.value.style.left)) {
				contentBox.x -= parseFloat((void 0).documentElement.style.getPropertyValue("--v-body-scroll-x") || 0);
				contentBox.y -= parseFloat((void 0).documentElement.style.getPropertyValue("--v-body-scroll-y") || 0);
			}
		}
		const viewport = scrollParents.reduce((box, el) => {
			const scrollBox = getElementBox(el);
			if (box) return new Box({
				x: Math.max(box.left, scrollBox.left),
				y: Math.max(box.top, scrollBox.top),
				width: Math.min(box.right, scrollBox.right) - Math.max(box.left, scrollBox.left),
				height: Math.min(box.bottom, scrollBox.bottom) - Math.max(box.top, scrollBox.top)
			});
			return scrollBox;
		}, void 0);
		if (props.stickToTarget) {
			viewport.x += Math.min(viewportMargin, targetBox.x);
			viewport.y += Math.min(viewportMargin, targetBox.y);
			viewport.width = Math.max(viewport.width - viewportMargin * 2, targetBox.x + targetBox.width - viewportMargin);
			viewport.height = Math.max(viewport.height - viewportMargin * 2, targetBox.y + targetBox.height - viewportMargin);
		} else {
			viewport.x += viewportMargin;
			viewport.y += viewportMargin;
			viewport.width -= viewportMargin * 2;
			viewport.height -= viewportMargin * 2;
		}
		let placement = {
			anchor: preferredAnchor.value,
			origin: preferredOrigin.value
		};
		function checkOverflow(_placement) {
			const box = new Box(contentBox);
			let { x, y } = getOffset(anchorToPoint(_placement.anchor, targetBox), anchorToPoint(_placement.origin, box));
			switch (_placement.anchor.side) {
				case "top":
					y -= offset.value[0];
					break;
				case "bottom":
					y += offset.value[0];
					break;
				case "left":
					x -= offset.value[0];
					break;
				case "right": x += offset.value[0];
			}
			switch (_placement.anchor.align) {
				case "top":
					y -= offset.value[1];
					break;
				case "bottom":
					y += offset.value[1];
					break;
				case "left":
					x -= offset.value[1];
					break;
				case "right": x += offset.value[1];
			}
			box.x += x;
			box.y += y;
			box.width = Math.min(box.width, maxWidth);
			box.height = Math.min(box.height, maxHeight);
			return {
				overflows: getOverflow(box, viewport),
				x,
				y
			};
		}
		let x = 0;
		let y = 0;
		const available = {
			x: 0,
			y: 0
		};
		const flipped = {
			x: false,
			y: false
		};
		let resets = -1;
		while (true) {
			if (resets++ > 10) {
				consoleError("Infinite loop detected in connectedLocationStrategy");
				break;
			}
			const { x: _x, y: _y, overflows } = checkOverflow(placement);
			x += _x;
			y += _y;
			contentBox.x += _x;
			contentBox.y += _y;
			{
				const axis = getAxis(placement.anchor);
				const hasOverflowX = overflows.x.before || overflows.x.after;
				const hasOverflowY = overflows.y.before || overflows.y.after;
				let reset = false;
				["x", "y"].forEach((key) => {
					if (key === "x" && hasOverflowX && !flipped.x || key === "y" && hasOverflowY && !flipped.y) {
						const newPlacement = {
							anchor: { ...placement.anchor },
							origin: { ...placement.origin }
						};
						const flip = key === "x" ? axis === "y" ? flipAlign : flipSide : axis === "y" ? flipSide : flipAlign;
						newPlacement.anchor = flip(newPlacement.anchor);
						newPlacement.origin = flip(newPlacement.origin);
						const { overflows: newOverflows } = checkOverflow(newPlacement);
						if (newOverflows[key].before <= overflows[key].before && newOverflows[key].after <= overflows[key].after || newOverflows[key].before + newOverflows[key].after < (overflows[key].before + overflows[key].after) / 2) {
							placement = newPlacement;
							reset = flipped[key] = true;
						}
					}
				});
				if (reset) continue;
			}
			if (overflows.x.before) {
				x += overflows.x.before;
				contentBox.x += overflows.x.before;
			}
			if (overflows.x.after) {
				x -= overflows.x.after;
				contentBox.x -= overflows.x.after;
			}
			if (overflows.y.before) {
				y += overflows.y.before;
				contentBox.y += overflows.y.before;
			}
			if (overflows.y.after) {
				y -= overflows.y.after;
				contentBox.y -= overflows.y.after;
			}
			{
				const overflows = getOverflow(contentBox, viewport);
				available.x = viewport.width - overflows.x.before - overflows.x.after;
				available.y = viewport.height - overflows.y.before - overflows.y.after;
				x += overflows.x.before;
				contentBox.x += overflows.x.before;
				y += overflows.y.before;
				contentBox.y += overflows.y.before;
			}
			break;
		}
		const axis = getAxis(placement.anchor);
		const transformOrigin = props.origin !== "auto" && props.origin !== "overlap" ? parseAnchor(props.origin, data.isRtl.value) : placement.origin;
		Object.assign(contentStyles.value, {
			"--v-overlay-anchor-origin": `${placement.anchor.side} ${placement.anchor.align}`,
			transformOrigin: `${transformOrigin.side} ${transformOrigin.align}`,
			top: convertToUnit(pixelRound(y)),
			left: data.isRtl.value ? void 0 : convertToUnit(pixelRound(x)),
			right: data.isRtl.value ? convertToUnit(pixelRound(-x)) : void 0,
			minWidth: convertToUnit(axis === "y" ? Math.min(minWidth, targetBox.width) : minWidth),
			maxWidth: convertToUnit(pixelCeil(clamp(available.x, minWidth === Infinity ? 0 : minWidth, maxWidth))),
			maxHeight: convertToUnit(pixelCeil(clamp(available.y, minHeight === Infinity ? 0 : minHeight, maxHeight)))
		});
		return {
			available,
			contentBox,
			flipped
		};
	}
	watch(() => [
		preferredAnchor.value,
		preferredOrigin.value,
		props.origin,
		props.offset,
		props.minWidth,
		props.minHeight,
		props.maxWidth,
		props.maxHeight
	], () => updateLocation());
	nextTick(() => {
		const result = updateLocation();
		if (!result) return;
		const { available, contentBox } = result;
		if (contentBox.height > available.y) requestAnimationFrame(() => {
			updateLocation();
			requestAnimationFrame(() => {
				updateLocation();
			});
		});
	});
	return { updateLocation };
}
function pixelRound(val) {
	return Math.round(val * devicePixelRatio) / devicePixelRatio;
}
function pixelCeil(val) {
	return Math.ceil(val * devicePixelRatio) / devicePixelRatio;
}
//#endregion
//#region node_modules/vuetify/lib/components/VOverlay/requestNewFrame.js
var clean = true;
var frames = [];
/**
* Schedule a task to run in an animation frame on its own
* This is useful for heavy tasks that may cause jank if all ran together
*/
function requestNewFrame(cb) {
	if (!clean || frames.length) {
		frames.push(cb);
		run();
	} else {
		clean = false;
		cb();
		run();
	}
}
var raf = -1;
function run() {
	cancelAnimationFrame(raf);
	raf = requestAnimationFrame(() => {
		const frame = frames.shift();
		if (frame) frame();
		if (frames.length) run();
		else clean = true;
	});
}
//#endregion
//#region node_modules/vuetify/lib/components/VOverlay/scrollStrategies.js
var scrollStrategies = {
	none: null,
	close: closeScrollStrategy,
	block: blockScrollStrategy,
	reposition: repositionScrollStrategy
};
var makeScrollStrategyProps = propsFactory({ scrollStrategy: {
	type: [String, Function],
	default: "block",
	validator: (val) => isFunction(val) || val in scrollStrategies
} }, "VOverlay-scroll-strategies");
function closeScrollStrategy(data) {
	function onScroll(e) {
		data.isActive.value = false;
	}
	bindScroll(getTargetEl(data.target.value, data.contentEl.value), onScroll);
}
function blockScrollStrategy(data, props) {
	const offsetParent = data.root.value?.offsetParent;
	const target = getTargetEl(data.target.value, data.contentEl.value);
	const scrollElements = [.../* @__PURE__ */ new Set([...getScrollParents(target, props.contained ? offsetParent : void 0), ...getScrollParents(data.contentEl.value, props.contained ? offsetParent : void 0)])].filter((el) => !el.classList.contains("v-overlay-scroll-blocked"));
	const scrollbarWidth = (void 0).innerWidth - (void 0).documentElement.offsetWidth;
	const scrollableParent = ((el) => hasScrollbar(el) && el)(offsetParent || (void 0).documentElement);
	if (scrollableParent) data.root.value.classList.add("v-overlay--scroll-blocked");
	scrollElements.forEach((el, i) => {
		el.style.setProperty("--v-body-scroll-x", convertToUnit(-el.scrollLeft));
		el.style.setProperty("--v-body-scroll-y", convertToUnit(-el.scrollTop));
		if (el !== (void 0).documentElement || getComputedStyle(el).overflowY !== "scroll") el.style.setProperty("--v-scrollbar-offset", convertToUnit(scrollbarWidth));
		el.classList.add("v-overlay-scroll-blocked");
	});
	onScopeDispose(() => {
		scrollElements.forEach((el, i) => {
			const x = parseFloat(el.style.getPropertyValue("--v-body-scroll-x"));
			const y = parseFloat(el.style.getPropertyValue("--v-body-scroll-y"));
			const scrollBehavior = el.style.scrollBehavior;
			el.style.scrollBehavior = "auto";
			el.style.removeProperty("--v-body-scroll-x");
			el.style.removeProperty("--v-body-scroll-y");
			el.style.removeProperty("--v-scrollbar-offset");
			el.classList.remove("v-overlay-scroll-blocked");
			el.scrollLeft = -x;
			el.scrollTop = -y;
			el.style.scrollBehavior = scrollBehavior;
		});
		if (scrollableParent) data.root.value.classList.remove("v-overlay--scroll-blocked");
	});
}
function repositionScrollStrategy(data, props, scope) {
	let slow = false;
	let raf = -1;
	let ric = -1;
	function update(e) {
		requestNewFrame(() => {
			const start = performance.now();
			data.updateLocation.value?.(e);
			slow = (performance.now() - start) / (1e3 / 60) > 2;
		});
	}
	ric = (typeof requestIdleCallback === "undefined" ? (cb) => cb() : requestIdleCallback)(() => {
		scope.run(() => {
			bindScroll(getTargetEl(data.target.value, data.contentEl.value), (e) => {
				if (slow) {
					cancelAnimationFrame(raf);
					raf = requestAnimationFrame(() => {
						raf = requestAnimationFrame(() => {
							update(e);
						});
					});
				} else update(e);
			});
		});
	});
	onScopeDispose(() => {
		typeof cancelIdleCallback !== "undefined" && cancelIdleCallback(ric);
		cancelAnimationFrame(raf);
	});
}
function getTargetEl(target, contentEl) {
	return Array.isArray(target) ? (void 0).elementsFromPoint(...target).find((el) => !contentEl?.contains(el)) : target ?? contentEl;
}
function bindScroll(el, onScroll) {
	const scrollElements = [void 0, ...getScrollParents(el)];
	scrollElements.forEach((el) => {
		el.addEventListener("scroll", onScroll, { passive: true });
	});
	onScopeDispose(() => {
		scrollElements.forEach((el) => {
			el.removeEventListener("scroll", onScroll);
		});
	});
}
//#endregion
//#region node_modules/vuetify/lib/composables/delay.js
var makeDelayProps = propsFactory({
	closeDelay: [Number, String],
	openDelay: [Number, String]
}, "delay");
function useDelay(props, cb) {
	let clearDelay = () => {};
	function runDelay(isOpening, options) {
		clearDelay?.();
		const delay = isOpening ? props.openDelay : props.closeDelay;
		const normalizedDelay = Math.max(options?.minDelay ?? 0, Number(delay ?? 0));
		return new Promise((resolve) => {
			clearDelay = defer(normalizedDelay, () => {
				cb?.(isOpening);
				resolve(isOpening);
			});
		});
	}
	function runOpenDelay() {
		return runDelay(true);
	}
	function runCloseDelay(options) {
		return runDelay(false, options);
	}
	return {
		clearDelay,
		runOpenDelay,
		runCloseDelay
	};
}
//#endregion
//#region node_modules/vuetify/lib/components/VOverlay/useActivator.js
var makeActivatorProps = propsFactory({
	target: [String, Object],
	activator: [String, Object],
	activatorProps: {
		type: Object,
		default: () => ({})
	},
	openOnClick: {
		type: Boolean,
		default: void 0
	},
	openOnHover: Boolean,
	openOnFocus: {
		type: Boolean,
		default: void 0
	},
	closeOnContentClick: Boolean,
	...makeDelayProps()
}, "VOverlay-activator");
function useActivator(props, { isActive, isTop, contentEl, isSubmenu = false }) {
	const vm = getCurrentInstance$1("useActivator");
	const activatorEl = ref();
	const parentMenu = inject(VMenuSymbol, null);
	let isHovered = false;
	let isFocused = false;
	let firstEnter = true;
	const openedByHover = ref(false);
	let delayCallbackFiredOpen = false;
	const shouldCloseOnLeave = () => !isSubmenu || (parentMenu?.rootOpenedByHover?.() ?? openedByHover.value);
	const openOnFocus = computed(() => props.openOnFocus || props.openOnFocus == null && props.openOnHover);
	const openOnClick = computed(() => props.openOnClick || props.openOnClick == null && !props.openOnHover && !openOnFocus.value);
	const { runOpenDelay, runCloseDelay } = useDelay(props, (value) => {
		if (value === (props.openOnHover && isHovered || openOnFocus.value && isFocused) && !(props.openOnHover && isActive.value && !isTop.value)) {
			if (isActive.value !== value) {
				firstEnter = true;
				if (value) {
					delayCallbackFiredOpen = true;
					openedByHover.value = isHovered && props.openOnHover;
				}
			}
			isActive.value = value;
		}
	});
	let reopenLock = false;
	watch(isActive, (v) => {
		if (!v) {
			reopenLock = true;
			setTimeout(() => reopenLock = false, 50);
			openedByHover.value = false;
			delayCallbackFiredOpen = false;
			return;
		}
		if (!delayCallbackFiredOpen) openedByHover.value = false;
		delayCallbackFiredOpen = false;
	});
	const cursorTarget = ref();
	const availableEvents = {
		onClick: (e) => {
			if (reopenLock && !isActive.value) return;
			e.stopPropagation();
			activatorEl.value = e.currentTarget || e.target;
			if (!isActive.value) cursorTarget.value = [e.clientX, e.clientY];
			isActive.value = !isActive.value;
		},
		onMouseenter: (e) => {
			isHovered = true;
			activatorEl.value = e.currentTarget || e.target;
			if (props.target === "cursor") cursorTarget.value = [e.clientX, e.clientY];
			runOpenDelay();
		},
		onMousemove: (e) => {
			cursorTarget.value = [e.clientX, e.clientY];
		},
		onMouseleave: (e) => {
			isHovered = false;
			if (props.target === "cursor") isFocused = false;
			if (shouldCloseOnLeave()) runCloseDelay();
		},
		onFocus: (e) => {
			if (reopenLock) return;
			if (matchesSelector(e.target) === false) ;
			isFocused = true;
			e.stopPropagation();
			activatorEl.value = e.currentTarget || e.target;
			runOpenDelay();
		},
		onBlur: (e) => {
			const next = e.relatedTarget;
			if (!next || contentEl.value?.contains(next)) return;
			isFocused = false;
			e.stopPropagation();
			runCloseDelay({ minDelay: 1 });
		}
	};
	const activatorEvents = computed(() => {
		const events = {};
		if (openOnClick.value) events.onClick = availableEvents.onClick;
		if (props.openOnHover) {
			events.onMouseenter = availableEvents.onMouseenter;
			events.onMouseleave = availableEvents.onMouseleave;
			if (props.target === "cursor" && !openOnClick.value) events.onMousemove = availableEvents.onMousemove;
		}
		if (openOnFocus.value) {
			events.onFocus = availableEvents.onFocus;
			events.onBlur = availableEvents.onBlur;
		}
		return events;
	});
	const contentEvents = computed(() => {
		const events = {};
		if (props.openOnHover) {
			events.onMouseenter = () => {
				isHovered = true;
				runOpenDelay();
			};
			events.onMouseleave = () => {
				isHovered = false;
				if (shouldCloseOnLeave()) runCloseDelay();
			};
		}
		if (openOnFocus.value) {
			events.onFocusin = (e) => {
				if (!e.target.matches(":focus-visible")) return;
				isFocused = true;
				runOpenDelay();
			};
			events.onFocusout = (e) => {
				const next = e.relatedTarget;
				if (!next || contentEl.value?.contains(next)) return;
				isFocused = false;
				runCloseDelay({ minDelay: 1 });
			};
		}
		if (props.closeOnContentClick) {
			const menu = inject(VMenuSymbol, null);
			events.onClick = () => {
				isActive.value = false;
				menu?.closeParents();
			};
		}
		return events;
	});
	const scrimEvents = computed(() => {
		const events = {};
		if (props.openOnHover) {
			events.onMouseenter = () => {
				if (firstEnter) {
					isHovered = true;
					firstEnter = false;
					runOpenDelay();
				}
			};
			events.onMouseleave = () => {
				isHovered = false;
				if (shouldCloseOnLeave()) runCloseDelay();
			};
		}
		return events;
	});
	watch(isTop, (val) => {
		if (val && shouldCloseOnLeave() && (props.openOnHover && !isHovered && (!openOnFocus.value || !isFocused) || openOnFocus.value && !isFocused && (!props.openOnHover || !isHovered)) && !contentEl.value?.contains(getActiveElement())) runCloseDelay();
	});
	watch(isActive, (val) => {
		if (!val) setTimeout(() => {
			cursorTarget.value = void 0;
		});
	}, { flush: "post" });
	const activatorRef = templateRef();
	watchEffect(() => {
		if (!activatorRef.value) return;
		nextTick(() => {
			activatorEl.value = activatorRef.el;
		});
	});
	const targetRef = templateRef();
	const target = computed(() => {
		if (props.target === "cursor" && cursorTarget.value) return cursorTarget.value;
		if (targetRef.value) return targetRef.el;
		return getTarget(props.target, vm) || activatorEl.value;
	});
	const targetEl = computed(() => {
		return Array.isArray(target.value) ? void 0 : target.value;
	});
	watch(() => !!props.activator, (val) => {}, {
		flush: "post",
		immediate: true
	});
	onScopeDispose(() => {});
	return {
		activatorEl,
		activatorRef,
		target,
		targetEl,
		targetRef,
		activatorEvents,
		contentEvents,
		scrimEvents,
		openedByHover
	};
}
function getTarget(selector, vm) {
	if (!selector) return;
	let target;
	if (selector === "parent") {
		let el = vm?.proxy?.$el?.parentNode;
		while (el?.hasAttribute("data-no-activator")) el = el.parentNode;
		target = el;
	} else if (isString(selector)) target = (void 0).querySelector(selector);
	else if ("$el" in selector) target = selector.$el;
	else target = selector;
	return target;
}
//#endregion
//#region node_modules/vuetify/lib/composables/focusTrap.js
var makeFocusTrapProps = propsFactory({
	retainFocus: Boolean,
	captureFocus: Boolean,
	/** @deprecated */
	disableInitialFocus: Boolean
}, "focusTrap");
var registry = /* @__PURE__ */ new Map();
function useFocusTrap(props, { isActive, localTop, contentEl }) {
	const trapId = Symbol("trap");
	toRef(() => isActive.value && props.captureFocus && !props.disableInitialFocus);
	onScopeDispose(() => {
		registry.delete(trapId);
	});
}
//#endregion
//#region node_modules/vuetify/lib/composables/hydration.js
function useHydration() {
	return shallowRef(false);
}
//#endregion
//#region node_modules/vuetify/lib/composables/scopeId.js
function useScopeId() {
	const scopeId = getCurrentInstance$1("useScopeId").vnode.scopeId;
	return { scopeId: scopeId ? { [scopeId]: "" } : void 0 };
}
//#endregion
//#region node_modules/vuetify/lib/composables/stack.js
var StackSymbol = Symbol.for("vuetify:stack");
var globalStack = reactive([]);
function useStack(isActive, zIndex, disableGlobalStack) {
	const vm = getCurrentInstance$1("useStack");
	const createStackEntry = !disableGlobalStack;
	const parent = inject(StackSymbol, void 0);
	const stack = reactive({ activeChildren: /* @__PURE__ */ new Set() });
	provide(StackSymbol, stack);
	const _zIndex = shallowRef(Number(toValue(zIndex)));
	useToggleScope(isActive, () => {
		const lastZIndex = globalStack.at(-1)?.[1];
		_zIndex.value = lastZIndex ? lastZIndex + 10 : Number(toValue(zIndex));
		if (createStackEntry) globalStack.push([vm.uid, _zIndex.value]);
		parent?.activeChildren.add(vm.uid);
		onScopeDispose(() => {
			if (createStackEntry) {
				const idx = toRaw(globalStack).findIndex((v) => v[0] === vm.uid);
				globalStack.splice(idx, 1);
			}
			parent?.activeChildren.delete(vm.uid);
		});
	});
	const globalTop = shallowRef(true);
	if (createStackEntry) watchEffect(() => {
		const _isTop = globalStack.at(-1)?.[0] === vm.uid;
		setTimeout(() => globalTop.value = _isTop);
	});
	const localTop = toRef(() => !stack.activeChildren.size);
	return {
		globalTop: readonly(globalTop),
		localTop,
		stackStyles: toRef(() => ({ zIndex: _zIndex.value }))
	};
}
//#endregion
//#region node_modules/vuetify/lib/composables/teleport.js
function useTeleport(target) {
	return { teleportTarget: computed(() => {
		target();
	}) };
}
//#endregion
//#region node_modules/vuetify/lib/directives/click-outside/index.js
function defaultConditional() {
	return true;
}
function checkEvent(e, el, binding, ignoreActive = false) {
	if (!e || !ignoreActive && checkIsActive(e, binding) === false) return false;
	const root = attachedRoot(el);
	if (typeof ShadowRoot !== "undefined" && root instanceof ShadowRoot && root.host === e.target) return false;
	const value = binding.value;
	const elements = ((isFunction(value) ? void 0 : value.include) || (() => []))();
	elements.push(el);
	return !elements.some((el) => el?.contains(e.target));
}
function checkIsActive(e, binding) {
	const value = binding.value;
	return ((isFunction(value) ? void 0 : value.closeConditional) || defaultConditional)(e);
}
function directive(e, el, binding) {
	const handler = isFunction(binding.value) ? binding.value : binding.value.handler;
	e.shadowTarget = e.target;
	el._clickOutside.lastMousedownWasOutside && checkEvent(e, el, binding) && setTimeout(() => {
		checkIsActive(e, binding) && handler && handler(e);
	}, 0);
}
function handleShadow(el, callback) {
	const root = attachedRoot(el);
	callback(void 0);
	if (typeof ShadowRoot !== "undefined" && root instanceof ShadowRoot) callback(root);
}
var ClickOutside = {
	mounted(el, binding) {
		const onClick = (e) => directive(e, el, binding);
		const onMousedown = (e) => {
			el._clickOutside.lastMousedownWasOutside = checkEvent(e, el, binding, true);
		};
		handleShadow(el, (app) => {
			app.addEventListener("click", onClick, true);
			app.addEventListener("mousedown", onMousedown, true);
		});
		if (!el._clickOutside) el._clickOutside = { lastMousedownWasOutside: false };
		el._clickOutside[binding.instance.$.uid] = {
			onClick,
			onMousedown
		};
	},
	beforeUnmount(el, binding) {
		if (!el._clickOutside) return;
		handleShadow(el, (app) => {
			if (!app || !el._clickOutside?.[binding.instance.$.uid]) return;
			const { onClick, onMousedown } = el._clickOutside[binding.instance.$.uid];
			app.removeEventListener("click", onClick, true);
			app.removeEventListener("mousedown", onMousedown, true);
		});
		delete el._clickOutside[binding.instance.$.uid];
	}
};
//#endregion
//#region node_modules/vuetify/lib/components/VOverlay/VOverlay.js
var overlayActivators = /* @__PURE__ */ new WeakMap();
function Scrim(props) {
	const { modelValue, color, ...rest } = props;
	return createVNode(Transition, {
		"name": "fade-transition",
		"appear": true
	}, { default: () => [props.modelValue && createElementVNode("div", mergeProps({
		"class": ["v-overlay__scrim", props.color.backgroundColorClasses.value],
		"style": props.color.backgroundColorStyles.value
	}, rest), null)] });
}
var makeVOverlayProps = propsFactory({
	absolute: Boolean,
	attach: [
		Boolean,
		String,
		Object
	],
	closeOnBack: {
		type: Boolean,
		default: true
	},
	contained: Boolean,
	contentClass: null,
	contentProps: null,
	disabled: Boolean,
	opacity: [Number, String],
	noClickAnimation: Boolean,
	modelValue: Boolean,
	persistent: Boolean,
	scrim: {
		type: [Boolean, String],
		default: true
	},
	zIndex: {
		type: [Number, String],
		default: 2e3
	},
	...makeActivatorProps(),
	...makeComponentProps(),
	...makeDimensionProps(),
	...makeLazyProps(),
	...makeLocationStrategyProps(),
	...makeScrollStrategyProps(),
	...makeFocusTrapProps(),
	...makeThemeProps(),
	...makeTransitionProps()
}, "VOverlay");
var VOverlay = genericComponent()({
	name: "VOverlay",
	directives: { vClickOutside: ClickOutside },
	inheritAttrs: false,
	props: {
		_disableGlobalStack: Boolean,
		_submenu: Boolean,
		...omit(makeVOverlayProps(), ["disableInitialFocus"])
	},
	emits: {
		"click:outside": (e) => true,
		"update:modelValue": (value) => true,
		keydown: (e) => true,
		afterEnter: () => true,
		afterLeave: () => true
	},
	setup(props, { slots, attrs, emit }) {
		const vm = getCurrentInstance$1("VOverlay");
		const root = ref();
		const scrimEl = ref();
		const contentEl = ref();
		const model = useProxiedModel(props, "modelValue");
		const isActive = computed({
			get: () => model.value,
			set: (v) => {
				if (!(v && props.disabled)) model.value = v;
			}
		});
		const { themeClasses } = provideTheme(props);
		const { rtlClasses} = useRtl();
		const { hasContent, onAfterLeave: _onAfterLeave } = useLazy(props, isActive);
		const scrimColor = useBackgroundColor(() => {
			return isString(props.scrim) ? props.scrim : null;
		});
		const { globalTop, localTop, stackStyles } = useStack(isActive, () => props.zIndex, props._disableGlobalStack);
		const { activatorEl, activatorRef, target, targetRef, activatorEvents, contentEvents, scrimEvents, openedByHover } = useActivator(props, {
			isActive,
			isTop: localTop,
			contentEl,
			isSubmenu: props._submenu
		});
		const { teleportTarget } = useTeleport(() => {
			const target = props.attach || props.contained;
			if (target) return target;
			const rootNode = activatorEl?.value?.getRootNode() || vm.proxy?.$el?.getRootNode();
			if (rootNode instanceof ShadowRoot) return rootNode;
			return false;
		});
		const { dimensionStyles } = useDimension(props);
		const isMounted = useHydration();
		const staticLocationClasses = computed(() => {
			return props.locationStrategy === "static" ? getStaticLocationClasses(props.location) : void 0;
		});
		const { scopeId } = useScopeId();
		watch(() => props.disabled, (v) => {
			if (v) isActive.value = false;
		});
		const { contentStyles, updateLocation } = useLocationStrategies();
		const menu = inject(VMenuSymbol, null);
		if (vm.parent?.type?.name !== "VMenu") provide(VMenuSymbol, null);
		function onClickOutside(e) {
			emit("click:outside", e);
			if (!props.persistent) isActive.value = false;
			else animateClick();
			if (!props.scrim) menu?.closeParents(e);
		}
		function closeConditional(e) {
			return isActive.value && localTop.value && (!props.scrim || e.target === scrimEl.value || e instanceof MouseEvent && e.shadowTarget === scrimEl.value);
		}
		useFocusTrap(props, {
			isActive,
			localTop,
			contentEl
		});
		let openedWithActivatorFocus = false;
		watchEffect(() => {
			if (!contentEl.value) return;
			if (activatorEl.value) overlayActivators.set(contentEl.value, activatorEl.value);
			else overlayActivators.delete(contentEl.value);
		});
		function ownsFocus(activeElement) {
			let current = activeElement;
			const visited = /* @__PURE__ */ new Set();
			while (current) {
				const el = current.closest(".v-overlay__content");
				if (!el || visited.has(el)) return false;
				if (el === contentEl.value) return true;
				visited.add(el);
				current = overlayActivators.get(el) ?? null;
			}
			return false;
		}
		function returnFocusToActivator() {
			const el = activatorEl.value;
			if (!el || !el.isConnected) return;
			if (el.closest(".v-overlay__content")) return;
			if (contentEl.value?._clickOutside?.lastMousedownWasOutside) return;
			const activeEl = getActiveElement();
			if (!((!activeEl || activeEl === (void 0).body) && openedWithActivatorFocus || activeEl === el || el.contains(activeEl) || ownsFocus(activeEl))) return;
			const parent = el.parentElement;
			const focusableInParent = parent ? focusableChildren(parent) : [];
			let target;
			if (focusableInParent.includes(el)) target = el;
			else {
				const focusableWithin = focusableChildren(el);
				target = focusableWithin.find((x) => x.tagName === "INPUT" || x.tagName === "TEXTAREA") ?? focusableWithin[0];
			}
			target?.focus({ preventScroll: true });
		}
		watch(isActive, (val) => {
			if (val) {
				const activeEl = getActiveElement();
				const el = activatorEl.value;
				openedWithActivatorFocus = !!el && (activeEl === el || el.contains(activeEl));
				if (contentEl.value) contentEl.value.inert = false;
				if (contentEl.value?._clickOutside) contentEl.value._clickOutside.lastMousedownWasOutside = false;
			} else {
				if (contentEl.value) contentEl.value.inert = true;
				returnFocusToActivator();
			}
		}, { flush: "post" });
		function onKeydownSelf(e) {
			if (e.key === "Escape" && !globalTop.value) return;
			emit("keydown", e);
		}
		useRouter();
		useToggleScope(() => props.closeOnBack, () => {
		});
		const top = ref();
		watch(() => isActive.value && (props.absolute || props.contained) && teleportTarget.value == null, (val) => {
			if (val) {
				const scrollParent = getScrollParent(root.value);
				if (scrollParent && scrollParent !== (void 0).scrollingElement) top.value = scrollParent.scrollTop;
			}
		});
		function animateClick() {
			if (props.noClickAnimation) return;
			contentEl.value && animate(contentEl.value, [
				{ transformOrigin: "center" },
				{ transform: "scale(1.03)" },
				{ transformOrigin: "center" }
			], {
				duration: 150,
				easing: "cubic-bezier(0.4, 0, 0.2, 1)"
			});
		}
		function onAfterEnter() {
			emit("afterEnter");
		}
		function onAfterLeave() {
			_onAfterLeave();
			emit("afterLeave");
		}
		useRender(() => createElementVNode(Fragment, null, [slots.activator?.({
			isActive: isActive.value,
			targetRef,
			props: mergeProps({ ref: activatorRef }, activatorEvents.value, props.activatorProps)
		}), isMounted.value && hasContent.value && createVNode(Teleport, {
			"disabled": !teleportTarget.value,
			"to": teleportTarget.value
		}, { default: () => [createElementVNode("div", mergeProps({
			"class": [
				"v-overlay",
				{
					"v-overlay--absolute": props.absolute || props.contained,
					"v-overlay--active": isActive.value,
					"v-overlay--contained": props.contained
				},
				staticLocationClasses.value,
				themeClasses.value,
				rtlClasses.value,
				props.class
			],
			"style": [
				stackStyles.value,
				{
					"--v-overlay-opacity": props.opacity,
					top: convertToUnit(top.value)
				},
				props.style
			],
			"ref": root,
			"onKeydown": onKeydownSelf
		}, scopeId, attrs), [createVNode(Scrim, mergeProps({
			"color": scrimColor,
			"modelValue": isActive.value && !!props.scrim,
			"ref": scrimEl
		}, scrimEvents.value), null), createVNode(MaybeTransition, {
			"appear": true,
			"persisted": true,
			"transition": props.transition,
			"target": target.value,
			"onAfterEnter": onAfterEnter,
			"onAfterLeave": onAfterLeave
		}, { default: () => [withDirectives(createElementVNode("div", mergeProps({
			"ref": contentEl,
			"class": ["v-overlay__content", props.contentClass],
			"style": [dimensionStyles.value, contentStyles.value]
		}, contentEvents.value, props.contentProps), [slots.default?.({ isActive })]), [[vShow, isActive.value], [ClickOutside, {
			handler: onClickOutside,
			closeConditional,
			include: () => {
				if (!isActive.value) return [];
				return [activatorEl.value, ...Array.from((void 0).querySelectorAll(".v-overlay__content")).filter(ownsFocus)];
			}
		}]])] })])] })]));
		return {
			activatorEl,
			scrimEl,
			target,
			animateClick,
			contentEl,
			rootEl: root,
			globalTop,
			localTop,
			updateLocation,
			openedByHover
		};
	}
});

export { VMenuSymbol as V, VOverlay as a, useFocusTrap as b, useDelay as c, makeFocusTrapProps as d, makeDelayProps as e, makeVOverlayProps as m, useScopeId as u };
//# sourceMappingURL=VOverlay-o7S2VmWV.mjs.map
