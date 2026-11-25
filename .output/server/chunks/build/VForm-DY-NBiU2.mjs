import { g as genericComponent, f as useRender, p as propsFactory, k as makeComponentProps } from '../virtual/entry.mjs';
import { f as forwardRefs } from './forwardRefs-cpBbnYnl.mjs';
import { j as createForm, k as makeFormProps } from './autofocus-D_ZFaLKW.mjs';
import { ref, createElementVNode, normalizeStyle, normalizeClass } from 'vue';

//#region node_modules/vuetify/lib/components/VForm/VForm.js
var makeVFormProps = propsFactory({
	...makeComponentProps(),
	...makeFormProps()
}, "VForm");
var VForm = genericComponent()({
	name: "VForm",
	props: makeVFormProps(),
	emits: {
		"update:modelValue": (val) => true,
		submit: (e) => true
	},
	setup(props, { slots, emit }) {
		const form = createForm(props);
		const formRef = ref();
		function onReset(e) {
			e.preventDefault();
			form.reset();
		}
		function onSubmit(_e) {
			const e = _e;
			const ready = form.validate();
			e.then = ready.then.bind(ready);
			e.catch = ready.catch.bind(ready);
			e.finally = ready.finally.bind(ready);
			emit("submit", e);
			if (!e.defaultPrevented) ready.then(({ valid }) => {
				if (valid) formRef.value?.submit();
			});
			e.preventDefault();
		}
		useRender(() => createElementVNode("form", {
			"ref": formRef,
			"class": normalizeClass(["v-form", props.class]),
			"style": normalizeStyle(props.style),
			"novalidate": true,
			"onReset": onReset,
			"onSubmit": onSubmit
		}, [slots.default?.({
			get errors() {
				return form.errors.value;
			},
			get isDisabled() {
				return form.isDisabled.value;
			},
			get isReadonly() {
				return form.isReadonly.value;
			},
			get isValidating() {
				return form.isValidating.value;
			},
			get isValid() {
				return form.isValid.value;
			},
			get items() {
				return form.items.value;
			},
			validate: form.validate,
			reset: form.reset,
			resetValidation: form.resetValidation
		})]));
		return forwardRefs(form, formRef);
	}
});

export { VForm as V };
//# sourceMappingURL=VForm-DY-NBiU2.mjs.map
