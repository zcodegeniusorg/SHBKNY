import { g as genericComponent, K as useProxiedModel, f as useRender, L as omit, p as propsFactory } from '../virtual/entry.mjs';
import { V as VSelectionControl, m as makeVSelectionControlProps } from './VSelectionControl-mZt_Hxyp.mjs';
import { createVNode, mergeProps } from 'vue';

//#region node_modules/vuetify/lib/components/VCheckbox/VCheckboxBtn.js
var makeVCheckboxBtnProps = propsFactory({ ...makeVSelectionControlProps({
	falseIcon: "$checkboxOff",
	trueIcon: "$checkboxOn",
	indeterminateIcon: "$checkboxIndeterminate"
}) }, "VCheckboxBtn");
var VCheckboxBtn = genericComponent()({
	name: "VCheckboxBtn",
	props: makeVCheckboxBtnProps(),
	emits: {
		"update:modelValue": (value) => true,
		"update:indeterminate": (value) => true
	},
	setup(props, { slots }) {
		const indeterminate = useProxiedModel(props, "indeterminate");
		const model = useProxiedModel(props, "modelValue");
		function onChange(v) {
			if (indeterminate.value) indeterminate.value = false;
		}
		useRender(() => {
			const controlProps = omit(VSelectionControl.filterProps(props), ["modelValue"]);
			return createVNode(VSelectionControl, mergeProps(controlProps, {
				"modelValue": model.value,
				"onUpdate:modelValue": [($event) => model.value = $event, onChange],
				"class": ["v-checkbox-btn", props.class],
				"style": props.style,
				"type": "checkbox",
				"aria-checked": indeterminate.value ? "mixed" : void 0
			}), slots);
		});
		return {};
	}
});

export { VCheckboxBtn as V, makeVCheckboxBtnProps as m };
//# sourceMappingURL=VCheckboxBtn-BqrsItZG.mjs.map
