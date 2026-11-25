import { g as genericComponent, K as useProxiedModel, f as useRender, J as filterInputAttrs, L as omit, p as propsFactory, I as IconValue } from '../virtual/entry.mjs';
import { f as forwardRefs } from './forwardRefs-cpBbnYnl.mjs';
import { V as VInput, g as VLabel, m as makeVInputProps } from './autofocus-D_ZFaLKW.mjs';
import { V as VSelectionControl, a as VSelectionControlGroup, b as makeSelectionControlGroupProps, m as makeVSelectionControlProps } from './VSelectionControl-mZt_Hxyp.mjs';
import { useId, computed, ref, createVNode, mergeProps, createElementVNode, Fragment } from 'vue';

//#region node_modules/vuetify/lib/components/VRadio/VRadio.js
var makeVRadioProps = propsFactory({ ...omit(makeVSelectionControlProps({
	falseIcon: "$radioOff",
	trueIcon: "$radioOn"
}), ["indeterminate", "indeterminateIcon"]) }, "VRadio");
var VRadio = genericComponent()({
	name: "VRadio",
	props: makeVRadioProps(),
	emits: { "update:modelValue": (value) => true },
	setup(props, { slots }) {
		const model = useProxiedModel(props, "modelValue");
		useRender(() => {
			const controlProps = omit(VSelectionControl.filterProps(props), ["modelValue"]);
			return createVNode(VSelectionControl, mergeProps(controlProps, {
				"modelValue": model.value,
				"onUpdate:modelValue": ($event) => model.value = $event,
				"class": ["v-radio", props.class],
				"style": props.style,
				"type": "radio"
			}), slots);
		});
		return {};
	}
});
//#endregion
//#region node_modules/vuetify/lib/components/VRadioGroup/VRadioGroup.js
var makeVRadioGroupProps = propsFactory({
	height: {
		type: [Number, String],
		default: "auto"
	},
	...omit(makeVInputProps(), ["direction", "glow"]),
	...omit(makeSelectionControlGroupProps(), ["multiple"]),
	trueIcon: {
		type: IconValue,
		default: "$radioOn"
	},
	falseIcon: {
		type: IconValue,
		default: "$radioOff"
	},
	type: {
		type: String,
		default: "radio"
	}
}, "VRadioGroup");
var VRadioGroup = genericComponent()({
	name: "VRadioGroup",
	inheritAttrs: false,
	props: makeVRadioGroupProps(),
	emits: { "update:modelValue": (value) => true },
	setup(props, { attrs, slots }) {
		const uid = useId();
		const id = computed(() => props.id || `radio-group-${uid}`);
		const model = useProxiedModel(props, "modelValue");
		const inputRef = ref();
		useRender(() => {
			const [rootAttrs, controlAttrs] = filterInputAttrs(attrs);
			const inputProps = VInput.filterProps(props);
			const controlProps = VSelectionControl.filterProps(props);
			const label = slots.label ? slots.label({
				label: props.label,
				props: { for: id.value }
			}) : props.label;
			return createVNode(VInput, mergeProps({
				"ref": inputRef,
				"class": ["v-radio-group", props.class],
				"style": props.style
			}, rootAttrs, inputProps, {
				"modelValue": model.value,
				"onUpdate:modelValue": ($event) => model.value = $event,
				"id": id.value
			}), {
				...slots,
				default: ({ id, messagesId, isDisabled, isReadonly }) => createElementVNode(Fragment, null, [label && createVNode(VLabel, { "id": id.value }, { default: () => [label] }), createVNode(VSelectionControlGroup, mergeProps(controlProps, {
					"id": id.value,
					"aria-describedby": messagesId.value,
					"defaultsTarget": "VRadio",
					"trueIcon": props.trueIcon,
					"falseIcon": props.falseIcon,
					"type": props.type,
					"disabled": isDisabled.value,
					"readonly": isReadonly.value,
					"aria-labelledby": label ? id.value : void 0,
					"multiple": false
				}, controlAttrs, {
					"modelValue": model.value,
					"onUpdate:modelValue": ($event) => model.value = $event
				}), slots)])
			});
		});
		return forwardRefs({}, inputRef);
	}
});

export { VRadioGroup as V, VRadio as a };
//# sourceMappingURL=VRadioGroup-C_RVZ2r9.mjs.map
