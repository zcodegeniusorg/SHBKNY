import { g as genericComponent, K as useProxiedModel, f as useRender, J as filterInputAttrs, p as propsFactory, L as omit } from '../virtual/entry.mjs';
import { f as forwardRefs } from './forwardRefs-cpBbnYnl.mjs';
import { u as useFocus, V as VInput, m as makeVInputProps } from './autofocus-D_ZFaLKW.mjs';
import { V as VCheckboxBtn, m as makeVCheckboxBtnProps } from './VCheckboxBtn-BqrsItZG.mjs';
import { ref, useId, createVNode, mergeProps } from 'vue';

//#region node_modules/vuetify/lib/components/VCheckbox/VCheckbox.js
var makeVCheckboxProps = propsFactory({
	...omit(makeVInputProps(), ["direction", "glow"]),
	...omit(makeVCheckboxBtnProps(), ["inline"])
}, "VCheckbox");
var VCheckbox = genericComponent()({
	name: "VCheckbox",
	inheritAttrs: false,
	props: makeVCheckboxProps(),
	emits: {
		"update:modelValue": (value) => true,
		"update:focused": (focused) => true
	},
	setup(props, { attrs, slots }) {
		const model = useProxiedModel(props, "modelValue");
		const { isFocused, focus, blur } = useFocus(props);
		const inputRef = ref();
		const uid = useId();
		useRender(() => {
			const [rootAttrs, controlAttrs] = filterInputAttrs(attrs);
			const inputProps = VInput.filterProps(props);
			const checkboxProps = VCheckboxBtn.filterProps(props);
			return createVNode(VInput, mergeProps({
				"ref": inputRef,
				"class": ["v-checkbox", props.class]
			}, rootAttrs, inputProps, {
				"modelValue": model.value,
				"onUpdate:modelValue": ($event) => model.value = $event,
				"id": props.id || `checkbox-${uid}`,
				"focused": isFocused.value,
				"style": props.style
			}), {
				...slots,
				default: ({ id, messagesId, isDisabled, isReadonly, isValid }) => createVNode(VCheckboxBtn, mergeProps(checkboxProps, {
					"id": id.value,
					"aria-describedby": messagesId.value,
					"disabled": isDisabled.value,
					"readonly": isReadonly.value
				}, controlAttrs, {
					"error": isValid.value === false,
					"modelValue": model.value,
					"onUpdate:modelValue": ($event) => model.value = $event,
					"onFocus": focus,
					"onBlur": blur
				}), slots)
			});
		});
		return forwardRefs({}, inputRef);
	}
});

export { VCheckbox as V };
//# sourceMappingURL=VCheckbox-BTrl3qNH.mjs.map
