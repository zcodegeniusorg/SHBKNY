import { g as genericComponent, K as useProxiedModel, a5 as isFunction, t as isNumber, i as isString, f as useRender, J as filterInputAttrs, L as omit, Q as callEvent, p as propsFactory, R as getActiveElement } from '../virtual/entry.mjs';
import { I as Intersect } from './intersect-CAzPcS77.mjs';
import { f as forwardRefs } from './forwardRefs-cpBbnYnl.mjs';
import { u as useFocus, d as useAutocomplete, V as VInput, a as VField, b as VCounter, e as useAutofocus, c as makeVFieldProps, m as makeVInputProps, f as makeAutocompleteProps } from './autofocus-D_ZFaLKW.mjs';
import { computed, ref, watch, createVNode, mergeProps, createElementVNode, Fragment, withDirectives, normalizeClass, cloneVNode, nextTick } from 'vue';

//#region node_modules/vuetify/lib/components/VTextField/VTextField.js
var activeTypes = [
	"color",
	"file",
	"time",
	"date",
	"datetime-local",
	"week",
	"month"
];
var makeVTextFieldProps = propsFactory({
	autofocus: Boolean,
	counter: {
		type: [
			Boolean,
			Number,
			String
		],
		default: void 0
	},
	counterValue: [Number, Function],
	prefix: String,
	placeholder: String,
	persistentPlaceholder: Boolean,
	persistentCounter: Boolean,
	suffix: String,
	role: String,
	type: {
		type: String,
		default: "text"
	},
	modelModifiers: Object,
	...makeAutocompleteProps(),
	...omit(makeVInputProps(), ["direction"]),
	...makeVFieldProps()
}, "VTextField");
var VTextField = genericComponent()({
	name: "VTextField",
	directives: { vIntersect: Intersect },
	inheritAttrs: false,
	props: makeVTextFieldProps(),
	emits: {
		"click:control": (e) => true,
		"mousedown:control": (e) => true,
		"update:focused": (focused) => true,
		"update:modelValue": (val) => true
	},
	setup(props, { attrs, emit, slots }) {
		const model = useProxiedModel(props, "modelValue", void 0, (v) => {
			if (Object.is(v, -0)) return "-0";
			return v;
		});
		const { isFocused, focus, blur } = useFocus(props);
		const { onIntersect } = useAutofocus(props);
		const counterValue = computed(() => {
			return isFunction(props.counterValue) ? props.counterValue(model.value) : isNumber(props.counterValue) ? props.counterValue : (model.value ?? "").toString().length;
		});
		const max = computed(() => {
			if (attrs.maxlength) return attrs.maxlength;
			if (!props.counter || !isNumber(props.counter) && !isString(props.counter)) return void 0;
			return props.counter;
		});
		const isPlainOrUnderlined = computed(() => ["plain", "underlined"].includes(props.variant));
		const vInputRef = ref();
		const vFieldRef = ref();
		const inputRef = ref();
		watch(() => props.type, () => void inputRef.value?.offsetHeight, { flush: "post" });
		const autocomplete = useAutocomplete(props);
		const isActive = computed(() => activeTypes.includes(props.type) || props.persistentPlaceholder || isFocused.value || props.active);
		function onFocus() {
			if (autocomplete.isSuppressing.value) autocomplete.update();
			if (!isFocused.value) focus();
			nextTick(() => {
				if (inputRef.value !== getActiveElement()) inputRef.value?.focus();
			});
		}
		function onControlMousedown(e) {
			emit("mousedown:control", e);
			if (e.target === inputRef.value) return;
			onFocus();
			e.preventDefault();
		}
		function onControlClick(e) {
			emit("click:control", e);
		}
		function onClear(e, reset) {
			e.stopPropagation();
			onFocus();
			nextTick(() => {
				reset();
				callEvent(props["onClick:clear"], e);
			});
		}
		function onInput(e) {
			const el = e.target;
			if (!(props.modelModifiers?.trim && [
				"text",
				"search",
				"password",
				"tel",
				"url"
			].includes(props.type))) {
				model.value = el.value;
				return;
			}
			const value = el.value;
			const start = el.selectionStart;
			const end = el.selectionEnd;
			model.value = value;
			nextTick(() => {
				let offset = 0;
				if (value.trimStart().length === el.value.length) offset = value.length - el.value.length;
				if (start != null) el.selectionStart = start - offset;
				if (end != null) el.selectionEnd = end - offset;
			});
		}
		useRender(() => {
			const hasCounter = !!(slots.counter || props.counter !== void 0);
			const counterActive = props.counter !== false && props.counter !== null && (props.persistentCounter || isFocused.value);
			const hasDetails = props.hideDetails !== true && !!(slots.details || hasCounter);
			const detailsActive = !!(slots.details || hasCounter && counterActive);
			const [rootAttrs, inputAttrs] = filterInputAttrs(attrs);
			const { modelValue: _, ...inputProps } = VInput.filterProps(props);
			const fieldProps = VField.filterProps(props);
			return createVNode(VInput, mergeProps({
				"ref": vInputRef,
				"modelValue": model.value,
				"onUpdate:modelValue": ($event) => model.value = $event,
				"class": [
					"v-text-field",
					{
						"v-text-field--prefixed": props.prefix,
						"v-text-field--suffixed": props.suffix,
						"v-input--plain-underlined": isPlainOrUnderlined.value
					},
					props.class
				],
				"style": props.style
			}, rootAttrs, inputProps, {
				"centerAffix": !isPlainOrUnderlined.value,
				"focused": isFocused.value,
				"detailsActive": detailsActive,
				"indentDetails": props.indentDetails ?? !isPlainOrUnderlined.value
			}), {
				...slots,
				default: ({ id, isDisabled, isDirty, isReadonly, isValid, hasDetails, reset }) => createVNode(VField, mergeProps({
					"ref": vFieldRef,
					"onMousedown": onControlMousedown,
					"onClick": onControlClick,
					"onClick:clear": (e) => onClear(e, reset),
					"role": props.role
				}, omit(fieldProps, ["onClick:clear"]), {
					"id": id.value,
					"labelId": `${id.value}-label`,
					"active": isActive.value || isDirty.value,
					"dirty": isDirty.value || props.dirty,
					"disabled": isDisabled.value,
					"focused": isFocused.value,
					"details": hasDetails.value,
					"error": isValid.value === false
				}), {
					...slots,
					default: ({ props: { class: fieldClass, ...slotProps }, controlRef }) => {
						const inputNode = createElementVNode("input", mergeProps({
							"ref": (val) => inputRef.value = controlRef.value = val,
							"value": model.value,
							"onInput": onInput,
							"autofocus": props.autofocus,
							"readonly": isReadonly.value,
							"disabled": isDisabled.value,
							"name": autocomplete.fieldName.value,
							"autocomplete": autocomplete.fieldAutocomplete.value,
							"placeholder": props.placeholder,
							"size": 1,
							"role": props.role,
							"type": props.type,
							"onFocus": focus,
							"onBlur": blur,
							"aria-labelledby": `${id.value}-label`
						}, slotProps, inputAttrs), null);
						return createElementVNode(Fragment, null, [
							props.prefix && createElementVNode("span", { "class": "v-text-field__prefix" }, [createElementVNode("span", { "class": "v-text-field__prefix__text" }, [props.prefix])]),
							withDirectives(slots.default ? createElementVNode("div", {
								"class": normalizeClass(fieldClass),
								"data-no-activator": ""
							}, [slots.default({ id }), inputNode]) : cloneVNode(inputNode, { class: fieldClass }), [[
								Intersect,
								onIntersect,
								null,
								{ once: true }
							]]),
							props.suffix && createElementVNode("span", { "class": "v-text-field__suffix" }, [createElementVNode("span", { "class": "v-text-field__suffix__text" }, [props.suffix])])
						]);
					}
				}),
				details: hasDetails ? (slotProps) => createElementVNode(Fragment, null, [slots.details?.(slotProps), hasCounter && createElementVNode(Fragment, null, [createElementVNode("span", null, null), createVNode(VCounter, {
					"active": counterActive,
					"value": counterValue.value,
					"max": max.value,
					"disabled": props.disabled
				}, slots.counter)])]) : void 0
			});
		});
		return forwardRefs({}, vInputRef, vFieldRef, inputRef);
	}
});

export { VTextField as V, makeVTextFieldProps as m };
//# sourceMappingURL=VTextField-XB_xfb4H.mjs.map
