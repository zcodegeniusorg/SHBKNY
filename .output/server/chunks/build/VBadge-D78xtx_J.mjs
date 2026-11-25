import { g as genericComponent, E as useLocale, c as useTheme, f as useRender, F as pickWithRest, j as convertToUnit, G as getCurrentInstance$1, H as isObject, J as filterInputAttrs, p as propsFactory, I as IconValue, m as makeThemeProps, k as makeComponentProps } from '../virtual/entry.mjs';
import { a as useRounded, u as useLocation, M as MaybeTransition, I as Intersect, c as makeTransitionProps, m as makeRoundedProps, b as makeLocationProps } from './intersect-CAzPcS77.mjs';
import { c as useBackgroundColor, a as useTextColor, m as makeTagProps } from './tag-1e3wh9iN.mjs';
import { u as useDimension, V as VIcon, m as makeDimensionProps } from './dimensions-BH5nq_OX.mjs';
import { createVNode, mergeProps, createElementVNode, withDirectives, vShow, shallowRef, ref, computed, watch, nextTick, toRef, Fragment, normalizeStyle, normalizeClass } from 'vue';

//#region node_modules/vuetify/lib/components/VResponsive/VResponsive.js
function useAspectStyles(props) {
	return { aspectStyles: computed(() => {
		const ratio = Number(props.aspectRatio);
		return ratio ? { paddingBottom: String(1 / ratio * 100) + "%" } : void 0;
	}) };
}
var makeVResponsiveProps = propsFactory({
	aspectRatio: [String, Number],
	contentClass: null,
	inline: Boolean,
	...makeComponentProps(),
	...makeDimensionProps()
}, "VResponsive");
var VResponsive = genericComponent()({
	name: "VResponsive",
	props: makeVResponsiveProps(),
	setup(props, { slots }) {
		const { aspectStyles } = useAspectStyles(props);
		const { dimensionStyles } = useDimension(props);
		useRender(() => createElementVNode("div", {
			"class": normalizeClass([
				"v-responsive",
				{ "v-responsive--inline": props.inline },
				props.class
			]),
			"style": normalizeStyle([dimensionStyles.value, props.style])
		}, [
			createElementVNode("div", {
				"class": "v-responsive__sizer",
				"style": normalizeStyle(aspectStyles.value)
			}, null),
			slots.additional?.(),
			slots.default && createElementVNode("div", { "class": normalizeClass(["v-responsive__content", props.contentClass]) }, [slots.default()])
		]));
		return {};
	}
});
//#endregion
//#region node_modules/vuetify/lib/components/VImg/VImg.js
var makeVImgProps = propsFactory({
	absolute: Boolean,
	alt: String,
	cover: Boolean,
	color: String,
	draggable: {
		type: [Boolean, String],
		default: void 0
	},
	eager: Boolean,
	gradient: String,
	imageClass: null,
	lazySrc: String,
	options: {
		type: Object,
		default: () => ({
			root: void 0,
			rootMargin: void 0,
			threshold: void 0
		})
	},
	sizes: String,
	src: {
		type: [String, Object],
		default: ""
	},
	crossorigin: String,
	referrerpolicy: String,
	srcset: String,
	position: String,
	...makeVResponsiveProps(),
	...makeComponentProps(),
	...makeRoundedProps(),
	...makeTransitionProps()
}, "VImg");
var VImg = genericComponent()({
	name: "VImg",
	directives: { vIntersect: Intersect },
	inheritAttrs: false,
	props: makeVImgProps(),
	emits: {
		loadstart: (value) => true,
		load: (value) => true,
		error: (value) => true
	},
	setup(props, { attrs, emit, slots }) {
		const { backgroundColorClasses, backgroundColorStyles } = useBackgroundColor(() => props.color);
		const { roundedClasses, roundedStyles } = useRounded(props);
		const vm = getCurrentInstance$1("VImg");
		const currentSrc = shallowRef("");
		const image = ref();
		const state = shallowRef(props.eager ? "loading" : "idle");
		const naturalWidth = shallowRef();
		const naturalHeight = shallowRef();
		let deferredLoadEmit = false;
		const normalisedSrc = computed(() => {
			return isObject(props.src) ? {
				src: props.src.src,
				srcset: props.srcset || props.src.srcset,
				lazySrc: props.lazySrc || props.src.lazySrc,
				aspect: Number(props.aspectRatio || props.src.aspect || 0)
			} : {
				src: props.src,
				srcset: props.srcset,
				lazySrc: props.lazySrc,
				aspect: Number(props.aspectRatio || 0)
			};
		});
		const aspectRatio = computed(() => {
			return normalisedSrc.value.aspect || naturalWidth.value / naturalHeight.value || 0;
		});
		watch(() => props.src, () => {
			init(state.value !== "idle");
		});
		watch(aspectRatio, (val, oldVal) => {
			if (!val && oldVal && image.value) pollForSize(image.value);
		});
		watch(image, (img) => {
			if (!img || state.value === "idle") return;
			if (!aspectRatio.value) pollForSize(img);
			getSrc(img);
			if (deferredLoadEmit) {
				deferredLoadEmit = false;
				emit("load", img.currentSrc || normalisedSrc.value.src);
			}
		});
		function init(isIntersecting) {
			if (props.eager && isIntersecting) return;
			state.value = "loading";
			if (normalisedSrc.value.lazySrc) {
				const lazyImg = new Image();
				lazyImg.src = normalisedSrc.value.lazySrc;
				pollForSize(lazyImg, null);
			}
			if (!normalisedSrc.value.src) return;
			nextTick(() => {
				emit("loadstart", image.value?.currentSrc || normalisedSrc.value.src);
				setTimeout(() => {
					if (vm.isUnmounted) return;
					if (image.value?.complete) {
						if (!image.value.naturalWidth) onError();
						if (state.value === "error") return;
						if (!aspectRatio.value) pollForSize(image.value, null);
						if (state.value === "loading") onLoad();
					} else if (image.value) {
						if (!aspectRatio.value) pollForSize(image.value);
						getSrc(image.value);
					}
				});
			});
		}
		function onLoad() {
			if (vm.isUnmounted) return;
			if (image.value) {
				getSrc(image.value);
				pollForSize(image.value);
				emit("load", image.value.currentSrc || normalisedSrc.value.src);
			} else deferredLoadEmit = true;
			state.value = "loaded";
		}
		function onError() {
			if (vm.isUnmounted) return;
			state.value = "error";
			emit("error", image.value?.currentSrc || normalisedSrc.value.src);
		}
		function getSrc(img) {
			currentSrc.value = img.currentSrc || img.src;
		}
		let timer = -1;
		function pollForSize(img, timeout = 100) {
			const poll = () => {
				clearTimeout(timer);
				if (vm.isUnmounted) return;
				const { naturalHeight: imgHeight, naturalWidth: imgWidth } = img;
				if (imgHeight || imgWidth) {
					naturalWidth.value = imgWidth;
					naturalHeight.value = imgHeight;
				} else if (!img.complete && state.value === "loading" && timeout != null) timer = (void 0).setTimeout(poll, timeout);
				else if (img.currentSrc.endsWith(".svg") || img.currentSrc.startsWith("data:image/svg+xml")) {
					naturalWidth.value = 1;
					naturalHeight.value = 1;
				}
			};
			poll();
		}
		const containClasses = toRef(() => ({
			"v-img__img--cover": props.cover,
			"v-img__img--contain": !props.cover
		}));
		const __image = () => {
			if (!normalisedSrc.value.src || state.value === "idle") return null;
			const img = createElementVNode("img", {
				"class": normalizeClass([
					"v-img__img",
					containClasses.value,
					props.imageClass
				]),
				"style": { objectPosition: props.position },
				"crossorigin": props.crossorigin,
				"src": normalisedSrc.value.src,
				"srcset": normalisedSrc.value.srcset,
				"alt": props.alt,
				"referrerpolicy": props.referrerpolicy,
				"draggable": props.draggable,
				"sizes": props.sizes,
				"ref": image,
				"onLoad": onLoad,
				"onError": onError
			}, null);
			const sources = slots.sources?.();
			return createVNode(MaybeTransition, {
				"transition": props.transition,
				"appear": true
			}, { default: () => [withDirectives(sources ? createElementVNode("picture", { "class": "v-img__picture" }, [sources, img]) : img, [[vShow, state.value === "loaded"]])] });
		};
		const __preloadImage = () => createVNode(MaybeTransition, { "transition": props.transition }, { default: () => [normalisedSrc.value.lazySrc && state.value !== "loaded" && createElementVNode("img", {
			"class": normalizeClass([
				"v-img__img",
				"v-img__img--preload",
				containClasses.value
			]),
			"style": { objectPosition: props.position },
			"crossorigin": props.crossorigin,
			"src": normalisedSrc.value.lazySrc,
			"alt": props.alt,
			"referrerpolicy": props.referrerpolicy,
			"draggable": props.draggable
		}, null)] });
		const __placeholder = () => {
			if (!slots.placeholder) return null;
			return createVNode(MaybeTransition, {
				"transition": props.transition,
				"appear": true
			}, { default: () => [(state.value === "loading" || state.value === "error" && !slots.error) && createElementVNode("div", { "class": "v-img__placeholder" }, [slots.placeholder()])] });
		};
		const __error = () => {
			if (!slots.error) return null;
			return createVNode(MaybeTransition, {
				"transition": props.transition,
				"appear": true
			}, { default: () => [state.value === "error" && createElementVNode("div", { "class": "v-img__error" }, [slots.error()])] });
		};
		const __gradient = () => {
			if (!props.gradient) return null;
			return createElementVNode("div", {
				"class": "v-img__gradient",
				"style": { backgroundImage: `linear-gradient(${props.gradient})` }
			}, null);
		};
		const isBooted = shallowRef(false);
		{
			const stop = watch(aspectRatio, (val) => {
				if (val) {
					requestAnimationFrame(() => {
						requestAnimationFrame(() => {
							isBooted.value = true;
						});
					});
					stop();
				}
			});
		}
		useRender(() => {
			const responsiveProps = VResponsive.filterProps(props);
			const [rootAttrs, imageAttrs] = filterInputAttrs(attrs);
			return withDirectives(createVNode(VResponsive, mergeProps({
				"class": [
					"v-img",
					{
						"v-img--absolute": props.absolute,
						"v-img--booting": !isBooted.value,
						"v-img--fit-content": props.width === "fit-content"
					},
					backgroundColorClasses.value,
					roundedClasses.value,
					props.class
				],
				"style": [
					{ width: convertToUnit(props.width === "auto" ? naturalWidth.value : props.width) },
					backgroundColorStyles.value,
					roundedStyles.value,
					props.style
				]
			}, responsiveProps, rootAttrs, {
				"aspectRatio": aspectRatio.value,
				"aria-label": props.alt || void 0,
				"role": props.alt ? "img" : void 0
			}), {
				additional: () => createElementVNode(Fragment, null, [
					createVNode(__image, imageAttrs, null),
					createVNode(__preloadImage, null, null),
					createVNode(__gradient, null, null),
					createVNode(__placeholder, null, null),
					createVNode(__error, null, null)
				]),
				default: slots.default
			}), [[
				Intersect,
				{
					handler: init,
					options: props.options
				},
				null,
				{ once: true }
			]]);
		});
		return {
			currentSrc,
			image,
			state,
			naturalWidth,
			naturalHeight
		};
	}
});
//#endregion
//#region node_modules/vuetify/lib/components/VBadge/VBadge.js
var makeVBadgeProps = propsFactory({
	bordered: Boolean,
	color: String,
	content: [Number, String],
	dot: Boolean,
	dotSize: [Number, String],
	floating: Boolean,
	icon: IconValue,
	inline: Boolean,
	label: {
		type: String,
		default: "$vuetify.badge"
	},
	max: [Number, String],
	modelValue: {
		type: Boolean,
		default: true
	},
	offsetX: [Number, String],
	offsetY: [Number, String],
	textColor: String,
	...makeComponentProps(),
	...makeLocationProps({ location: "top end" }),
	...makeRoundedProps(),
	...makeTagProps(),
	...makeThemeProps(),
	...makeTransitionProps({ transition: "scale-rotate-transition" }),
	...makeDimensionProps()
}, "VBadge");
var VBadge = genericComponent()({
	name: "VBadge",
	inheritAttrs: false,
	props: makeVBadgeProps(),
	setup(props, ctx) {
		const { backgroundColorClasses, backgroundColorStyles } = useBackgroundColor(() => props.color);
		const { roundedClasses, roundedStyles } = useRounded(props);
		const { t } = useLocale();
		const { textColorClasses, textColorStyles } = useTextColor(() => props.textColor);
		const { themeClasses } = useTheme();
		const { locationStyles } = useLocation(props, true, (side) => {
			return (props.floating ? props.dot ? 2 : 4 : props.dot ? Number(props.dotSize ?? 8) : 12) + (["top", "bottom"].includes(side) ? Number(props.offsetY ?? 0) : ["left", "right"].includes(side) ? Number(props.offsetX ?? 0) : 0);
		});
		const { dimensionStyles } = useDimension(props);
		useRender(() => {
			const value = Number(props.content);
			const content = !props.max || isNaN(value) ? props.content : value <= Number(props.max) ? value : `${props.max}+`;
			const [badgeAttrs, attrs] = pickWithRest(ctx.attrs, [
				"aria-atomic",
				"aria-label",
				"aria-live",
				"role",
				"title"
			]);
			return createVNode(props.tag, mergeProps({ "class": [
				"v-badge",
				{
					"v-badge--bordered": props.bordered,
					"v-badge--dot": props.dot,
					"v-badge--floating": props.floating,
					"v-badge--inline": props.inline
				},
				props.class
			] }, attrs, { "style": props.style }), { default: () => [createElementVNode("div", { "class": "v-badge__wrapper" }, [ctx.slots.default?.(), createVNode(MaybeTransition, { "transition": props.transition }, { default: () => [withDirectives(createElementVNode("span", mergeProps({
				"class": [
					"v-badge__badge",
					themeClasses.value,
					backgroundColorClasses.value,
					roundedClasses.value,
					textColorClasses.value
				],
				"style": [
					backgroundColorStyles.value,
					textColorStyles.value,
					dimensionStyles.value,
					props.inline ? {} : locationStyles.value,
					props.dot && props.dotSize ? {
						width: convertToUnit(props.dotSize),
						height: convertToUnit(props.dotSize)
					} : {},
					roundedStyles.value
				],
				"aria-atomic": "true",
				"aria-label": t(props.label, value),
				"aria-live": "polite",
				"role": "status"
			}, badgeAttrs), [props.dot ? void 0 : ctx.slots.badge ? ctx.slots.badge?.() : props.icon ? createVNode(VIcon, { "icon": props.icon }, null) : content]), [[vShow, props.modelValue]])] })])] });
		});
		return {};
	}
});

export { VImg as V, VBadge as a, makeVImgProps as m };
//# sourceMappingURL=VBadge-D78xtx_J.mjs.map
