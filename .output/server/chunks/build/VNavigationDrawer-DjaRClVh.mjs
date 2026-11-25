import { g as genericComponent, S as useRtl, x as provideTheme, ab as useDisplay, K as useProxiedModel, aC as useLayout, aP as resolveSize, V as useToggleScope, aM as useLayoutItem, i as isString, z as provideDefaults, f as useRender, y as isBoolean, j as convertToUnit, p as propsFactory, m as makeThemeProps, L as omit, aO as makeLayoutItemProps, ae as makeDisplayProps, k as makeComponentProps } from '../virtual/entry.mjs';
import { a as useRounded, t as toPhysical, m as makeRoundedProps } from './intersect-CAzPcS77.mjs';
import { u as useScopeId, b as useFocusTrap, c as useDelay, d as makeFocusTrapProps, e as makeDelayProps } from './VOverlay-o7S2VmWV.mjs';
import { u as useBorder, a as useElevation, r as useRouter, V as VDefaultsProvider, l as makeElevationProps, n as makeBorderProps } from './ripple-CvOu6p4v.mjs';
import { c as useBackgroundColor, m as makeTagProps } from './tag-1e3wh9iN.mjs';
import { V as VImg } from './VBadge-D78xtx_J.mjs';
import { u as useSsrBoot } from './ssrBoot-D5Sn8-vF.mjs';
import { ref, shallowRef, computed, toRef, watch, readonly, createElementVNode, Fragment, createVNode, mergeProps, Transition, watchEffect, onScopeDispose, nextTick } from 'vue';

//#region node_modules/vuetify/lib/components/VNavigationDrawer/sticky.js
function useSticky({ rootEl, isSticky, layoutItemStyles }) {
	const isStuck = shallowRef(false);
	const stuckPosition = shallowRef(0);
	return {
		isStuck,
		stickyStyles: computed(() => {
			const side = isBoolean(isStuck.value) ? "top" : isStuck.value;
			return [isSticky.value ? {
				top: "auto",
				bottom: "auto",
				height: void 0
			} : void 0, isStuck.value ? { [side]: convertToUnit(stuckPosition.value) } : { top: layoutItemStyles.value.top }];
		})
	};
}
//#endregion
//#region node_modules/vuetify/lib/components/VNavigationDrawer/touch.js
function useTouch({ el, isActive, isTemporary, width, touchless, position }) {
	computed(() => ["left", "right"].includes(position.value));
	const isDragging = shallowRef(false);
	const dragProgress = shallowRef(0);
	shallowRef(0);
	const dragStyles = computed(() => {
		return isDragging.value ? {
			transform: position.value === "left" ? `translateX(calc(-100% + ${dragProgress.value * width.value}px))` : position.value === "right" ? `translateX(calc(100% - ${dragProgress.value * width.value}px))` : position.value === "top" ? `translateY(calc(-100% + ${dragProgress.value * width.value}px))` : position.value === "bottom" ? `translateY(calc(100% - ${dragProgress.value * width.value}px))` : oops(),
			transition: "none"
		} : void 0;
	});
	useToggleScope(isDragging, () => {
		const transform = el.value?.style.transform ?? null;
		const transition = el.value?.style.transition ?? null;
		watchEffect(() => {
			el.value?.style.setProperty("transform", dragStyles.value?.transform || "none");
			el.value?.style.setProperty("transition", dragStyles.value?.transition || null);
		});
		onScopeDispose(() => {
			el.value?.style.setProperty("transform", transform);
			el.value?.style.setProperty("transition", transition);
		});
	});
	return {
		isDragging,
		dragProgress,
		dragStyles
	};
}
function oops() {
	throw new Error();
}
//#endregion
//#region node_modules/vuetify/lib/components/VNavigationDrawer/VNavigationDrawer.js
var locations = [
	"start",
	"end",
	"left",
	"right",
	"top",
	"bottom"
];
var makeVNavigationDrawerProps = propsFactory({
	color: String,
	disableResizeWatcher: Boolean,
	disableRouteWatcher: Boolean,
	expandOnHover: Boolean,
	floating: Boolean,
	modelValue: {
		type: Boolean,
		default: null
	},
	permanent: Boolean,
	rail: {
		type: Boolean,
		default: null
	},
	railWidth: {
		type: [Number, String],
		default: 56
	},
	scrim: {
		type: [Boolean, String],
		default: true
	},
	image: String,
	temporary: Boolean,
	persistent: Boolean,
	touchless: Boolean,
	width: {
		type: [Number, String],
		default: 256
	},
	location: {
		type: String,
		default: "start",
		validator: (value) => locations.includes(value)
	},
	sticky: Boolean,
	...makeBorderProps(),
	...makeComponentProps(),
	...makeDelayProps(),
	...makeDisplayProps({ mobile: null }),
	...makeElevationProps(),
	...makeLayoutItemProps(),
	...makeRoundedProps(),
	...omit(makeFocusTrapProps(), ["disableInitialFocus"]),
	...makeTagProps({ tag: "nav" }),
	...makeThemeProps()
}, "VNavigationDrawer");
var VNavigationDrawer = genericComponent()({
	name: "VNavigationDrawer",
	props: makeVNavigationDrawerProps(),
	emits: {
		"update:modelValue": (val) => true,
		"update:rail": (val) => true
	},
	setup(props, { attrs, emit, slots }) {
		const { isRtl } = useRtl();
		const { themeClasses } = provideTheme(props);
		const { borderClasses } = useBorder(props);
		const { backgroundColorClasses, backgroundColorStyles } = useBackgroundColor(() => props.color);
		const { elevationClasses } = useElevation(props);
		const { displayClasses, mobile } = useDisplay(props);
		const { roundedClasses, roundedStyles } = useRounded(props);
		const router = useRouter();
		const isActive = useProxiedModel(props, "modelValue", null, (v) => !!v);
		const { ssrBootStyles } = useSsrBoot();
		const { scopeId } = useScopeId();
		const rootEl = ref();
		const isHovering = shallowRef(false);
		const { runOpenDelay, runCloseDelay } = useDelay(props, (value) => {
			isHovering.value = value;
		});
		const { layoutRect } = useLayout();
		const location = computed(() => toPhysical(props.location, isRtl.value));
		const isVertical = computed(() => location.value === "top" || location.value === "bottom");
		const layoutSpan = computed(() => (isVertical.value ? layoutRect.value?.height : layoutRect.value?.width) ?? 0);
		const width = computed(() => {
			return props.rail && props.expandOnHover && isHovering.value ? props.width : props.rail ? props.railWidth : props.width;
		});
		const widthPx = computed(() => resolveSize(width.value, layoutSpan.value));
		const isPersistent = toRef(() => props.persistent);
		const isTemporary = computed(() => !props.permanent && (mobile.value || props.temporary));
		const isSticky = computed(() => props.sticky && !isTemporary.value && location.value !== "bottom");
		useFocusTrap(props, {
			isActive,
			localTop: isTemporary,
			contentEl: rootEl
		});
		useToggleScope(() => props.expandOnHover && props.rail != null, () => {
			watch(isHovering, (val) => emit("update:rail", !val));
		});
		useToggleScope(() => !props.disableResizeWatcher, () => {
			watch(isTemporary, (val) => !props.permanent && nextTick(() => isActive.value = !val));
		});
		useToggleScope(() => !props.disableRouteWatcher && !!router, () => {
			watch(router.currentRoute, () => isTemporary.value && (isActive.value = false));
		});
		watch(() => props.permanent, (val) => {
			if (val) isActive.value = true;
		});
		if (props.modelValue == null && !isTemporary.value) isActive.value = props.permanent || !mobile.value;
		const { isDragging, dragProgress } = useTouch({
			el: rootEl,
			isActive,
			isTemporary,
			width: widthPx,
			touchless: toRef(() => props.touchless),
			position: location
		});
		const layoutSize = computed(() => {
			const size = isTemporary.value ? 0 : props.rail && props.expandOnHover ? props.railWidth : width.value;
			return isDragging.value ? resolveSize(size, layoutSpan.value) * dragProgress.value : size;
		});
		const { layoutItemStyles, layoutItemScrimStyles } = useLayoutItem({
			id: props.name,
			order: computed(() => parseInt(props.order, 10)),
			position: location,
			layoutSize,
			elementSize: width,
			active: readonly(isActive),
			disableTransitions: toRef(() => isDragging.value),
			absolute: computed(() => props.absolute || isSticky.value && !isString(isStuck.value))
		});
		const { isStuck, stickyStyles } = useSticky({
			rootEl,
			isSticky,
			layoutItemStyles
		});
		const scrimColor = useBackgroundColor(() => {
			return isString(props.scrim) ? props.scrim : null;
		});
		const scrimStyles = computed(() => ({
			...isDragging.value ? {
				opacity: dragProgress.value * .2,
				transition: "none"
			} : void 0,
			...layoutItemScrimStyles.value
		}));
		provideDefaults({ VList: { bgColor: "transparent" } });
		useRender(() => {
			const hasImage = slots.image || props.image;
			return createElementVNode(Fragment, null, [createVNode(props.tag, mergeProps({
				"ref": rootEl,
				"onMouseenter": runOpenDelay,
				"onMouseleave": runCloseDelay,
				"class": [
					"v-navigation-drawer",
					`v-navigation-drawer--${location.value}`,
					{
						"v-navigation-drawer--expand-on-hover": props.expandOnHover,
						"v-navigation-drawer--floating": props.floating,
						"v-navigation-drawer--is-hovering": isHovering.value,
						"v-navigation-drawer--rail": props.rail,
						"v-navigation-drawer--temporary": isTemporary.value,
						"v-navigation-drawer--persistent": isPersistent.value,
						"v-navigation-drawer--active": isActive.value,
						"v-navigation-drawer--sticky": isSticky.value
					},
					themeClasses.value,
					backgroundColorClasses.value,
					borderClasses.value,
					displayClasses.value,
					elevationClasses.value,
					roundedClasses.value,
					props.class
				],
				"style": [
					backgroundColorStyles.value,
					layoutItemStyles.value,
					ssrBootStyles.value,
					stickyStyles.value,
					roundedStyles.value,
					props.style
				],
				"inert": !isActive.value
			}, scopeId, attrs), { default: () => [
				hasImage && createElementVNode("div", {
					"key": "image",
					"class": "v-navigation-drawer__img"
				}, [!slots.image ? createVNode(VImg, {
					"key": "image-img",
					"alt": "",
					"cover": true,
					"height": "inherit",
					"src": props.image
				}, null) : createVNode(VDefaultsProvider, {
					"key": "image-defaults",
					"disabled": !props.image,
					"defaults": { VImg: {
						alt: "",
						cover: true,
						height: "inherit",
						src: props.image
					} }
				}, slots.image)]),
				slots.prepend && createElementVNode("div", { "class": "v-navigation-drawer__prepend" }, [slots.prepend?.()]),
				createElementVNode("div", { "class": "v-navigation-drawer__content" }, [slots.default?.()]),
				slots.append && createElementVNode("div", { "class": "v-navigation-drawer__append" }, [slots.append?.()])
			] }), createVNode(Transition, { "name": "fade-transition" }, { default: () => [isTemporary.value && (isDragging.value || isActive.value) && !!props.scrim && createElementVNode("div", mergeProps({
				"class": ["v-navigation-drawer__scrim", scrimColor.backgroundColorClasses.value],
				"style": [scrimStyles.value, scrimColor.backgroundColorStyles.value],
				"onClick": () => {
					if (isPersistent.value) return;
					isActive.value = false;
				}
			}, scopeId), null)] })]);
		});
		return { isStuck };
	}
});

export { VNavigationDrawer as V };
//# sourceMappingURL=VNavigationDrawer-DjaRClVh.mjs.map
