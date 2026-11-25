import { g as genericComponent, aL as createLayout, f as useRender, K as useProxiedModel, V as useToggleScope, aM as useLayoutItem, L as omit, p as propsFactory, aN as makeLayoutProps, k as makeComponentProps, U as clamp, x as provideTheme, S as useRtl, z as provideDefaults, j as convertToUnit, aO as makeLayoutItemProps, m as makeThemeProps } from '../virtual/entry.mjs';
import { u as useLocation, a as useRounded, m as makeRoundedProps, b as makeLocationProps } from './intersect-CAzPcS77.mjs';
import { u as useBorder, a as useElevation, V as VDefaultsProvider, l as makeElevationProps, n as makeBorderProps } from './ripple-CvOu6p4v.mjs';
import { c as useBackgroundColor, m as makeTagProps } from './tag-1e3wh9iN.mjs';
import { u as useDimension, m as makeDimensionProps } from './dimensions-BH5nq_OX.mjs';
import { d as VExpandTransition } from './transitions-B-gL5Oud.mjs';
import { V as VImg } from './VBadge-D78xtx_J.mjs';
import { u as useSsrBoot } from './ssrBoot-D5Sn8-vF.mjs';
import { V as VBtn, m as makeVBtnProps } from './VBtn-Bt6xQv9L.mjs';
import { createElementVNode, normalizeStyle, normalizeClass, ref, computed, toRef, shallowRef, createVNode, mergeProps, watch, watchEffect } from 'vue';

//#region node_modules/vuetify/lib/components/VToolbar/VToolbarTitle.js
var makeVToolbarTitleProps = propsFactory({
	text: String,
	...makeComponentProps(),
	...makeTagProps()
}, "VToolbarTitle");
var VToolbarTitle = genericComponent()({
	name: "VToolbarTitle",
	props: makeVToolbarTitleProps(),
	setup(props, { slots }) {
		useRender(() => {
			const hasText = !!(slots.default || slots.text || props.text);
			return createVNode(props.tag, {
				"class": normalizeClass(["v-toolbar-title", props.class]),
				"style": normalizeStyle(props.style)
			}, { default: () => [hasText && createElementVNode("div", { "class": "v-toolbar-title__placeholder" }, [slots.text ? slots.text() : props.text, slots.default?.()])] });
		});
		return {};
	}
});
//#endregion
//#region node_modules/vuetify/lib/components/VToolbar/VToolbar.js
var allowedDensities = [
	null,
	"prominent",
	"default",
	"comfortable",
	"compact"
];
var makeVToolbarProps = propsFactory({
	absolute: Boolean,
	collapse: Boolean,
	collapsePosition: {
		type: String,
		default: "start"
	},
	color: String,
	density: {
		type: String,
		default: "default",
		validator: (v) => allowedDensities.includes(v)
	},
	extended: {
		type: Boolean,
		default: null
	},
	extensionHeight: {
		type: [Number, String],
		default: 48
	},
	flat: Boolean,
	floating: Boolean,
	height: {
		type: [Number, String],
		default: 64
	},
	image: String,
	title: String,
	...makeBorderProps(),
	...makeComponentProps(),
	...makeElevationProps(),
	...makeLocationProps(),
	...makeRoundedProps(),
	...makeTagProps({ tag: "header" }),
	...makeThemeProps()
}, "VToolbar");
var VToolbar = genericComponent()({
	name: "VToolbar",
	props: makeVToolbarProps(),
	setup(props, { slots }) {
		const { backgroundColorClasses, backgroundColorStyles } = useBackgroundColor(() => props.color);
		const { borderClasses } = useBorder(props);
		const { elevationClasses } = useElevation(props);
		const { locationStyles } = useLocation(props);
		const { roundedClasses, roundedStyles } = useRounded(props);
		const { themeClasses } = provideTheme(props);
		const { rtlClasses } = useRtl();
		const isExtended = shallowRef(props.extended === null ? !!slots.extension?.() : props.extended);
		const contentHeight = computed(() => parseInt(Number(props.height) + (props.density === "prominent" ? Number(props.height) : 0) - (props.density === "comfortable" ? 8 : 0) - (props.density === "compact" ? 16 : 0), 10));
		const extensionHeight = computed(() => isExtended.value ? parseInt(Number(props.extensionHeight) + (props.density === "prominent" ? Number(props.extensionHeight) : 0) - (props.density === "comfortable" ? 4 : 0) - (props.density === "compact" ? 8 : 0), 10) : 0);
		provideDefaults({ VBtn: { variant: "text" } });
		useRender(() => {
			const hasTitle = !!(props.title || slots.title);
			const hasImage = !!(slots.image || props.image);
			const extension = slots.extension?.();
			isExtended.value = props.extended === null ? !!extension : props.extended;
			return createVNode(props.tag, {
				"class": normalizeClass([
					"v-toolbar",
					`v-toolbar--collapse-${props.collapsePosition}`,
					{
						"v-toolbar--absolute": props.absolute,
						"v-toolbar--collapse": props.collapse,
						"v-toolbar--flat": props.flat,
						"v-toolbar--floating": props.floating,
						[`v-toolbar--density-${props.density}`]: true
					},
					backgroundColorClasses.value,
					borderClasses.value,
					elevationClasses.value,
					roundedClasses.value,
					themeClasses.value,
					rtlClasses.value,
					props.class
				]),
				"style": normalizeStyle([
					backgroundColorStyles.value,
					locationStyles.value,
					roundedStyles.value,
					props.style
				])
			}, { default: () => [
				hasImage && createElementVNode("div", {
					"key": "image",
					"class": "v-toolbar__image"
				}, [!slots.image ? createVNode(VImg, {
					"key": "image-img",
					"cover": true,
					"src": props.image
				}, null) : createVNode(VDefaultsProvider, {
					"key": "image-defaults",
					"disabled": !props.image,
					"defaults": { VImg: {
						cover: true,
						src: props.image
					} }
				}, slots.image)]),
				createVNode(VDefaultsProvider, { "defaults": { VTabs: { height: convertToUnit(contentHeight.value) } } }, { default: () => [createElementVNode("div", {
					"class": "v-toolbar__content",
					"style": { height: convertToUnit(contentHeight.value) }
				}, [
					slots.prepend && createElementVNode("div", { "class": "v-toolbar__prepend" }, [slots.prepend?.()]),
					hasTitle && createVNode(VToolbarTitle, {
						"key": "title",
						"text": props.title
					}, { text: slots.title }),
					slots.default?.(),
					slots.append && createElementVNode("div", { "class": "v-toolbar__append" }, [slots.append?.()])
				])] }),
				createVNode(VDefaultsProvider, { "defaults": { VTabs: { height: convertToUnit(extensionHeight.value) } } }, { default: () => [createVNode(VExpandTransition, null, { default: () => [isExtended.value && createElementVNode("div", {
					"class": "v-toolbar__extension",
					"style": { height: convertToUnit(extensionHeight.value) }
				}, [extension])] })] })
			] });
		});
		return {
			contentHeight,
			extensionHeight
		};
	}
});
//#endregion
//#region node_modules/vuetify/lib/composables/scroll.js
var makeScrollProps = propsFactory({
	scrollTarget: { type: String },
	scrollThreshold: {
		type: [String, Number],
		default: 300
	}
}, "scroll");
function useScroll(props, args = {}) {
	const { canScroll, layoutSize } = args;
	let previousScroll = 0;
	let previousScrollHeight = 0;
	const target = ref(null);
	const currentScroll = shallowRef(0);
	const savedScroll = shallowRef(0);
	const currentThreshold = shallowRef(0);
	const isScrollActive = shallowRef(false);
	const isScrollingUp = shallowRef(false);
	const isAtBottom = shallowRef(false);
	const reachedBottomWhileScrollingDown = shallowRef(false);
	const hasEnoughScrollableSpace = shallowRef(true);
	const scrollThreshold = computed(() => {
		return Number(props.scrollThreshold);
	});
	/**
	* 1: at top
	* 0: at threshold
	*/
	const scrollRatio = computed(() => {
		return clamp((scrollThreshold.value - currentScroll.value) / scrollThreshold.value || 0);
	});
	function getScrollMetrics(targetEl) {
		return {
			clientHeight: "window" in targetEl ? (void 0).innerHeight : targetEl.clientHeight,
			scrollHeight: "window" in targetEl ? (void 0).documentElement.scrollHeight : targetEl.scrollHeight
		};
	}
	function checkScrollableSpace() {
		const targetEl = target.value;
		if (!targetEl) return;
		const { clientHeight, scrollHeight } = getScrollMetrics(targetEl);
		const maxScrollableDistance = scrollHeight - clientHeight;
		const elementHeight = layoutSize?.value || 0;
		const minRequiredDistance = scrollThreshold.value + elementHeight;
		hasEnoughScrollableSpace.value = maxScrollableDistance > minRequiredDistance;
	}
	function onScroll() {
		const targetEl = target.value;
		if (!targetEl || canScroll && !canScroll.value) return;
		previousScroll = currentScroll.value;
		currentScroll.value = "window" in targetEl ? targetEl.pageYOffset : targetEl.scrollTop;
		const currentScrollHeight = targetEl instanceof Window ? (void 0).documentElement.scrollHeight : targetEl.scrollHeight;
		if (previousScrollHeight !== currentScrollHeight) {
			if (currentScrollHeight > previousScrollHeight) checkScrollableSpace();
			previousScrollHeight = currentScrollHeight;
		}
		isScrollingUp.value = currentScroll.value < previousScroll;
		currentThreshold.value = Math.abs(currentScroll.value - scrollThreshold.value);
		const { clientHeight, scrollHeight } = getScrollMetrics(targetEl);
		const atBottom = currentScroll.value + clientHeight >= scrollHeight - 5;
		if (!isScrollingUp.value && atBottom && currentScroll.value >= scrollThreshold.value && hasEnoughScrollableSpace.value) reachedBottomWhileScrollingDown.value = true;
		const scrollJumped = Math.abs(currentScroll.value - previousScroll) > 100;
		const atTop = currentScroll.value <= 5;
		if (isScrollingUp.value && previousScroll - currentScroll.value > 1 && !atBottom || scrollJumped && currentScroll.value < scrollThreshold.value || atTop) reachedBottomWhileScrollingDown.value = false;
		isAtBottom.value = atBottom;
	}
	watch(isScrollingUp, () => {
		savedScroll.value = savedScroll.value || currentScroll.value;
	});
	watch(isScrollActive, () => {
		savedScroll.value = 0;
	});
	canScroll && watch(canScroll, onScroll, { immediate: true });
	return {
		scrollThreshold,
		currentScroll,
		currentThreshold,
		isScrollActive,
		scrollRatio,
		isScrollingUp,
		savedScroll,
		isAtBottom,
		reachedBottomWhileScrollingDown,
		hasEnoughScrollableSpace
	};
}
//#endregion
//#region node_modules/vuetify/lib/components/VAppBar/VAppBar.js
var makeVAppBarProps = propsFactory({
	scrollBehavior: String,
	modelValue: {
		type: Boolean,
		default: true
	},
	location: {
		type: String,
		default: "top",
		validator: (value) => ["top", "bottom"].includes(value)
	},
	...omit(makeVToolbarProps(), ["location"]),
	...makeLayoutItemProps(),
	...makeScrollProps(),
	height: {
		type: [Number, String],
		default: 64
	}
}, "VAppBar");
var VAppBar = genericComponent()({
	name: "VAppBar",
	props: makeVAppBarProps(),
	emits: { "update:modelValue": (value) => true },
	setup(props, { slots }) {
		const vToolbarRef = ref();
		const isActive = useProxiedModel(props, "modelValue");
		const scrollBehavior = computed(() => {
			const behavior = new Set(props.scrollBehavior?.split(" ") ?? []);
			return {
				hide: behavior.has("hide"),
				fullyHide: behavior.has("fully-hide"),
				inverted: behavior.has("inverted"),
				collapse: behavior.has("collapse"),
				elevate: behavior.has("elevate"),
				fadeImage: behavior.has("fade-image")
			};
		});
		const { currentScroll, scrollThreshold, isScrollingUp, scrollRatio, isAtBottom, reachedBottomWhileScrollingDown, hasEnoughScrollableSpace } = useScroll(props, {
			canScroll: computed(() => {
				const behavior = scrollBehavior.value;
				return behavior.hide || behavior.fullyHide || behavior.inverted || behavior.collapse || behavior.elevate || behavior.fadeImage || !isActive.value;
			}),
			layoutSize: computed(() => {
				return (vToolbarRef.value?.contentHeight ?? 0) + (vToolbarRef.value?.extensionHeight ?? 0);
			})
		});
		const canHide = toRef(() => scrollBehavior.value.hide || scrollBehavior.value.fullyHide);
		const isCollapsed = computed(() => props.collapse || scrollBehavior.value.collapse && (scrollBehavior.value.inverted ? scrollRatio.value > 0 : scrollRatio.value === 0));
		const isFlat = computed(() => props.flat || scrollBehavior.value.fullyHide && !isActive.value || scrollBehavior.value.elevate && (scrollBehavior.value.inverted ? currentScroll.value > 0 : currentScroll.value === 0));
		const opacity = computed(() => scrollBehavior.value.fadeImage ? scrollBehavior.value.inverted ? 1 - scrollRatio.value : scrollRatio.value : void 0);
		const height = computed(() => {
			if (scrollBehavior.value.hide && scrollBehavior.value.inverted) return 0;
			const height = vToolbarRef.value?.contentHeight ?? 0;
			const extensionHeight = vToolbarRef.value?.extensionHeight ?? 0;
			if (!canHide.value) return height + extensionHeight;
			return currentScroll.value < scrollThreshold.value || scrollBehavior.value.fullyHide ? height + extensionHeight : height;
		});
		useToggleScope(() => !!props.scrollBehavior, () => {
			watchEffect(() => {
				if (!canHide.value) {
					isActive.value = true;
					return;
				}
				if (scrollBehavior.value.inverted) {
					isActive.value = currentScroll.value > scrollThreshold.value;
					return;
				}
				if (!hasEnoughScrollableSpace.value) {
					isActive.value = true;
					return;
				}
				if (reachedBottomWhileScrollingDown.value) {
					isActive.value = false;
					return;
				}
				isActive.value = isScrollingUp.value && !isAtBottom.value || currentScroll.value < scrollThreshold.value;
			});
		});
		const { ssrBootStyles } = useSsrBoot();
		const { layoutItemStyles } = useLayoutItem({
			id: props.name,
			order: computed(() => parseInt(props.order, 10)),
			position: toRef(() => props.location),
			layoutSize: height,
			elementSize: shallowRef(void 0),
			active: isActive,
			absolute: toRef(() => props.absolute)
		});
		useRender(() => {
			const toolbarProps = omit(VToolbar.filterProps(props), ["location"]);
			return createVNode(VToolbar, mergeProps({
				"ref": vToolbarRef,
				"class": [
					"v-app-bar",
					{ "v-app-bar--bottom": props.location === "bottom" },
					props.class
				],
				"style": [{
					...layoutItemStyles.value,
					"--v-toolbar-image-opacity": opacity.value,
					height: void 0,
					...ssrBootStyles.value
				}, props.style]
			}, toolbarProps, {
				"collapse": isCollapsed.value,
				"flat": isFlat.value
			}), slots);
		});
		return {};
	}
});
//#endregion
//#region node_modules/vuetify/lib/components/VAppBar/VAppBarNavIcon.js
var makeVAppBarNavIconProps = propsFactory({ ...omit(makeVBtnProps({
	icon: "$menu",
	variant: "text"
}), ["spaced"]) }, "VAppBarNavIcon");
var VAppBarNavIcon = genericComponent()({
	name: "VAppBarNavIcon",
	props: makeVAppBarNavIconProps(),
	setup(props, { slots }) {
		useRender(() => createVNode(VBtn, mergeProps(props, { "class": ["v-app-bar-nav-icon"] }), slots));
		return {};
	}
});
//#endregion
//#region node_modules/vuetify/lib/components/VLayout/VLayout.js
var makeVLayoutProps = propsFactory({
	...makeComponentProps(),
	...makeDimensionProps(),
	...makeLayoutProps()
}, "VLayout");
var VLayout = genericComponent()({
	name: "VLayout",
	props: makeVLayoutProps(),
	setup(props, { slots }) {
		const { layoutClasses, layoutStyles, getLayoutItem, items, layoutRef } = createLayout(props);
		const { dimensionStyles } = useDimension(props);
		useRender(() => createElementVNode("div", {
			"ref": layoutRef,
			"class": normalizeClass([layoutClasses.value, props.class]),
			"style": normalizeStyle([
				dimensionStyles.value,
				layoutStyles.value,
				props.style
			])
		}, [slots.default?.()]));
		return {
			getLayoutItem,
			items
		};
	}
});

export { VLayout as V, VAppBar as a, VAppBarNavIcon as b };
//# sourceMappingURL=VLayout-CFV1AAlD.mjs.map
