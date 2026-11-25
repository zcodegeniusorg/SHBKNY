import { g as genericComponent, x as provideTheme, E as useLocale, M as wrapInArray, f as useRender, a2 as consoleWarn, p as propsFactory, m as makeThemeProps } from '../virtual/entry.mjs';
import { a as useElevation, l as makeElevationProps } from './ripple-CvOu6p4v.mjs';
import { c as useBackgroundColor } from './tag-1e3wh9iN.mjs';
import { u as useDimension, m as makeDimensionProps } from './dimensions-BH5nq_OX.mjs';
import { computed, createElementVNode, mergeProps, Fragment, normalizeClass } from 'vue';

//#region node_modules/vuetify/lib/components/VSkeletonLoader/VSkeletonLoader.js
var rootTypes = {
	actions: "button@2",
	article: "heading, paragraph",
	avatar: "avatar",
	button: "button",
	card: "image, heading",
	"card-avatar": "image, list-item-avatar",
	chip: "chip",
	"chip-group": "chip@8",
	"date-picker": "list-item, heading, divider, date-picker-options, date-picker-days, actions",
	"date-picker-options": "text, avatar@2",
	"date-picker-days": "avatar@28",
	divider: "divider",
	heading: "heading",
	image: "image",
	"list-item": "text",
	"list-item-avatar": "avatar, text",
	"list-item-two-line": "sentences",
	"list-item-avatar-two-line": "avatar, sentences",
	"list-item-three-line": "paragraph",
	"list-item-avatar-three-line": "avatar, paragraph",
	ossein: "ossein",
	paragraph: "text@3",
	sentences: "text@2",
	subtitle: "text",
	table: "table-heading, table-thead, table-tbody, table-tfoot",
	"table-heading": "heading, text",
	"table-thead": "heading@6",
	"table-tbody": "table-row-divider@6",
	"table-row-divider": "table-row, divider",
	"table-row": "table-cell@6",
	"table-cell": "text",
	"table-tfoot": "text@2, avatar@2",
	text: "text"
};
function genBone(type, children = []) {
	return createElementVNode("div", { "class": normalizeClass(["v-skeleton-loader__bone", `v-skeleton-loader__${type}`]) }, [children]);
}
function genBones(bone, types) {
	const [type, length] = bone.split("@");
	return Array.from({ length }).map(() => genStructure(type, types));
}
function genStructure(type, types) {
	if (!type) return [];
	if (type.includes(",")) return mapBones(type, types);
	if (type.includes("@")) return genBones(type, types);
	if (!(type in types)) {
		consoleWarn(`Unknown skeleton type "${type}", register it with the types prop`);
		return [genBone(type)];
	}
	const bone = types[type];
	let children = [];
	if (type === bone) ; else if (bone.includes(",")) children = mapBones(bone, types);
	else if (bone.includes("@")) children = genBones(bone, types);
	else children.push(genStructure(bone, types));
	return [genBone(type, children)];
}
function mapBones(bones, types) {
	return bones.replace(/\s/g, "").split(",").map((bone) => genStructure(bone, types));
}
var makeVSkeletonLoaderProps = propsFactory({
	boilerplate: Boolean,
	color: String,
	loading: Boolean,
	loadingText: {
		type: String,
		default: "$vuetify.loading"
	},
	type: {
		type: [String, Array],
		default: "ossein"
	},
	types: Object,
	...makeDimensionProps(),
	...makeElevationProps(),
	...makeThemeProps()
}, "VSkeletonLoader");
var VSkeletonLoader = genericComponent()({
	name: "VSkeletonLoader",
	inheritAttrs: false,
	props: makeVSkeletonLoaderProps(),
	setup(props, { attrs, slots }) {
		const { backgroundColorClasses, backgroundColorStyles } = useBackgroundColor(() => props.color);
		const { dimensionStyles } = useDimension(props);
		const { elevationClasses } = useElevation(props);
		const { themeClasses } = provideTheme(props);
		const { t } = useLocale();
		const items = computed(() => genStructure(wrapInArray(props.type).join(","), {
			...rootTypes,
			...props.types
		}));
		useRender(() => {
			const isLoading = !slots.default || props.loading;
			const loadingProps = props.boilerplate || !isLoading ? {} : {
				ariaLive: "polite",
				ariaLabel: t(props.loadingText),
				role: "alert"
			};
			return isLoading ? createElementVNode("div", mergeProps({
				"class": [
					"v-skeleton-loader",
					{ "v-skeleton-loader--boilerplate": props.boilerplate },
					themeClasses.value,
					backgroundColorClasses.value,
					elevationClasses.value
				],
				"style": [backgroundColorStyles.value, dimensionStyles.value]
			}, loadingProps, attrs), [items.value]) : createElementVNode(Fragment, null, [slots.default?.()]);
		});
		return {};
	}
});

export { VSkeletonLoader as V };
//# sourceMappingURL=VSkeletonLoader-Ck-glZch.mjs.map
