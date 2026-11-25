import { g as genericComponent, K as useProxiedModel, E as useLocale, S as useRtl, x as provideTheme, ab as useDisplay, z as provideDefaults, a3 as useResizeObserver, ax as range, i as isString, f as useRender, ay as keyValues, p as propsFactory, I as IconValue, m as makeThemeProps, k as makeComponentProps } from '../virtual/entry.mjs';
import { m as makeRoundedProps } from './intersect-CAzPcS77.mjs';
import { m as makeVariantProps, l as makeElevationProps, n as makeBorderProps } from './ripple-CvOu6p4v.mjs';
import { m as makeTagProps, b as makeSizeProps } from './tag-1e3wh9iN.mjs';
import { m as makeDensityProps } from './density-DwNrJ-q5.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { shallowRef, computed, toRef, createVNode, normalizeStyle, normalizeClass, createElementVNode, mergeProps, ref, nextTick } from 'vue';

//#region node_modules/vuetify/lib/composables/refs.js
function useRefs() {
	const refs = ref([]);
	function updateRef(e, i) {
		refs.value[i] = e;
	}
	return {
		refs,
		updateRef
	};
}
//#endregion
//#region node_modules/vuetify/lib/components/VPagination/VPagination.js
var makeVPaginationProps = propsFactory({
	activeColor: String,
	start: {
		type: [Number, String],
		default: 1
	},
	modelValue: {
		type: Number,
		default: (props) => props.start
	},
	disabled: Boolean,
	length: {
		type: [Number, String],
		default: 1,
		validator: (val) => val % 1 === 0
	},
	totalVisible: [Number, String],
	firstIcon: {
		type: IconValue,
		default: "$first"
	},
	prevIcon: {
		type: IconValue,
		default: "$prev"
	},
	nextIcon: {
		type: IconValue,
		default: "$next"
	},
	lastIcon: {
		type: IconValue,
		default: "$last"
	},
	ariaLabel: {
		type: String,
		default: "$vuetify.pagination.ariaLabel.root"
	},
	pageAriaLabel: {
		type: String,
		default: "$vuetify.pagination.ariaLabel.page"
	},
	currentPageAriaLabel: {
		type: String,
		default: "$vuetify.pagination.ariaLabel.currentPage"
	},
	firstAriaLabel: {
		type: String,
		default: "$vuetify.pagination.ariaLabel.first"
	},
	previousAriaLabel: {
		type: String,
		default: "$vuetify.pagination.ariaLabel.previous"
	},
	nextAriaLabel: {
		type: String,
		default: "$vuetify.pagination.ariaLabel.next"
	},
	lastAriaLabel: {
		type: String,
		default: "$vuetify.pagination.ariaLabel.last"
	},
	ellipsis: {
		type: String,
		default: "..."
	},
	showFirstLastPage: {
		type: [Boolean, String],
		default: false
	},
	...makeBorderProps(),
	...makeComponentProps(),
	...makeDensityProps(),
	...makeElevationProps(),
	...makeRoundedProps(),
	...makeSizeProps(),
	...makeTagProps({ tag: "nav" }),
	...makeThemeProps(),
	...makeVariantProps({ variant: "text" })
}, "VPagination");
var VPagination = genericComponent()({
	name: "VPagination",
	props: makeVPaginationProps(),
	emits: {
		"update:modelValue": (value) => true,
		first: (value) => true,
		prev: (value) => true,
		next: (value) => true,
		last: (value) => true
	},
	setup(props, { slots, emit }) {
		const page = useProxiedModel(props, "modelValue");
		const { t, n } = useLocale();
		const { isRtl } = useRtl();
		const { themeClasses } = provideTheme(props);
		const { width } = useDisplay();
		const maxButtons = shallowRef(-1);
		provideDefaults(void 0, { scoped: true });
		const { resizeRef } = useResizeObserver();
		const length = computed(() => parseInt(props.length, 10));
		const start = computed(() => parseInt(props.start, 10));
		const totalVisible = computed(() => {
			if (props.totalVisible != null) return parseInt(props.totalVisible, 10);
			else if (maxButtons.value >= 0) return maxButtons.value;
			return getMax(width.value, 58);
		});
		function getMax(totalWidth, itemWidth) {
			const minButtons = props.showFirstLastPage ? 5 : 3;
			return Math.max(0, Math.floor(Number(((totalWidth - itemWidth * minButtons) / itemWidth).toFixed(2))));
		}
		const range$1 = computed(() => {
			if (length.value <= 0 || isNaN(length.value) || length.value > Number.MAX_SAFE_INTEGER) return [];
			if (props.totalVisible == null && length.value < 3) return range(length.value, start.value);
			if (totalVisible.value <= 0) return [];
			else if (totalVisible.value === 1) return [page.value];
			if (length.value <= totalVisible.value) return range(length.value, start.value);
			const even = totalVisible.value % 2 === 0;
			const middle = even ? totalVisible.value / 2 : Math.floor(totalVisible.value / 2);
			const left = even ? middle : middle + 1;
			const right = length.value - middle;
			if (left - page.value >= 0) return [
				...range(Math.max(1, totalVisible.value - 1), start.value),
				props.ellipsis,
				length.value
			];
			else if (page.value - right >= (even ? 1 : 0)) {
				const rangeLength = totalVisible.value - 1;
				const rangeStart = length.value - rangeLength + start.value;
				return [
					start.value,
					props.ellipsis,
					...range(rangeLength, rangeStart)
				];
			} else {
				const rangeLength = Math.max(1, totalVisible.value - 2);
				const rangeStart = rangeLength === 1 ? page.value : page.value - Math.ceil(rangeLength / 2) + start.value;
				return [
					start.value,
					props.ellipsis,
					...range(rangeLength, rangeStart),
					props.ellipsis,
					length.value
				];
			}
		});
		function setValue(e, value, event) {
			e.preventDefault();
			page.value = value;
			event && emit(event, value);
		}
		const { refs, updateRef } = useRefs();
		provideDefaults({ VPaginationBtn: {
			color: toRef(() => props.color),
			border: toRef(() => props.border),
			density: toRef(() => props.density),
			size: toRef(() => props.size),
			variant: toRef(() => props.variant),
			rounded: toRef(() => props.rounded),
			elevation: toRef(() => props.elevation)
		} });
		const items = computed(() => {
			return range$1.value.map((item, index) => {
				const ref = (e) => updateRef(e, index);
				if (isString(item)) return {
					isActive: false,
					key: `ellipsis-${index}`,
					page: item,
					props: {
						ref,
						ellipsis: true,
						icon: true,
						disabled: true
					}
				};
				else {
					const isActive = item === page.value;
					return {
						isActive,
						key: item,
						page: n(item),
						props: {
							ref,
							ellipsis: false,
							icon: true,
							disabled: !!props.disabled || Number(props.length) < 2,
							color: isActive ? props.activeColor : props.color,
							"aria-current": isActive,
							"aria-label": t(isActive ? props.currentPageAriaLabel : props.pageAriaLabel, item),
							onClick: (e) => setValue(e, item)
						}
					};
				}
			});
		});
		const controls = computed(() => {
			const prevDisabled = !!props.disabled || page.value <= start.value;
			const nextDisabled = !!props.disabled || page.value >= start.value + length.value - 1;
			return {
				first: [true, "only-first"].includes(props.showFirstLastPage) ? {
					icon: isRtl.value ? props.lastIcon : props.firstIcon,
					onClick: (e) => setValue(e, start.value, "first"),
					disabled: prevDisabled,
					"aria-label": t(props.firstAriaLabel),
					"aria-disabled": prevDisabled
				} : void 0,
				prev: {
					icon: isRtl.value ? props.nextIcon : props.prevIcon,
					onClick: (e) => setValue(e, page.value - 1, "prev"),
					disabled: prevDisabled,
					"aria-label": t(props.previousAriaLabel),
					"aria-disabled": prevDisabled
				},
				next: {
					icon: isRtl.value ? props.prevIcon : props.nextIcon,
					onClick: (e) => setValue(e, page.value + 1, "next"),
					disabled: nextDisabled,
					"aria-label": t(props.nextAriaLabel),
					"aria-disabled": nextDisabled
				},
				last: props.showFirstLastPage === true ? {
					icon: isRtl.value ? props.firstIcon : props.lastIcon,
					onClick: (e) => setValue(e, start.value + length.value - 1, "last"),
					disabled: nextDisabled,
					"aria-label": t(props.lastAriaLabel),
					"aria-disabled": nextDisabled
				} : void 0
			};
		});
		function updateFocus() {
			const currentIndex = page.value - start.value;
			refs.value[currentIndex]?.$el.focus();
		}
		function onKeydown(e) {
			if (e.key === keyValues.left && !props.disabled && page.value > Number(props.start)) {
				page.value = page.value - 1;
				nextTick(updateFocus);
			} else if (e.key === keyValues.right && !props.disabled && page.value < start.value + length.value - 1) {
				page.value = page.value + 1;
				nextTick(updateFocus);
			}
		}
		useRender(() => createVNode(props.tag, {
			"ref": resizeRef,
			"class": normalizeClass([
				"v-pagination",
				themeClasses.value,
				props.class
			]),
			"style": normalizeStyle(props.style),
			"role": "navigation",
			"aria-label": t(props.ariaLabel),
			"onKeydown": onKeydown,
			"data-testid": "v-pagination-root"
		}, { default: () => [createElementVNode("ul", { "class": "v-pagination__list" }, [
			[true, "only-first"].includes(props.showFirstLastPage) && createElementVNode("li", {
				"key": "first",
				"class": "v-pagination__first",
				"data-testid": "v-pagination-first"
			}, [slots.first ? slots.first(controls.value.first) : createVNode(VBtn, mergeProps({ "_as": "VPaginationBtn" }, controls.value.first), null)]),
			createElementVNode("li", {
				"key": "prev",
				"class": "v-pagination__prev",
				"data-testid": "v-pagination-prev"
			}, [slots.prev ? slots.prev(controls.value.prev) : createVNode(VBtn, mergeProps({ "_as": "VPaginationBtn" }, controls.value.prev), null)]),
			items.value.map((item, index) => createElementVNode("li", {
				"key": item.key,
				"class": normalizeClass(["v-pagination__item", { "v-pagination__item--is-active": item.isActive }]),
				"data-testid": "v-pagination-item"
			}, [slots.item ? slots.item(item) : createVNode(VBtn, mergeProps({ "_as": "VPaginationBtn" }, item.props), { default: () => [item.page] })])),
			createElementVNode("li", {
				"key": "next",
				"class": "v-pagination__next",
				"data-testid": "v-pagination-next"
			}, [slots.next ? slots.next(controls.value.next) : createVNode(VBtn, mergeProps({ "_as": "VPaginationBtn" }, controls.value.next), null)]),
			props.showFirstLastPage === true && createElementVNode("li", {
				"key": "last",
				"class": "v-pagination__last",
				"data-testid": "v-pagination-last"
			}, [slots.last ? slots.last(controls.value.last) : createVNode(VBtn, mergeProps({ "_as": "VPaginationBtn" }, controls.value.last), null)])
		])] }));
		return {};
	}
});

export { VPagination as V };
//# sourceMappingURL=VPagination-C5w_2TWk.mjs.map
