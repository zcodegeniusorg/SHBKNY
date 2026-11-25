import { g as genericComponent, E as useLocale, K as useProxiedModel, M as wrapInArray, a5 as isFunction, t as isNumber, O as injectNestedDefaults, R as getActiveElement, f as useRender, az as noop, af as camelizeProps, ag as ensureValidVNode, aE as isComposingIgnoreKey, aa as matchesSelector, ah as checkPrintable, p as propsFactory, L as omit } from '../virtual/entry.mjs';
import { u as useFilter, a as useSelectionMenu, b as useMenuActivator, c as useScrolling, d as VSheet, e as VVirtualScroll, f as VHighlight, m as makeSelectProps, g as makeFilterProps, h as useFocusGroups, i as useFocusRepair } from './VSelect-u-UCs2f0.mjs';
import { f as forwardRefs } from './forwardRefs-cpBbnYnl.mjs';
import { V as VDefaultsProvider, q as deepEqual } from './ripple-CvOu6p4v.mjs';
import { u as useItems, V as VList, a as VListItem, b as VListSubheader } from './VList-Cl9exoxr.mjs';
import { i as useInputIcon, h as useForm } from './autofocus-D_ZFaLKW.mjs';
import { V as VDivider } from './VDivider-BADHi5Jd.mjs';
import { a as useTextColor } from './tag-1e3wh9iN.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { V as VTextField, m as makeVTextFieldProps } from './VTextField-XB_xfb4H.mjs';
import { V as VAvatar } from './VAvatar-BATixjWT.mjs';
import { V as VMenu } from './VMenu-nzdOoZcP.mjs';
import { V as VChip } from './VChip-8qkSIbgE.mjs';
import { V as VCheckboxBtn } from './VCheckboxBtn-BqrsItZG.mjs';
import { ref, shallowRef, computed, toRef, watch, nextTick, createVNode, mergeProps, createElementVNode, Fragment, normalizeStyle, normalizeClass, createTextVNode } from 'vue';

//#region node_modules/vuetify/lib/components/VAutocomplete/VAutocomplete.js
var makeVAutocompleteProps = propsFactory({
	autoSelectFirst: { type: [Boolean, String] },
	clearOnSelect: Boolean,
	search: String,
	closeOnInputClick: Boolean,
	...makeFilterProps({ filterKeys: ["title"] }),
	...makeSelectProps(),
	...omit(makeVTextFieldProps({
		modelValue: null,
		role: "combobox"
	}), ["validationValue", "dirty"])
}, "VAutocomplete");
var VAutocomplete = genericComponent()({
	name: "VAutocomplete",
	props: makeVAutocompleteProps(),
	emits: {
		"update:focused": (focused) => true,
		"update:search": (value) => true,
		"update:modelValue": (value) => true,
		"update:menu": (value) => true,
		"item:added": (item) => true,
		"item:removed": (item) => true
	},
	setup(props, { emit, slots }) {
		const { t } = useLocale();
		const vTextFieldRef = ref();
		const vMenuRef = ref();
		const listRef = ref();
		const headerRef = ref();
		const footerRef = ref();
		const vVirtualScrollRef = ref();
		const isFocused = shallowRef(false);
		const isPristine = shallowRef(true);
		const listHasFocus = shallowRef(false);
		const selectionIndex = shallowRef(-1);
		const _searchLock = shallowRef(null);
		const { items, transformIn, transformOut } = useItems(props);
		const { textColorClasses, textColorStyles } = useTextColor(() => vTextFieldRef.value?.color);
		const { InputIcon } = useInputIcon(props);
		const search = useProxiedModel(props, "search", "");
		const model = useProxiedModel(props, "modelValue", [], (v) => transformIn(v === null ? [null] : wrapInArray(v)), (v) => {
			const transformed = transformOut(v);
			return props.multiple ? transformed : transformed[0] ?? null;
		});
		const counterValue = computed(() => {
			return isFunction(props.counterValue) ? props.counterValue(model.value) : isNumber(props.counterValue) ? props.counterValue : model.value.length;
		});
		const form = useForm(props);
		const { filteredItems, getMatches } = useFilter(props, items, () => _searchLock.value ?? (isPristine.value ? "" : search.value));
		const displayItems = computed(() => {
			if (props.hideSelected && _searchLock.value === null) return filteredItems.value.filter((filteredItem) => !model.value.some((s) => s.value === filteredItem.value));
			return filteredItems.value;
		});
		const closableChips = toRef(() => props.closableChips && !form.isReadonly.value && !form.isDisabled.value);
		const chipDefaults = injectNestedDefaults("VChip");
		const hasChips = computed(() => !!(props.chips || slots.chip));
		const hasSelectionSlot = computed(() => hasChips.value || !!slots.selection);
		const selectedTitle = computed(() => {
			return props.multiple || hasSelectionSlot.value ? "" : String(model.value.at(-1)?.props.title ?? "");
		});
		const selectedValues = computed(() => model.value.map((selection) => selection.props.value));
		const firstSelectableItem = computed(() => displayItems.value.find((x) => x.type === "item" && !x.props.disabled));
		const highlightFirst = computed(() => {
			return (props.autoSelectFirst === true || props.autoSelectFirst === "exact" && search.value === firstSelectableItem.value?.title) && displayItems.value.length > 0 && !isPristine.value && !listHasFocus.value;
		});
		const menuDisabled = computed(() => props.hideNoData && !displayItems.value.length || form.isReadonly.value || form.isDisabled.value);
		const { menu, closeOnSelect } = useSelectionMenu(props, {
			vMenuRef,
			menuDisabled,
			isFocused
		});
		const { menuId, ariaExpanded, ariaControls } = useMenuActivator(props, menu);
		const { listEvents, onActivatorKeydown, setPendingFocus, flushPendingFocus } = useScrolling(listRef, vTextFieldRef, vVirtualScrollRef, displayItems, {
			selectedIndex: () => isPristine.value ? getSelectedIndex() : -1,
			headerEl: () => headerRef.value,
			menuContentEl: () => vMenuRef.value?.contentEl,
			noAutoScroll: () => props.noAutoScroll
		});
		const repairOrphanedFocus = useFocusRepair(menu, () => vMenuRef.value?.contentEl, () => vTextFieldRef.value?.controlRef);
		const { onTabKeydown } = useFocusGroups({
			groups: [
				{
					type: "element",
					contentRef: headerRef
				},
				{
					type: "list",
					contentRef: listRef,
					displayItemsCount: () => displayItems.value.length
				},
				{
					type: "element",
					contentRef: footerRef
				}
			],
			onLeave: () => {
				menu.value = false;
				vTextFieldRef.value?.focus();
			}
		});
		function onClear(e) {
			if (props.openOnClear) menu.value = true;
			search.value = "";
		}
		function onMousedownControl() {
			if (menuDisabled.value) return;
			menu.value = props.closeOnInputClick ? !menu.value : true;
		}
		function onMousedownMenuIcon(e) {
			if (menuDisabled.value) return;
			if (isFocused.value) {
				e.preventDefault();
				e.stopPropagation();
			}
			menu.value = !menu.value;
		}
		function onMenuKeydown(e) {
			if (e.key === "Tab") onTabKeydown(e);
			if (listRef.value?.$el.contains(e.target) && (checkPrintable(e) || e.key === "Backspace")) vTextFieldRef.value?.focus();
		}
		function onKeydown(e) {
			if (isComposingIgnoreKey(e) || form.isReadonly.value) return;
			switch (e.key) {
				case "Escape":
					menu.value = false;
					break;
				case "ArrowDown":
				case "ArrowUp":
					e.preventDefault();
					if (onActivatorKeydown(e, menu)) break;
					if (e.key === "ArrowDown" && highlightFirst.value) listRef.value?.focus("next");
					break;
				case "Enter":
					e.preventDefault();
					menu.value = true;
					selectHighlighted();
					break;
				case "Tab":
					selectHighlighted();
					menu.value = false;
					break;
				default: onSelectionKeydown(e);
			}
		}
		function selectHighlighted() {
			const item = firstSelectableItem.value;
			if (!highlightFirst.value || !item) return;
			if (model.value.some(({ value }) => value === item.value)) return;
			select(item);
		}
		function onSelectionKeydown(e) {
			const length = model.value.length;
			if (["Backspace", "Delete"].includes(e.key)) {
				if (!props.multiple && hasSelectionSlot.value && length > 0 && !search.value) {
					select(model.value[0], false);
					return;
				}
				if (~selectionIndex.value) {
					e.preventDefault();
					const originalSelectionIndex = selectionIndex.value;
					select(model.value[selectionIndex.value], false);
					selectionIndex.value = originalSelectionIndex >= length - 1 ? length - 2 : originalSelectionIndex;
				} else if (e.key === "Backspace" && !search.value) selectionIndex.value = length - 1;
				return;
			}
			if (!props.multiple) return;
			if (e.key === "ArrowLeft") {
				if (selectionIndex.value < 0 && (vTextFieldRef.value?.selectionStart ?? 0) > 0) return;
				const prev = selectionIndex.value > -1 ? selectionIndex.value - 1 : length - 1;
				if (model.value[prev]) selectionIndex.value = prev;
				else {
					const searchLength = search.value?.length ?? null;
					selectionIndex.value = -1;
					vTextFieldRef.value?.setSelectionRange(searchLength, searchLength);
				}
			} else if (e.key === "ArrowRight") {
				if (selectionIndex.value < 0) return;
				const next = selectionIndex.value + 1;
				if (model.value[next]) selectionIndex.value = next;
				else {
					selectionIndex.value = -1;
					vTextFieldRef.value?.setSelectionRange(0, 0);
				}
			} else if (~selectionIndex.value && checkPrintable(e)) selectionIndex.value = -1;
		}
		function onChange(e) {
			if (matchesSelector(vTextFieldRef.value) || matchesSelector(vTextFieldRef.value)) ;
		}
		function getSelectedIndex() {
			return displayItems.value.findIndex((item) => model.value.some((s) => (props.valueComparator || deepEqual)(s.value, item.value)));
		}
		function onAfterEnter() {
			if (props.eager) vVirtualScrollRef.value?.calculateVisibleItems();
			flushPendingFocus();
		}
		function onAfterLeave() {
			if (isFocused.value) {
				if (vMenuRef.value?.contentEl?._clickOutside?.lastMousedownWasOutside) isFocused.value = false;
				else {
					isPristine.value = true;
					vTextFieldRef.value?.focus();
				}
			}
			_searchLock.value = null;
		}
		function onFocusin(e) {
			isFocused.value = true;
			setTimeout(() => {
				listHasFocus.value = true;
			});
		}
		function onFocusout(e) {
			listHasFocus.value = false;
			if (!vTextFieldRef.value?.$el.contains(e.relatedTarget)) {
				if (repairOrphanedFocus(e)) return;
				isFocused.value = false;
			}
		}
		function onUpdateModelValue(v) {
			if (v == null || v === "" && !props.multiple && !hasSelectionSlot.value) {
				for (const item of model.value) emit("item:removed", item);
				model.value = [];
			}
		}
		let mousedownInsideContentAt = 0;
		function onMousedownContent() {
			mousedownInsideContentAt = performance.now();
		}
		function onBlur(e) {
			const next = e.relatedTarget;
			if ((vMenuRef.value?.contentEl)?.contains(next) || !next && performance.now() - mousedownInsideContentAt < 10) isFocused.value = true;
		}
		/** @param set - null means toggle */
		function select(item, set = true) {
			if (!item || item.props.disabled) return;
			const comparator = props.valueComparator || deepEqual;
			if (props.multiple) {
				const index = model.value.findIndex((selection) => comparator(selection.value, item.value));
				const add = set == null ? !~index : set;
				if (~index) {
					const value = add ? [...model.value, item] : [...model.value];
					const [removed] = value.splice(index, 1);
					if (!add) emit("item:removed", removed);
					model.value = value;
				} else if (add) {
					emit("item:added", item);
					model.value = [...model.value, item];
				}
				if (props.clearOnSelect) search.value = "";
			} else {
				const add = set !== false;
				const old = model.value[0];
				if (add) {
					if (old && !comparator(old.value, item.value)) {
						emit("item:removed", old);
						emit("item:added", item);
					} else if (!old) emit("item:added", item);
					model.value = [item];
				} else {
					if (old) emit("item:removed", old);
					model.value = [];
				}
				_searchLock.value = isPristine.value ? "" : search.value ?? "";
				search.value = add && !hasSelectionSlot.value ? item.title : "";
				nextTick(() => {
					closeOnSelect();
					isPristine.value = true;
				});
			}
		}
		watch(isFocused, (val, oldVal) => {
			if (val === oldVal) return;
			if (val) isPristine.value = true;
			else {
				if (!props.multiple && search.value == null) {
					for (const item of model.value) emit("item:removed", item);
					model.value = [];
				}
				menu.value = false;
				if (!isPristine.value && search.value) _searchLock.value = search.value;
				search.value = selectedTitle.value;
				isPristine.value = true;
				selectionIndex.value = -1;
			}
		});
		watch(selectedTitle, (val) => {
			if (isFocused.value) return;
			search.value = val;
		}, { immediate: true });
		watch(search, (val) => {
			if (!isFocused.value) return;
			if (val) menu.value = true;
			isPristine.value = !val;
			if (menu.value) nextTick(() => {
				vVirtualScrollRef.value?.scrollToIndex(0);
				if (listRef.value?.$el?.contains(getActiveElement())) vTextFieldRef.value?.focus();
			});
		});
		watch(menu, (val) => {
			if (!val) setPendingFocus(null);
			if (!props.hideSelected && val && model.value.length && isPristine.value) getSelectedIndex();
			if (val) _searchLock.value = null;
		});
		watch(items, (newVal, oldVal) => {
			if (menu.value) return;
			if (isFocused.value && !oldVal.length && newVal.length) menu.value = true;
		});
		useRender(() => {
			const hasList = !!(!props.hideNoData || displayItems.value.length || slots["prepend-item"] || slots["append-item"] || slots["no-data"]);
			const isDirty = model.value.length > 0;
			const textFieldProps = VTextField.filterProps(props);
			const menuSlotProps = {
				search,
				filteredItems: filteredItems.value
			};
			return createVNode(VTextField, mergeProps({ "ref": vTextFieldRef }, textFieldProps, {
				"form": "",
				"modelValue": search.value,
				"onUpdate:modelValue": [($event) => search.value = $event, onUpdateModelValue],
				"focused": isFocused.value,
				"onUpdate:focused": ($event) => isFocused.value = $event,
				"validationValue": model.externalValue,
				"counterValue": counterValue.value,
				"dirty": isDirty,
				"onChange": onChange,
				"class": [
					"v-autocomplete",
					`v-autocomplete--${props.multiple ? "multiple" : "single"}`,
					{
						"v-autocomplete--active-menu": menu.value,
						"v-autocomplete--chips": !!props.chips,
						"v-autocomplete--selection-slot": !!hasSelectionSlot.value,
						"v-autocomplete--selecting-index": selectionIndex.value > -1
					},
					props.class
				],
				"style": props.style,
				"readonly": form.isReadonly.value,
				"placeholder": isDirty ? void 0 : props.placeholder,
				"onClick:clear": onClear,
				"onMousedown:control": onMousedownControl,
				"onKeydown": onKeydown,
				"onBlur": onBlur,
				"aria-expanded": ariaExpanded.value,
				"aria-controls": ariaControls.value
			}), {
				...slots,
				default: ({ id }) => createElementVNode(Fragment, null, [
					selectedValues.value.map((value, i) => createElementVNode("input", {
						"key": i,
						"type": "hidden",
						"name": props.name,
						"value": value,
						"form": props.form
					}, null)),
					createVNode(VMenu, mergeProps({
						"id": menuId.value,
						"ref": vMenuRef,
						"modelValue": menu.value,
						"onUpdate:modelValue": ($event) => menu.value = $event,
						"activator": "parent",
						"captureFocus": false,
						"openOnArrow": false,
						"disabled": menuDisabled.value,
						"_disableKeys": true,
						"eager": props.eager,
						"maxHeight": 310,
						"openOnClick": false,
						"closeOnContentClick": false,
						"onAfterEnter": onAfterEnter,
						"onAfterLeave": onAfterLeave
					}, props.menuProps, { "contentClass": ["v-autocomplete__content", props.menuProps?.contentClass] }), { default: () => [createVNode(VSheet, {
						"elevation": props.menuElevation,
						"onFocusin": onFocusin,
						"onKeydown": onMenuKeydown,
						"onMousedown": onMousedownContent
					}, { default: () => [
						slots["menu-header"] && createElementVNode("header", { "ref": headerRef }, [slots["menu-header"](menuSlotProps)]),
						hasList && createVNode(VList, mergeProps({
							"key": "autocomplete-list",
							"ref": listRef,
							"class": "v-list--navigable",
							"filterable": true,
							"selected": selectedValues.value,
							"selectStrategy": props.multiple ? "independent" : "single-independent",
							"onMousedown": (e) => e.preventDefault(),
							"onFocusout": onFocusout,
							"tabindex": "-1",
							"selectable": !!displayItems.value.length,
							"aria-live": "polite",
							"aria-labelledby": `${id.value}-label`,
							"aria-multiselectable": props.multiple,
							"color": props.itemColor ?? props.color
						}, listEvents, props.listProps), { default: () => [
							slots["prepend-item"]?.(),
							!displayItems.value.length && !props.hideNoData && (slots["no-data"]?.() ?? createVNode(VListItem, {
								"key": "no-data",
								"title": t(props.noDataText)
							}, null)),
							createVNode(VVirtualScroll, {
								"ref": vVirtualScrollRef,
								"renderless": true,
								"items": displayItems.value,
								"itemKey": "value"
							}, { default: ({ item, index, itemRef }) => {
								const camelizedProps = camelizeProps(item.props);
								const itemProps = mergeProps(item.props, {
									ref: itemRef,
									key: item.value,
									active: highlightFirst.value && item === firstSelectableItem.value ? true : void 0,
									onClick: () => select(item, null),
									"aria-posinset": index + 1,
									"aria-setsize": displayItems.value.length
								});
								if (item.type === "divider") return slots.divider?.({
									props: item.raw,
									index
								}) ?? createVNode(VDivider, mergeProps(item.props, {
									"ref": itemRef,
									"key": `divider-${index}`
								}), null);
								if (item.type === "subheader") return slots.subheader?.({
									props: item.raw,
									index
								}) ?? createVNode(VListSubheader, mergeProps(item.props, {
									"ref": itemRef,
									"key": `subheader-${index}`
								}), null);
								return slots.item?.({
									item: item.raw,
									internalItem: item,
									index,
									props: itemProps
								}) ?? createVNode(VListItem, mergeProps(itemProps, { "role": "option" }), {
									prepend: ({ isSelected }) => createElementVNode(Fragment, null, [
										props.multiple && !props.hideSelected ? createVNode(VCheckboxBtn, {
											"key": item.value,
											"modelValue": isSelected,
											"ripple": false,
											"tabindex": "-1",
											"aria-hidden": true,
											"onClick": (event) => event.preventDefault()
										}, null) : void 0,
										camelizedProps.prependAvatar && createVNode(VAvatar, { "image": camelizedProps.prependAvatar }, null),
										camelizedProps.prependIcon && createVNode(VIcon, { "icon": camelizedProps.prependIcon }, null)
									]),
									title: () => {
										return isPristine.value ? item.title : createVNode(VHighlight, {
											"text": item.title,
											"matches": getMatches(item)?.title,
											"markClass": "v-autocomplete__mask",
											"matchAll": true,
											"ignoreCase": true
										}, null);
									}
								});
							} }),
							slots["append-item"]?.()
						] }),
						slots["menu-footer"] && createElementVNode("footer", { "ref": footerRef }, [slots["menu-footer"](menuSlotProps)])
					] })] }),
					model.value.map((item, index) => {
						function onChipClose(e) {
							e.stopPropagation();
							e.preventDefault();
							select(item, false);
						}
						const slotProps = mergeProps(VChip.filterProps(item.props), {
							"onClick:close": onChipClose,
							onKeydown(e) {
								if (e.key !== "Enter" && e.key !== " ") return;
								e.preventDefault();
								e.stopPropagation();
								onChipClose(e);
							},
							onMousedown(e) {
								e.preventDefault();
								e.stopPropagation();
							},
							modelValue: true,
							"onUpdate:modelValue": void 0
						});
						const hasSlot = hasChips.value ? !!slots.chip : !!slots.selection;
						const slotContent = hasSlot ? ensureValidVNode(hasChips.value ? slots.chip({
							item: item.raw,
							internalItem: item,
							index,
							props: slotProps
						}) : slots.selection({
							item: item.raw,
							internalItem: item,
							index
						})) : void 0;
						if (hasSlot && !slotContent) return void 0;
						return createElementVNode("div", {
							"key": item.value,
							"class": normalizeClass(["v-autocomplete__selection", index === selectionIndex.value && ["v-autocomplete__selection--selected", textColorClasses.value]]),
							"style": normalizeStyle(index === selectionIndex.value ? textColorStyles.value : {})
						}, [hasChips.value ? !slots.chip ? createVNode(VChip, mergeProps({
							"key": "chip",
							"closable": closableChips.value,
							"size": chipDefaults.value?.size ?? "small",
							"text": item.title,
							"disabled": item.props.disabled
						}, slotProps), null) : createVNode(VDefaultsProvider, {
							"key": "chip-defaults",
							"defaults": { VChip: {
								closable: closableChips.value,
								size: chipDefaults.value?.size ?? "small",
								text: item.title
							} }
						}, { default: () => [slotContent] }) : slotContent ?? createElementVNode("span", { "class": "v-autocomplete__selection-text" }, [item.title, props.multiple && index < model.value.length - 1 && createElementVNode("span", { "class": "v-autocomplete__selection-comma" }, [createTextVNode(",")])])]);
					})
				]),
				"append-inner": (...args) => createElementVNode(Fragment, null, [
					slots["append-inner"]?.(...args),
					props.menuIcon ? createVNode(VIcon, {
						"class": "v-autocomplete__menu-icon",
						"color": vTextFieldRef.value?.fieldIconColor,
						"icon": props.menuIcon,
						"onMousedown": onMousedownMenuIcon,
						"onClick": noop,
						"aria-hidden": true,
						"tabindex": "-1"
					}, null) : void 0,
					props.appendInnerIcon && createVNode(InputIcon, {
						"key": "append-icon",
						"name": "appendInner",
						"color": args[0].iconColor.value
					}, null)
				])
			});
		});
		return forwardRefs({
			isFocused,
			isPristine,
			menu,
			search,
			filteredItems,
			select
		}, vTextFieldRef);
	}
});

export { VAutocomplete as V };
//# sourceMappingURL=VAutocomplete-Dl1nZbrx.mjs.map
