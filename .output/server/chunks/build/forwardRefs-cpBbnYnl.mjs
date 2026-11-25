import { a6 as isSymbol, a5 as isFunction, Z as Box } from '../virtual/entry.mjs';

//#region node_modules/vuetify/lib/util/animation.js
/** @see https://stackoverflow.com/a/57876601/2074736 */
function nullifyTransforms(el) {
	const rect = new Box(el);
	const style = getComputedStyle(el);
	const tx = style.transform;
	if (tx) {
		let ta, sx, sy, dx, dy;
		if (tx.startsWith("matrix3d(")) {
			ta = tx.slice(9, -1).split(/, /);
			sx = Number(ta[0]);
			sy = Number(ta[5]);
			dx = Number(ta[12]);
			dy = Number(ta[13]);
		} else if (tx.startsWith("matrix(")) {
			ta = tx.slice(7, -1).split(/, /);
			sx = Number(ta[0]);
			sy = Number(ta[3]);
			dx = Number(ta[4]);
			dy = Number(ta[5]);
		} else return new Box(rect);
		const to = style.transformOrigin;
		const x = rect.x - dx - (1 - sx) * parseFloat(to);
		const y = rect.y - dy - (1 - sy) * parseFloat(to.slice(to.indexOf(" ") + 1));
		const w = sx ? rect.width / sx : el.offsetWidth + 1;
		const h = sy ? rect.height / sy : el.offsetHeight + 1;
		return new Box({
			x,
			y,
			width: w,
			height: h
		});
	} else return new Box(rect);
}
function animate(el, keyframes, options) {
	if (typeof el.animate === "undefined") return { finished: Promise.resolve() };
	let animation;
	try {
		animation = el.animate(keyframes, options);
	} catch (err) {
		return { finished: Promise.resolve() };
	}
	if (typeof animation.finished === "undefined") animation.finished = new Promise((resolve) => {
		animation.onfinish = () => {
			resolve(animation);
		};
	});
	return animation;
}
//#endregion
//#region node_modules/vuetify/lib/composables/forwardRefs.js
var Refs = Symbol("Forwarded refs");
/** Omit properties starting with P */
/** Omit keyof $props from T */
function getDescriptor(obj, key) {
	let currentObj = obj;
	while (currentObj) {
		const descriptor = Reflect.getOwnPropertyDescriptor(currentObj, key);
		if (descriptor) return descriptor;
		currentObj = Object.getPrototypeOf(currentObj);
	}
}
function forwardRefs(target, ...refs) {
	target[Refs] = refs;
	return new Proxy(target, {
		get(target, key) {
			if (Reflect.has(target, key)) return Reflect.get(target, key);
			if (isSymbol(key) || key.startsWith("$") || key.startsWith("__")) return;
			for (const ref of refs) if (ref.value && Reflect.has(ref.value, key)) {
				const val = Reflect.get(ref.value, key);
				return isFunction(val) ? val.bind(ref.value) : val;
			}
		},
		has(target, key) {
			if (Reflect.has(target, key)) return true;
			if (isSymbol(key) || key.startsWith("$") || key.startsWith("__")) return false;
			for (const ref of refs) if (ref.value && Reflect.has(ref.value, key)) return true;
			return false;
		},
		set(target, key, value) {
			if (Reflect.has(target, key)) return Reflect.set(target, key, value);
			if (isSymbol(key) || key.startsWith("$") || key.startsWith("__")) return false;
			for (const ref of refs) if (ref.value && Reflect.has(ref.value, key)) return Reflect.set(ref.value, key, value);
			return false;
		},
		getOwnPropertyDescriptor(target, key) {
			const descriptor = Reflect.getOwnPropertyDescriptor(target, key);
			if (descriptor) return descriptor;
			if (isSymbol(key) || key.startsWith("$") || key.startsWith("__")) return;
			for (const ref of refs) {
				if (!ref.value) continue;
				const descriptor = getDescriptor(ref.value, key) ?? ("_" in ref.value ? getDescriptor(ref.value._?.setupState, key) : void 0);
				if (descriptor) return descriptor;
			}
			for (const ref of refs) {
				const childRefs = ref.value && ref.value[Refs];
				if (!childRefs) continue;
				const queue = childRefs.slice();
				while (queue.length) {
					const ref = queue.shift();
					const descriptor = getDescriptor(ref.value, key);
					if (descriptor) return descriptor;
					const childRefs = ref.value && ref.value[Refs];
					if (childRefs) queue.push(...childRefs);
				}
			}
		}
	});
}

export { animate as a, forwardRefs as f, nullifyTransforms as n };
//# sourceMappingURL=forwardRefs-cpBbnYnl.mjs.map
