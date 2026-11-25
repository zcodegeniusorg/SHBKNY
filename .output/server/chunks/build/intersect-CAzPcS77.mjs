import { j as convertToUnit, i as isString, o as getCurrentInstanceName, S as useRtl, H as isObject, T as onlyDefinedProps, p as propsFactory, w as includes } from '../virtual/entry.mjs';
import { computed, isRef, TransitionGroup, Transition, mergeProps, h } from 'vue';

//#region node_modules/vuetify/lib/util/anchor.js
var block = ["top", "bottom"];
var inline = [
	"start",
	"end",
	"left",
	"right"
];
/** Parse a raw anchor string into an object */
function parseAnchor(anchor, isRtl) {
	let [side, align] = anchor.split(" ");
	if (!align) align = includes(block, side) ? "start" : includes(inline, side) ? "top" : "center";
	return {
		side: toPhysical(side, isRtl),
		align: toPhysical(align, isRtl)
	};
}
function toPhysical(str, isRtl) {
	if (str === "start") return isRtl ? "right" : "left";
	if (str === "end") return isRtl ? "left" : "right";
	return str;
}
function flipSide(anchor) {
	return {
		side: {
			center: "center",
			top: "bottom",
			bottom: "top",
			left: "right",
			right: "left"
		}[anchor.side],
		align: anchor.align
	};
}
function flipAlign(anchor) {
	return {
		side: anchor.side,
		align: {
			center: "center",
			top: "bottom",
			bottom: "top",
			left: "right",
			right: "left"
		}[anchor.align]
	};
}
function flipCorner(anchor) {
	return {
		side: anchor.align,
		align: anchor.side
	};
}
function getAxis(anchor) {
	return includes(block, anchor.side) ? "y" : "x";
}
//#endregion
//#region node_modules/vuetify/lib/composables/transition.js
var makeTransitionProps = propsFactory({ transition: {
	type: null,
	default: "fade-transition",
	validator: (val) => val !== true
} }, "transition");
var MaybeTransition = (props, { slots }) => {
	const { transition, disabled, group, target, ...rest } = props;
	const { component = group ? TransitionGroup : Transition, ...customProps } = isObject(transition) ? transition : {};
	let transitionProps;
	if (isObject(transition)) transitionProps = mergeProps(customProps, onlyDefinedProps({
		disabled,
		group,
		target
	}), rest);
	else transitionProps = mergeProps({ name: disabled || !transition ? "" : transition }, rest);
	return h(component, transitionProps, slots);
};
//#endregion
//#region node_modules/vuetify/lib/composables/location.js
var oppositeMap = {
	center: "center",
	top: "bottom",
	bottom: "top",
	left: "right",
	right: "left"
};
var makeLocationProps = propsFactory({ location: String }, "location");
function useLocation(props, opposite = false, offset) {
	const { isRtl } = useRtl();
	return { locationStyles: computed(() => {
		if (!props.location) return {};
		const { side, align } = parseAnchor(props.location.split(" ").length > 1 ? props.location : `${props.location} center`, isRtl.value);
		function getOffset(side) {
			return offset ? offset(side) : 0;
		}
		const styles = {};
		if (side !== "center") {
			if (opposite) styles[oppositeMap[side]] = `calc(100% - ${getOffset(side)}px)`;
			else styles[side] = 0;
		}
		if (align !== "center") {
			if (opposite) styles[oppositeMap[align]] = `calc(100% - ${getOffset(align)}px)`;
			else styles[align] = 0;
		} else {
			if (side === "center") styles.top = styles.left = "50%";
			else styles[{
				top: "left",
				bottom: "left",
				left: "top",
				right: "top"
			}[side]] = "50%";
			styles.transform = {
				top: "translateX(-50%)",
				bottom: "translateX(-50%)",
				left: "translateY(-50%)",
				right: "translateY(-50%)",
				center: "translate(-50%, -50%)"
			}[side];
		}
		return styles;
	}) };
}
//#endregion
//#region node_modules/vuetify/lib/composables/rounded.js
var CSS_LENGTH = /^-?\d*\.?\d+([a-z%]{0,4})$/i;
function splitTokens(v) {
	return String(v).trim().split(/\s+/);
}
function isCssLength(token) {
	return token.toLowerCase().match(CSS_LENGTH)?.at(1)?.startsWith("x") === false;
}
function isCssValue(v) {
	return typeof v === "string" && !!v && (v.includes("(") || splitTokens(v).every(isCssLength));
}
var makeRoundedProps = propsFactory({
	rounded: {
		type: [
			Boolean,
			Number,
			String
		],
		default: void 0
	},
	tile: Boolean
}, "rounded");
function useRounded(props, name = getCurrentInstanceName()) {
	return {
		roundedClasses: computed(() => {
			const rounded = isRef(props) ? props.value : props.rounded;
			const tile = isRef(props) ? false : props.tile;
			const classes = [];
			if (tile || rounded === false || String(rounded) === "0") classes.push("rounded-0");
			else if (rounded === true || rounded === "") classes.push(`${name}--rounded`);
			else if (isString(rounded) && !isCssValue(rounded)) for (const value of splitTokens(rounded)) classes.push(`rounded-${value}`);
			return classes;
		}),
		roundedStyles: computed(() => {
			const rounded = isRef(props) ? props.value : props.rounded;
			if ((!isCssValue(rounded) || String(rounded) === "0") && !(typeof rounded === "number" && rounded !== 0)) return {};
			return { borderRadius: convertToUnit(rounded) };
		})
	};
}
//#endregion
//#region node_modules/vuetify/lib/directives/intersect/index.js
function mounted(el, binding) {}
function unmounted(el, binding) {
	const observe = el._observe?.[binding.instance.$.uid];
	if (!observe) return;
	observe.observer.unobserve(el);
	delete el._observe[binding.instance.$.uid];
}
var Intersect = {
	mounted,
	unmounted,
	updated: (el, binding) => {
		if (el._observe?.[binding.instance.$.uid]) unmounted(el, binding);
	}
};

export { Intersect as I, MaybeTransition as M, useRounded as a, makeLocationProps as b, makeTransitionProps as c, flipAlign as d, flipCorner as e, flipSide as f, getAxis as g, makeRoundedProps as m, parseAnchor as p, toPhysical as t, useLocation as u };
//# sourceMappingURL=intersect-CAzPcS77.mjs.map
