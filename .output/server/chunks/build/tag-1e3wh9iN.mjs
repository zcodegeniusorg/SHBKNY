import { l as destructComputed, o as getCurrentInstanceName, p as propsFactory, q as isCssColor, r as isParsableColor, s as parseColor, t as isNumber, v as hasLightForeground, w as includes, j as convertToUnit, i as isString } from '../virtual/entry.mjs';
import { toValue } from 'vue';

//#region node_modules/vuetify/lib/composables/color.js
function useColor(colors) {
	return destructComputed(() => {
		const { class: colorClasses, style: colorStyles } = computeColor(colors);
		return {
			colorClasses,
			colorStyles
		};
	});
}
function useTextColor(color) {
	const { colorClasses: textColorClasses, colorStyles: textColorStyles } = useColor(() => ({ text: toValue(color) }));
	return {
		textColorClasses,
		textColorStyles
	};
}
function useBackgroundColor(color) {
	const { colorClasses: backgroundColorClasses, colorStyles: backgroundColorStyles } = useColor(() => ({ background: toValue(color) }));
	return {
		backgroundColorClasses,
		backgroundColorStyles
	};
}
function normalizeColors(colors) {
	return {
		text: isString(colors.text) ? colors.text.replace(/^text-/, "") : colors.text,
		background: isString(colors.background) ? colors.background.replace(/^bg-/, "") : colors.background
	};
}
function computeColor(colors) {
	const _colors = normalizeColors(toValue(colors));
	const classes = [];
	const styles = {};
	if (_colors.background) {
		if (isCssColor(_colors.background)) {
			styles.backgroundColor = _colors.background;
			if (!_colors.text && isParsableColor(_colors.background)) {
				const backgroundColor = parseColor(_colors.background);
				if (!isNumber(backgroundColor.a) || backgroundColor.a === 1) classes.push(hasLightForeground(backgroundColor) ? "v-theme-on-dark" : "v-theme-on-light");
			}
		} else classes.push(`bg-${_colors.background}`);
	}
	if (_colors.text) {
		if (isCssColor(_colors.text)) {
			styles.color = _colors.text;
			styles.caretColor = _colors.text;
		} else classes.push(`text-${_colors.text}`);
	}
	return {
		class: classes,
		style: styles
	};
}
//#endregion
//#region node_modules/vuetify/lib/composables/size.js
var predefinedSizes = [
	"x-small",
	"small",
	"default",
	"large",
	"x-large"
];
var makeSizeProps = propsFactory({ size: {
	type: [String, Number],
	default: "default"
} }, "size");
function useSize(props, name = getCurrentInstanceName()) {
	return destructComputed(() => {
		const size = props.size;
		let sizeClasses;
		let sizeStyles;
		if (includes(predefinedSizes, size)) sizeClasses = `${name}--size-${size}`;
		else if (size) sizeStyles = {
			width: convertToUnit(size),
			height: convertToUnit(size)
		};
		return {
			sizeClasses,
			sizeStyles
		};
	});
}
//#endregion
//#region node_modules/vuetify/lib/composables/tag.js
var makeTagProps = propsFactory({ tag: {
	type: [
		String,
		Object,
		Function
	],
	default: "div"
} }, "tag");

export { useTextColor as a, makeSizeProps as b, useBackgroundColor as c, useColor as d, makeTagProps as m, useSize as u };
//# sourceMappingURL=tag-1e3wh9iN.mjs.map
