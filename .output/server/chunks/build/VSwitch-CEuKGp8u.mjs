import { g as genericComponent, K as useProxiedModel, i as isString, f as useRender, J as filterInputAttrs, p as propsFactory, L as omit } from '../virtual/entry.mjs';
import { f as forwardRefs } from './forwardRefs-cpBbnYnl.mjs';
import { b as useLoader, V as VDefaultsProvider, L as LoaderSlot } from './ripple-CvOu6p4v.mjs';
import { u as useFocus, V as VInput, m as makeVInputProps } from './autofocus-D_ZFaLKW.mjs';
import { c as useBackgroundColor, b as makeSizeProps } from './tag-1e3wh9iN.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { V as VScaleTransition } from './transitions-B-gL5Oud.mjs';
import { V as VProgressCircular } from './VProgressCircular-BpY4aHkr.mjs';
import { V as VSelectionControl, m as makeVSelectionControlProps } from './VSelectionControl-mZt_Hxyp.mjs';
import { ref, toRef, useId, createVNode, mergeProps, createElementVNode, Fragment, normalizeStyle, normalizeClass } from 'vue';

//#region node_modules/vuetify/lib/components/VSwitch/VSwitch.js
var makeVSwitchProps = propsFactory({
	inset: {
		type: [Boolean, String],
		default: false
	},
	flat: Boolean,
	thumbColor: String,
	loading: {
		type: [Boolean, String],
		default: false
	},
	...omit(makeVInputProps(), ["glow"]),
	...makeVSelectionControlProps(),
	...makeSizeProps()
}, "VSwitch");
var predefinedSizes = [
	"x-small",
	"small",
	"default",
	"large",
	"x-large"
];
var iconSizes = {
	"x-small": 11,
	small: 14,
	default: 16,
	large: 18,
	"x-large": 22
};
var VSwitch = genericComponent()({
	name: "VSwitch",
	inheritAttrs: false,
	props: makeVSwitchProps(),
	emits: {
		"update:focused": (focused) => true,
		"update:modelValue": (value) => true,
		"update:indeterminate": (value) => true
	},
	setup(props, { attrs, slots }) {
		const indeterminate = useProxiedModel(props, "indeterminate");
		const model = useProxiedModel(props, "modelValue");
		const { loaderClasses } = useLoader(props);
		const { isFocused, focus, blur } = useFocus(props);
		const { backgroundColorClasses: thumbColorClasses, backgroundColorStyles: thumbColorStyles } = useBackgroundColor(() => props.thumbColor);
		const control = ref();
		const inputRef = ref();
		const loaderColor = toRef(() => {
			return isString(props.loading) && props.loading !== "" ? props.loading : props.color;
		});
		const uid = useId();
		const id = toRef(() => props.id || `switch-${uid}`);
		const isPredefinedSize = toRef(() => predefinedSizes.includes(props.size));
		const iconSize = toRef(() => {
			return isPredefinedSize.value ? iconSizes[props.size] : Math.round(16 * Number(props.size) / 32);
		});
		function onChange() {
			if (indeterminate.value) indeterminate.value = false;
		}
		function onTrackClick(e) {
			e.stopPropagation();
			e.preventDefault();
			control.value?.input?.click();
		}
		useRender(() => {
			const [rootAttrs, controlAttrs] = filterInputAttrs(attrs);
			const inputProps = VInput.filterProps(props);
			const controlProps = VSelectionControl.filterProps(props);
			const isMaterial = ["material", "square"].includes(String(props.inset));
			const hasThumbColor = !!props.thumbColor;
			return createVNode(VInput, mergeProps({
				"ref": inputRef,
				"class": [
					"v-switch",
					{ "v-switch--flat": props.flat },
					{ "v-switch--inset": !!props.inset },
					{ "v-switch--inset-material": isMaterial },
					{ "v-switch--inset-square": props.inset === "square" },
					{ "v-switch--indeterminate": indeterminate.value },
					isPredefinedSize.value ? `v-switch--size-${props.size}` : void 0,
					loaderClasses.value,
					props.class
				]
			}, rootAttrs, inputProps, {
				"modelValue": model.value,
				"onUpdate:modelValue": ($event) => model.value = $event,
				"id": id.value,
				"focused": isFocused.value,
				"style": [{ "--v-switch-scale": isPredefinedSize.value ? void 0 : Number(props.size) / 32 }, props.style]
			}), {
				...slots,
				default: ({ id, messagesId, isDisabled, isReadonly, isValid }) => {
					const slotProps = {
						model,
						isValid
					};
					return createVNode(VSelectionControl, mergeProps({ "ref": control }, controlProps, {
						"modelValue": model.value,
						"onUpdate:modelValue": [($event) => model.value = $event, onChange],
						"id": id.value,
						"aria-describedby": messagesId.value,
						"type": "checkbox",
						"aria-checked": indeterminate.value ? "mixed" : void 0,
						"disabled": isDisabled.value,
						"readonly": isReadonly.value,
						"onFocus": focus,
						"onBlur": blur
					}, controlAttrs), {
						...slots,
						default: ({ backgroundColorClasses, backgroundColorStyles }) => createElementVNode("div", {
							"class": normalizeClass(["v-switch__track", backgroundColorClasses.value]),
							"style": normalizeStyle(backgroundColorStyles.value),
							"onClick": onTrackClick
						}, [slots["track-true"] && createElementVNode("div", {
							"key": "prepend",
							"class": "v-switch__track-true"
						}, [slots["track-true"](slotProps)]), slots["track-false"] && createElementVNode("div", {
							"key": "append",
							"class": "v-switch__track-false"
						}, [slots["track-false"](slotProps)])]),
						input: ({ inputNode, icon, model: isSelected, backgroundColorClasses, backgroundColorStyles, textColorClasses, textColorStyles }) => createElementVNode(Fragment, null, [inputNode, createElementVNode("div", {
							"class": normalizeClass([
								"v-switch__thumb",
								{ "v-switch__thumb--filled": icon || props.loading },
								hasThumbColor && isSelected.value ? thumbColorClasses.value : isMaterial ? backgroundColorClasses.value : props.inset ? void 0 : backgroundColorClasses.value
							]),
							"style": normalizeStyle([hasThumbColor && isSelected.value ? thumbColorStyles.value : isMaterial ? backgroundColorClasses.value.length || backgroundColorStyles.value.backgroundColor ? { backgroundColor: "currentColor" } : void 0 : props.inset ? void 0 : backgroundColorStyles.value])
						}, [slots.thumb ? createVNode(VDefaultsProvider, { "defaults": { VIcon: {
							icon,
							size: isMaterial ? iconSize.value : "x-small"
						} } }, { default: () => [slots.thumb({
							...slotProps,
							icon
						})] }) : createVNode(VScaleTransition, null, { default: () => [!props.loading ? icon && createVNode(VIcon, {
							"key": String(icon),
							"class": normalizeClass(isMaterial ? textColorClasses.value : void 0),
							"style": normalizeStyle(isMaterial ? textColorStyles.value : void 0),
							"icon": icon,
							"size": isMaterial ? iconSize.value : "x-small"
						}, null) : createVNode(LoaderSlot, {
							"name": "v-switch",
							"active": true,
							"color": isValid.value === false ? void 0 : loaderColor.value
						}, { default: (slotProps) => slots.loader ? slots.loader(slotProps) : createVNode(VProgressCircular, {
							"active": slotProps.isActive,
							"color": slotProps.color,
							"indeterminate": true,
							"size": iconSize.value,
							"width": "2"
						}, null) })] })])])
					});
				}
			});
		});
		return forwardRefs({}, inputRef);
	}
});

export { VSwitch as V };
//# sourceMappingURL=VSwitch-CEuKGp8u.mjs.map
