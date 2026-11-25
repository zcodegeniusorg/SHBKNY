import { g as genericComponent, K as useProxiedModel, S as useRtl, f as useRender, an as focusChild, ar as getNextElement, ad as focusableChildren, p as propsFactory, L as omit, R as getActiveElement } from '../virtual/entry.mjs';
import { f as forwardRefs } from './forwardRefs-cpBbnYnl.mjs';
import { u as useScopeId, V as VMenuSymbol, a as VOverlay, m as makeVOverlayProps } from './VOverlay-o7S2VmWV.mjs';
import { V as VDefaultsProvider } from './ripple-CvOu6p4v.mjs';
import { V as VDialogTransition } from './dialog-transition-DeHCs_RN.mjs';
import { useId, toRef, ref, inject, shallowRef, provide, watch, computed, mergeProps, createVNode } from 'vue';

//#region node_modules/vuetify/lib/components/VMenu/VMenu.js
var makeVMenuProps = propsFactory({
	_disableKeys: Boolean,
	id: String,
	submenu: Boolean,
	openOnArrow: {
		type: Boolean,
		default: true
	},
	...omit(makeVOverlayProps({
		captureFocus: true,
		closeDelay: 250,
		closeOnContentClick: true,
		locationStrategy: "connected",
		location: void 0,
		openDelay: 300,
		scrim: false,
		scrollStrategy: "reposition",
		transition: { component: VDialogTransition }
	}), ["absolute"])
}, "VMenu");
var VMenu = genericComponent()({
	name: "VMenu",
	props: makeVMenuProps(),
	emits: { "update:modelValue": (value) => true },
	setup(props, { slots }) {
		const isActive = useProxiedModel(props, "modelValue");
		const { scopeId } = useScopeId();
		const { isRtl } = useRtl();
		const uid = useId();
		const id = toRef(() => props.id || `v-menu-${uid}`);
		const overlay = ref();
		const parent = inject(VMenuSymbol, null);
		const openChildren = shallowRef(/* @__PURE__ */ new Map());
		provide(VMenuSymbol, {
			register(childUid, close) {
				for (const [otherUid, closeOther] of [...openChildren.value]) if (otherUid !== childUid) closeOther();
				openChildren.value.set(childUid, close);
			},
			unregister(childUid) {
				openChildren.value.delete(childUid);
			},
			closeParents(e) {
				const clickedOutside = !e || overlay.value?.contentEl?._clickOutside?.lastMousedownWasOutside;
				setTimeout(() => {
					if (!openChildren.value.size && !props.persistent && clickedOutside) {
						isActive.value = false;
						parent?.closeParents(e);
					}
				}, 40);
			},
			rootOpenedByHover: props.submenu && parent ? parent.rootOpenedByHover : () => overlay.value?.openedByHover ?? false
		});
		watch(isActive, (val) => {
			if (val) parent?.register(uid, () => {
				isActive.value = false;
			});
			else {
				parent?.unregister(uid);
				for (const [, closeChild] of [...openChildren.value]) closeChild();
			}
		}, { immediate: true });
		function onKeydown(e) {
			if (props.disabled) return;
			if (e.key === "Tab") {
				if (props.submenu && !props.retainFocus) {
					e.preventDefault();
					isActive.value = false;
					overlay.value?.activatorEl?.focus();
					return;
				}
				if (!getNextElement(focusableChildren(overlay.value?.contentEl, false), e.shiftKey ? "prev" : "next", (el) => el.tabIndex >= 0) && !props.retainFocus) isActive.value = false;
			} else if (props.submenu && e.key === (isRtl.value ? "ArrowRight" : "ArrowLeft")) {
				isActive.value = false;
				overlay.value?.activatorEl?.focus();
			}
		}
		function setInitialFocus(e) {
			const el = overlay.value?.contentEl;
			if (!el || !isActive.value) return;
			if (!["ArrowUp", "ArrowDown"].includes(e.key)) return;
			const focusable = focusableChildren(el);
			const focusTargetRole = (e.key === "ArrowUp" ? focusable.at(-1) : focusable[0])?.getAttribute("role") ?? "";
			const selectedOption = ["option", "listbox"].includes(focusTargetRole) && focusable.find((child) => child.getAttribute("role") === "option" && child.getAttribute("aria-selected") === "true" && child.offsetParent != null);
			if (selectedOption) selectedOption.focus();
			else focusChild(el, e.key === "ArrowDown" ? "next" : "prev");
		}
		function onActivatorKeydown(e) {
			if (props.disabled || props._disableKeys || e.isComposing) return;
			const el = overlay.value?.contentEl;
			if (el && isActive.value) {
				if (e.key === "ArrowDown" || e.key === "ArrowUp") {
					if (!props.openOnArrow) return;
					e.preventDefault();
					e.stopImmediatePropagation();
					focusChild(el, e.key === "ArrowDown" ? "next" : "prev");
				} else if (props.submenu) {
					if (e.key === (isRtl.value ? "ArrowRight" : "ArrowLeft")) {
						isActive.value = false;
						overlay.value?.activatorEl?.focus();
					} else if (e.key === (isRtl.value ? "ArrowLeft" : "ArrowRight")) {
						e.preventDefault();
						focusChild(el, "first");
					}
				}
			} else if (props.submenu ? e.key === (isRtl.value ? "ArrowLeft" : "ArrowRight") : props.openOnArrow && ["ArrowDown", "ArrowUp"].includes(e.key)) {
				isActive.value = true;
				e.preventDefault();
				focusContentWhenReady(e);
			}
		}
		function focusContentWhenReady(e, attempt = 1) {
			if (!isActive.value) return;
			const el = overlay.value?.contentEl;
			if (el?.contains(getActiveElement())) return;
			if (el && focusableChildren(el).length) {
				if (["ArrowUp", "ArrowDown"].includes(e.key)) setInitialFocus(e);
				else onActivatorKeydown(e);
				if (el.contains(getActiveElement())) return;
			}
			if (attempt <= 10) requestAnimationFrame(() => focusContentWhenReady(e, attempt + 1));
		}
		const activatorProps = computed(() => mergeProps({
			"aria-haspopup": "menu",
			"aria-expanded": String(isActive.value),
			"aria-controls": id.value,
			"aria-owns": id.value,
			onKeydown: onActivatorKeydown
		}, props.activatorProps));
		useRender(() => {
			const overlayProps = VOverlay.filterProps(props);
			return createVNode(VOverlay, mergeProps({
				"ref": overlay,
				"id": id.value,
				"class": ["v-menu", props.class],
				"style": props.style
			}, overlayProps, {
				"modelValue": isActive.value,
				"onUpdate:modelValue": ($event) => isActive.value = $event,
				"absolute": true,
				"_submenu": props.submenu,
				"activatorProps": activatorProps.value,
				"location": props.location ?? (props.submenu ? "end" : "bottom"),
				"onKeydown": onKeydown
			}, scopeId), {
				activator: slots.activator,
				default: (...args) => createVNode(VDefaultsProvider, { "root": "VMenu" }, { default: () => [slots.default?.(...args)] })
			});
		});
		return forwardRefs({
			id,
			ΨopenChildren: openChildren
		}, overlay);
	}
});

export { VMenu as V };
//# sourceMappingURL=VMenu-nzdOoZcP.mjs.map
