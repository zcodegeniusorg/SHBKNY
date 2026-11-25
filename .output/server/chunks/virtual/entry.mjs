import process from 'node:process';globalThis._importMeta_=globalThis._importMeta_||{url:"file:///_entry.js",env:process.env};import { defineProdDiagnostics } from 'nostics';
import { ansiFormatter } from 'nostics/formatters/ansi';
import { getCurrentScope, ref, watchEffect, getCurrentInstance, onBeforeUnmount, onDeactivated, onActivated, shallowReactive, reactive, effectScope, hasInjectionContext, inject, toRef, defineComponent, provide, warn, computed, shallowRef, Fragment, unref, capitalize, camelize, isVNode, Comment, toRaw, watch, onScopeDispose, toValue, createVNode, mergeProps, createElementVNode, normalizeClass, readonly, createApp, onErrorCaptured, onServerPrefetch, resolveDynamicComponent, defineAsyncComponent, resolveComponent, withCtx, openBlock, createBlock, h, createCommentVNode, cloneVNode, createElementBlock, useId, isReadonly, isRef, Suspense, nextTick, normalizeStyle, useSSRContext, isShallow, isReactive, toRefs, queuePostFlushCb } from 'vue';
import { f as createError, p as parseURL, e as encodePath, m as decodePath, w as withQuery, n as hasProtocol, o as isScriptProtocol, k as joinURL, s as sanitizeStatusCode, q as defu, t as parseQuery, v as withTrailingSlash, x as withoutTrailingSlash, $ as $fetch } from '../nitro/nitro.mjs';
import { START_LOCATION, useRoute as useRoute$1, RouterView, createMemoryHistory, createRouter } from 'vue-router';
import { i as injectHead$1, V as VueResolver, h as headSymbol, b as baseURL } from '../routes/renderer.mjs';
import { isPlainObject as isPlainObject$1 } from '@vue/shared';
import { defineStore, setActivePinia, createPinia, shouldHydrate } from 'pinia';
import { fnv1a64Base36 } from 'fnv1a-64';
import { identify } from 'object-identity';
import { ssrRenderSuspense, ssrRenderComponent, ssrRenderVNode } from 'vue/server-renderer';
import { FlatMetaPlugin } from 'unhead/plugins';
import { walkResolver, hasOwn } from 'unhead/utils';

function useHead(input, options = {}) {
  const head = options.head || injectHead$1();
  return head.ssr ? head.push(input || {}, options) : clientUseHead(head, input, options);
}
function clientUseHead(head, input, options = {}) {
  const scope = getCurrentScope();
  if (scope && !scope.active) {
    return { patch() {
    }, dispose() {
    }, _i: -1 };
  }
  const deactivated = ref(false);
  if (options.onRendered && scope) {
    const _onRendered = options.onRendered;
    options = { ...options, onRendered: (ctx) => scope.run(() => _onRendered(ctx)) };
  }
  let entry;
  watchEffect(() => {
    const i = deactivated.value ? {} : walkResolver(input, VueResolver);
    if (entry) {
      entry.patch(i);
    } else {
      entry = head.push(i, options);
    }
  });
  const vm = getCurrentInstance();
  if (vm) {
    onBeforeUnmount(() => {
      entry.dispose();
    });
    onDeactivated(() => {
      deactivated.value = true;
    });
    onActivated(() => {
      deactivated.value = false;
    });
  }
  return entry;
}
function normalizeSeoMetaInput(input) {
  if (input._flatMeta)
    return input;
  const meta = {};
  for (const key in input) {
    if (!hasOwn(input, key) || key === "title" || key === "titleTemplate")
      continue;
    meta[key] = input[key];
  }
  return {
    title: input.title,
    titleTemplate: input.titleTemplate,
    _flatMeta: meta
  };
}
function useSeoMeta(input = {}, options = {}) {
  const head = options.head || injectHead$1();
  head.use(FlatMetaPlugin);
  const entry = useHead(normalizeSeoMetaInput(input), options);
  const corePatch = entry.patch;
  if (!entry.__patched) {
    entry.patch = (input2) => corePatch(normalizeSeoMetaInput(input2));
    entry.__patched = true;
  }
  return entry;
}

function flatHooks(configHooks, hooks = {}, parentName) {
	for (const key in configHooks) {
		const subHook = configHooks[key];
		const name = parentName ? `${parentName}:${key}` : key;
		if (typeof subHook === "object" && subHook !== null) flatHooks(subHook, hooks, name);
		else if (typeof subHook === "function") hooks[name] = subHook;
	}
	return hooks;
}
const createTask = /* @__PURE__ */ (() => {
	if (console.createTask) return console.createTask;
	const defaultTask = { run: (fn) => fn() };
	return () => defaultTask;
})();
function callHooks(hooks, args, startIndex, task) {
	for (let i = startIndex; i < hooks.length; i += 1) try {
		const result = task ? task.run(() => hooks[i](...args)) : hooks[i](...args);
		if (result && typeof result.then === "function") return Promise.resolve(result).then(() => callHooks(hooks, args, i + 1, task));
	} catch (error) {
		return Promise.reject(error);
	}
}
function serialTaskCaller(hooks, args, name) {
	if (hooks.length > 0) return callHooks(hooks, args, 0, createTask(name));
}
function parallelTaskCaller(hooks, args, name) {
	if (hooks.length > 0) {
		const task = createTask(name);
		return Promise.all(hooks.map((hook) => task.run(() => hook(...args))));
	}
}
function callEachWith(callbacks, arg0) {
	for (const callback of [...callbacks]) callback(arg0);
}
var Hookable = class {
	_hooks;
	_before;
	_after;
	_deprecatedHooks;
	_deprecatedMessages;
	constructor() {
		this._hooks = {};
		this._before = void 0;
		this._after = void 0;
		this._deprecatedMessages = void 0;
		this._deprecatedHooks = {};
		this.hook = this.hook.bind(this);
		this.callHook = this.callHook.bind(this);
		this.callHookWith = this.callHookWith.bind(this);
	}
	hook(name, function_, options = {}) {
		if (!name || typeof function_ !== "function") return () => {};
		const originalName = name;
		let dep;
		while (this._deprecatedHooks[name]) {
			dep = this._deprecatedHooks[name];
			name = dep.to;
		}
		if (dep && !options.allowDeprecated) {
			let message = dep.message;
			if (!message) message = `${originalName} hook has been deprecated` + (dep.to ? `, please use ${dep.to}` : "");
			if (!this._deprecatedMessages) this._deprecatedMessages = /* @__PURE__ */ new Set();
			if (!this._deprecatedMessages.has(message)) {
				console.warn(message);
				this._deprecatedMessages.add(message);
			}
		}
		if (!function_.name) try {
			Object.defineProperty(function_, "name", {
				get: () => "_" + name.replace(/\W+/g, "_") + "_hook_cb",
				configurable: true
			});
		} catch {}
		this._hooks[name] = this._hooks[name] || [];
		this._hooks[name].push(function_);
		return () => {
			if (function_) {
				this.removeHook(name, function_);
				function_ = void 0;
			}
		};
	}
	hookOnce(name, function_) {
		let _unreg;
		let _function = (...arguments_) => {
			if (typeof _unreg === "function") _unreg();
			_unreg = void 0;
			_function = void 0;
			return function_(...arguments_);
		};
		_unreg = this.hook(name, _function);
		return _unreg;
	}
	removeHook(name, function_) {
		const hooks = this._hooks[name];
		if (hooks) {
			const index = hooks.indexOf(function_);
			if (index !== -1) hooks.splice(index, 1);
			if (hooks.length === 0) this._hooks[name] = void 0;
		}
	}
	clearHook(name) {
		this._hooks[name] = void 0;
	}
	deprecateHook(name, deprecated) {
		this._deprecatedHooks[name] = typeof deprecated === "string" ? { to: deprecated } : deprecated;
		const _hooks = this._hooks[name] || [];
		this._hooks[name] = void 0;
		for (const hook of _hooks) this.hook(name, hook);
	}
	deprecateHooks(deprecatedHooks) {
		for (const name in deprecatedHooks) this.deprecateHook(name, deprecatedHooks[name]);
	}
	addHooks(configHooks) {
		const hooks = flatHooks(configHooks);
		const removeFns = Object.keys(hooks).map((key) => this.hook(key, hooks[key]));
		return () => {
			for (const unreg of removeFns) unreg();
			removeFns.length = 0;
		};
	}
	removeHooks(configHooks) {
		const hooks = flatHooks(configHooks);
		for (const key in hooks) this.removeHook(key, hooks[key]);
	}
	removeAllHooks() {
		this._hooks = {};
	}
	callHook(name, ...args) {
		return this.callHookWith(serialTaskCaller, name, args);
	}
	callHookParallel(name, ...args) {
		return this.callHookWith(parallelTaskCaller, name, args);
	}
	callHookWith(caller, name, args) {
		const event = this._before || this._after ? {
			name,
			args,
			context: {}
		} : void 0;
		if (this._before) callEachWith(this._before, event);
		const result = caller(this._hooks[name] ? [...this._hooks[name]] : [], args, name);
		if (result instanceof Promise) return result.finally(() => {
			if (this._after && event) callEachWith(this._after, event);
		});
		if (this._after && event) callEachWith(this._after, event);
		return result;
	}
	beforeEach(function_) {
		this._before = this._before || [];
		this._before.push(function_);
		return () => {
			if (this._before !== void 0) {
				const index = this._before.indexOf(function_);
				if (index !== -1) this._before.splice(index, 1);
			}
		};
	}
	afterEach(function_) {
		this._after = this._after || [];
		this._after.push(function_);
		return () => {
			if (this._after !== void 0) {
				const index = this._after.indexOf(function_);
				if (index !== -1) this._after.splice(index, 1);
			}
		};
	}
};
function createHooks() {
	return new Hookable();
}

function _getAsyncLocalStorage() {
	return globalThis.AsyncLocalStorage || globalThis.process?.getBuiltinModule?.("node:async_hooks")?.AsyncLocalStorage;
}
const _WeakRef = globalThis.WeakRef || class StrongRef {
	#value;
	constructor(value) {
		this.#value = value;
	}
	deref() {
		return this.#value;
	}
};
function createContext(opts = {}) {
	let currentInstance;
	let isSingleton = false;
	const checkConflict = (instance) => {
		if (currentInstance && currentInstance !== instance) throw new Error("Context conflict");
	};
	let als;
	if (opts.asyncContext) {
		const _AsyncLocalStorage = opts.AsyncLocalStorage || _getAsyncLocalStorage();
		if (_AsyncLocalStorage) als = new _AsyncLocalStorage();
		else console.warn("[unctx] `AsyncLocalStorage` is not provided.");
	}
	const _wrapInstance = (instance) => als && instance !== null && typeof instance === "object" ? { __unctx_weak: new _WeakRef(instance) } : instance;
	const _unwrapInstance = (store) => store && store.__unctx_weak ? store.__unctx_weak.deref() : store;
	const _getCurrentInstance = () => {
		if (als) {
			const store = als.getStore();
			if (store !== void 0) return _unwrapInstance(store);
		}
		return currentInstance;
	};
	return {
		use: () => {
			const _instance = _getCurrentInstance();
			if (_instance === void 0) throw new Error("Context is not available");
			return _instance;
		},
		tryUse: () => {
			return _getCurrentInstance() ?? null;
		},
		set: (instance, replace) => {
			if (!replace) checkConflict(instance);
			currentInstance = instance;
			isSingleton = true;
		},
		unset: () => {
			currentInstance = void 0;
			isSingleton = false;
		},
		call: (instance, callback) => {
			checkConflict(instance);
			currentInstance = instance;
			try {
				return als ? als.run(_wrapInstance(instance), callback) : callback();
			} finally {
				if (!isSingleton) currentInstance = void 0;
			}
		},
		async callAsync(instance, callback) {
			currentInstance = instance;
			const onRestore = () => {
				currentInstance = instance;
			};
			const onLeave = () => currentInstance === instance ? onRestore : void 0;
			asyncHandlers.add(onLeave);
			try {
				const r = als ? als.run(_wrapInstance(instance), callback) : callback();
				if (!isSingleton) currentInstance = void 0;
				return await r;
			} finally {
				asyncHandlers.delete(onLeave);
			}
		}
	};
}
function createNamespace(defaultOpts = {}) {
	const contexts = {};
	return { get(key, opts = {}) {
		if (!contexts[key]) contexts[key] = createContext({
			...defaultOpts,
			...opts
		});
		return contexts[key];
	} };
}
const _globalThis = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof global !== "undefined" ? global : {};
const globalKey = "__unctx__";
const defaultNamespace = _globalThis[globalKey] || (_globalThis[globalKey] = createNamespace());
const getContext = (key, opts = {}) => defaultNamespace.get(key, opts);
const asyncHandlersKey = "__unctx_async_handlers__";
const asyncHandlers = _globalThis[asyncHandlersKey] || (_globalThis[asyncHandlersKey] = /* @__PURE__ */ new Set());
function executeAsync(function_) {
	const restores = [];
	for (const leaveHandler of asyncHandlers) {
		const restore = leaveHandler();
		if (restore) restores.push(restore);
	}
	const restore = () => {
		for (const restore of restores) restore();
	};
	let awaitable = function_();
	if (awaitable && typeof awaitable === "object" && "catch" in awaitable) awaitable = awaitable.catch((error) => {
		restore();
		throw error;
	});
	return [awaitable, restore];
}

//#region node_modules/nuxt/dist/app/diagnostics/_shared.js
/**
* Shared configuration for the runtime (E<N>xxx) diagnostics catalogs.
*
* Catalogs are split by domain and imported directly where used (no barrel),
* so the browser bundle only pulls in the codes a module references. Pair the
* pure-call annotations on each `defineDiagnostics()` with dev-guarded,
* statement-level report calls so report-only diagnostics strip from production.
*
* Codes are stable, fully-qualified `NUXT_E<NNNN>` identifiers. Codes with a
* dedicated docs page resolve a `see:` URL via {@link docsBase}; the rest opt
* out with `docs: false`.
*/
function docsBase(code) {
	return `https://nuxt.com/docs/4.x/errors/${code.replace("NUXT_", "").toLowerCase()}`;
}
var ansi = (open, close) => (s) => `\x1B[${open}m${s}\x1B[${close}m`;
var colors$1 = {
	red: ansi(31, 39),
	yellow: ansi(33, 39),
	cyan: ansi(36, 39),
	gray: ansi(90, 39),
	bold: ansi(1, 22),
	dim: ansi(2, 22)
};
ansiFormatter(colors$1);
var prodReporter = (diagnostic) => {
	console.error(`[${diagnostic.name}]`);
};
var prodReporters = [prodReporter];
//#endregion
//#region node_modules/nuxt/dist/app/diagnostics/core.js
/**
* E1xxx
* Core / Nuxt-instance / lifecycle runtime diagnostics.
*/
var appDiagnostics = /* #__PURE__ */ defineProdDiagnostics({
	docsBase,
	reporters: prodReporters
});
//#endregion
//#region virtual:nuxt:node_modules%2F.cache%2Fnuxt%2F.nuxt%2Fnuxt.config.mjs
var nuxtLinkDefaults = {
	"componentName": "NuxtLink"};
var asyncDataDefaults = { "deep": false };
var fetchDefaults = {};
//#endregion
//#region node_modules/nuxt/dist/app/nuxt.js
function getNuxtAppCtx(id = "nuxt-app") {
	return getContext(id, { asyncContext: false });
}
var NuxtPluginIndicator = "__nuxt_plugin";
/** @since 3.0.0 */
function createNuxtApp(options) {
	let hydratingCount = 0;
	const nuxtApp = {
		_id: options.id || "nuxt-app",
		_scope: effectScope(),
		provide: void 0,
		versions: {
			get nuxt() {
				return "4.5.2";
			},
			get vue() {
				return nuxtApp.vueApp.version;
			}
		},
		payload: shallowReactive({
			...options.ssrContext?.payload || {},
			data: shallowReactive({}),
			state: reactive({}),
			once: /* @__PURE__ */ new Set(),
			_errors: shallowReactive({})
		}),
		static: { data: {} },
		runWithContext(fn) {
			if (nuxtApp._scope.active && !getCurrentScope()) return nuxtApp._scope.run(() => callWithNuxt(nuxtApp, fn));
			return callWithNuxt(nuxtApp, fn);
		},
		isHydrating: false,
		deferHydration() {
			if (!nuxtApp.isHydrating) return () => {};
			hydratingCount++;
			let called = false;
			return () => {
				if (called) return;
				called = true;
				hydratingCount--;
				if (hydratingCount === 0) {
					nuxtApp.isHydrating = false;
					return nuxtApp.callHook("app:suspense:resolve");
				}
			};
		},
		_asyncDataPromises: {},
		_asyncData: shallowReactive({}),
		_state: shallowReactive({}),
		_payloadRevivers: {},
		...options
	};
	nuxtApp.payload.serverRendered = true;
	if (nuxtApp.ssrContext) {
		nuxtApp.payload.path = nuxtApp.ssrContext.url;
		nuxtApp.ssrContext.nuxt = nuxtApp;
		nuxtApp.ssrContext.payload = nuxtApp.payload;
		nuxtApp.ssrContext.config = {
			public: nuxtApp.ssrContext.runtimeConfig.public,
			app: nuxtApp.ssrContext.runtimeConfig.app
		};
	}
	nuxtApp.hooks = createHooks();
	nuxtApp.hook = nuxtApp.hooks.hook;
	{
		const contextCaller = async function(hooks, args) {
			for (const hook of hooks) await nuxtApp.runWithContext(() => hook(...args));
		};
		nuxtApp.hooks.callHook = (name, ...args) => nuxtApp.hooks.callHookWith(contextCaller, name, args);
	}
	nuxtApp.callHook = nuxtApp.hooks.callHook;
	nuxtApp.provide = (name, value) => {
		const $name = "$" + name;
		defineGetter(nuxtApp, $name, value);
		defineGetter(nuxtApp.vueApp.config.globalProperties, $name, value);
	};
	defineGetter(nuxtApp.vueApp, "$nuxt", nuxtApp);
	defineGetter(nuxtApp.vueApp.config.globalProperties, "$nuxt", nuxtApp);
	const runtimeConfig = options.ssrContext.runtimeConfig;
	nuxtApp.provide("config", runtimeConfig);
	return nuxtApp;
}
/** @since 3.12.0 */
function registerPluginHooks(nuxtApp, plugin) {
	if (plugin.hooks) nuxtApp.hooks.addHooks(plugin.hooks);
}
/** @since 3.0.0 */
async function applyPlugin(nuxtApp, plugin) {
	if (typeof plugin === "function") {
		const run = () => nuxtApp.runWithContext(() => plugin(nuxtApp));
		const { provide } = await run() || {};
		if (provide && typeof provide === "object") for (const key in provide) nuxtApp.provide(key, provide[key]);
	}
}
/** @since 3.0.0 */
async function applyPlugins(nuxtApp, plugins) {
	return applyPluginsWithDependencies(nuxtApp, plugins);
}
async function applyPluginsWithDependencies(nuxtApp, plugins) {
	const resolvedPlugins = /* @__PURE__ */ new Set();
	const unresolvedPlugins = [];
	const parallels = [];
	let error;
	let promiseDepth = 0;
	async function executePlugin(plugin) {
		const unresolvedPluginsForThisPlugin = plugin.dependsOn?.filter((name) => plugins.some((p) => p._name === name) && !resolvedPlugins.has(name)) ?? [];
		if (unresolvedPluginsForThisPlugin.length > 0) unresolvedPlugins.push([new Set(unresolvedPluginsForThisPlugin), plugin]);
		else {
			const promise = applyPlugin(nuxtApp, plugin).then(async () => {
				if (plugin._name) {
					resolvedPlugins.add(plugin._name);
					await Promise.all(unresolvedPlugins.map(async ([dependsOn, unexecutedPlugin]) => {
						if (dependsOn.has(plugin._name)) {
							dependsOn.delete(plugin._name);
							if (dependsOn.size === 0) {
								promiseDepth++;
								await executePlugin(unexecutedPlugin);
							}
						}
					}));
				}
			}).catch((e) => {
				if (!plugin.parallel && !nuxtApp.payload.error) throw e;
				error ||= e;
			});
			if (plugin.parallel) parallels.push(promise);
			else await promise;
		}
	}
	for (const plugin of plugins) registerPluginHooks(nuxtApp, plugin);
	for (const plugin of plugins) await executePlugin(plugin);
	await Promise.all(parallels);
	if (promiseDepth) for (let i = 0; i < promiseDepth; i++) await Promise.all(parallels);
	if (error) throw nuxtApp.payload.error || error;
}
/** @since 3.0.0 */
/* @__NO_SIDE_EFFECTS__ */
function defineNuxtPlugin(plugin) {
	if (typeof plugin === "function") return plugin;
	const _name = plugin._name || plugin.name;
	delete plugin.name;
	return Object.assign(plugin.setup || (() => {}), plugin, {
		[NuxtPluginIndicator]: true,
		_name
	});
}
var definePayloadPlugin = defineNuxtPlugin;
/**
* Ensures that the setup function passed in has access to the Nuxt instance via `useNuxtApp`.
* @param nuxt A Nuxt instance
* @param setup The function to call
* @since 3.0.0
*/
function callWithNuxt(nuxt, setup, args) {
	const fn = () => setup();
	const nuxtAppCtx = getNuxtAppCtx(nuxt._id);
	return nuxt.vueApp.runWithContext(() => nuxtAppCtx.callAsync(nuxt, fn));
}
function tryUseNuxtApp(id) {
	let nuxtAppInstance;
	if (hasInjectionContext()) nuxtAppInstance = getCurrentInstance()?.appContext.app.$nuxt;
	nuxtAppInstance ||= getNuxtAppCtx(id).tryUse();
	return nuxtAppInstance || null;
}
function useNuxtApp(id) {
	const nuxtAppInstance = tryUseNuxtApp(id);
	if (!nuxtAppInstance) throw appDiagnostics.NUXT_E1001();
	return nuxtAppInstance;
}
/** @since 3.0.0 */
/* @__NO_SIDE_EFFECTS__ */
function useRuntimeConfig(_event) {
	return useNuxtApp().$config;
}
function defineGetter(obj, key, val) {
	Object.defineProperty(obj, key, { get: () => val });
}

//#region node_modules/nuxt/dist/app/utils.js
globalThis._importMeta_.url.replace(/\/app\/.*$/, "/");
//#endregion
//#region node_modules/nuxt/dist/app/components/injections.js
var LayoutMetaSymbol = Symbol("layout-meta");
var LayoutSymbol = Symbol("layout");
var PageRouteSymbol = Symbol("route");
//#endregion
//#region node_modules/nuxt/dist/app/diagnostics/navigation.js
/**
* E2xxx
* Navigation / routing / middleware runtime diagnostics.
*/
var navigationDiagnostics = /* #__PURE__ */ defineProdDiagnostics({
	docsBase,
	reporters: prodReporters
});
//#endregion
//#region node_modules/nuxt/dist/app/composables/router.js
/** @since 3.0.0 */
var useRouter = () => {
	return useNuxtApp()?.$router;
};
/**
* Whether the current effect scope is (a descendant of) the component instance's scope.
* A detached scope (e.g. `createSharedComposable`) outlives the component, so the
* per-page route injected there would freeze after navigation (#18903).
*/
function isScopeWithinInstance(instance) {
	const instanceScope = instance.scope;
	let scope = getCurrentScope();
	while (scope) {
		if (scope === instanceScope) return true;
		scope = scope.parent;
	}
	return false;
}
/** @since 3.0.0 */
var useRoute = (() => {
	if (hasInjectionContext()) {
		const instance = getCurrentInstance();
		if (!instance || isScopeWithinInstance(instance)) return inject(PageRouteSymbol, useNuxtApp()._route);
	}
	return useNuxtApp()._route;
});
/** @since 3.0.0 */
/* @__NO_SIDE_EFFECTS__ */
function defineNuxtRouteMiddleware(middleware) {
	return middleware;
}
/** @since 3.0.0 */
var isProcessingMiddleware = () => {
	try {
		if (useNuxtApp()._processingMiddleware) return true;
	} catch {
		return false;
	}
	return false;
};
var HTML_ATTR_UNSAFE_RE = /[&"'<>]/g;
var HTML_ATTR_ENCODE_MAP = {
	"&": "&amp;",
	"\"": "&quot;",
	"'": "&#x27;",
	"<": "&lt;",
	">": "&gt;"
};
function encodeForHtmlAttr(value) {
	return value.replace(HTML_ATTR_UNSAFE_RE, (c) => HTML_ATTR_ENCODE_MAP[c]);
}
/**
* A helper that aids in programmatic navigation within your Nuxt application.
*
* Can be called on the server and on the client, within pages, route middleware, plugins, and more.
* @param {RouteLocationRaw | undefined | null} [to] - The route to navigate to. Accepts a route object, string path, `undefined`, or `null`. Defaults to '/'.
* @param {NavigateToOptions} [options] - Optional customization for controlling the behavior of the navigation.
* @returns {Promise<void | NavigationFailure | false> | false | void | RouteLocationRaw} The navigation result, which varies depending on context and options.
* @see https://nuxt.com/docs/4.x/api/utils/navigate-to
* @since 3.0.0
*/
var navigateTo = (to, options) => {
	to ||= "/";
	const toPath = typeof to === "string" ? to : "path" in to ? resolveRouteObject(to) : useRouter().resolve(to).href;
	const isExternalHost = hasProtocol(toPath, { acceptRelative: true });
	const isExternal = options?.external || isExternalHost;
	if (isExternal) {
		if (!options?.external) throw navigationDiagnostics.NUXT_E2001({ toPath });
		const { protocol } = new URL(toPath, "http://localhost");
		if (protocol && isScriptProtocol(protocol)) throw navigationDiagnostics.NUXT_E2002({
			toPath,
			protocol
		});
	}
	const inMiddleware = isProcessingMiddleware();
	const router = useRouter();
	const nuxtApp = useNuxtApp();
	if (nuxtApp.ssrContext) {
		const fullPath = typeof to === "string" || isExternal ? toPath : router.resolve(to).fullPath || "/";
		const location = isExternal ? toPath : joinURL((/* @__PURE__ */ useRuntimeConfig()).app.baseURL, fullPath);
		const redirect = async function(response) {
			await nuxtApp.callHook("app:redirected");
			const encodedHeader = encodeURL(location, isExternalHost);
			const encodedLoc = encodeForHtmlAttr(encodedHeader);
			nuxtApp.ssrContext["~renderResponse"] = {
				statusCode: sanitizeStatusCode(options?.redirectCode || 302, 302),
				body: `<!DOCTYPE html><html><head><meta http-equiv="refresh" content="0; url=${encodedLoc}"></head></html>`,
				headers: { location: encodedHeader }
			};
			return response;
		};
		if (!isExternal && inMiddleware) {
			router.afterEach((final) => final.fullPath === fullPath ? redirect(false) : void 0);
			return to;
		}
		return redirect(!inMiddleware ? void 0 : false);
	}
	if (isExternal) {
		nuxtApp._scope.stop();
		if (options?.replace) (void 0).replace(toPath);
		else (void 0).href = toPath;
		if (inMiddleware) {
			if (!nuxtApp.isHydrating) return false;
			return new Promise(() => {});
		}
		return Promise.resolve();
	}
	const encodedTo = typeof to === "string" ? encodeRoutePath(to) : to;
	return options?.replace ? router.replace(encodedTo) : router.push(encodedTo);
};
/**
* @internal
*/
function resolveRouteObject(to) {
	return withQuery(to.path || "", to.query || {}) + (to.hash || "");
}
/**
* @internal
*/
function encodeURL(location, isExternalHost = false) {
	const url = new URL(location, "http://localhost");
	if (!isExternalHost) return url.pathname.replace(/^\/{2,}/, "/") + url.search + url.hash;
	if (location.startsWith("//")) return url.toString().replace(url.protocol, "");
	return url.toString();
}
/**
* Encode the pathname of a route location string. Ensures decoded paths like
* `/café` are percent-encoded to match vue-router's encoded route records.
* Already-encoded paths are not double-encoded.
* @internal
*/
function encodeRoutePath(url) {
	const parsed = parseURL(url);
	return encodePath(decodePath(parsed.pathname)) + parsed.search + parsed.hash;
}
//#endregion
//#region node_modules/nuxt/dist/app/composables/error.js
var NUXT_ERROR_SIGNATURE = "__nuxt_error";
/** @since 3.0.0 */
var useError = /* @__NO_SIDE_EFFECTS__ */ () => toRef(useNuxtApp().payload, "error");
/** @since 3.0.0 */
var showError = (error) => {
	const nuxtError = createError$1(error);
	try {
		const error = /* @__PURE__ */ useError();
		error.value ||= nuxtError;
	} catch {
		throw nuxtError;
	}
	return nuxtError;
};
/**
* Show the error page unless the current client is a crawler, in which case the
* bot receives the already server-rendered HTML instead (#32137, #35338).
*
* @internal
*/
var _showErrorUnlessCrawler = async (nuxtApp, error) => {
	await nuxtApp.runWithContext(() => showError(error));
};
/** @since 3.0.0 */
var isNuxtError = (error) => !!error && typeof error === "object" && "__nuxt_error" in error;
/** @since 3.0.0 */
var createError$1 = (error) => {
	if (typeof error !== "string" && error.statusText) error.message ??= error.statusText;
	const nuxtError = createError(error);
	Object.defineProperty(nuxtError, NUXT_ERROR_SIGNATURE, {
		value: true,
		configurable: false,
		writable: false
	});
	Object.defineProperty(nuxtError, "status", {
		get: () => nuxtError.statusCode,
		configurable: true
	});
	Object.defineProperty(nuxtError, "statusText", {
		get: () => nuxtError.statusMessage,
		configurable: true
	});
	return nuxtError;
};

//#region node_modules/nuxt/dist/app/components/utils.js
/**
* Internal utility
* @private
*/
var _wrapInTransition = (props, children) => {
	return { default: () => children.default?.() };
};
var ROUTE_KEY_PARENTHESES_RE$1 = /(:\w+)\([^)]+\)/g;
var ROUTE_KEY_SYMBOLS_RE$1 = /(:\w+)[?+*]/g;
var ROUTE_KEY_NORMAL_RE$1 = /:\w+/g;
function generateRouteKey$1(route) {
	const source = route?.meta.key ?? route.path.replace(ROUTE_KEY_PARENTHESES_RE$1, "$1").replace(ROUTE_KEY_SYMBOLS_RE$1, "$1").replace(ROUTE_KEY_NORMAL_RE$1, (r) => route.params[r.slice(1)]?.toString() || "");
	return typeof source === "function" ? source(route) : source;
}
/**
* Utility used within router guards
* return true if the route has been changed with a page change during navigation
*/
function isChangingPage(to, from) {
	if (to === from || from === START_LOCATION) return false;
	if (generateRouteKey$1(to) !== generateRouteKey$1(from)) return true;
	if (to.matched.every((comp, index) => comp.components && comp.components.default === from.matched[index]?.components?.default)) return false;
	return true;
}
var VALID_TAG_RE = /^[a-z][a-z0-9-]*$/i;
/** Return `tag` if it is a safe HTML tag name, otherwise `fallback`. */
function sanitizeTag(tag, fallback) {
	return tag && VALID_TAG_RE.test(tag) ? tag : fallback;
}
function toArray$1(value) {
	return Array.isArray(value) ? value : [value];
}
/**
* Internal utility
* @private
*/
function _mergeTransitionProps(routeProps) {
	const _props = [];
	for (const prop of routeProps) {
		if (!prop) continue;
		_props.push({
			...prop,
			onAfterLeave: prop.onAfterLeave ? toArray$1(prop.onAfterLeave) : void 0,
			onBeforeLeave: prop.onBeforeLeave ? toArray$1(prop.onBeforeLeave) : void 0
		});
	}
	return defu(..._props);
}

//#region node_modules/nuxt/dist/pages/runtime/router.options.js
var router_options_default = { scrollBehavior(to, from, savedPosition) {
	const nuxtApp = useNuxtApp();
	const router = useRouter();
	const hashScrollBehaviour = router.options?.scrollBehaviorType ?? "auto";
	if (to.path.replace(/\/$/, "") === from.path.replace(/\/$/, "")) {
		if (from.hash && !to.hash) return savedPosition ?? {
			left: 0,
			top: 0
		};
		if (to.hash) return {
			el: to.hash,
			top: _getHashElementScrollMarginTop(to.hash),
			behavior: hashScrollBehaviour
		};
		return false;
	}
	if ((typeof to.meta.scrollToTop === "function" ? to.meta.scrollToTop(to, from) : to.meta.scrollToTop) === false) return false;
	if (from === START_LOCATION) return _calculatePosition(to, from, savedPosition, hashScrollBehaviour);
	return new Promise((resolve) => {
		const doScroll = () => {
			requestAnimationFrame(() => {
				if (router.currentRoute.value.fullPath !== to.fullPath) {
					resolve(false);
					return;
				}
				resolve(_calculatePosition(to, from, savedPosition, hashScrollBehaviour));
			});
		};
		nuxtApp.hooks.hookOnce("page:loading:end", () => {
			const transitionPromise = nuxtApp["~transitionPromise"];
			if (transitionPromise) transitionPromise.then(doScroll);
			else doScroll();
		});
	});
} };
function _getHashElementScrollMarginTop(selector) {
	try {
		const elem = (void 0).querySelector(selector);
		if (elem) return (Number.parseFloat(getComputedStyle(elem).scrollMarginTop) || 0) + (Number.parseFloat(getComputedStyle((void 0).documentElement).scrollPaddingTop) || 0);
	} catch {}
	return 0;
}
function _calculatePosition(to, from, savedPosition, defaultHashScrollBehaviour) {
	if (savedPosition) return savedPosition;
	if (to.hash) return {
		el: to.hash,
		top: _getHashElementScrollMarginTop(to.hash),
		behavior: isChangingPage(to, from) ? defaultHashScrollBehaviour : "instant"
	};
	return {
		left: 0,
		top: 0
	};
}
var virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Frouter_options_default = {
	hashMode: false,
	scrollBehaviorType: "auto",
	...router_options_default
};

//#region node_modules/vuetify/lib/util/console.js
function consoleWarn(message) {
	warn(`Vuetify: ${message}`);
}
function consoleError(message) {
	warn(`Vuetify error: ${message}`);
}
function deprecate(original, replacement) {
	replacement = Array.isArray(replacement) ? replacement.slice(0, -1).map((s) => `'${s}'`).join(", ") + ` or '${replacement.at(-1)}'` : `'${replacement}'`;
	warn(`[Vuetify UPGRADE] '${original}' is deprecated, use ${replacement} instead.`);
}
var COMBINING_MARKS = /[\u0300-\u036F]/g;
var FINAL_SIGMA = /ς/g;
function lower(str) {
	return str.toLowerCase().replace(FINAL_SIGMA, "σ");
}
var SPECIAL_LETTERS = {
	ł: "l",
	ø: "o",
	đ: "d",
	ð: "d",
	þ: "th",
	ħ: "h",
	ŧ: "t",
	ŋ: "n",
	ß: "ss",
	æ: "ae",
	œ: "oe",
	ı: "i",
	Ł: "L",
	Ø: "O",
	Đ: "D",
	Ð: "D",
	Þ: "Th",
	Ħ: "H",
	Ŧ: "T",
	Ŋ: "N",
	ẞ: "Ss",
	Æ: "Ae",
	Œ: "Oe"
};
var SPECIAL_LETTER = /* @__PURE__ */ new RegExp(`[${Object.keys(SPECIAL_LETTERS).join("")}]`, "g");
function fold(str) {
	return str.normalize("NFD").replace(COMBINING_MARKS, "").replace(SPECIAL_LETTER, (char) => SPECIAL_LETTERS[char]);
}
function foldWithMap(str, ignoreCase, foldAccents) {
	let folded = "";
	const map = [];
	let index = 0;
	for (const char of str) {
		const raw = ignoreCase ? lower(char) : char;
		const chunk = foldAccents ? fold(raw) : raw;
		folded += chunk;
		for (let unit = 0; unit < chunk.length; unit++) map.push(index);
		index += char.length;
	}
	map.push(str.length);
	return {
		folded,
		map
	};
}
function collect(haystack, needle, matchAll) {
	const ranges = [];
	let index = haystack.indexOf(needle);
	while (index !== -1) {
		ranges.push([index, index + needle.length]);
		if (!matchAll) break;
		index = haystack.indexOf(needle, index + needle.length);
	}
	return ranges;
}
function remap(map, start, end) {
	const sourceStart = map[start];
	let sourceEnd = map[end];
	if (end > 0 && map[end] === map[end - 1]) {
		let index = end;
		const current = map[end];
		while (index < map.length && map[index] === current) index++;
		sourceEnd = map[index];
	}
	return [sourceStart, sourceEnd];
}
function project(ranges, map) {
	const projected = [];
	for (const [start, end] of ranges) {
		const span = remap(map, start, end);
		const last = projected.at(-1);
		if (!last || last[0] !== span[0] || last[1] !== span[1]) projected.push(span);
	}
	return projected;
}
function search(text, query, ignoreCase, foldQuery, foldTarget, matchAll) {
	const folded = foldQuery ? fold(query) : query;
	const needle = ignoreCase ? lower(folded) : folded;
	if (needle.length === 0) return [];
	if (!foldTarget) {
		if (!ignoreCase) return collect(text, needle, matchAll);
		const lowered = lower(text);
		if (lowered.length === text.length) return collect(lowered, needle, matchAll);
	}
	const { folded: haystack, map } = foldWithMap(text, ignoreCase, foldTarget);
	return project(collect(haystack, needle, matchAll), map);
}
function mergeRanges(a, b) {
	const combined = [...a, ...b].toSorted((x, y) => x[0] - y[0] || x[1] - y[1]);
	const merged = [];
	for (const range of combined) {
		const last = merged.at(-1);
		if (last && range[0] < last[1]) continue;
		merged.push(range);
	}
	return merged;
}
/**
* Finds `[start, end]` index pairs where `query` occurs in `text`, optionally
* folding accents on either side. Returned indices always address the original
* `text`, even when folding or case-conversion changed its length.
*
* Directional folding (`'query'` or `'target'`) only transforms one side, but
* a spelling that's already identical on both sides — accents and all — is
* merged in verbatim, so folding one side never hides a match the other side
* already has.
*
* @param text The string to search.
* @param query The term to look for. An empty query yields no ranges.
* @param options Optional `ignoreCase`, `ignoreAccents`, `matchAll`.
* @returns Ranges into `text`, where `end` is exclusive.
*
* @example
* ```ts
* import { findMatchRanges } from '@vuetify/v0'
*
* findMatchRanges('Zürich', 'zurich', { ignoreCase: true, ignoreAccents: true })
* // [[0, 6]]
*
* findMatchRanges('Łódź', 'Lo', { ignoreAccents: 'target' })
* // [[0, 2]]
*
* findMatchRanges('… Kraków …', 'Kraków', { ignoreAccents: 'query' })
* // [[2, 8]] — typing the exact accented name always finds itself
* ```
*/
/* #__NO_SIDE_EFFECTS__ */
function findMatchRanges(text, query, options = {}) {
	const { ignoreCase = false, ignoreAccents = false, matchAll = false } = options;
	const foldQuery = ignoreAccents === true || ignoreAccents === "query";
	const foldTarget = ignoreAccents === true || ignoreAccents === "target";
	if (foldQuery === foldTarget) return search(text, query, ignoreCase, foldQuery, foldTarget, matchAll);
	const merged = mergeRanges(search(text, query, ignoreCase, false, false, true), search(text, query, ignoreCase, foldQuery, foldTarget, true));
	return matchAll ? merged : merged.slice(0, 1);
}
/**
* @module utilities/helpers
*
* @remarks
* Collection of utility functions for type checking, object manipulation,
* and common transformations. All exports are tree-shakeable.
*/
/**
* Checks if a value is a function
*
* @param item The value to check
* @returns True if the value is a function
*
* @example
* ```ts
* isFunction(() => {})  // true
* isFunction('string')  // false
* ```
*/
/* #__NO_SIDE_EFFECTS__ */
function isFunction(item) {
	return typeof item === "function";
}
/**
* Checks if a value is a string
*
* @param item The value to check
* @returns True if the value is a string
*
* @example
* ```ts
* isString('hello')  // true
* isString(123)      // false
* ```
*/
/* #__NO_SIDE_EFFECTS__ */
function isString(item) {
	return typeof item === "string";
}
/**
* Checks if a value is a number
*
* @param item The value to check
* @returns True if the value is a number (including NaN)
*
* @example
* ```ts
* isNumber(123)       // true
* isNumber(NaN)       // true
* isNumber('123')     // false
* ```
*
* @see {@link isNaN} to check for NaN specifically
*/
/* #__NO_SIDE_EFFECTS__ */
function isNumber(item) {
	return typeof item === "number";
}
/**
* Checks if a value is a boolean
*
* @param item The value to check
* @returns True if the value is a boolean
*
* @example
* ```ts
* isBoolean(true)   // true
* isBoolean(false)  // true
* isBoolean(0)      // false
* ```
*/
/* #__NO_SIDE_EFFECTS__ */
function isBoolean(item) {
	return typeof item === "boolean";
}
/**
* Checks if a value is a plain object (excludes null and arrays)
*
* @param item The value to check
* @returns True if the value is a plain object
*
* @remarks
* Returns false for null and arrays, even though `typeof null === 'object'`
* and `typeof [] === 'object'` in JavaScript.
*
* `Record<string, any>` is load-bearing: TypeScript does not grant interfaces
* an implicit index signature, so `Record<string, unknown>` destroys known
* property types on interface-typed values and fails to subtract
* `Record<string, any>` members in the negative branch.
*
* @example
* ```ts
* isObject({})        // true
* isObject({ a: 1 })  // true
* isObject(null)      // false
* isObject([])        // false
* ```
*
* @see {@link isArray} to check for arrays
* @see {@link isNull} to check for null
*/
/* #__NO_SIDE_EFFECTS__ */
function isObject(item) {
	return typeof item === "object" && item !== null && !Array.isArray(item);
}
/**
* Checks if a value is an array
*
* @param item The value to check
* @returns True if the value is an array
*
* @example
* ```ts
* isArray([])        // true
* isArray([1, 2, 3]) // true
* isArray('string')  // false
* ```
*
* @remarks The guard keeps whichever array constituents the input already had —
* element types, tuple arity and `readonly` all survive, and the `else` branch
* drops exactly those constituents. Three branches, in order:
*
* 1. `0 extends (1 & T)` detects an `any` input and yields `T[]` (`any[]`),
*    matching `Array.isArray` so callback parameters stay contextually typed.
* 2. Nothing array-shaped to extract (an `unknown` value, say) falls back to
*    `unknown[]`, reproducing the previous narrowing so mutation and assignment
*    to `unknown[]` keep compiling.
* 3. Otherwise the array constituents of `T` pass through untouched.
*
* `NoInfer<T[]>` widens the parameter just enough for TypeScript to accept the
* first branch (a predicate must be assignable to its parameter's type) without
* letting an array argument capture the inference site.
*/
/* #__NO_SIDE_EFFECTS__ */
function isArray(item) {
	return Array.isArray(item);
}
/**
* Checks if a value is a DOM Element
*
* @param item The value to check
* @returns True if the value is a DOM Element
*
* @example
* ```ts
* isElement(document.body) // true
* isElement('string')      // false
* isElement(null)          // false
* ```
*/
/* #__NO_SIDE_EFFECTS__ */
function isElement(item) {
	return typeof Element !== "undefined" && item instanceof Element;
}
/**
* Checks if a value is null
*
* @param item The value to check
* @returns True if the value is null
*
* @example
* ```ts
* isNull(null)      // true
* isNull(undefined) // false
* ```
*
* @see {@link isUndefined} to check for undefined
* @see {@link isNullOrUndefined} to check for either
*/
/* #__NO_SIDE_EFFECTS__ */
function isNull(item) {
	return item === null;
}
/**
* Checks if a value is null or undefined
*
* @param item The value to check
* @returns True if the value is null or undefined
*
* @remarks
* Uses loose equality (`== null`) which matches both null and undefined.
*
* @example
* ```ts
* isNullOrUndefined(null)      // true
* isNullOrUndefined(undefined) // true
* isNullOrUndefined(0)         // false
* isNullOrUndefined('')        // false
* ```
*
* @see {@link isNull} to check for null only
* @see {@link isUndefined} to check for undefined only
*/
/* #__NO_SIDE_EFFECTS__ */
function isNullOrUndefined(item) {
	return item == null;
}
/**
* Checks if a value is undefined
*
* @param item The value to check
* @returns True if the value is undefined
*
* @example
* ```ts
* isUndefined(undefined) // true
* isUndefined(null)      // false
* ```
*
* @see {@link isNull} to check for null
* @see {@link isNullOrUndefined} to check for either
*/
/* #__NO_SIDE_EFFECTS__ */
function isUndefined(item) {
	return item === void 0;
}
/**
* Checks if a value is a symbol
*
* @param item The value to check
* @returns True if the value is a symbol
*
* @example
* ```ts
* isSymbol(Symbol('test')) // true
* isSymbol('symbol')       // false
* ```
*/
/* #__NO_SIDE_EFFECTS__ */
function isSymbol(item) {
	return typeof item === "symbol";
}
/**
* Creates an array of sequential numbers
*
* @param length The length of the array to create
* @param start The starting index (default: 0)
* @returns An array of sequential numbers
*
* @example
* ```ts
* range(3)     // [0, 1, 2]
* range(3, 1)  // [1, 2, 3]
* range(5, 10) // [10, 11, 12, 13, 14]
* range(0)     // []
* ```
*/
/* #__NO_SIDE_EFFECTS__ */
function range(length, start = 0) {
	return Array.from({ length }, (_, index) => start + index);
}
var PREFERS_REDUCED_MOTION = () => false;
//#endregion
//#region node_modules/vuetify/lib/util/helpers.js
function getNestedValue(obj, path, fallback) {
	const last = path.length - 1;
	if (last < 0) return /* @__PURE__ */ isUndefined(obj) ? fallback : obj;
	for (let i = 0; i < last; i++) {
		if (/* @__PURE__ */ isNullOrUndefined(obj)) return fallback;
		obj = obj[path[i]];
	}
	if (/* @__PURE__ */ isNullOrUndefined(obj)) return fallback;
	return obj[path[last]] === void 0 ? fallback : obj[path[last]];
}
function getObjectValueByPath(obj, path, fallback) {
	if (/* @__PURE__ */ isNullOrUndefined(obj) || !path || !/* @__PURE__ */ isString(path)) return fallback;
	if (!/* @__PURE__ */ isUndefined(obj[path])) return obj[path];
	path = path.replace(/\[(\w+)\]/g, ".$1");
	path = path.replace(/^\./, "");
	return getNestedValue(obj, path.split("."), fallback);
}
function getPropertyFromItem(item, property, fallback) {
	if (property === true) return /* @__PURE__ */ isUndefined(item) ? fallback : item;
	if (/* @__PURE__ */ isNullOrUndefined(property) || /* @__PURE__ */ isBoolean(property)) return fallback;
	if (item !== Object(item)) {
		if (!/* @__PURE__ */ isFunction(property)) return fallback;
		const value = property(item, fallback);
		return typeof value === "undefined" ? fallback : value;
	}
	if (/* @__PURE__ */ isString(property)) return getObjectValueByPath(item, property, fallback);
	if (Array.isArray(property)) return getNestedValue(item, property, fallback);
	if (!/* @__PURE__ */ isFunction(property)) return fallback;
	const value = property(item, fallback);
	return typeof value === "undefined" ? fallback : value;
}
function isPercentage(value) {
	return /* @__PURE__ */ isString(value) && value.endsWith("%");
}
function resolveSize(value, spanSize = 0) {
	return isPercentage(value) ? parseFloat(value) / 100 * spanSize : parseFloat(String(value)) || 0;
}
function convertToUnit(str, unit = "px") {
	if (/* @__PURE__ */ isNullOrUndefined(str) || str === "") return;
	const num = Number(str);
	if (isNaN(num)) return String(str);
	else if (!isFinite(num)) return;
	else return `${num}${unit}`;
}
function isPlainObject(obj) {
	let proto;
	return !!obj && typeof obj === "object" && ((proto = Object.getPrototypeOf(obj)) === Object.prototype || !proto);
}
function refElement(obj) {
	if (obj && "$el" in obj) {
		const el = obj.$el;
		if (el?.nodeType === Node.TEXT_NODE) return el.nextElementSibling;
		return el;
	}
	return obj;
}
var keyValues = Object.freeze({
	enter: "Enter",
	tab: "Tab",
	delete: "Delete",
	esc: "Escape",
	space: "Space",
	up: "ArrowUp",
	down: "ArrowDown",
	left: "ArrowLeft",
	right: "ArrowRight",
	end: "End",
	home: "Home",
	del: "Delete",
	backspace: "Backspace",
	insert: "Insert",
	pageup: "PageUp",
	pagedown: "PageDown",
	shift: "Shift"
});
function keys(o) {
	return Object.keys(o);
}
function has(obj, key) {
	return key.every((k) => obj.hasOwnProperty(k));
}
function pick$1(obj, paths) {
	const found = {};
	for (const key of paths) if (Object.prototype.hasOwnProperty.call(obj, key)) found[key] = obj[key];
	return found;
}
function pickWithRest(obj, paths, exclude) {
	const found = Object.create(null);
	const rest = Object.create(null);
	for (const key in obj) if (paths.some((path) => path instanceof RegExp ? path.test(key) : path === key) && true) found[key] = obj[key];
	else rest[key] = obj[key];
	return [found, rest];
}
function omit(obj, exclude) {
	const clone = { ...obj };
	exclude.forEach((prop) => delete clone[prop]);
	return clone;
}
var onRE = /^on[^a-z]/;
var bubblingEvents = [
	"onAfterscriptexecute",
	"onAnimationcancel",
	"onAnimationend",
	"onAnimationiteration",
	"onAnimationstart",
	"onAuxclick",
	"onBeforeinput",
	"onBeforescriptexecute",
	"onChange",
	"onClick",
	"onCompositionend",
	"onCompositionstart",
	"onCompositionupdate",
	"onContextmenu",
	"onCopy",
	"onCut",
	"onDblclick",
	"onFocusin",
	"onFocusout",
	"onFullscreenchange",
	"onFullscreenerror",
	"onGesturechange",
	"onGestureend",
	"onGesturestart",
	"onGotpointercapture",
	"onInput",
	"onKeydown",
	"onKeypress",
	"onKeyup",
	"onLostpointercapture",
	"onMousedown",
	"onMousemove",
	"onMouseout",
	"onMouseover",
	"onMouseup",
	"onMousewheel",
	"onPaste",
	"onPointercancel",
	"onPointerdown",
	"onPointerenter",
	"onPointerleave",
	"onPointermove",
	"onPointerout",
	"onPointerover",
	"onPointerup",
	"onReset",
	"onSelect",
	"onSubmit",
	"onTouchcancel",
	"onTouchend",
	"onTouchmove",
	"onTouchstart",
	"onTransitioncancel",
	"onTransitionend",
	"onTransitionrun",
	"onTransitionstart",
	"onWheel"
];
var compositionIgnoreKeys = [
	"ArrowUp",
	"ArrowDown",
	"ArrowRight",
	"ArrowLeft",
	"Enter",
	"Escape",
	"Tab",
	" "
];
function isComposingIgnoreKey(e) {
	return e.isComposing && compositionIgnoreKeys.includes(e.key);
}
/**
* Filter attributes that should be applied to
* the root element of an input component. Remaining
* attributes should be passed to the <input> element inside.
*/
function filterInputAttrs(attrs) {
	const [events, props] = pickWithRest(attrs, [onRE]);
	const inputEvents = omit(events, bubblingEvents);
	const [rootAttrs, inputAttrs] = pickWithRest(props, [
		"class",
		"style",
		"id",
		"inert",
		/^data-/
	]);
	Object.assign(rootAttrs, events);
	Object.assign(inputAttrs, inputEvents);
	return [rootAttrs, inputAttrs];
}
function wrapInArray(v) {
	return /* @__PURE__ */ isNullOrUndefined(v) ? [] : Array.isArray(v) ? v : [v];
}
function debounce(fn, delay) {
	let timeoutId = 0;
	const wrap = (...args) => {
		clearTimeout(timeoutId);
		timeoutId = setTimeout(() => fn(...args), unref(delay));
	};
	wrap.clear = () => {
		clearTimeout(timeoutId);
	};
	wrap.immediate = fn;
	return wrap;
}
function clamp(value, min = 0, max = 1) {
	return Math.max(min, Math.min(max, value));
}
function padEnd(str, length, char = "0") {
	return str + char.repeat(Math.max(0, length - str.length));
}
function padStart(str, length, char = "0") {
	return char.repeat(Math.max(0, length - str.length)) + str;
}
function chunk(str, size = 1) {
	const chunked = [];
	let index = 0;
	while (index < str.length) {
		chunked.push(str.substr(index, size));
		index += size;
	}
	return chunked;
}
function humanReadableFileSize(bytes, base = 1e3) {
	if (bytes < base) return `${bytes} B`;
	const prefix = base === 1024 ? [
		"Ki",
		"Mi",
		"Gi"
	] : [
		"k",
		"M",
		"G"
	];
	let unit = -1;
	while (Math.abs(bytes) >= base && unit < prefix.length - 1) {
		bytes /= base;
		++unit;
	}
	return `${bytes.toFixed(1)} ${prefix[unit]}B`;
}
function mergeDeep(source = {}, target = {}, arrayFn, targetCondition) {
	const out = {};
	for (const key in source) out[key] = source[key];
	for (const key in target) {
		const targetProperty = target[key];
		if (targetCondition && !targetCondition(key, targetProperty)) continue;
		const sourceProperty = source[key];
		if (isPlainObject(sourceProperty) && isPlainObject(targetProperty)) {
			out[key] = mergeDeep(sourceProperty, targetProperty, arrayFn, targetCondition);
			continue;
		}
		out[key] = targetProperty;
	}
	return out;
}
function flattenFragments(nodes) {
	return nodes.map((node) => {
		if (node.type === Fragment) return flattenFragments(node.children);
		else return node;
	}).flat();
}
function toKebabCase(str = "") {
	if (toKebabCase.cache.has(str)) return toKebabCase.cache.get(str);
	const kebab = str.replace(/[^a-z]/gi, "-").replace(/\B([A-Z])/g, "-$1").toLowerCase();
	toKebabCase.cache.set(str, kebab);
	return kebab;
}
toKebabCase.cache = /* @__PURE__ */ new Map();
function findChildrenWithProvide(key, vnode) {
	if (!vnode || typeof vnode !== "object") return [];
	if (Array.isArray(vnode)) return vnode.map((child) => findChildrenWithProvide(key, child)).flat(1);
	else if (vnode.suspense) return findChildrenWithProvide(key, vnode.ssContent);
	else if (Array.isArray(vnode.children)) return vnode.children.map((child) => findChildrenWithProvide(key, child)).flat(1);
	else if (vnode.component) {
		if (Object.getOwnPropertyDescriptor(vnode.component.provides, key)) return [vnode.component];
		else if (vnode.component.subTree) return findChildrenWithProvide(key, vnode.component.subTree).flat(1);
	}
	return [];
}
var CircularBuffer = class {
	#arr = [];
	#pointer = 0;
	constructor(size) {
		this.size = size;
	}
	get isFull() {
		return this.#arr.length === this.size;
	}
	push(val) {
		this.#arr[this.#pointer] = val;
		this.#pointer = (this.#pointer + 1) % this.size;
	}
	values() {
		return this.#arr.slice(this.#pointer).concat(this.#arr.slice(0, this.#pointer));
	}
	clear() {
		this.#arr.length = 0;
		this.#pointer = 0;
	}
};
/**
* Convert a computed ref to a record of refs.
* The getter function must always return an object with the same keys.
*/
function destructComputed(getter) {
	const refs = reactive({});
	watchEffect(() => {
		const base = getter();
		for (const key in base) refs[key] = base[key];
	}, { flush: "sync" });
	const obj = {};
	for (const key in refs) obj[key] = toRef(() => refs[key]);
	return obj;
}
/** Array.includes but value can be any type */
function includes(arr, val) {
	return arr.includes(val);
}
var EventProp = () => [Function, Array];
function hasEvent(props, name) {
	name = "on" + capitalize(name);
	return !!(props[name] || props[`${name}Once`] || props[`${name}Capture`] || props[`${name}OnceCapture`] || props[`${name}CaptureOnce`]);
}
function callEvent(handler, ...args) {
	if (Array.isArray(handler)) for (const h of handler) h(...args);
	else if (/* @__PURE__ */ isFunction(handler)) handler(...args);
}
function focusableChildren(el, filterByTabIndex = true) {
	const targets = [
		"button",
		"[href]",
		"input:not([type=\"hidden\"])",
		"select",
		"textarea",
		"details:not(:has(> summary))",
		"details > summary",
		"[tabindex]",
		"[contenteditable]:not([contenteditable=\"false\"])",
		"audio[controls]",
		"video[controls]"
	].map((s) => `${s}${filterByTabIndex ? ":not([tabindex=\"-1\"])" : ""}:not([disabled], [inert])`).join(", ");
	let elements;
	try {
		elements = [...el.querySelectorAll(targets)];
	} catch (err) {
		consoleError(String(err));
		return [];
	}
	return elements.filter((x) => !x.closest("[inert]")).filter((x) => !!x.offsetParent || x.getClientRects().length > 0).filter((x) => !x.parentElement?.closest("details:not([open])") || x.tagName === "SUMMARY" && x.parentElement?.tagName === "DETAILS");
}
function getActiveElement() {
	let active = (void 0).activeElement;
	while (active?.shadowRoot?.activeElement) active = active.shadowRoot.activeElement;
	return active;
}
function getNextElement(elements, location, condition) {
	let _el;
	let idx = elements.indexOf(getActiveElement());
	if (idx < 0) {
		const focusTargetRole = (location === "prev" ? elements.at(-1) : elements[0])?.getAttribute("role") ?? "";
		if (["option", "listbox"].includes(focusTargetRole)) idx = elements.findIndex((el) => el.getAttribute("role") === "option" && el.getAttribute("aria-selected") === "true");
	}
	const inc = location === "next" ? 1 : -1;
	do {
		idx += inc;
		_el = elements[idx];
	} while ((!_el || !_el.offsetParent || !(condition?.(_el) ?? true)) && idx < elements.length && idx >= 0);
	return _el;
}
function focusChild(el, location, options) {
	const focusable = focusableChildren(el);
	if (/* @__PURE__ */ isNullOrUndefined(location)) {
		const active = getActiveElement();
		if (el === active || !el.contains(active)) focusable[0]?.focus(options);
	} else if (location === "first") focusable[0]?.focus(options);
	else if (location === "last") focusable.at(-1)?.focus(options);
	else if (/* @__PURE__ */ isNumber(location)) focusable[location]?.focus(options);
	else {
		const _el = getNextElement(focusable, location);
		if (_el) _el.focus(options);
		else focusChild(el, location === "next" ? "first" : "last", options);
	}
}
function noop() {}
/** Returns null if the selector is not supported or we can't check */
function matchesSelector(el, selector) {
	return null;
}
function ensureValidVNode(vnodes) {
	return vnodes.some((child) => {
		if (!isVNode(child)) return true;
		if (child.type === Comment) return false;
		return child.type !== Fragment || ensureValidVNode(child.children);
	}) ? vnodes : null;
}
function defer(timeout, cb) {
	cb();
	return () => {};
}
function templateRef() {
	const el = shallowRef();
	const fn = (target) => {
		el.value = target;
	};
	Object.defineProperty(fn, "value", {
		enumerable: true,
		get: () => el.value,
		set: (val) => el.value = val
	});
	Object.defineProperty(fn, "el", {
		enumerable: true,
		get: () => refElement(el.value)
	});
	return fn;
}
function checkPrintable(e) {
	const isPrintableChar = e.key.length === 1;
	const noModifier = !e.ctrlKey && !e.metaKey && !e.altKey;
	return isPrintableChar && noModifier;
}
function isPrimitive(value) {
	return /* @__PURE__ */ isString(value) || /* @__PURE__ */ isNumber(value) || /* @__PURE__ */ isBoolean(value) || typeof value === "bigint";
}
function camelizeProps(props) {
	const out = {};
	for (const prop in props) out[camelize(prop)] = props[prop];
	return out;
}
function onlyDefinedProps(props) {
	const booleanAttributes = ["checked", "disabled"];
	return Object.fromEntries(Object.entries(props).filter(([key, v]) => booleanAttributes.includes(key) ? !!v : !/* @__PURE__ */ isUndefined(v)));
}
//#endregion
//#region node_modules/vuetify/lib/util/box.js
var Box = class {
	constructor(args) {
		if (/* @__PURE__ */ isElement(args)) {
			const pageScale = (void 0).body.currentCSSZoom ?? 1;
			const factor = 1 + (1 - pageScale) / pageScale;
			const { x, y, width, height } = args.getBoundingClientRect();
			this.x = x * factor;
			this.y = y * factor;
			this.width = width * factor;
			this.height = height * factor;
		} else {
			this.x = args.x;
			this.y = args.y;
			this.width = args.width;
			this.height = args.height;
		}
	}
	get top() {
		return this.y;
	}
	get bottom() {
		return this.y + this.height;
	}
	get left() {
		return this.x;
	}
	get right() {
		return this.x + this.width;
	}
};
function getOverflow(a, b) {
	return {
		x: {
			before: Math.max(0, b.left - a.left),
			after: Math.max(0, a.right - b.right)
		},
		y: {
			before: Math.max(0, b.top - a.top),
			after: Math.max(0, a.bottom - b.bottom)
		}
	};
}
function getTargetBox(target) {
	if (Array.isArray(target)) {
		const pageScale = (void 0).body.currentCSSZoom ?? 1;
		const factor = 1 + (1 - pageScale) / pageScale;
		return new Box({
			x: target[0] * factor,
			y: target[1] * factor,
			width: 0 * factor,
			height: 0 * factor
		});
	} else return new Box(target);
}
function getElementBox(el) {
	if (el === (void 0).documentElement) {
		if (!visualViewport) return new Box({
			x: 0,
			y: 0,
			width: (void 0).documentElement.clientWidth,
			height: (void 0).documentElement.clientHeight
		});
		else {
			const localWidth = (void 0).body.clientWidth;
			const pageScale = (void 0).body.currentCSSZoom ?? (localWidth ? (void 0).documentElement.clientWidth / localWidth : 1);
			return new Box({
				x: visualViewport.scale > 1 || false ? 0 : visualViewport.offsetLeft,
				y: visualViewport.scale > 1 || false ? 0 : visualViewport.offsetTop,
				width: (void 0).documentElement.clientWidth / pageScale,
				height: (void 0).documentElement.clientHeight / pageScale
			});
		}
	} else return new Box(el);
}
//#endregion
//#region node_modules/vuetify/lib/util/color/APCA.js
/**
* WCAG 3.0 APCA perceptual contrast algorithm from https://github.com/Myndex/SAPC-APCA
* @licence https://www.w3.org/Consortium/Legal/2015/copyright-software-and-document
* @see https://www.w3.org/WAI/GL/task-forces/silver/wiki/Visual_Contrast_of_Text_Subgroup
*/
var mainTRC = 2.4;
var Rco = .2126729;
var Gco = .7151522;
var Bco = .072175;
var normBG = .55;
var normTXT = .58;
var revTXT = .57;
var revBG = .62;
var blkThrs = .03;
var blkClmp = 1.45;
var deltaYmin = 5e-4;
var scaleBoW = 1.25;
var scaleWoB = 1.25;
var loConThresh = .078;
var loConFactor = 12.82051282051282;
var loConOffset = .06;
var loClip = .001;
function APCAcontrast(text, background) {
	const Rtxt = (text.r / 255) ** mainTRC;
	const Gtxt = (text.g / 255) ** mainTRC;
	const Btxt = (text.b / 255) ** mainTRC;
	const Rbg = (background.r / 255) ** mainTRC;
	const Gbg = (background.g / 255) ** mainTRC;
	const Bbg = (background.b / 255) ** mainTRC;
	let Ytxt = Rtxt * Rco + Gtxt * Gco + Btxt * Bco;
	let Ybg = Rbg * Rco + Gbg * Gco + Bbg * Bco;
	if (Ytxt <= blkThrs) Ytxt += (blkThrs - Ytxt) ** blkClmp;
	if (Ybg <= blkThrs) Ybg += (blkThrs - Ybg) ** blkClmp;
	if (Math.abs(Ybg - Ytxt) < deltaYmin) return 0;
	let outputContrast;
	if (Ybg > Ytxt) {
		const SAPC = (Ybg ** normBG - Ytxt ** normTXT) * scaleBoW;
		outputContrast = SAPC < loClip ? 0 : SAPC < loConThresh ? SAPC - SAPC * loConFactor * loConOffset : SAPC - loConOffset;
	} else {
		const SAPC = (Ybg ** revBG - Ytxt ** revTXT) * scaleWoB;
		outputContrast = SAPC > -1e-3 ? 0 : SAPC > -0.078 ? SAPC - SAPC * loConFactor * loConOffset : SAPC + loConOffset;
	}
	return outputContrast * 100;
}
//#endregion
//#region node_modules/vuetify/lib/util/color/transformCIELAB.js
var delta = .20689655172413793;
var cielabForwardTransform = (t) => t > delta ** 3 ? Math.cbrt(t) : t / (3 * delta ** 2) + 4 / 29;
var cielabReverseTransform = (t) => t > delta ? t ** 3 : 3 * delta ** 2 * (t - 4 / 29);
function fromXYZ$1(xyz) {
	const transform = cielabForwardTransform;
	const transformedY = transform(xyz[1]);
	return [
		116 * transformedY - 16,
		500 * (transform(xyz[0] / .95047) - transformedY),
		200 * (transformedY - transform(xyz[2] / 1.08883))
	];
}
function toXYZ$1(lab) {
	const transform = cielabReverseTransform;
	const Ln = (lab[0] + 16) / 116;
	return [
		transform(Ln + lab[1] / 500) * .95047,
		transform(Ln),
		transform(Ln - lab[2] / 200) * 1.08883
	];
}
//#endregion
//#region node_modules/vuetify/lib/util/color/transformSRGB.js
var srgbForwardMatrix = [
	[
		3.2406,
		-1.5372,
		-0.4986
	],
	[
		-0.9689,
		1.8758,
		.0415
	],
	[
		.0557,
		-0.204,
		1.057
	]
];
var srgbForwardTransform = (C) => C <= .0031308 ? C * 12.92 : 1.055 * C ** (1 / 2.4) - .055;
var srgbReverseMatrix = [
	[
		.4124,
		.3576,
		.1805
	],
	[
		.2126,
		.7152,
		.0722
	],
	[
		.0193,
		.1192,
		.9505
	]
];
var srgbReverseTransform = (C) => C <= .04045 ? C / 12.92 : ((C + .055) / 1.055) ** 2.4;
function fromXYZ(xyz) {
	const rgb = Array(3);
	const transform = srgbForwardTransform;
	const matrix = srgbForwardMatrix;
	for (let i = 0; i < 3; ++i) rgb[i] = Math.round(clamp(transform(matrix[i][0] * xyz[0] + matrix[i][1] * xyz[1] + matrix[i][2] * xyz[2])) * 255);
	return {
		r: rgb[0],
		g: rgb[1],
		b: rgb[2]
	};
}
function toXYZ({ r, g, b }) {
	const xyz = [
		0,
		0,
		0
	];
	const transform = srgbReverseTransform;
	const matrix = srgbReverseMatrix;
	r = transform(r / 255);
	g = transform(g / 255);
	b = transform(b / 255);
	for (let i = 0; i < 3; ++i) xyz[i] = matrix[i][0] * r + matrix[i][1] * g + matrix[i][2] * b;
	return xyz;
}
//#endregion
//#region node_modules/vuetify/lib/util/colorUtils.js
function isCssColor(color) {
	return !!color && /^(#|var\(--|(rgb|hsl)a?\()/.test(color);
}
function isParsableColor(color) {
	return isCssColor(color) && !/^((rgb|hsl)a?\()?var\(--/.test(color);
}
var cssColorRe = /^(?<fn>(?:rgb|hsl)a?)\((?<values>.+)\)/;
var mappers = {
	rgb: (r, g, b, a) => ({
		r,
		g,
		b,
		a
	}),
	rgba: (r, g, b, a) => ({
		r,
		g,
		b,
		a
	}),
	hsl: (h, s, l, a) => HSLtoRGB({
		h,
		s,
		l,
		a
	}),
	hsla: (h, s, l, a) => HSLtoRGB({
		h,
		s,
		l,
		a
	}),
	hsv: (h, s, v, a) => HSVtoRGB({
		h,
		s,
		v,
		a
	}),
	hsva: (h, s, v, a) => HSVtoRGB({
		h,
		s,
		v,
		a
	})
};
function parseColor(color) {
	if (/* @__PURE__ */ isNumber(color)) {
		if (isNaN(color) || color < 0 || color > 16777215) consoleWarn(`'${color}' is not a valid hex color`);
		return {
			r: (color & 16711680) >> 16,
			g: (color & 65280) >> 8,
			b: color & 255
		};
	} else if (/* @__PURE__ */ isString(color) && cssColorRe.test(color)) {
		const { groups } = color.match(cssColorRe);
		const { fn, values } = groups;
		const realValues = values.split(/,\s*|\s*\/\s*|\s+/).map((v, i) => {
			if (v.endsWith("%") || i > 0 && i < 3 && [
				"hsl",
				"hsla",
				"hsv",
				"hsva"
			].includes(fn)) return parseFloat(v) / 100;
			else return parseFloat(v);
		});
		return mappers[fn](...realValues);
	} else if (/* @__PURE__ */ isString(color)) {
		let hex = color.startsWith("#") ? color.slice(1) : color;
		if ([3, 4].includes(hex.length)) hex = hex.split("").map((char) => char + char).join("");
		else if (![6, 8].includes(hex.length)) consoleWarn(`'${color}' is not a valid hex(a) color`);
		const int = parseInt(hex, 16);
		if (isNaN(int) || int < 0 || int > 4294967295) consoleWarn(`'${color}' is not a valid hex(a) color`);
		return HexToRGB(hex);
	} else if (/* @__PURE__ */ isObject(color)) {
		if (has(color, [
			"r",
			"g",
			"b"
		])) return color;
		else if (has(color, [
			"h",
			"s",
			"l"
		])) return HSVtoRGB(HSLtoHSV(color));
		else if (has(color, [
			"h",
			"s",
			"v"
		])) return HSVtoRGB(color);
	}
	throw new TypeError(`Invalid color: ${/* @__PURE__ */ isNullOrUndefined(color) ? color : String(color) || color.constructor.name}\nExpected #hex, #hexa, rgb(), rgba(), hsl(), hsla(), object or number`);
}
/** Converts HSVA to RGBA. Based on formula from https://en.wikipedia.org/wiki/HSL_and_HSV */
function HSVtoRGB(hsva) {
	const { h, s, v, a } = hsva;
	const f = (n) => {
		const k = (n + h / 60) % 6;
		return v - v * s * Math.max(Math.min(k, 4 - k, 1), 0);
	};
	const rgb = [
		f(5),
		f(3),
		f(1)
	].map((v) => Math.round(v * 255));
	return {
		r: rgb[0],
		g: rgb[1],
		b: rgb[2],
		a
	};
}
function HSLtoRGB(hsla) {
	return HSVtoRGB(HSLtoHSV(hsla));
}
function HSLtoHSV(hsl) {
	const { h, s, l, a } = hsl;
	const v = l + s * Math.min(l, 1 - l);
	return {
		h,
		s: v === 0 ? 0 : 2 - 2 * l / v,
		v,
		a
	};
}
function toHex(v) {
	const h = Math.round(v).toString(16);
	return ("00".substr(0, 2 - h.length) + h).toUpperCase();
}
function RGBtoHex({ r, g, b, a }) {
	return `#${[
		toHex(r),
		toHex(g),
		toHex(b),
		/* @__PURE__ */ isNumber(a) ? toHex(Math.round(a * 255)) : ""
	].join("")}`;
}
function HexToRGB(hex) {
	hex = parseHex(hex);
	let [r, g, b, a] = chunk(hex, 2).map((c) => parseInt(c, 16));
	a = /* @__PURE__ */ isNumber(a) ? a / 255 : a;
	return {
		r,
		g,
		b,
		a
	};
}
function parseHex(hex) {
	if (hex.startsWith("#")) hex = hex.slice(1);
	hex = hex.replace(/([^0-9a-f])/gi, "F");
	if (hex.length === 3 || hex.length === 4) hex = hex.split("").map((x) => x + x).join("");
	if (hex.length !== 6) hex = padEnd(padEnd(hex, 6), 8, "F");
	return hex;
}
function lighten(value, amount) {
	const lab = fromXYZ$1(toXYZ(value));
	lab[0] = lab[0] + amount * 10;
	return fromXYZ(toXYZ$1(lab));
}
function darken(value, amount) {
	const lab = fromXYZ$1(toXYZ(value));
	lab[0] = lab[0] - amount * 10;
	return fromXYZ(toXYZ$1(lab));
}
/**
* Calculate the relative luminance of a given color
* @see https://www.w3.org/TR/WCAG20/#relativeluminancedef
*/
function getLuma(color) {
	return toXYZ(parseColor(color))[1];
}
function hasLightForeground(color) {
	const blackContrast = Math.abs(APCAcontrast(parseColor(0), parseColor(color)));
	return Math.abs(APCAcontrast(parseColor(16777215), parseColor(color))) > Math.min(blackContrast, 50);
}
//#endregion
//#region node_modules/vuetify/lib/util/propsFactory.js
/**
* Creates a factory function for props definitions.
* This is used to define props in a composable then override
* default values in an implementing component.
*
* @example Simplified signature
* (props: Props) => (defaults?: Record<keyof props, any>) => Props
*
* @example Usage
* const makeProps = propsFactory({
*   foo: String,
* })
*
* defineComponent({
*   props: {
*     ...makeProps({
*       foo: 'a',
*     }),
*   },
*   setup (props) {
*     // would be "string | undefined", now "string" because a default has been provided
*     props.foo
*   },
* }
*/
function propsFactory(props, source) {
	return (defaults) => {
		return Object.keys(props).reduce((obj, prop) => {
			const definition = /* @__PURE__ */ isObject(props[prop]) ? props[prop] : { type: props[prop] };
			if (defaults && prop in defaults) obj[prop] = {
				...definition,
				default: defaults[prop]
			};
			else obj[prop] = definition;
			if (source && !obj[prop].source) obj[prop].source = source;
			return obj;
		}, {});
	};
}
/**
* Like `Partial<T>` but doesn't care what the value is
*/
//#endregion
//#region node_modules/vuetify/lib/composables/component.js
var makeComponentProps = propsFactory({
	class: [
		String,
		Array,
		Object
	],
	style: {
		type: [
			String,
			Array,
			Object
		],
		default: null
	}
}, "component");
//#endregion
//#region node_modules/vuetify/lib/util/getCurrentInstance.js
function getCurrentInstance$1(name, message) {
	const vm = getCurrentInstance();
	if (!vm) throw new Error(`[Vuetify] ${name} ${"must be called from inside a setup function"}`);
	return vm;
}
function getCurrentInstanceName(name = "composables") {
	const vm = getCurrentInstance$1(name).type;
	return toKebabCase(vm?.aliasName || vm?.name);
}
//#endregion
//#region node_modules/vuetify/lib/util/injectSelf.js
function injectSelf(key, vm = getCurrentInstance$1("injectSelf")) {
	const { provides } = vm;
	if (provides && key in provides) return provides[key];
}
//#endregion
//#region node_modules/vuetify/lib/composables/defaults.js
var DefaultsSymbol = Symbol.for("vuetify:defaults");
var RootDefaultsSymbol = Symbol.for("vuetify:defaults:root");
function createDefaults(options) {
	return ref(options);
}
function injectDefaults() {
	const defaults = inject(DefaultsSymbol);
	if (!defaults) throw new Error("[Vuetify] Could not find defaults instance");
	return defaults;
}
function provideDefaults(defaults, options) {
	const injectedDefaults = injectDefaults();
	const injectedRoot = inject(RootDefaultsSymbol, null);
	const providedDefaults = ref(defaults);
	const newDefaults = computed(() => {
		if (unref(options?.disabled)) return injectedDefaults.value;
		const scoped = unref(options?.scoped);
		const reset = unref(options?.reset);
		const root = unref(options?.root);
		if (!providedDefaults.value && !(scoped || reset || root)) return injectedDefaults.value;
		let properties = mergeDeep(providedDefaults.value, { prev: injectedDefaults.value });
		if (scoped) return properties;
		if (reset || root) {
			const len = Number(reset || Infinity);
			const rootDefaults = /* @__PURE__ */ isString(root) ? properties.prev?.[root] : void 0;
			if (root && injectedRoot?.value) properties = injectedRoot.value;
			for (let i = 0; i <= len; i++) {
				if (!properties || !("prev" in properties)) break;
				properties = properties.prev;
			}
			if (properties && rootDefaults) properties = mergeDeep(mergeDeep(properties, { prev: properties }), rootDefaults);
			return properties;
		}
		return properties.prev ? mergeDeep(properties.prev, properties, void 0, (_, v) => v !== void 0) : properties;
	});
	provide(DefaultsSymbol, newDefaults);
	return newDefaults;
}
function injectNestedDefaults(name) {
	const vm = getCurrentInstance$1("injectNestedDefaults");
	const defaults = injectDefaults();
	const self = vm.props._as ?? vm.type.name;
	return toRef(() => defaults.value?.[self]?.[name]);
}
function propIsDefined(vnode, prop) {
	return vnode.props && (typeof vnode.props[prop] !== "undefined" || typeof vnode.props[toKebabCase(prop)] !== "undefined");
}
function internalUseDefaults(props = {}, name, defaults = injectDefaults()) {
	const vm = getCurrentInstance$1("useDefaults");
	name = name ?? vm.type.name ?? vm.type.__name;
	if (!name) throw new Error("[Vuetify] Could not determine component name");
	const componentDefaults = computed(() => defaults.value?.[props._as ?? name]);
	const _props = new Proxy(props, { get(target, prop) {
		const propValue = Reflect.get(target, prop);
		if (prop === "class" || prop === "style") return [componentDefaults.value?.[prop], propValue].filter((v) => v != null);
		if (propIsDefined(vm.vnode, prop)) return propValue;
		const _componentDefault = componentDefaults.value?.[prop];
		if (_componentDefault !== void 0) return _componentDefault;
		const _globalDefault = defaults.value?.global?.[prop];
		if (_globalDefault !== void 0) return _globalDefault;
		return propValue;
	} });
	const _subcomponentDefaults = shallowRef();
	watchEffect(() => {
		if (componentDefaults.value) {
			const subComponents = Object.entries(componentDefaults.value).filter(([key]) => key.startsWith(key[0].toUpperCase()));
			_subcomponentDefaults.value = subComponents.length ? Object.fromEntries(subComponents) : void 0;
		} else _subcomponentDefaults.value = void 0;
	});
	function provideSubDefaults() {
		const injected = injectSelf(DefaultsSymbol, vm);
		provide(DefaultsSymbol, computed(() => {
			return _subcomponentDefaults.value ? mergeDeep(injected?.value ?? {}, _subcomponentDefaults.value) : injected?.value;
		}));
	}
	return {
		props: _props,
		provideSubDefaults
	};
}
//#endregion
//#region node_modules/vuetify/lib/util/defineComponent.js
function defineComponent$1(options) {
	options._setup = options._setup ?? options.setup;
	if (!options.name) {
		consoleWarn("The component is missing an explicit name, unable to generate default prop value");
		return options;
	}
	if (options._setup) {
		options.props = propsFactory(options.props ?? {}, options.name)();
		const propKeys = Object.keys(options.props).filter((key) => key !== "class" && key !== "style");
		options.filterProps = function filterProps(props) {
			return pick$1(props, propKeys);
		};
		options.props._as = String;
		options.setup = function setup(props, ctx) {
			const defaults = injectDefaults();
			if (!defaults.value) return options._setup(props, ctx);
			const { props: _props, provideSubDefaults } = internalUseDefaults(props, props._as ?? options.name, defaults);
			const setupBindings = options._setup(_props, ctx);
			provideSubDefaults();
			return setupBindings;
		};
	}
	return options;
}
function genericComponent(exposeDefaults = true) {
	return (options) => (exposeDefaults ? defineComponent$1 : defineComponent)(options);
}
//#endregion
//#region node_modules/vuetify/lib/util/useRender.js
function useRender(render) {
	const vm = getCurrentInstance$1("useRender");
	vm.render = render;
}
//#endregion
//#region node_modules/vuetify/lib/composables/theme.js
var ThemeSymbol = Symbol.for("vuetify:theme");
var makeThemeProps = propsFactory({ theme: String }, "theme");
function genDefaults$3() {
	return {
		defaultTheme: "system",
		prefix: "v-",
		variations: {
			colors: [],
			lighten: 0,
			darken: 0
		},
		themes: {
			light: {
				dark: false,
				colors: {
					background: "#FFFFFF",
					surface: "#FFFFFF",
					"surface-bright": "#FFFFFF",
					"surface-light": "#EEEEEE",
					"surface-variant": "#424242",
					"on-surface-variant": "#EEEEEE",
					primary: "#1867C0",
					"primary-darken-1": "#1F5592",
					secondary: "#48A9A6",
					"secondary-darken-1": "#018786",
					error: "#B00020",
					info: "#2196F3",
					success: "#4CAF50",
					warning: "#FB8C00"
				},
				variables: {
					"border-color": "#000000",
					"border-opacity": .12,
					"shadow-color": "#000000",
					"high-emphasis-opacity": .87,
					"medium-emphasis-opacity": .6,
					"disabled-opacity": .38,
					"idle-opacity": .04,
					"hover-opacity": .04,
					"focus-opacity": .12,
					"selected-opacity": .08,
					"activated-opacity": .12,
					"pressed-opacity": .12,
					"dragged-opacity": .08,
					"theme-kbd": "#EEEEEE",
					"theme-on-kbd": "#000000",
					"theme-code": "#F5F5F5",
					"theme-on-code": "#000000",
					"theme-on-dark": "#FFF",
					"theme-on-light": "#000",
					"elevation-overlay-color": "black",
					"elevation-overlay-opacity-step": "2%",
					"highlight-opacity": "8%"
				}
			},
			dark: {
				dark: true,
				colors: {
					background: "#121212",
					surface: "#212121",
					"surface-bright": "#ccbfd6",
					"surface-light": "#424242",
					"surface-variant": "#c8c8c8",
					"on-surface-variant": "#000000",
					primary: "#2196F3",
					"primary-darken-1": "#277CC1",
					secondary: "#54B6B2",
					"secondary-darken-1": "#48A9A6",
					error: "#CF6679",
					info: "#2196F3",
					success: "#4CAF50",
					warning: "#FB8C00"
				},
				variables: {
					"border-color": "#FFFFFF",
					"border-opacity": .12,
					"shadow-color": "#000000",
					"high-emphasis-opacity": 1,
					"medium-emphasis-opacity": .7,
					"disabled-opacity": .5,
					"idle-opacity": .1,
					"hover-opacity": .04,
					"focus-opacity": .12,
					"selected-opacity": .08,
					"activated-opacity": .12,
					"pressed-opacity": .16,
					"dragged-opacity": .08,
					"theme-kbd": "#424242",
					"theme-on-kbd": "#FFFFFF",
					"theme-code": "#343434",
					"theme-on-code": "#CCCCCC",
					"theme-on-dark": "#FFF",
					"theme-on-light": "#000",
					"elevation-overlay-color": "white",
					"elevation-overlay-opacity-step": "2%",
					"highlight-opacity": "20%"
				}
			}
		},
		stylesheetId: "vuetify-theme-stylesheet",
		scoped: false,
		utilities: true,
		transition: false
	};
}
function parseThemeOptions(options = genDefaults$3()) {
	const defaults = genDefaults$3();
	if (!options) return {
		...defaults,
		isDisabled: true
	};
	return mergeDeep(defaults, options);
}
function createCssClass(lines, selector, content, scope) {
	lines.push(`${getScopedSelector(selector, scope)} {\n`, ...content.map((line) => `  ${line};\n`), "}\n");
}
function genCssVariables(theme, prefix) {
	const lightOverlay = theme.dark ? 2 : 1;
	const darkOverlay = theme.dark ? 1 : 2;
	const variables = [];
	for (const [key, value] of Object.entries(theme.colors)) {
		const rgb = parseColor(value);
		variables.push(`--${prefix}theme-${key}: ${rgb.r},${rgb.g},${rgb.b}` + (/* @__PURE__ */ isNumber(rgb.a) ? `,${rgb.a}` : ""));
		if (!key.startsWith("on-")) variables.push(`--${prefix}theme-${key}-overlay-multiplier: ${getLuma(value) > .18 ? lightOverlay : darkOverlay}`);
	}
	for (const [key, value] of Object.entries(theme.variables)) {
		const color = /* @__PURE__ */ isString(value) && value.startsWith("#") ? parseColor(value) : void 0;
		const rgb = color ? `${color.r}, ${color.g}, ${color.b}` + (/* @__PURE__ */ isNumber(color.a) ? `, ${color.a}` : "") : void 0;
		variables.push(`--${prefix}${key}: ${rgb ?? value}`);
	}
	return variables;
}
function genVariation(name, color, variations) {
	const object = {};
	if (variations) for (const variation of ["lighten", "darken"]) {
		const fn = variation === "lighten" ? lighten : darken;
		for (const amount of /* @__PURE__ */ range(variations[variation], 1)) object[`${name}-${variation}-${amount}`] = RGBtoHex(fn(parseColor(color), amount));
	}
	return object;
}
function genVariations(colors, variations) {
	if (!variations) return {};
	let variationColors = {};
	for (const name of variations.colors) {
		const color = colors[name];
		if (!color) continue;
		variationColors = {
			...variationColors,
			...genVariation(name, color, variations)
		};
	}
	return variationColors;
}
function genOnColors(colors, variables) {
	const onColors = {};
	for (const color of Object.keys(colors)) {
		if (color.startsWith("on-") || colors[`on-${color}`]) continue;
		const onColor = `on-${color}`;
		onColors[onColor] = hasLightForeground(parseColor(colors[color])) ? variables["theme-on-dark"] : variables["theme-on-light"];
	}
	return onColors;
}
function getScopedSelector(selector, scope) {
	if (!scope) return selector;
	const scopeSelector = `:where(${scope})`;
	return selector === ":root" ? scopeSelector : `${scopeSelector} ${selector}`;
}
function upsertStyles(id, cspNonce, styles) {
	return;
}
function createTheme(options) {
	const parsedOptions = parseThemeOptions(options);
	const _name = shallowRef(parsedOptions.defaultTheme);
	const themes = ref(parsedOptions.themes);
	const systemName = shallowRef("light");
	const name = computed({
		get() {
			return _name.value === "system" ? systemName.value : _name.value;
		},
		set(val) {
			_name.value = val;
		}
	});
	const computedThemes = computed(() => {
		const acc = {};
		for (const [name, original] of Object.entries(themes.value)) {
			const merged = mergeDeep(original.dark || name === "dark" ? themes.value.dark : themes.value.light, original);
			const colors = {
				...merged.colors,
				...genVariations(merged.colors, parsedOptions.variations)
			};
			acc[name] = {
				...merged,
				colors: {
					...colors,
					...genOnColors(colors, merged.variables)
				}
			};
		}
		return acc;
	});
	const current = toRef(() => computedThemes.value[name.value]);
	const isSystem = toRef(() => _name.value === "system");
	const styles = computed(() => {
		const lines = [];
		const scoped = parsedOptions.scoped ? parsedOptions.prefix : "";
		lines.push("@layer theme-base {\n");
		createCssClass(lines, ":root", [`color-scheme: ${current.value?.dark ? "dark" : "light"}`], parsedOptions.scope);
		createCssClass(lines, ":root", genCssVariables(current.value, parsedOptions.prefix), parsedOptions.scope);
		for (const [themeName, theme] of Object.entries(computedThemes.value)) createCssClass(lines, `.${parsedOptions.prefix}theme--${themeName}`, [`color-scheme: ${theme.dark ? "dark" : "light"}`, ...genCssVariables(theme, parsedOptions.prefix)], parsedOptions.scope);
		lines.push("}\n");
		if (parsedOptions.utilities) {
			const bgLines = [];
			const fgLines = [];
			const colors = new Set(Object.values(computedThemes.value).flatMap((theme) => Object.keys(theme.colors)));
			for (const key of colors) if (key.startsWith("on-")) createCssClass(fgLines, `.${key}`, [`color: rgb(var(--${parsedOptions.prefix}theme-${key}))`], parsedOptions.scope);
			else {
				createCssClass(bgLines, `.${scoped}bg-${key}`, [
					`--${parsedOptions.prefix}theme-overlay-multiplier: var(--${parsedOptions.prefix}theme-${key}-overlay-multiplier)`,
					`background-color: rgb(var(--${parsedOptions.prefix}theme-${key}))`,
					`color: rgb(var(--${parsedOptions.prefix}theme-on-${key}))`
				], parsedOptions.scope);
				createCssClass(fgLines, `.${scoped}text-${key}`, [`color: rgb(var(--${parsedOptions.prefix}theme-${key}))`], parsedOptions.scope);
				createCssClass(fgLines, `.${scoped}border-${key}`, [`--${parsedOptions.prefix}border-color: var(--${parsedOptions.prefix}theme-${key})`], parsedOptions.scope);
			}
			lines.push("@layer theme-background {\n", ...bgLines.map((v) => `  ${v}`), "}\n", "@layer theme-foreground {\n", ...fgLines.map((v) => `  ${v}`), "}\n");
		}
		return "@layer vuetify-utilities {\n" + lines.map((v) => `  ${v}`).join("") + "\n}";
	});
	const themeClasses = toRef(() => parsedOptions.isDisabled ? void 0 : `${parsedOptions.prefix}theme--${name.value}`);
	const themeNames = toRef(() => Object.keys(computedThemes.value));
	function install(app) {
		if (parsedOptions.isDisabled) return;
		const head = app._context.provides.usehead;
		if (head) {
			function getHead() {
				return { style: [{
					textContent: styles.value,
					id: parsedOptions.stylesheetId,
					nonce: parsedOptions.cspNonce || false,
					tagPosition: "bodyOpen"
				}] };
			}
			if (head.push) head.push(getHead);
			else head.addHeadObjs(getHead());
		} else {
			updateStyles();
			function updateStyles() {
				upsertStyles(parsedOptions.stylesheetId, parsedOptions.cspNonce, styles.value);
			}
		}
	}
	let _transitionOrigin;
	function setTransitionOrigin(e) {
		if (!e) {
			_transitionOrigin = null;
			return;
		}
		let x;
		let y;
		if (/* @__PURE__ */ isElement(e)) {
			const box = new Box(e);
			x = box.left + box.width / 2;
			y = box.top + box.height / 2;
		} else {
			x = e.clientX;
			y = e.clientY;
		}
		const originX = Math.min(98.9, 100 * x / (void 0).innerWidth);
		const originY = 100 * y / (void 0).innerHeight;
		_transitionOrigin = `${originX.toFixed(2)}% ${originY.toFixed(2)}%`;
	}
	function resolveTransitionOptions(transition) {
		if (!(transition ?? parsedOptions.transition) && !_transitionOrigin) return false;
		const global = /* @__PURE__ */ isObject(parsedOptions.transition) ? parsedOptions.transition : {};
		const local = /* @__PURE__ */ isObject(transition) ? transition : {};
		return {
			origin: local.origin ?? _transitionOrigin ?? global.origin,
			duration: local.duration ?? global.duration
		};
	}
	function withPageTransition(callback, options) {
		callback();
		return Promise.resolve();
	}
	function change(themeName, transition) {
		if (themeName !== "system" && !themeNames.value.includes(themeName)) {
			consoleWarn(`Theme "${themeName}" not found on the Vuetify theme instance`);
			return Promise.resolve();
		}
		const apply = () => {
			name.value = themeName;
		};
		const transitionOptions = resolveTransitionOptions(transition);
		if (transitionOptions) return withPageTransition(apply);
		apply();
		return Promise.resolve();
	}
	function cycle(themeArray = themeNames.value, transition) {
		const currentIndex = themeArray.indexOf(name.value);
		return change(themeArray[currentIndex === -1 ? 0 : (currentIndex + 1) % themeArray.length], transition);
	}
	function toggle(themeArray = ["light", "dark"], transition) {
		return cycle(themeArray, transition);
	}
	const globalName = new Proxy(name, {
		get(target, prop) {
			return Reflect.get(target, prop);
		},
		set(target, prop, val) {
			if (prop === "value") deprecate(`theme.global.name.value = ${val}`, `theme.change('${val}')`);
			return Reflect.set(target, prop, val);
		}
	});
	return {
		install,
		change,
		cycle,
		toggle,
		setTransitionOrigin,
		isDisabled: parsedOptions.isDisabled,
		isSystem,
		name,
		themes,
		current,
		computedThemes,
		prefix: parsedOptions.prefix,
		themeClasses,
		styles,
		global: {
			name: globalName,
			current
		}
	};
}
function provideTheme(props) {
	getCurrentInstance$1("provideTheme");
	const theme = inject(ThemeSymbol, null);
	if (!theme) throw new Error("Could not find Vuetify theme injection");
	const name = toRef(() => props.theme ?? theme.name.value);
	const current = toRef(() => theme.computedThemes.value[name.value]);
	const themeClasses = toRef(() => theme.isDisabled ? void 0 : `${theme.prefix}theme--${name.value}`);
	const newTheme = {
		...theme,
		name,
		current,
		themeClasses
	};
	provide(ThemeSymbol, newTheme);
	return newTheme;
}
function useTheme() {
	getCurrentInstance$1("useTheme");
	const theme = inject(ThemeSymbol, null);
	if (!theme) throw new Error("Could not find Vuetify theme injection");
	return theme;
}

//#region node_modules/vuetify/lib/util/easing.js
var standardEasing = "cubic-bezier(0.4, 0, 0.2, 1)";
var deceleratedEasing = "cubic-bezier(0.0, 0, 0.2, 1)";
var acceleratedEasing = "cubic-bezier(0.4, 0, 1, 1)";
var easingPatterns = {
	linear: (t) => t,
	easeInQuad: (t) => t ** 2,
	easeOutQuad: (t) => t * (2 - t),
	easeInOutQuad: (t) => t < .5 ? 2 * t ** 2 : -1 + (4 - 2 * t) * t,
	easeInCubic: (t) => t ** 3,
	easeOutCubic: (t) => --t ** 3 + 1,
	easeInOutCubic: (t) => t < .5 ? 4 * t ** 3 : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1,
	easeInQuart: (t) => t ** 4,
	easeOutQuart: (t) => 1 - --t ** 4,
	easeInOutQuart: (t) => t < .5 ? 8 * t ** 4 : 1 - 8 * --t ** 4,
	easeInQuint: (t) => t ** 5,
	easeOutQuint: (t) => 1 + --t ** 5,
	easeInOutQuint: (t) => t < .5 ? 16 * t ** 5 : 1 + 16 * --t ** 5,
	instant: (t) => 1
};

//#region node_modules/vuetify/lib/composables/icons.js
var IconValue = [
	String,
	Function,
	Object,
	Array
];
var IconSymbol = Symbol.for("vuetify:icons");
var makeIconProps = propsFactory({
	icon: { type: IconValue },
	tag: {
		type: [
			String,
			Object,
			Function
		],
		required: true
	}
}, "icon");
var VComponentIcon = genericComponent()({
	name: "VComponentIcon",
	props: makeIconProps(),
	setup(props, { slots }) {
		return () => {
			const Icon = props.icon;
			return createVNode(props.tag, null, { default: () => [props.icon ? createVNode(Icon, null, null) : slots.default?.()] });
		};
	}
});
var VSvgIcon = defineComponent$1({
	name: "VSvgIcon",
	inheritAttrs: false,
	props: makeIconProps(),
	setup(props, { attrs }) {
		return () => {
			return createVNode(props.tag, mergeProps(attrs, { "style": null }), { default: () => [createElementVNode("svg", {
				"class": "v-icon__svg",
				"xmlns": "http://www.w3.org/2000/svg",
				"viewBox": "0 0 24 24",
				"role": "img",
				"aria-hidden": "true"
			}, [Array.isArray(props.icon) ? props.icon.map((path) => Array.isArray(path) ? createElementVNode("path", {
				"d": path[0],
				"fill-opacity": path[1]
			}, null) : createElementVNode("path", { "d": path }, null)) : createElementVNode("path", { "d": props.icon }, null)])] });
		};
	}
});
defineComponent$1({
	name: "VLigatureIcon",
	props: makeIconProps(),
	setup(props) {
		return () => {
			return createVNode(props.tag, null, { default: () => [props.icon] });
		};
	}
});
var VClassIcon = defineComponent$1({
	name: "VClassIcon",
	props: makeIconProps(),
	setup(props) {
		return () => {
			return createVNode(props.tag, { "class": normalizeClass(props.icon) }, null);
		};
	}
});
var useIcon = (props) => {
	const icons = inject(IconSymbol);
	if (!icons) throw new Error("Missing Vuetify Icons provide!");
	return { iconData: computed(() => {
		const iconAlias = toValue(props);
		if (!iconAlias) return { component: VComponentIcon };
		let icon = iconAlias;
		if (isString(icon)) {
			icon = icon.trim();
			if (icon.startsWith("$")) icon = icons.aliases?.[icon.slice(1)];
		}
		if (!icon) consoleWarn(`Could not find aliased icon "${iconAlias}"`);
		if (Array.isArray(icon)) return {
			component: VSvgIcon,
			icon
		};
		else if (!isString(icon)) return {
			component: VComponentIcon,
			icon
		};
		const iconSetName = Object.keys(icons.sets).find((setName) => isString(icon) && icon.startsWith(`${setName}:`));
		const iconName = iconSetName ? icon.slice(iconSetName.length + 1) : icon;
		return {
			component: icons.sets[iconSetName ?? icons.defaultSet].component,
			icon: iconName
		};
	}) };
};
//#endregion
//#region node_modules/vuetify/lib/composables/toggleScope.js
function useToggleScope(source, fn) {
	let scope;
	function start() {
		scope = effectScope();
		scope.run(() => fn.length ? fn(() => {
			scope?.stop();
			start();
		}) : fn());
	}
	watch(source, (active) => {
		if (active && !scope) start();
		else if (!active) {
			scope?.stop();
			scope = void 0;
		}
	}, { immediate: true });
	onScopeDispose(() => {
		scope?.stop();
	});
}
//#endregion
//#region node_modules/vuetify/lib/composables/proxiedModel.js
function useProxiedModel(props, prop, defaultValue, transformIn = (v) => v, transformOut = (v) => v) {
	const vm = getCurrentInstance$1("useProxiedModel");
	const internal = ref(!isUndefined(props[prop]) ? props[prop] : defaultValue);
	const kebabProp = toKebabCase(prop);
	const isControlled = kebabProp !== prop ? computed(() => {
		props[prop];
		return !!((vm.vnode.props?.hasOwnProperty(prop) || vm.vnode.props?.hasOwnProperty(kebabProp)) && (vm.vnode.props?.hasOwnProperty(`onUpdate:${prop}`) || vm.vnode.props?.hasOwnProperty(`onUpdate:${kebabProp}`)));
	}) : computed(() => {
		props[prop];
		return !!(vm.vnode.props?.hasOwnProperty(prop) && vm.vnode.props?.hasOwnProperty(`onUpdate:${prop}`));
	});
	useToggleScope(() => !isControlled.value, () => {
		watch(() => props[prop], (val) => {
			internal.value = val;
		});
	});
	const model = computed({
		get() {
			const externalValue = props[prop];
			return transformIn(isControlled.value ? externalValue : internal.value);
		},
		set(internalValue) {
			const newValue = transformOut(internalValue);
			const value = toRaw(isControlled.value ? props[prop] : internal.value);
			if (value === newValue || transformIn(value) === internalValue) return;
			internal.value = newValue;
			vm?.emit(`update:${prop}`, newValue);
		}
	});
	Object.defineProperty(model, "externalValue", { get: () => isControlled.value ? props[prop] : internal.value });
	return model;
}
//#endregion
//#region node_modules/vuetify/lib/locale/en.js
var en_default = {
	badge: "Badge",
	open: "Open",
	close: "Close",
	dismiss: "Dismiss",
	confirmEdit: {
		ok: "OK",
		cancel: "Cancel"
	},
	dataIterator: {
		noResultsText: "No matching records found",
		loadingText: "Loading items..."
	},
	dataTable: {
		itemsPerPageText: "Rows per page:",
		ariaLabel: {
			sortDescending: "Sorted descending.",
			sortAscending: "Sorted ascending.",
			sortNone: "Not sorted.",
			activateNone: "Activate to remove sorting.",
			activateDescending: "Activate to sort descending.",
			activateAscending: "Activate to sort ascending.",
			selectRow: "Select row",
			selectAll: "Select all",
			selectGroup: "Select group"
		},
		sortBy: "Sort by"
	},
	dataFooter: {
		itemsPerPageText: "Items per page:",
		itemsPerPageAll: "All",
		nextPage: "Next page",
		prevPage: "Previous page",
		firstPage: "First page",
		lastPage: "Last page",
		pageText: "{0}-{1} of {2}"
	},
	dateRangeInput: { divider: "to" },
	monthPicker: {
		title: "Select month",
		itemsSelected: "{0} selected",
		header: "Enter month",
		range: { title: "Enter months" },
		ariaLabel: {
			previousYear: "Previous year",
			nextYear: "Next year",
			selectYear: "Select year",
			currentMonth: "Current month, {0}"
		}
	},
	datePicker: {
		itemsSelected: "{0} selected",
		range: {
			title: "Select dates",
			header: "Enter dates"
		},
		title: "Select date",
		header: "Enter date",
		input: { placeholder: "Enter date" },
		ariaLabel: {
			previousMonth: "Previous month",
			nextMonth: "Next month",
			selectYear: "Select year",
			previousYear: "Previous year",
			nextYear: "Next year",
			selectMonth: "Select month",
			selectDate: "{0}",
			currentDate: "Today, {0}"
		}
	},
	noDataText: "No data available",
	carousel: {
		prev: "Previous visual",
		next: "Next visual",
		ariaLabel: { delimiter: "Carousel slide {0} of {1}" }
	},
	calendar: {
		moreEvents: "{0} more",
		today: "Today"
	},
	heatmap: {
		less: "Less",
		more: "More"
	},
	input: {
		clear: "Clear {0}",
		prependAction: "{0} prepended action",
		appendAction: "{0} appended action",
		otp: "Enter verification code"
	},
	fileInput: {
		counter: "{0} files",
		counterSize: "{0} files ({1} in total)"
	},
	fileUpload: {
		title: "Drag and drop files here",
		divider: "or",
		browse: "Browse Files"
	},
	timePicker: {
		am: "AM",
		pm: "PM",
		title: "Select Time",
		hour: "Hour",
		minute: "Minute",
		second: "Second",
		notAllowed: "Value is not allowed"
	},
	pagination: { ariaLabel: {
		root: "Pagination Navigation",
		next: "Next page",
		previous: "Previous page",
		page: "Go to page {0}",
		currentPage: "Page {0}, Current page",
		first: "First page",
		last: "Last page"
	} },
	stepper: {
		next: "Next",
		prev: "Previous"
	},
	rating: { ariaLabel: { item: "Rating {0} of {1}" } },
	loading: "Loading...",
	infiniteScroll: {
		loadMore: "Load more",
		empty: "No more"
	},
	rules: {
		required: "This field is required",
		email: "Please enter a valid email",
		number: "This field can only contain numbers",
		integer: "This field can only contain integer values",
		capital: "This field can only contain uppercase letters",
		maxLength: "You must enter a maximum of {0} characters",
		minLength: "You must enter a minimum of {0} characters",
		strictLength: "The length of the entered field is invalid",
		exclude: "The {0} character is not allowed",
		notEmpty: "Please choose at least one value",
		pattern: "Invalid format"
	},
	command: { search: "Type a command or search..." },
	hotkey: {
		then: "then",
		ctrl: "Ctrl",
		command: "Command",
		space: "Space",
		shift: "Shift",
		alt: "Alt",
		enter: "Enter",
		escape: "Escape",
		upArrow: "Up Arrow",
		downArrow: "Down Arrow",
		leftArrow: "Left Arrow",
		rightArrow: "Right Arrow",
		backspace: "Backspace",
		option: "Option",
		plus: "plus",
		shortcut: "Keyboard shortcut: {0}",
		or: "or"
	},
	video: {
		play: "Play",
		pause: "Pause",
		seek: "Seek",
		volume: "Volume",
		showVolume: "Show volume control",
		mute: "Mute",
		unmute: "Unmute",
		enterFullscreen: "Full screen",
		exitFullscreen: "Exit full screen"
	},
	colorPicker: { ariaLabel: {
		eyedropper: "Select color with eyedropper",
		hueSlider: "Hue",
		alphaSlider: "Alpha",
		redInput: "Red value",
		greenInput: "Green value",
		blueInput: "Blue value",
		alphaInput: "Alpha value",
		hueInput: "Hue value",
		saturationInput: "Saturation value",
		lightnessInput: "Lightness value",
		hexInput: "HEX value",
		hexaInput: "HEX with alpha value",
		changeFormat: "Change color format"
	} }
};
//#endregion
//#region node_modules/vuetify/lib/locale/adapters/vuetify.js
var LANG_PREFIX = "$vuetify.";
var replace = (str, params) => {
	return str.replace(/\{(\d+)\}/g, (match, index) => {
		return String(params[Number(index)]);
	});
};
var createTranslateFunction = (current, fallback, messages) => {
	return (key, ...params) => {
		if (!key.startsWith(LANG_PREFIX)) return replace(key, params);
		const shortKey = key.replace(LANG_PREFIX, "");
		const currentLocale = current.value && messages.value[current.value];
		const fallbackLocale = fallback.value && messages.value[fallback.value];
		let str = getObjectValueByPath(currentLocale, shortKey, null);
		if (!str) {
			consoleWarn(`Translation key "${key}" not found in "${current.value}", trying fallback locale`);
			str = getObjectValueByPath(fallbackLocale, shortKey, null);
		}
		if (!str) {
			consoleError(`Translation key "${key}" not found in fallback`);
			str = key;
		}
		if (!isString(str)) {
			consoleError(`Translation key "${key}" has a non-string value`);
			str = key;
		}
		return replace(str, params);
	};
};
function createNumberFunction(current, fallback) {
	return (value, options) => {
		return new Intl.NumberFormat([current.value, fallback.value], options).format(value);
	};
}
function inferDecimalSeparator(current, fallback) {
	return createNumberFunction(current, fallback)(.1).includes(",") ? "," : ".";
}
function inferNumericGroupSeparator(current, fallback) {
	return new Intl.NumberFormat([current.value, fallback.value], { useGrouping: true }).formatToParts(1e4).find((p) => p.type === "group")?.value ?? "\xA0";
}
function useProvided(props, prop, provided) {
	const internal = useProxiedModel(props, prop, props[prop] ?? provided.value);
	internal.value = props[prop] ?? provided.value;
	watch(provided, (v) => {
		if (props[prop] == null) internal.value = provided.value;
	});
	return internal;
}
function createProvideFunction(state) {
	return (props) => {
		const current = useProvided(props, "locale", state.current);
		const fallback = useProvided(props, "fallback", state.fallback);
		const messages = useProvided(props, "messages", state.messages);
		return {
			name: "vuetify",
			current,
			fallback,
			messages,
			decimalSeparator: toRef(() => inferDecimalSeparator(current, fallback)),
			numericGroupSeparator: toRef(() => inferNumericGroupSeparator(current, fallback)),
			t: createTranslateFunction(current, fallback, messages),
			n: createNumberFunction(current, fallback),
			provide: createProvideFunction({
				current,
				fallback,
				messages
			})
		};
	};
}
function createVuetifyAdapter(options) {
	const current = shallowRef(options?.locale ?? "en");
	const fallback = shallowRef(options?.fallback ?? "en");
	const messages = ref({
		en: en_default,
		...options?.messages
	});
	return {
		name: "vuetify",
		current,
		fallback,
		messages,
		decimalSeparator: toRef(() => options?.decimalSeparator ?? inferDecimalSeparator(current, fallback)),
		numericGroupSeparator: toRef(() => options?.numericGroupSeparator ?? inferNumericGroupSeparator(current, fallback)),
		t: createTranslateFunction(current, fallback, messages),
		n: createNumberFunction(current, fallback),
		provide: createProvideFunction({
			current,
			fallback,
			messages
		})
	};
}
//#endregion
//#region node_modules/vuetify/lib/composables/locale.js
var LocaleSymbol = Symbol.for("vuetify:locale");
function createLocale(options) {
	const i18n = options?.adapter?.name ? options.adapter : createVuetifyAdapter(options);
	const rtl = createRtl(i18n, options);
	return {
		...i18n,
		...rtl
	};
}
function useLocale() {
	const locale = inject(LocaleSymbol);
	if (!locale) throw new Error("[Vuetify] Could not find injected locale instance");
	return locale;
}
function provideLocale(props) {
	const locale = inject(LocaleSymbol);
	if (!locale) throw new Error("[Vuetify] Could not find injected locale instance");
	const i18n = locale.provide(props);
	const rtl = provideRtl(i18n, locale.rtl, props);
	const data = {
		...i18n,
		...rtl
	};
	provide(LocaleSymbol, data);
	return data;
}
function genDefaults$2() {
	return {
		af: false,
		ar: true,
		bg: false,
		ca: false,
		ckb: true,
		cs: false,
		de: false,
		el: false,
		en: false,
		es: false,
		et: false,
		fa: true,
		fi: false,
		fr: false,
		hr: false,
		hu: false,
		he: true,
		id: false,
		it: false,
		ja: false,
		km: false,
		ko: false,
		lv: false,
		lt: false,
		nl: false,
		no: false,
		pl: false,
		pt: false,
		ro: false,
		ru: false,
		sk: false,
		sl: false,
		srCyrl: false,
		srLatn: false,
		sv: false,
		th: false,
		tr: false,
		az: false,
		uk: false,
		vi: false,
		zhHans: false,
		zhHant: false
	};
}
function createRtl(i18n, options) {
	const rtl = ref(options?.rtl ?? genDefaults$2());
	const isRtl = computed(() => rtl.value[i18n.current.value] ?? false);
	return {
		isRtl,
		rtl,
		rtlClasses: toRef(() => `v-locale--is-${isRtl.value ? "rtl" : "ltr"}`)
	};
}
function provideRtl(locale, rtl, props) {
	const isRtl = computed(() => props.rtl ?? rtl.value[locale.current.value] ?? false);
	return {
		isRtl,
		rtl,
		rtlClasses: toRef(() => `v-locale--is-${isRtl.value ? "rtl" : "ltr"}`)
	};
}
function useRtl() {
	const locale = inject(LocaleSymbol);
	if (!locale) throw new Error("[Vuetify] Could not find injected rtl instance");
	return {
		isRtl: locale.isRtl,
		rtlClasses: locale.rtlClasses
	};
}

//#region node_modules/vuetify/lib/composables/resizeObserver.js
function useResizeObserver(callback, box = "content") {
	const resizeRef = templateRef();
	const contentRect = ref();
	return {
		resizeRef,
		contentRect: readonly(contentRect)
	};
}

//#region virtual:nuxt:node_modules%2F.cache%2Fnuxt%2F.nuxt%2Ffetch.mjs
if (!globalThis.$fetch) globalThis.$fetch = $fetch.create({ baseURL: baseURL() });
var $fetch$2 = globalThis.$fetch;
//#endregion
//#region virtual:nuxt:node_modules%2F.cache%2Fnuxt%2F.nuxt%2Fglobal-polyfills.mjs
if (!("global" in globalThis)) globalThis.global = globalThis;
//#endregion
//#region node_modules/nuxt/dist/app/diagnostics/head.js
/**
* E6xxx
* Head / unhead runtime diagnostics.
*/
var unheadDiagnostics = /* #__PURE__ */ defineProdDiagnostics({
	docsBase,
	reporters: prodReporters
});
//#endregion
//#region node_modules/nuxt/dist/head/runtime/composables.js
/**
* Injects the head client from the Nuxt context or Vue inject.
*/
function injectHead(nuxtApp) {
	const nuxt = nuxtApp || useNuxtApp();
	return nuxt.ssrContext?.head || nuxt.runWithContext(() => {
		if (hasInjectionContext()) {
			const head = inject(headSymbol);
			if (!head) throw unheadDiagnostics.NUXT_E6001();
			return head;
		}
	});
}
function useHead$1(input, options = {}) {
	const head = options.head || injectHead(options.nuxt);
	return useHead(input, {
		head,
		...options
	});
}
function useSeoMeta$1(input, options = {}) {
	const head = options.head || injectHead(options.nuxt);
	return useSeoMeta(input, {
		head,
		...options
	});
}
//#endregion
//#region node_modules/nuxt/dist/app/diagnostics/manifest.js
/**
* E5xxx
* App manifest / route-rules runtime diagnostics.
*/
var manifestDiagnostics = /* #__PURE__ */ defineProdDiagnostics({
	docsBase,
	reporters: prodReporters
});
//#endregion
//#region virtual:nuxt:node_modules%2F.cache%2Fnuxt%2F.nuxt%2Froute-rules.mjs
var sensitiveMatcher = /* @__PURE__ */ (() => {
	const $0 = {}, $1 = { payload: true };
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1);
		if (p === "/login") r.push({ data: $0 });
		else if (p === "/register") r.push({ data: $0 });
		else if (p === "/forgot-password") r.push({ data: $0 });
		else if (p === "/reset-password") r.push({ data: $0 });
		else if (p === "/verify-otp") r.push({ data: $0 });
		else if (p === "/search") r.push({ data: $0 });
		else if (p === "/sitemap.xml") r.push({ data: $1 });
		else if (p === "/robots.txt") r.push({ data: $1 });
		else if (p.charCodeAt(p.length - 1) === 47) {
			if (p === "/login/") r.push({ data: $0 });
			else if (p === "/register/") r.push({ data: $0 });
			else if (p === "/forgot-password/") r.push({ data: $0 });
			else if (p === "/reset-password/") r.push({ data: $0 });
			else if (p === "/verify-otp/") r.push({ data: $0 });
			else if (p === "/search/") r.push({ data: $0 });
			else if (p === "/sitemap.xml/") r.push({ data: $1 });
			else if (p === "/robots.txt/") r.push({ data: $1 });
		}
		let s = p.split("/");
		if (s.length > 1 && s[s.length - 1] === "") {
			s.pop();
			p = p.slice(0, -1);
		}
		if (s.length > 1) {
			if (s[1] === "account") r.push({
				data: $0,
				params: { "_": p.slice(9) }
			});
			else if (s[1] === "admin") r.push({
				data: $0,
				params: { "_": p.slice(7) }
			});
			else if (s[1] === "store") r.push({
				data: $0,
				params: { "_": p.slice(7) }
			});
			else if (s[1] === "checkout") r.push({
				data: $0,
				params: { "_": p.slice(10) }
			});
		}
		return r.reverse();
	};
})();
var foldedMatcher = sensitiveMatcher;
var decodeRoutePath = function decodeRoutePath(path) {
	if (!path.includes("%")) return path;
	const queryIndex = path.indexOf("?");
	const pathname = queryIndex === -1 ? path : path.slice(0, queryIndex);
	try {
		return queryIndex === -1 ? decodeURI(pathname) : decodeURI(pathname) + path.slice(queryIndex);
	} catch {
		return path;
	}
};
var normalizePath = (path, fold) => {
	if (typeof path !== "string") return path;
	const decoded = decodeRoutePath(path);
	return fold ? decoded.toLowerCase() : decoded;
};
var virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Froute_rules_default = (path) => virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Frouter_options_default.sensitive ? defu({}, ...sensitiveMatcher("", normalizePath(path, false)).map((r) => r.data).reverse()) : defu({}, ...foldedMatcher("", normalizePath(path, true)).map((r) => r.data).reverse());
//#endregion
//#region node_modules/nuxt/dist/app/composables/manifest.js
var routeRulesMatcher$1 = virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Froute_rules_default;
function getRouteRules(arg) {
	const path = typeof arg === "string" ? arg : arg.path;
	try {
		return routeRulesMatcher$1(path);
	} catch (e) {
		manifestDiagnostics.NUXT_E5003({
			path,
			cause: e
		});
		return {};
	}
}
//#endregion
//#region node_modules/nuxt/dist/app/composables/payload.js
/**
* This is an experimental function for configuring passing rich data from server -> client.
* @since 3.4.0
*/
function definePayloadReducer(name, reduce) {
	useNuxtApp().ssrContext["~payloadReducers"][name] = reduce;
}
//#endregion
//#region node_modules/@pinia/nuxt/dist/runtime/payload-plugin.js
var payloadPlugin = definePayloadPlugin(() => {
	definePayloadReducer("skipHydrate", (data) => !shouldHydrate(data) && 1);
});
//#endregion
//#region node_modules/nuxt/dist/head/runtime/island-head.js
/**
* No-op `head.push` until the returned `unfreeze` runs. Plugin/transformer
* augmentations on the same head are unaffected.
*/
function freezeHead(head) {
	const realPush = head.push;
	head.push = () => ({
		dispose: () => {},
		patch: () => {},
		_i: 0
	});
	return () => {
		head.push = realPush;
	};
}
//#endregion
//#region node_modules/nuxt/dist/head/runtime/plugins/unhead.server.js
var plugin$3 = defineNuxtPlugin({
	name: "nuxt:head",
	enforce: "pre",
	setup(nuxtApp) {
		const head = nuxtApp.ssrContext.head;
		if (nuxtApp.ssrContext.islandContext) {
			const unfreeze = freezeHead(head);
			nuxtApp.hooks.hookOnce("app:created", unfreeze);
		}
		nuxtApp.vueApp.use(head);
	}
});
//#endregion
//#region node_modules/nuxt/dist/pages/runtime/utils.js
var ROUTE_KEY_PARENTHESES_RE = /(:\w+)\([^)]+\)/g;
var ROUTE_KEY_SYMBOLS_RE = /(:\w+)[?+*]/g;
var ROUTE_KEY_NORMAL_RE = /:\w+/g;
var interpolatePath = (route, match) => {
	return match.path.replace(ROUTE_KEY_PARENTHESES_RE, "$1").replace(ROUTE_KEY_SYMBOLS_RE, "$1").replace(ROUTE_KEY_NORMAL_RE, (r) => route.params[r.slice(1)]?.toString() || "");
};
var generateRouteKey = (routeProps, override) => {
	const matchedRoute = routeProps.route.matched.find((m) => m.components?.default === routeProps.Component.type);
	const source = matchedRoute?.meta.key ?? (matchedRoute && interpolatePath(routeProps.route, matchedRoute));
	return typeof source === "function" ? source(routeProps.route) : source;
};
/** @since 3.9.0 */
function toArray(value) {
	return Array.isArray(value) ? value : [value];
}
Object.assign(Object.create(null), {});
var pageIslandRoutes = Object.assign(Object.create(null), {});
//#endregion
//#region virtual:nuxt:node_modules%2F.cache%2Fnuxt%2F.nuxt%2Fmiddleware.mjs
var globalMiddleware = [defineNuxtRouteMiddleware(async (to) => {
	let __temp, __restore;
	if (!to.meta?.validate) return;
	const result = ([__temp, __restore] = executeAsync(() => Promise.resolve(to.meta.validate(to))), __temp = await __temp, __restore(), __temp);
	if (result === true) return;
	return createError$1({
		fatal: false,
		status: result && (result.status || result.statusCode) || 404,
		statusText: result && (result.statusText || result.statusMessage) || `Page Not Found: ${to.fullPath}`,
		data: { path: to.fullPath }
	});
}), /* @__PURE__ */ defineNuxtRouteMiddleware((to) => {})];
var namedMiddleware = {
	admin: () => import('../build/admin-D5XbvkGv.mjs'),
	auth: () => import('../build/auth-BCcBnYLP.mjs'),
	developer: () => import('../build/developer-Bh75zWVg.mjs'),
	guest: () => import('../build/guest-DzJ5w5Md.mjs'),
	merchant: () => import('../build/merchant-D5xFTxH7.mjs')
};
//#endregion
//#region app/pages/account/store/banners/new.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$59 = { layout: "merchant" };
//#endregion
//#region app/pages/account/store/brands/new.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$58 = { layout: "merchant" };
//#endregion
//#region app/pages/account/store/products/create.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$57 = { layout: "merchant" };
//#endregion
//#region app/pages/account/store/promo-strips/new.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$56 = { layout: "merchant" };
//#endregion
//#region app/pages/account/store/banners/[id].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$55 = { layout: "merchant" };
//#endregion
//#region app/pages/account/store/brands/[id].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$54 = { layout: "merchant" };
//#endregion
//#region app/pages/account/store/orders/[id].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$53 = { layout: "merchant" };
//#endregion
//#region app/pages/account/store/products/[id].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$52 = { layout: "merchant" };
//#endregion
//#region app/pages/account/store/promo-strips/[id].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$51 = { layout: "merchant" };
//#endregion
//#region app/pages/account/influencer/finance.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$50 = { layout: "account" };
//#endregion
//#region app/pages/account/store/banners/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$49 = { layout: "merchant" };
//#endregion
//#region app/pages/account/store/brands/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$48 = { layout: "merchant" };
//#endregion
//#region app/pages/account/store/campaigns/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$47 = { layout: "merchant" };
//#endregion
//#region app/pages/account/store/finance.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$46 = { layout: "merchant" };
//#endregion
//#region app/pages/account/store/influencers/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$45 = { layout: "merchant" };
//#endregion
//#region app/pages/account/store/invoices.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$44 = { layout: "merchant" };
//#endregion
//#region app/pages/account/store/orders/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$43 = { layout: "merchant" };
//#endregion
//#region app/pages/account/store/products/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$42 = { layout: "merchant" };
//#endregion
//#region app/pages/account/store/promo-strips/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$41 = { layout: "merchant" };
//#endregion
//#region app/pages/account/store/returns.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$40 = { layout: "merchant" };
//#endregion
//#region app/pages/account/store/settings.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$39 = { layout: "merchant" };
//#endregion
//#region app/pages/account/store/subscription.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$38 = { layout: "merchant" };
//#endregion
//#region app/pages/account/orders/[id].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$37 = { layout: "account" };
//#endregion
//#region app/pages/account/addresses.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$36 = { layout: "account" };
//#endregion
//#region app/pages/account/change-password.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$35 = { layout: "account" };
//#endregion
//#region app/pages/account/influencer/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$34 = { layout: "account" };
//#endregion
//#region app/pages/account/invoices.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$33 = { layout: "account" };
//#endregion
//#region app/pages/account/loyalty.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$32 = { layout: "account" };
//#endregion
//#region app/pages/account/notifications.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$31 = { layout: "account" };
//#endregion
//#region app/pages/account/orders/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$30 = { layout: "account" };
//#endregion
//#region app/pages/account/profile.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$29 = { layout: "account" };
//#endregion
//#region app/pages/account/returns.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$28 = { layout: "account" };
//#endregion
//#region app/pages/account/settings.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$27 = { layout: "account" };
//#endregion
//#region app/pages/account/store/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$26 = { layout: false };
//#endregion
//#region app/pages/admin/audit-log.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$25 = { layout: "admin" };
//#endregion
//#region app/pages/admin/banners.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$24 = { layout: "admin" };
//#endregion
//#region app/pages/admin/branding.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$23 = { layout: "admin" };
//#endregion
//#region app/pages/admin/brands.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$22 = { layout: "admin" };
//#endregion
//#region app/pages/admin/categories.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$21 = { layout: "admin" };
//#endregion
//#region app/pages/admin/coupons.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$20 = { layout: "admin" };
//#endregion
//#region app/pages/admin/feature-flags.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$19 = { layout: "admin" };
//#endregion
//#region app/pages/admin/home-sections.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$18 = { layout: "admin" };
//#endregion
//#region app/pages/admin/influencers.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$17 = { layout: "admin" };
//#endregion
//#region app/pages/admin/legal-pages.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$16 = { layout: "admin" };
//#endregion
//#region app/pages/admin/packages.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$15 = { layout: "admin" };
//#endregion
//#region app/pages/admin/promo-strips.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$14 = { layout: "admin" };
//#endregion
//#region app/pages/admin/reports.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$13 = { layout: "admin" };
//#endregion
//#region app/pages/admin/roles.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$12 = { layout: "admin" };
//#endregion
//#region app/pages/admin/settings.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$11 = { layout: "admin" };
//#endregion
//#region app/pages/admin/stats.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$10 = { layout: false };
//#endregion
//#region app/pages/admin/stores.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$9 = { layout: "admin" };
//#endregion
//#region app/pages/admin/tour.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$8 = { layout: "admin" };
//#endregion
//#region app/pages/admin/users.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$7 = { layout: "admin" };
//#endregion
//#region app/pages/admin/withdrawals.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$6 = { layout: "admin" };
//#endregion
//#region app/pages/store/create.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$5 = { layout: "default" };
//#endregion
//#region app/pages/stores/[slug].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$4 = { layout: "store" };
//#endregion
//#region app/pages/admin/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$3 = { layout: "admin" };
//#endregion
//#region app/pages/influencers/join.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$2 = { layout: "default" };
//#endregion
//#region app/pages/login.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$1 = { layout: false };
//#endregion
//#region app/pages/register.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta = { layout: false };
//#endregion
//#region virtual:nuxt:node_modules%2F.cache%2Fnuxt%2F.nuxt%2Froutes.mjs
var virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Froutes_default = [
	{
		name: "account-store-banners-new",
		path: "/account/store/banners/new",
		meta: {
			...__nuxt_page_meta$59 || {},
			"middleware": "merchant"
		},
		component: () => import('../build/new-BSrBY192.mjs')
	},
	{
		name: "account-store-brands-new",
		path: "/account/store/brands/new",
		meta: {
			...__nuxt_page_meta$58 || {},
			"middleware": "merchant"
		},
		component: () => import('../build/new-DG-i9KN-.mjs')
	},
	{
		name: "account-store-products-create",
		path: "/account/store/products/create",
		meta: {
			...__nuxt_page_meta$57 || {},
			"middleware": "merchant"
		},
		component: () => import('../build/create-GXiX9IzB.mjs')
	},
	{
		name: "account-store-promo-strips-new",
		path: "/account/store/promo-strips/new",
		meta: {
			...__nuxt_page_meta$56 || {},
			"middleware": "merchant"
		},
		component: () => import('../build/new-BR5ekUF_.mjs')
	},
	{
		name: "account-store-banners-id",
		path: "/account/store/banners/:id()",
		meta: {
			...__nuxt_page_meta$55 || {},
			"middleware": "merchant"
		},
		component: () => import('../build/_id_-BA5CPESg.mjs')
	},
	{
		name: "account-store-brands-id",
		path: "/account/store/brands/:id()",
		meta: {
			...__nuxt_page_meta$54 || {},
			"middleware": "merchant"
		},
		component: () => import('../build/_id_-DCcwwXbc.mjs')
	},
	{
		name: "account-store-orders-id",
		path: "/account/store/orders/:id()",
		meta: {
			...__nuxt_page_meta$53 || {},
			"middleware": "merchant"
		},
		component: () => import('../build/_id_-CGr4-EYZ.mjs')
	},
	{
		name: "account-store-products-id",
		path: "/account/store/products/:id()",
		meta: {
			...__nuxt_page_meta$52 || {},
			"middleware": "merchant"
		},
		component: () => import('../build/_id_-EbqrViUT.mjs')
	},
	{
		name: "account-store-promo-strips-id",
		path: "/account/store/promo-strips/:id()",
		meta: {
			...__nuxt_page_meta$51 || {},
			"middleware": "merchant"
		},
		component: () => import('../build/_id_-CSRGHlSt.mjs')
	},
	{
		name: "account-influencer-finance",
		path: "/account/influencer/finance",
		meta: {
			...__nuxt_page_meta$50 || {},
			"middleware": "auth"
		},
		component: () => import('../build/finance-4ElDteF3.mjs')
	},
	{
		name: "account-store-banners",
		path: "/account/store/banners",
		meta: {
			...__nuxt_page_meta$49 || {},
			"middleware": "merchant"
		},
		component: () => import('../build/banners-HUYBVxnQ.mjs')
	},
	{
		name: "account-store-brands",
		path: "/account/store/brands",
		meta: {
			...__nuxt_page_meta$48 || {},
			"middleware": "merchant"
		},
		component: () => import('../build/brands-DWC-4S15.mjs')
	},
	{
		name: "account-store-campaigns",
		path: "/account/store/campaigns",
		meta: {
			...__nuxt_page_meta$47 || {},
			"middleware": "merchant"
		},
		component: () => import('../build/campaigns-D18PuuaM.mjs')
	},
	{
		name: "account-store-finance",
		path: "/account/store/finance",
		meta: {
			...__nuxt_page_meta$46 || {},
			"middleware": "merchant"
		},
		component: () => import('../build/finance-iOjsdpKt.mjs')
	},
	{
		name: "account-store-influencers",
		path: "/account/store/influencers",
		meta: {
			...__nuxt_page_meta$45 || {},
			"middleware": "merchant"
		},
		component: () => import('../build/influencers-DKN2Gry-.mjs')
	},
	{
		name: "account-store-invoices",
		path: "/account/store/invoices",
		meta: {
			...__nuxt_page_meta$44 || {},
			"middleware": "merchant"
		},
		component: () => import('../build/invoices-DAEx-ZwX.mjs')
	},
	{
		name: "account-store-orders",
		path: "/account/store/orders",
		meta: {
			...__nuxt_page_meta$43 || {},
			"middleware": "merchant"
		},
		component: () => import('../build/orders-DH7Zwpdw.mjs')
	},
	{
		name: "account-store-products",
		path: "/account/store/products",
		meta: {
			...__nuxt_page_meta$42 || {},
			"middleware": "merchant"
		},
		component: () => import('../build/products-vCrcuyDt.mjs')
	},
	{
		name: "account-store-promo-strips",
		path: "/account/store/promo-strips",
		meta: {
			...__nuxt_page_meta$41 || {},
			"middleware": "merchant"
		},
		component: () => import('../build/promo-strips-CqNPCbxS.mjs')
	},
	{
		name: "account-store-returns",
		path: "/account/store/returns",
		meta: {
			...__nuxt_page_meta$40 || {},
			"middleware": "merchant"
		},
		component: () => import('../build/returns-D3TXqmji.mjs')
	},
	{
		name: "account-store-settings",
		path: "/account/store/settings",
		meta: {
			...__nuxt_page_meta$39 || {},
			"middleware": ["merchant"]
		},
		component: () => import('../build/settings-zXnbkQB_.mjs')
	},
	{
		name: "account-store-subscription",
		path: "/account/store/subscription",
		meta: {
			...__nuxt_page_meta$38 || {},
			"middleware": "merchant"
		},
		component: () => import('../build/subscription-hp-yNFdy.mjs')
	},
	{
		name: "account-orders-id",
		path: "/account/orders/:id()",
		meta: {
			...__nuxt_page_meta$37 || {},
			"middleware": "auth"
		},
		component: () => import('../build/_id_-DBxCwoRd.mjs')
	},
	{
		name: "account-addresses",
		path: "/account/addresses",
		meta: {
			...__nuxt_page_meta$36 || {},
			"middleware": ["auth"]
		},
		component: () => import('../build/addresses-vg0pG7w-.mjs')
	},
	{
		name: "account-change-password",
		path: "/account/change-password",
		meta: {
			...__nuxt_page_meta$35 || {},
			"middleware": ["auth"]
		},
		component: () => import('../build/change-password-DkTm7dno.mjs')
	},
	{
		name: "account-influencer",
		path: "/account/influencer",
		meta: {
			...__nuxt_page_meta$34 || {},
			"middleware": ["auth"]
		},
		component: () => import('../build/influencer-B5MLHppg.mjs')
	},
	{
		name: "account-invoices",
		path: "/account/invoices",
		meta: {
			...__nuxt_page_meta$33 || {},
			"middleware": "auth"
		},
		component: () => import('../build/invoices-CxhkNwCd.mjs')
	},
	{
		name: "account-loyalty",
		path: "/account/loyalty",
		meta: {
			...__nuxt_page_meta$32 || {},
			"middleware": "auth"
		},
		component: () => import('../build/loyalty-BV-Orcsf.mjs')
	},
	{
		name: "account-notifications",
		path: "/account/notifications",
		meta: {
			...__nuxt_page_meta$31 || {},
			"middleware": "auth"
		},
		component: () => import('../build/notifications-K9gm49iX.mjs')
	},
	{
		name: "account-orders",
		path: "/account/orders",
		meta: {
			...__nuxt_page_meta$30 || {},
			"middleware": "auth"
		},
		component: () => import('../build/orders-VIZOqcEg.mjs')
	},
	{
		name: "account-profile",
		path: "/account/profile",
		meta: {
			...__nuxt_page_meta$29 || {},
			"middleware": ["auth"]
		},
		component: () => import('../build/profile-B7PwYMa5.mjs')
	},
	{
		name: "account-returns",
		path: "/account/returns",
		meta: {
			...__nuxt_page_meta$28 || {},
			"middleware": "auth"
		},
		component: () => import('../build/returns-Dr49N84w.mjs')
	},
	{
		name: "account-settings",
		path: "/account/settings",
		meta: {
			...__nuxt_page_meta$27 || {},
			"middleware": ["auth"]
		},
		component: () => import('../build/settings-Mn-SvLiA.mjs')
	},
	{
		name: "account-store",
		path: "/account/store",
		meta: {
			...__nuxt_page_meta$26 || {},
			"middleware": "merchant"
		},
		component: () => import('../build/store-C3_CrrFz.mjs')
	},
	{
		name: "admin-audit-log",
		path: "/admin/audit-log",
		meta: {
			...__nuxt_page_meta$25 || {},
			"middleware": ["admin"]
		},
		component: () => import('../build/audit-log-C0y0DzYQ.mjs')
	},
	{
		name: "admin-banners",
		path: "/admin/banners",
		meta: {
			...__nuxt_page_meta$24 || {},
			"middleware": ["admin"]
		},
		component: () => import('../build/banners-BUuMWBYD.mjs')
	},
	{
		name: "admin-branding",
		path: "/admin/branding",
		meta: {
			...__nuxt_page_meta$23 || {},
			"middleware": ["admin"]
		},
		component: () => import('../build/branding-CJHkex3u.mjs')
	},
	{
		name: "admin-brands",
		path: "/admin/brands",
		meta: {
			...__nuxt_page_meta$22 || {},
			"middleware": ["admin"]
		},
		component: () => import('../build/brands-BRzOHlgo.mjs')
	},
	{
		name: "admin-categories",
		path: "/admin/categories",
		meta: {
			...__nuxt_page_meta$21 || {},
			"middleware": ["admin"]
		},
		component: () => import('../build/categories-occUxxpU.mjs')
	},
	{
		name: "admin-coupons",
		path: "/admin/coupons",
		meta: {
			...__nuxt_page_meta$20 || {},
			"middleware": ["admin"]
		},
		component: () => import('../build/coupons-D7lDa1KT.mjs')
	},
	{
		name: "admin-feature-flags",
		path: "/admin/feature-flags",
		meta: {
			...__nuxt_page_meta$19 || {},
			"middleware": ["admin"]
		},
		component: () => import('../build/feature-flags-XxuqPqD4.mjs')
	},
	{
		name: "admin-home-sections",
		path: "/admin/home-sections",
		meta: {
			...__nuxt_page_meta$18 || {},
			"middleware": ["admin"]
		},
		component: () => import('../build/home-sections-CQeKz1d4.mjs')
	},
	{
		name: "admin-influencers",
		path: "/admin/influencers",
		meta: {
			...__nuxt_page_meta$17 || {},
			"middleware": ["admin"]
		},
		component: () => import('../build/influencers-DN_Kg-Hn.mjs')
	},
	{
		name: "admin-legal-pages",
		path: "/admin/legal-pages",
		meta: {
			...__nuxt_page_meta$16 || {},
			"middleware": ["admin"]
		},
		component: () => import('../build/legal-pages-Cqqe1QU1.mjs')
	},
	{
		name: "admin-packages",
		path: "/admin/packages",
		meta: {
			...__nuxt_page_meta$15 || {},
			"middleware": ["admin"]
		},
		component: () => import('../build/packages-qnT0OuiP.mjs')
	},
	{
		name: "admin-promo-strips",
		path: "/admin/promo-strips",
		meta: {
			...__nuxt_page_meta$14 || {},
			"middleware": ["admin"]
		},
		component: () => import('../build/promo-strips-DNjiRH0q.mjs')
	},
	{
		name: "admin-reports",
		path: "/admin/reports",
		meta: {
			...__nuxt_page_meta$13 || {},
			"middleware": ["admin"]
		},
		component: () => import('../build/reports-BQn9tQJo.mjs')
	},
	{
		name: "admin-roles",
		path: "/admin/roles",
		meta: {
			...__nuxt_page_meta$12 || {},
			"middleware": ["admin"]
		},
		component: () => import('../build/roles-BdgOx0C7.mjs')
	},
	{
		name: "admin-settings",
		path: "/admin/settings",
		meta: {
			...__nuxt_page_meta$11 || {},
			"middleware": ["admin"]
		},
		component: () => import('../build/settings-DE-53eeO.mjs')
	},
	{
		name: "admin-stats",
		path: "/admin/stats",
		meta: {
			...__nuxt_page_meta$10 || {},
			"middleware": "admin"
		},
		component: () => import('../build/stats-DLk8PDu8.mjs')
	},
	{
		name: "admin-stores",
		path: "/admin/stores",
		meta: {
			...__nuxt_page_meta$9 || {},
			"middleware": ["admin"]
		},
		component: () => import('../build/stores-CLByoZ3B.mjs')
	},
	{
		name: "admin-tour",
		path: "/admin/tour",
		meta: {
			...__nuxt_page_meta$8 || {},
			"middleware": ["admin"]
		},
		component: () => import('../build/tour-CDru4TBR.mjs')
	},
	{
		name: "admin-users",
		path: "/admin/users",
		meta: {
			...__nuxt_page_meta$7 || {},
			"middleware": ["admin"]
		},
		component: () => import('../build/users-D8DzDhB0.mjs')
	},
	{
		name: "admin-withdrawals",
		path: "/admin/withdrawals",
		meta: {
			...__nuxt_page_meta$6 || {},
			"middleware": ["admin"]
		},
		component: () => import('../build/withdrawals-12f9UGyT.mjs')
	},
	{
		name: "dev-plan",
		path: "/dev/plan",
		meta: { "middleware": ["developer"] },
		component: () => import('../build/plan-Dp5FuGwW.mjs')
	},
	{
		name: "store-create",
		path: "/store/create",
		meta: {
			...__nuxt_page_meta$5 || {},
			"middleware": ["auth"]
		},
		component: () => import('../build/create-EtWTRms3.mjs')
	},
	{
		name: "categories-slug",
		path: "/categories/:slug()",
		component: () => import('../build/_slug_-BQ6bEAdb.mjs')
	},
	{
		name: "legal-key",
		path: "/legal/:key()",
		component: () => import('../build/_key_-BqhSnsZG.mjs')
	},
	{
		name: "products-public_id",
		path: "/products/:public_id()",
		component: () => import('../build/_public_id_-zTfD7nHM.mjs')
	},
	{
		name: "stores-slug",
		path: "/stores/:slug()",
		meta: __nuxt_page_meta$4 || {},
		component: () => import('../build/_slug_-DQtg0xps.mjs')
	},
	{
		name: "admin",
		path: "/admin",
		meta: {
			...__nuxt_page_meta$3 || {},
			"middleware": ["admin"]
		},
		component: () => import('../build/admin-DqWF3KEQ.mjs')
	},
	{
		name: "best-sellers",
		path: "/best-sellers",
		component: () => import('../build/best-sellers-VZLKULq9.mjs')
	},
	{
		name: "campaigns",
		path: "/campaigns",
		component: () => import('../build/campaigns-BE4ceMxq.mjs')
	},
	{
		name: "cart",
		path: "/cart",
		component: () => import('../build/cart-CcRtLKjH.mjs')
	},
	{
		name: "categories",
		path: "/categories",
		component: () => import('../build/categories-BUz5Vb0J.mjs')
	},
	{
		name: "checkout",
		path: "/checkout",
		meta: { "middleware": "auth" },
		component: () => import('../build/checkout-CyyBFS5N.mjs')
	},
	{
		name: "forgot-password",
		path: "/forgot-password",
		meta: { "middleware": ["guest"] },
		component: () => import('../build/forgot-password-Cm3-hU5L.mjs')
	},
	{
		name: "guide",
		path: "/guide",
		component: () => import('../build/guide-Be2XBL-t.mjs')
	},
	{
		name: "influencers",
		path: "/influencers",
		component: () => import('../build/influencers-cIZIxTH2.mjs'),
		children: [{
			name: "influencers-join",
			path: "join",
			meta: __nuxt_page_meta$2 || {},
			component: () => import('../build/join-Zw1z6e0x.mjs')
		}]
	},
	{
		name: "login",
		path: "/login",
		meta: {
			...__nuxt_page_meta$1 || {},
			"middleware": ["guest"]
		},
		component: () => import('../build/login-C2v6Hc6c.mjs')
	},
	{
		name: "offers",
		path: "/offers",
		component: () => import('../build/offers-DLK9CHZj.mjs')
	},
	{
		name: "products",
		path: "/products",
		component: () => import('../build/products-BWEv6ow-.mjs')
	},
	{
		name: "register",
		path: "/register",
		meta: {
			...__nuxt_page_meta || {},
			"middleware": ["guest"]
		},
		component: () => import('../build/register-C3mqjxbt.mjs')
	},
	{
		name: "reset-password",
		path: "/reset-password",
		meta: { "middleware": ["guest"] },
		component: () => import('../build/reset-password-BN-nNX7N.mjs')
	},
	{
		name: "search",
		path: "/search",
		component: () => import('../build/search-D8TiqlIY.mjs')
	},
	{
		name: "services",
		path: "/services",
		component: () => import('../build/services-F2SaInZ6.mjs')
	},
	{
		name: "stores",
		path: "/stores",
		component: () => import('../build/stores-Dk_0sYHs.mjs')
	},
	{
		name: "verify-otp",
		path: "/verify-otp",
		meta: { "middleware": ["guest"] },
		component: () => import('../build/verify-otp-Ca_F269_.mjs')
	},
	{
		name: "username",
		path: "/:username()",
		component: () => import('../build/_username_-CMPV3gNZ.mjs')
	},
	{
		name: "index",
		path: "/",
		component: () => import('../build/pages-C73Yh8X5.mjs')
	}
];
//#endregion
//#region node_modules/nuxt/dist/pages/runtime/plugins/router.js
var plugin$2 = defineNuxtPlugin({
	name: "nuxt:router",
	enforce: "pre",
	async setup(nuxtApp) {
		let __temp, __restore;
		let routerBase = useRuntimeConfig().app.baseURL;
		const history = virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Frouter_options_default.history?.(routerBase) ?? createMemoryHistory(routerBase);
		const routes = virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Frouter_options_default.routes ? ([__temp, __restore] = executeAsync(() => virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Frouter_options_default.routes(virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Froutes_default)), __temp = await __temp, __restore(), __temp) ?? virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Froutes_default : virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Froutes_default;
		let startPosition;
		const router = createRouter({
			...virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Frouter_options_default,
			scrollBehavior: (to, from, savedPosition) => {
				if (from === START_LOCATION) {
					startPosition = savedPosition;
					return;
				}
				if (virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Frouter_options_default.scrollBehavior) {
					router.options.scrollBehavior = virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Frouter_options_default.scrollBehavior;
					if ("scrollRestoration" in (void 0).history) {
						const unsub = router.beforeEach(() => {
							unsub();
							(void 0).history.scrollRestoration = "manual";
						});
					}
					return virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Frouter_options_default.scrollBehavior(to, START_LOCATION, startPosition || savedPosition);
				}
			},
			history,
			routes
		});
		nuxtApp.vueApp.use(router);
		const previousRoute = shallowRef(router.currentRoute.value);
		router.afterEach((_to, from) => {
			previousRoute.value = from;
		});
		Object.defineProperty(nuxtApp.vueApp.config.globalProperties, "previousRoute", { get: () => previousRoute.value });
		const initialURL = nuxtApp.ssrContext.url;
		const _route = shallowRef(router.currentRoute.value);
		const syncCurrentRoute = () => {
			_route.value = router.currentRoute.value;
		};
		router.afterEach((to, from) => {
			const lastTo = to.matched.at(-1)?.components?.default;
			const lastFrom = from.matched.at(-1)?.components?.default;
			if (lastTo === lastFrom) {
				if (generateRouteKey({
					route: to,
					Component: { type: lastTo }
				}) === generateRouteKey({
					route: from,
					Component: { type: lastFrom }
				})) syncCurrentRoute();
				return;
			}
			if (to.matched.length < from.matched.length && to.matched.every((m, i) => m.components?.default === from.matched[i]?.components?.default)) syncCurrentRoute();
		});
		const route = { sync: syncCurrentRoute };
		for (const key in _route.value) Object.defineProperty(route, key, {
			get: () => _route.value[key],
			enumerable: true
		});
		nuxtApp._route = shallowReactive(route);
		nuxtApp._middleware ||= {
			global: [],
			named: {}
		};
		const error = useError();
		const isServerPage = nuxtApp.ssrContext?.islandContext?.name?.startsWith("page_");
		if (!nuxtApp.ssrContext?.islandContext || isServerPage) router.afterEach(async (to, _from, failure) => {
			delete nuxtApp._processingMiddleware;
			delete nuxtApp._middlewareTo;
			if (failure) await nuxtApp.callHook("page:loading:end");
			if (failure?.type === 4) return;
			if (to.redirectedFrom && to.fullPath !== initialURL) await nuxtApp.runWithContext(() => navigateTo(to.fullPath || "/"));
		});
		try {
			[__temp, __restore] = executeAsync(() => router.push(initialURL)), __temp = await __temp, __restore();
			[__temp, __restore] = executeAsync(() => router.isReady()), await __temp, __restore();
		} catch (error) {
			[__temp, __restore] = executeAsync(() => _showErrorUnlessCrawler(nuxtApp, error)), await __temp, __restore();
		}
		const resolvedInitialRoute = router.currentRoute.value;
		syncCurrentRoute();
		if (nuxtApp.ssrContext?.islandContext && !isServerPage) return { provide: { router } };
		const initialLayout = nuxtApp.payload.state._layout;
		router.beforeEach(async (to, from) => {
			await nuxtApp.callHook("page:loading:start");
			to.meta = reactive(to.meta);
			if (nuxtApp.isHydrating && initialLayout && !isReadonly(to.meta.layout)) to.meta.layout = initialLayout;
			nuxtApp._processingMiddleware = true;
			nuxtApp._middlewareTo = to;
			if (!nuxtApp.ssrContext?.islandContext || isServerPage) {
				const middlewareEntries = /* @__PURE__ */ new Set([...globalMiddleware, ...nuxtApp._middleware.global]);
				for (const component of to.matched) {
					const componentMiddleware = component.meta.middleware;
					if (!componentMiddleware) continue;
					for (const entry of toArray(componentMiddleware)) middlewareEntries.add(entry);
				}
				const routeRules = getRouteRules({ path: to.path });
				if (routeRules.appMiddleware) for (const key in routeRules.appMiddleware) if (routeRules.appMiddleware[key]) middlewareEntries.add(key);
				else middlewareEntries.delete(key);
				for (const entry of middlewareEntries) {
					const middleware = typeof entry === "string" ? nuxtApp._middleware.named[entry] || await namedMiddleware[entry]?.().then((r) => r.default || r) : entry;
					if (!middleware) throw navigationDiagnostics.NUXT_E2004({
						entry: String(entry),
						validMiddleware: void 0
					});
					try {
						const result = await nuxtApp.runWithContext(() => middleware(to, from));
						if (result === false || result instanceof Error) {
							const error = result || createError$1({
								status: 404,
								statusText: `Page Not Found: ${initialURL}`
							});
							await nuxtApp.runWithContext(() => showError(error));
							return false;
						}
						if (result === true) continue;
						if (result === false) return result;
						if (result) {
							if (isNuxtError(result) && result.fatal) await nuxtApp.runWithContext(() => showError(result));
							return result;
						}
					} catch (err) {
						const error = createError$1(err);
						if (error.fatal) await nuxtApp.runWithContext(() => showError(error));
						return error;
					}
				}
			}
		});
		if (isServerPage) router.beforeResolve((to) => {
			const expected = pageIslandRoutes[nuxtApp.ssrContext.islandContext.name];
			const actual = to.matched.find((m) => (m.components?.default)?.__nuxt_island)?.components?.default;
			if (!expected || expected !== actual?.__nuxt_island) {
				nuxtApp.ssrContext["~renderResponse"] = {
					statusCode: 400,
					statusMessage: "Invalid island request path"
				};
				return false;
			}
		});
		router.onError(async () => {
			delete nuxtApp._processingMiddleware;
			delete nuxtApp._middlewareTo;
			await nuxtApp.callHook("page:loading:end");
		});
		router.afterEach((to) => {
			if (to.matched.length === 0 && !error.value) return nuxtApp.runWithContext(() => showError(createError$1({
				status: 404,
				fatal: false,
				statusText: `Page not found: ${to.fullPath}`,
				data: { path: to.fullPath }
			})));
		});
		nuxtApp.hooks.hookOnce("app:created", async () => {
			try {
				if ("name" in resolvedInitialRoute) resolvedInitialRoute.name = void 0;
				await router.replace({
					...resolvedInitialRoute,
					force: true
				});
				router.options.scrollBehavior = virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Frouter_options_default.scrollBehavior;
			} catch (error) {
				await _showErrorUnlessCrawler(nuxtApp, error);
			}
		});
		return { provide: { router } };
	}
});
//#endregion
//#region node_modules/nuxt/dist/app/plugins/revive-payload.server.js
var reducers = [
	["NuxtError", (data) => isNuxtError(data) && data.toJSON()],
	["EmptyShallowRef", (data) => isRef(data) && isShallow(data) && !data.value && (typeof data.value === "bigint" ? "0n" : JSON.stringify(data.value) || "_")],
	["EmptyRef", (data) => isRef(data) && !data.value && (typeof data.value === "bigint" ? "0n" : JSON.stringify(data.value) || "_")],
	["ShallowRef", (data) => isRef(data) && isShallow(data) && data.value],
	["ShallowReactive", (data) => isReactive(data) && isShallow(data) && toRaw(data)],
	["Ref", (data) => isRef(data) && data.value],
	["Reactive", (data) => isReactive(data) && toRaw(data)]
];
var plugin$1 = /* @__PURE__ */ defineNuxtPlugin({
	name: "nuxt:revive-payload:server",
	setup() {
		for (const [reducer, fn] of reducers) definePayloadReducer(reducer, fn);
	}
});
//#endregion
//#region node_modules/nuxt/dist/app/utils/hash.js
/**
* Hash an arbitrary value into a short, stable string key.
*
* Values are serialized to a canonical, locale-independent representation
* (equal structures hash equally regardless of key order or runtime locale),
* then digested with a fast non-cryptographic hash. This is what `useFetch` and
* `useAsyncData` use internally to derive their cache keys, so it is safe to use
* for the same purpose in your own code.
*
* The digest is non-cryptographic and must not be used for integrity checks.
*
* @since 4.5.0
*/
function hashKey(value) {
	return fnv1a64Base36(identify(value));
}
//#endregion
//#region node_modules/nuxt/dist/app/utils/debounce-tick.js
/**
* Debounce an async function so that repeated calls within the same tick are
* collapsed into a single call (plus a trailing call if arguments arrived
* while the debounced call was still pending).
*
* Adapted from https://github.com/unjs/perfect-debounce with the timeout
* replaced by Vue's post-flush callback queue.
*/
function debounceTick(fn, options = {}) {
	let leadingValue;
	let active = false;
	let resolveList = [];
	let currentPromise;
	let trailingArgs;
	const applyFn = (_this, args) => {
		const promise = _applyPromised(fn, _this, args);
		currentPromise = promise;
		promise.finally(() => {
			currentPromise = void 0;
			if (trailingArgs && !active) {
				const args = trailingArgs;
				trailingArgs = void 0;
				applyFn(_this, args);
			}
		});
		return promise;
	};
	return function(...args) {
		trailingArgs = args;
		if (currentPromise) return currentPromise;
		return new Promise((resolve) => {
			const shouldCallNow = options.leading && !active;
			if (!active) {
				active = true;
				queuePostFlushCb(() => {
					active = false;
					const flushArgs = trailingArgs ?? args;
					trailingArgs = void 0;
					const promise = options.leading ? leadingValue : applyFn(this, flushArgs);
					for (const _resolve of resolveList) _resolve(promise);
					resolveList = [];
				});
			}
			if (shouldCallNow) {
				leadingValue = applyFn(this, args);
				resolve(leadingValue);
			} else resolveList.push(resolve);
		});
	};
}
async function _applyPromised(fn, _this, args) {
	return await fn.apply(_this, args);
}
defineComponent({
	name: "ServerPlaceholder",
	render() {
		return createElementBlock("div");
	}
});
//#endregion
//#region node_modules/nuxt/dist/app/components/client-only.js
var clientOnlySymbol = Symbol.for("nuxt:client-only");
var ClientOnly = defineComponent({
	name: "ClientOnly",
	inheritAttrs: false,
	props: [
		"fallback",
		"placeholder",
		"placeholderTag",
		"fallbackTag"
	],
	setup(props, { slots, attrs }) {
		const mounted = shallowRef(false);
		const vm = getCurrentInstance();
		if (vm) vm._nuxtClientOnly = true;
		provide(clientOnlySymbol, true);
		return () => {
			if (mounted.value) {
				const vnodes = slots.default?.();
				if (vnodes && vnodes.length === 1) return [cloneVNode(vnodes[0], attrs)];
				return vnodes;
			}
			const slot = slots.fallback || slots.placeholder;
			if (slot) return h(slot);
			const fallbackStr = props.fallback || props.placeholder || "";
			const fallbackTag = sanitizeTag(props.fallbackTag || props.placeholderTag, "span");
			return createElementBlock(fallbackTag, attrs, fallbackStr);
		};
	}
});
//#endregion
//#region node_modules/nuxt/dist/compiler/runtime/index.js
/**
* Define a factory for a function that should be registered for automatic key injection.
* @since 4.2.0
* @param factory
*/
function defineKeyedFunctionFactory(factory) {
	const placeholder = function() {
		throw appDiagnostics.NUXT_E1007({ name: factory.name });
	};
	return Object.defineProperty(placeholder, "__nuxt_factory", {
		enumerable: false,
		get: () => factory.factory
	});
}
//#endregion
//#region node_modules/nuxt/dist/app/diagnostics/data.js
/**
* E3xxx
* Data fetching (useFetch / useAsyncData) runtime diagnostics.
*/
var dataDiagnostics = /* #__PURE__ */ defineProdDiagnostics({
	docsBase,
	reporters: prodReporters
});
//#endregion
//#region node_modules/nuxt/dist/app/composables/asyncData.js
var createUseAsyncData = defineKeyedFunctionFactory({
	name: "createUseAsyncData",
	factory(options = {}) {
		function useAsyncData(...args) {
			const autoKey = typeof args[args.length - 1] === "string" ? args.pop() : void 0;
			if (_isAutoKeyNeeded(args[0], args[1])) args.unshift(autoKey);
			let [_key, _handler, opts = {}] = args;
			const key = isRef(_key) || typeof _key === "function" ? computed(() => toValue(_key)) : { value: _key };
			if (!key.value || typeof key.value !== "string") throw dataDiagnostics.NUXT_E3008();
			if (typeof _handler !== "function") throw dataDiagnostics.NUXT_E3009();
			const shouldFactoryOptionsOverride = typeof options === "function";
			const nuxtApp = useNuxtApp();
			const factoryOptions = shouldFactoryOptionsOverride ? options(opts) : options;
			if (!shouldFactoryOptionsOverride) for (const key in factoryOptions) {
				if (factoryOptions[key] === void 0) continue;
				if (opts[key] !== void 0) continue;
				opts[key] = factoryOptions[key];
			}
			opts.server ??= true;
			opts.default ??= getDefault;
			opts.getCachedData ??= getDefaultCachedData;
			opts.lazy ??= false;
			opts.immediate ??= true;
			opts.deep ??= asyncDataDefaults.deep;
			opts.dedupe ??= "cancel";
			opts.enabled ??= true;
			if (shouldFactoryOptionsOverride) for (const key in factoryOptions) {
				if (factoryOptions[key] === void 0) continue;
				opts[key] = factoryOptions[key];
			}
			nuxtApp._asyncData[key.value];
			function createInitialFetch() {
				const initialFetchOptions = {
					cause: "initial",
					dedupe: opts.dedupe
				};
				const existing = nuxtApp._asyncData[key.value];
				if (!existing?._init) {
					initialFetchOptions.cachedData = opts.getCachedData(key.value, nuxtApp, { cause: "initial" });
					nuxtApp._asyncData[key.value] = buildAsyncData(nuxtApp, key.value, _handler, opts, initialFetchOptions.cachedData);
					nuxtApp._asyncData[key.value]._initialCachedData = initialFetchOptions.cachedData;
				} else if (nuxtApp._asyncDataPromises[key.value]) initialFetchOptions.cachedData = existing._initialCachedData;
				return () => nuxtApp._asyncData[key.value].execute(initialFetchOptions);
			}
			const initialFetch = createInitialFetch();
			const asyncData = nuxtApp._asyncData[key.value];
			asyncData._deps++;
			if (opts.server !== false && nuxtApp.payload.serverRendered && opts.immediate) {
				const promise = initialFetch();
				if (getCurrentInstance()) onServerPrefetch(() => promise);
				else nuxtApp.hook("app:created", async () => {
					await promise;
				});
			}
			const asyncReturn = {
				data: writableComputedRef(() => nuxtApp._asyncData[key.value]?.data),
				pending: writableComputedRef(() => nuxtApp._asyncData[key.value]?.pending),
				status: writableComputedRef(() => nuxtApp._asyncData[key.value]?.status),
				error: writableComputedRef(() => nuxtApp._asyncData[key.value]?.error),
				refresh: (...args) => {
					if (!nuxtApp._asyncData[key.value]?._init) return createInitialFetch()();
					return nuxtApp._asyncData[key.value].execute(...args);
				},
				execute: (...args) => asyncReturn.refresh(...args),
				clear: () => {
					const entry = nuxtApp._asyncData[key.value];
					if (entry?._abortController) try {
						entry._abortController.abort(new DOMException("AsyncData aborted by user.", "AbortError"));
					} finally {
						entry._abortController = void 0;
					}
					clearNuxtDataByKey(nuxtApp, key.value);
				}
			};
			const asyncDataPromise = Promise.resolve(nuxtApp._asyncDataPromises[key.value]).then(() => asyncReturn);
			Object.assign(asyncDataPromise, asyncReturn);
			Object.defineProperties(asyncDataPromise, {
				then: {
					enumerable: true,
					value: asyncDataPromise.then.bind(asyncDataPromise)
				},
				catch: {
					enumerable: true,
					value: asyncDataPromise.catch.bind(asyncDataPromise)
				},
				finally: {
					enumerable: true,
					value: asyncDataPromise.finally.bind(asyncDataPromise)
				}
			});
			return asyncDataPromise;
		}
		return useAsyncData;
	}
});
var useAsyncData = createUseAsyncData.__nuxt_factory();
createUseAsyncData.__nuxt_factory({
	lazy: true,
	_functionName: "useLazyAsyncData"
});
function writableComputedRef(getter) {
	return computed({
		get() {
			return getter()?.value;
		},
		set(value) {
			const ref = getter();
			if (ref) ref.value = value;
		}
	});
}
function _isAutoKeyNeeded(keyOrFetcher, fetcher) {
	if (typeof keyOrFetcher === "string") return false;
	if (typeof keyOrFetcher === "object" && keyOrFetcher !== null) return false;
	if (typeof keyOrFetcher === "function" && typeof fetcher === "function") return false;
	return true;
}
function clearNuxtDataByKey(nuxtApp, key) {
	delete nuxtApp.payload.data[key];
	delete nuxtApp.payload._errors[key];
	if (nuxtApp._asyncData[key]) {
		nuxtApp._asyncData[key].data.value = unref(nuxtApp._asyncData[key]._default());
		nuxtApp._asyncData[key].error.value = void 0;
		nuxtApp._asyncData[key].status.value = "idle";
		nuxtApp._asyncData[key]._initialCachedData = void 0;
	}
	delete nuxtApp._asyncDataPromises[key];
}
function pick(obj, keys) {
	const newObj = {};
	for (const key of keys) newObj[key] = obj[key];
	return newObj;
}
function buildAsyncData(nuxtApp, key, _handler, options, initialCachedData) {
	nuxtApp.payload._errors[key] ??= void 0;
	const hasCustomGetCachedData = options.getCachedData !== getDefaultCachedData;
	const handler = _handler ;
	const _ref = options.deep ? ref : shallowRef;
	const hasCachedData = initialCachedData !== void 0;
	const unsubRefreshAsyncData = nuxtApp.hook("app:data:refresh", async (keys) => {
		if (!keys || keys.includes(key)) await asyncData.execute({ cause: "refresh:hook" });
	});
	const asyncData = {
		data: _ref(hasCachedData ? initialCachedData : options.default()),
		pending: computed(() => asyncData.status.value === "pending"),
		error: toRef(nuxtApp.payload._errors, key),
		status: shallowRef("idle"),
		execute: (...args) => {
			const [_opts, newValue = void 0] = args;
			const opts = _opts && newValue === void 0 && typeof _opts === "object" ? _opts : {};
			if (nuxtApp._asyncDataPromises[key]) {
				if ((opts.dedupe ?? options.dedupe) === "defer") return nuxtApp._asyncDataPromises[key];
			}
			{
				const cachedData = "cachedData" in opts ? opts.cachedData : options.getCachedData(key, nuxtApp, { cause: opts.cause ?? "refresh:manual" });
				if (cachedData !== void 0) {
					nuxtApp.payload.data[key] = asyncData.data.value = cachedData;
					asyncData.error.value = void 0;
					asyncData.status.value = "success";
					return Promise.resolve(cachedData);
				}
			}
			if (toValue(options.enabled) === false) return Promise.resolve(asyncData.data.value);
			if (asyncData._abortController) asyncData._abortController.abort(new DOMException("AsyncData request cancelled by deduplication", "AbortError"));
			asyncData._abortController = new AbortController();
			asyncData.status.value = "pending";
			const cleanupController = new AbortController();
			const promise = new Promise((resolve, reject) => {
				try {
					const timeout = opts.timeout ?? options.timeout;
					const mergedSignal = mergeAbortSignals([asyncData._abortController?.signal, opts?.signal], cleanupController.signal, timeout);
					if (mergedSignal.aborted) {
						const reason = mergedSignal.reason;
						reject(reason instanceof Error ? reason : new DOMException(String(reason ?? "Aborted"), "AbortError"));
						return;
					}
					mergedSignal.addEventListener("abort", () => {
						const reason = mergedSignal.reason;
						reject(reason instanceof Error ? reason : new DOMException(String(reason ?? "Aborted"), "AbortError"));
					}, {
						once: true,
						signal: cleanupController.signal
					});
					return Promise.resolve(handler(nuxtApp, { signal: mergedSignal })).then(resolve, reject);
				} catch (err) {
					reject(err);
				}
			}).then(async (_result) => {
				if (nuxtApp._asyncDataPromises[key] !== promise) return;
				let result = _result;
				if (options.transform) result = await options.transform(_result);
				if (options.pick) result = pick(result, options.pick);
				nuxtApp.payload.data[key] = result;
				asyncData.data.value = result;
				asyncData.error.value = void 0;
				asyncData.status.value = "success";
			}).catch((error) => {
				if (nuxtApp._asyncDataPromises[key] !== promise) return nuxtApp._asyncDataPromises[key];
				if (asyncData._abortController?.signal.aborted) return nuxtApp._asyncDataPromises[key];
				if (typeof DOMException !== "undefined" && error instanceof DOMException && error.name === "AbortError") {
					asyncData.status.value = "idle";
					return nuxtApp._asyncDataPromises[key];
				}
				asyncData.error.value = createError$1(error);
				asyncData.data.value = unref(options.default());
				asyncData.status.value = "error";
			}).finally(() => {
				cleanupController.abort();
				if (nuxtApp._asyncDataPromises[key] === promise) delete nuxtApp._asyncDataPromises[key];
			});
			nuxtApp._asyncDataPromises[key] = promise;
			return nuxtApp._asyncDataPromises[key];
		},
		_execute: debounceTick((...args) => asyncData.execute(...args)),
		_default: options.default,
		_deps: 0,
		_init: true,
		_hash: void 0,
		_off: () => {
			unsubRefreshAsyncData();
			if (nuxtApp._asyncData[key]?._init) nuxtApp._asyncData[key]._init = false;
			if (nuxtApp._asyncDataPromises[key]) {
				asyncData._abortController?.abort(new DOMException("AsyncData request cancelled by unmount", "AbortError"));
				delete nuxtApp._asyncDataPromises[key];
				if (asyncData.status.value === "pending") asyncData.status.value = "idle";
			}
			if (!hasCustomGetCachedData) nextTick(() => {
				if (!nuxtApp._asyncData[key]?._init) {
					clearNuxtDataByKey(nuxtApp, key);
					asyncData.execute = () => Promise.resolve();
				}
			});
		}
	};
	return asyncData;
}
var getDefault = () => void 0;
var getDefaultCachedData = (key, nuxtApp, ctx) => {
	if (nuxtApp.isHydrating) return nuxtApp.payload.data[key];
	if (ctx.cause !== "refresh:manual" && ctx.cause !== "refresh:hook") return nuxtApp.static.data[key];
};
function mergeAbortSignals(signals, cleanupSignal, timeout) {
	const list = signals.filter((s) => !!s);
	if (typeof timeout === "number" && timeout >= 0) {
		const timeoutSignal = AbortSignal.timeout?.(timeout);
		if (timeoutSignal) list.push(timeoutSignal);
	}
	if (AbortSignal.any) return AbortSignal.any(list);
	const controller = new AbortController();
	for (const sig of list) if (sig.aborted) {
		const reason = sig.reason ?? new DOMException("Aborted", "AbortError");
		try {
			controller.abort(reason);
		} catch {
			controller.abort();
		}
		return controller.signal;
	}
	const onAbort = () => {
		const reason = list.find((s) => s.aborted)?.reason ?? new DOMException("Aborted", "AbortError");
		try {
			controller.abort(reason);
		} catch {
			controller.abort();
		}
	};
	for (const sig of list) sig.addEventListener?.("abort", onAbort, {
		once: true,
		signal: cleanupSignal
	});
	return controller.signal;
}
//#endregion
//#region node_modules/nuxt/dist/app/composables/ssr.js
var $fetch$1$1 = $fetch$2;
/** @since 3.0.0 */
function useRequestEvent(nuxtApp) {
	nuxtApp ||= useNuxtApp();
	return nuxtApp.ssrContext?.event;
}
/** @since 3.2.0 */
function useRequestFetch() {
	return useRequestEvent()?.$fetch || $fetch$1$1;
}
//#endregion
//#region node_modules/nuxt/dist/app/composables/fetch.js
var $fetch$1 = $fetch$2;
var MAYBE_REF_OR_GETTER_OPTION_KEYS = [
	"method",
	"baseURL",
	"query",
	"params",
	"body",
	"headers"
];
function generateOptionSegments(opts) {
	const segments = [toValue(opts.method)?.toUpperCase() || "GET", toValue(opts.baseURL)];
	for (const _obj of [opts.query || opts.params]) {
		const obj = toValue(_obj);
		if (!obj) continue;
		const unwrapped = {};
		for (const [key, value] of Object.entries(obj)) unwrapped[toValue(key)] = toValue(value);
		segments.push(unwrapped);
	}
	if (opts.body) {
		const value = toValue(opts.body);
		if (!value) segments.push(hashKey(value));
		else if (value instanceof ArrayBuffer) segments.push(hashKey(Object.fromEntries([...new Uint8Array(value).entries()].map(([k, v]) => [k, v.toString()]))));
		else if (value instanceof FormData) {
			const entries = [];
			for (const entry of value.entries()) {
				const [key, val] = entry;
				entries.push([key, val instanceof File ? `${val.name}:${val.size}:${val.lastModified}` : val]);
			}
			segments.push(hashKey(entries));
		} else if (isPlainObject$1(value)) segments.push(hashKey(reactive(value)));
		else try {
			segments.push(hashKey(value));
		} catch {
			dataDiagnostics.NUXT_E3002({ cause: value });
		}
	}
	return segments;
}
/**
* A factory function to create a custom `useFetch` composable with pre-defined default options.
* @since 4.2.0
*/
var createUseFetch = defineKeyedFunctionFactory({
	name: "createUseFetch",
	factory(options = {}) {
		function useFetch(request, arg1, arg2) {
			const [opts = {}, autoKey] = typeof arg1 === "string" ? [{}, arg1] : [arg1, arg2];
			const factoryOptions = typeof options === "function" ? options(opts) : options;
			const { server, lazy, default: defaultFn, transform, pick, watch: watchSources, immediate, getCachedData, deep, dedupe, timeout, enabled, ...fetchOptions } = {
				...typeof options === "function" ? {} : factoryOptions,
				...opts,
				...typeof options === "function" ? factoryOptions : {}
			};
			const _request = computed(() => toValue(request));
			const key = computed(() => toValue(fetchOptions.key) || "$f" + hashKey([
				autoKey,
				typeof _request.value === "string" ? _request.value : "",
				...generateOptionSegments(fetchOptions)
			]));
			if (!fetchOptions.baseURL && typeof _request.value === "string" && _request.value[0] === "/" && _request.value[1] === "/") throw dataDiagnostics.NUXT_E3001({ url: _request.value });
			const _fetchOptions = reactive({
				...fetchDefaults,
				...fetchOptions,
				cache: typeof fetchOptions.cache === "boolean" ? void 0 : fetchOptions.cache
			});
			const _asyncDataOptions = {
				server,
				lazy,
				default: defaultFn,
				transform,
				pick,
				immediate,
				getCachedData,
				deep,
				dedupe,
				timeout,
				enabled,
				watch: watchSources === false ? [] : [...watchSources || [], _fetchOptions]
			};
			if (watchSources === false) _asyncDataOptions._keyTriggersExecute = false;
			return useAsyncData(key, (_, { signal }) => {
				let _$fetch = fetchOptions.$fetch || $fetch$1;
				if (!fetchOptions.$fetch) {
					if (typeof _request.value === "string" && _request.value[0] === "/" && (!toValue(fetchOptions.baseURL) || toValue(fetchOptions.baseURL)[0] === "/")) _$fetch = useRequestFetch();
				}
				const resolvedOptions = {
					signal,
					..._fetchOptions
				};
				for (const key of MAYBE_REF_OR_GETTER_OPTION_KEYS) if (typeof resolvedOptions[key] === "function") resolvedOptions[key] = toValue(resolvedOptions[key]);
				return _$fetch(_request.value, resolvedOptions);
			}, _asyncDataOptions);
		}
		return useFetch;
	}
});
createUseFetch.__nuxt_factory();
createUseFetch.__nuxt_factory({
	lazy: true,
	_functionName: "useLazyFetch"
});
//#endregion
//#region node_modules/nuxt/dist/app/composables/layout.js
var routeRulesMatcher = virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Froute_rules_default;
function resolveLayoutName(route, name) {
	return unref(name) ?? route?.meta.layout ?? routeRulesMatcher(route?.path ?? "/").appLayout ?? "default";
}
//#endregion
//#region node_modules/nuxt/dist/app/components/nuxt-link.js
var firstNonUndefined = (...args) => args.find((arg) => arg !== void 0);
/**
* Reject URL strings that would resolve to a script-capable protocol when used as the
* `href` of an anchor element. Returns the value unchanged when safe, or `null`.
*
* The denylist is delegated to `ufo`'s `isScriptProtocol` so it stays in sync with the
* check used by `navigateTo` (currently `javascript:`, `data:`, `vbscript:`, `blob:`).
* ASCII whitespace and control characters are stripped first because browser URL
* parsers tolerate them before the scheme, and `view-source:` is peeled recursively
* because Chromium resolves it transparently to the inner URL.
*/
function sanitizeExternalHref(value) {
	let candidate = value.replace(/[\u0000-\u001F\s]+/g, "");
	while (candidate.toLowerCase().startsWith("view-source:")) candidate = candidate.slice(12);
	const colon = candidate.indexOf(":");
	if (colon > 0 && isScriptProtocol(candidate.slice(0, colon + 1))) return null;
	return value;
}
/* @__NO_SIDE_EFFECTS__ */
function defineNuxtLink(options) {
	const componentName = options.componentName || "NuxtLink";
	function isHashLinkWithoutHashMode(link) {
		return typeof link === "string" && link.startsWith("#");
	}
	function resolveTrailingSlashBehavior(to, resolve, trailingSlash) {
		const effectiveTrailingSlash = trailingSlash ?? options.trailingSlash;
		if (!to || effectiveTrailingSlash !== "append" && effectiveTrailingSlash !== "remove") return to;
		if (typeof to === "string") return applyTrailingSlashBehavior(to, effectiveTrailingSlash);
		const path = "path" in to && to.path !== void 0 ? to.path : resolve(to).path;
		return {
			...to,
			name: void 0,
			path: applyTrailingSlashBehavior(path, effectiveTrailingSlash)
		};
	}
	function useNuxtLink(props) {
		const router = useRouter();
		const config = /* @__PURE__ */ useRuntimeConfig();
		const hasTarget = computed(() => !!unref(props.target) && unref(props.target) !== "_self");
		const isAbsoluteUrl = computed(() => {
			const path = unref(props.to) || unref(props.href) || "";
			return typeof path === "string" && hasProtocol(path, { acceptRelative: true });
		});
		const builtinRouterLink = resolveComponent("RouterLink");
		const useBuiltinLink = builtinRouterLink && typeof builtinRouterLink !== "string" ? builtinRouterLink.useLink : void 0;
		const isExternal = computed(() => {
			if (unref(props.external)) return true;
			const path = unref(props.to) || unref(props.href) || "";
			if (typeof path === "object") return false;
			return path === "" || isAbsoluteUrl.value;
		});
		const to = computed(() => {
			const path = unref(props.to) || unref(props.href) || "";
			if (isExternal.value) return path;
			return resolveTrailingSlashBehavior(path, router.resolve, unref(props.trailingSlash));
		});
		const link = isExternal.value ? void 0 : useBuiltinLink?.({
			...props,
			to,
			viewTransition: unref(props.viewTransition)
		});
		const href = computed(() => {
			const effectiveTrailingSlash = unref(props.trailingSlash) ?? options.trailingSlash;
			if (!to.value || isAbsoluteUrl.value || isHashLinkWithoutHashMode(to.value)) {
				const raw = to.value;
				return typeof raw === "string" ? sanitizeExternalHref(raw) : raw;
			}
			if (isExternal.value) {
				const path = typeof to.value === "object" && "path" in to.value ? resolveRouteObject(to.value) : to.value;
				const href = typeof path === "object" ? router.resolve(path).href : path;
				const safe = typeof href === "string" ? sanitizeExternalHref(href) : href;
				return safe === null ? null : applyTrailingSlashBehavior(safe, effectiveTrailingSlash);
			}
			if (typeof to.value === "object") return router.resolve(to.value)?.href ?? null;
			return applyTrailingSlashBehavior(joinURL(config.app.baseURL, to.value), effectiveTrailingSlash);
		});
		return {
			to,
			hasTarget,
			isAbsoluteUrl,
			isExternal,
			href,
			isActive: link?.isActive ?? computed(() => to.value === router.currentRoute.value.path),
			isExactActive: link?.isExactActive ?? computed(() => to.value === router.currentRoute.value.path),
			route: link?.route ?? computed(() => router.resolve(to.value)),
			async navigate(_e) {
				if (href.value === null) return;
				await navigateTo(href.value, {
					replace: unref(props.replace),
					external: isExternal.value || hasTarget.value
				});
			}
		};
	}
	return defineComponent({
		name: componentName,
		props: {
			to: {
				type: [String, Object],
				default: void 0,
				required: false
			},
			href: {
				type: [String, Object],
				default: void 0,
				required: false
			},
			target: {
				type: String,
				default: void 0,
				required: false
			},
			rel: {
				type: String,
				default: void 0,
				required: false
			},
			noRel: {
				type: Boolean,
				default: void 0,
				required: false
			},
			prefetch: {
				type: Boolean,
				default: void 0,
				required: false
			},
			prefetchOn: {
				type: [String, Object],
				default: void 0,
				required: false
			},
			noPrefetch: {
				type: Boolean,
				default: void 0,
				required: false
			},
			activeClass: {
				type: String,
				default: void 0,
				required: false
			},
			exactActiveClass: {
				type: String,
				default: void 0,
				required: false
			},
			prefetchedClass: {
				type: String,
				default: void 0,
				required: false
			},
			replace: {
				type: Boolean,
				default: void 0,
				required: false
			},
			ariaCurrentValue: {
				type: String,
				default: void 0,
				required: false
			},
			external: {
				type: Boolean,
				default: void 0,
				required: false
			},
			custom: {
				type: Boolean,
				default: void 0,
				required: false
			},
			trailingSlash: {
				type: String,
				default: void 0,
				required: false
			}
		},
		useLink: useNuxtLink,
		setup(props, { slots }) {
			const router = useRouter();
			const { to, href, navigate, isExternal, hasTarget, isAbsoluteUrl } = useNuxtLink(props);
			const prefetched = shallowRef(false);
			const el = void 0;
			const elRef = void 0;
			function shouldPrefetch(mode) {
				return false;
			}
			async function prefetch(nuxtApp = useNuxtApp()) {}
			return () => {
				const target = props.target || null;
				const rel = firstNonUndefined(props.noRel ? "" : props.rel, options.externalRelAttribute, isAbsoluteUrl.value || hasTarget.value ? "noopener noreferrer" : "") || null;
				const getCustomSlotProps = (routerLinkSlotProps) => ({
					href: href.value,
					navigate,
					get route() {
						if (!href.value) return;
						const url = new URL(href.value, "http://localhost");
						return {
							path: url.pathname,
							fullPath: url.pathname,
							get query() {
								return parseQuery(url.search);
							},
							hash: url.hash,
							params: {},
							name: void 0,
							matched: [],
							redirectedFrom: void 0,
							meta: {},
							href: href.value
						};
					},
					rel,
					target,
					isExternal: isExternal.value || hasTarget.value,
					isActive: false,
					isExactActive: false,
					...routerLinkSlotProps,
					prefetch,
					prefetched: prefetched.value,
					shouldPrefetch
				});
				if (!isExternal.value && !hasTarget.value && !isHashLinkWithoutHashMode(to.value)) {
					const routerLinkProps = {
						ref: elRef,
						to: to.value,
						activeClass: props.activeClass || options.activeClass,
						exactActiveClass: props.exactActiveClass || options.exactActiveClass,
						replace: props.replace,
						ariaCurrentValue: props.ariaCurrentValue,
						custom: props.custom
					};
					if (!props.custom) routerLinkProps.rel = props.rel || void 0;
					return h(resolveComponent("RouterLink"), routerLinkProps, props.custom && slots.default ? { default: (slotProps) => slots.default(getCustomSlotProps(slotProps)) } : slots.default);
				}
				if (props.custom) {
					if (!slots.default) return null;
					return slots.default(getCustomSlotProps());
				}
				return h("a", {
					ref: el,
					href: href.value || null,
					rel,
					target,
					onClick: async (event) => {
						if (isExternal.value || hasTarget.value) return;
						event.preventDefault();
						try {
							const encodedHref = encodeRoutePath(href.value ?? "");
							return await (props.replace ? router.replace(encodedHref) : router.push(encodedHref));
						} finally {}
					}
				}, slots.default?.());
			};
		}
	});
}
var NuxtLink = /* @__PURE__ */ defineNuxtLink(nuxtLinkDefaults);
function applyTrailingSlashBehavior(to, trailingSlash) {
	if (trailingSlash !== "append" && trailingSlash !== "remove") return to;
	const normalizeFn = trailingSlash === "append" ? withTrailingSlash : withoutTrailingSlash;
	if (hasProtocol(to) && !to.startsWith("http")) return to;
	return normalizeFn(to, true);
}
//#endregion
//#region node_modules/@pinia/nuxt/dist/runtime/plugin.js
var plugin = defineNuxtPlugin({
	name: "pinia",
	setup(nuxtApp) {
		const pinia = createPinia();
		nuxtApp.vueApp.use(pinia);
		setActivePinia(pinia);
		if (nuxtApp.payload && nuxtApp.payload.pinia) pinia.state.value = nuxtApp.payload.pinia;
		return { provide: { pinia } };
	},
	hooks: { "app:rendered"() {
		const nuxtApp = useNuxtApp();
		nuxtApp.payload.pinia = toRaw(nuxtApp.$pinia).state.value;
		setActivePinia(void 0);
	} }
});
//#endregion
//#region virtual:nuxt:node_modules%2F.cache%2Fnuxt%2F.nuxt%2Fcomponents.plugin.mjs
var virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Fcomponents_plugin_default = defineNuxtPlugin({ name: "nuxt:global-components" });
//#endregion
//#region node_modules/vuetify/lib/iconsets/mdi.js
var aliases = {
	collapse: "mdi-chevron-up",
	complete: "mdi-check",
	cancel: "mdi-close-circle",
	close: "mdi-close",
	delete: "mdi-close-circle",
	clear: "mdi-close-circle",
	success: "mdi-check-circle",
	info: "mdi-information",
	warning: "mdi-alert-circle",
	error: "mdi-close-circle",
	prev: "mdi-chevron-left",
	next: "mdi-chevron-right",
	checkboxOn: "mdi-checkbox-marked",
	checkboxOff: "mdi-checkbox-blank-outline",
	checkboxIndeterminate: "mdi-minus-box",
	delimiter: "mdi-circle",
	sortAsc: "mdi-arrow-up",
	sortDesc: "mdi-arrow-down",
	expand: "mdi-chevron-down",
	menu: "mdi-menu",
	subgroup: "mdi-menu-down",
	dropdown: "mdi-menu-down",
	radioOn: "mdi-radiobox-marked",
	radioOff: "mdi-radiobox-blank",
	edit: "mdi-pencil",
	ratingEmpty: "mdi-star-outline",
	ratingFull: "mdi-star",
	ratingHalf: "mdi-star-half-full",
	loading: "mdi-cached",
	first: "mdi-page-first",
	last: "mdi-page-last",
	unfold: "mdi-unfold-more-horizontal",
	file: "mdi-paperclip",
	plus: "mdi-plus",
	minus: "mdi-minus",
	calendar: "mdi-calendar",
	treeviewCollapse: "mdi-menu-down",
	treeviewExpand: "mdi-menu-right",
	tableGroupCollapse: "mdi-chevron-down",
	tableGroupExpand: "mdi-chevron-right",
	eyeDropper: "mdi-eyedropper",
	upload: "mdi-cloud-upload",
	color: "mdi-palette",
	command: "mdi-apple-keyboard-command",
	ctrl: "mdi-apple-keyboard-control",
	space: "mdi-keyboard-space",
	shift: "mdi-apple-keyboard-shift",
	alt: "mdi-apple-keyboard-option",
	enter: "mdi-keyboard-return",
	arrowup: "mdi-arrow-up",
	arrowdown: "mdi-arrow-down",
	arrowleft: "mdi-arrow-left",
	arrowright: "mdi-arrow-right",
	backspace: "mdi-backspace",
	play: "mdi-play",
	pause: "mdi-pause",
	fullscreen: "mdi-fullscreen",
	fullscreenExit: "mdi-fullscreen-exit",
	volumeHigh: "mdi-volume-high",
	volumeMedium: "mdi-volume-medium",
	volumeLow: "mdi-volume-low",
	volumeOff: "mdi-volume-variant-off",
	search: "mdi-magnify"
};
var mdi = { component: (props) => h(VClassIcon, {
	...props,
	class: "mdi"
}) };
//#endregion
//#region node_modules/vuetify/lib/icons.js
function genDefaults$1() {
	return {
		svg: { component: VSvgIcon },
		class: { component: VClassIcon }
	};
}
function createIcons(options) {
	const sets = genDefaults$1();
	const defaultSet = options?.defaultSet ?? "mdi";
	if (defaultSet === "mdi" && !sets.mdi) sets.mdi = mdi;
	return mergeDeep({
		defaultSet,
		sets,
		aliases: {
			...aliases,
			vuetify: ["M8.2241 14.2009L12 21L22 3H14.4459L8.2241 14.2009Z", ["M7.26303 12.4733L7.00113 12L2 3H12.5261C12.5261 3 12.5261 3 12.5261 3L7.26303 12.4733Z", .6]],
			"vuetify-outline": "svg:M7.26 12.47 12.53 3H2L7.26 12.47ZM14.45 3 8.22 14.2 12 21 22 3H14.45ZM18.6 5 12 16.88 10.51 14.2 15.62 5ZM7.26 8.35 5.4 5H9.13L7.26 8.35Z",
			"vuetify-play": ["m6.376 13.184-4.11-7.192C1.505 4.66 2.467 3 4.003 3h8.532l-.953 1.576-.006.01-.396.677c-.429.732-.214 1.507.194 2.015.404.503 1.092.878 1.869.806a3.72 3.72 0 0 1 1.005.022c.276.053.434.143.523.237.138.146.38.635-.25 2.09-.893 1.63-1.553 1.722-1.847 1.677-.213-.033-.468-.158-.756-.406a4.95 4.95 0 0 1-.8-.927c-.39-.564-1.04-.84-1.66-.846-.625-.006-1.316.27-1.693.921l-.478.826-.911 1.506Z", ["M9.093 11.552c.046-.079.144-.15.32-.148a.53.53 0 0 1 .43.207c.285.414.636.847 1.046 1.2.405.35.914.662 1.516.754 1.334.205 2.502-.698 3.48-2.495l.014-.028.013-.03c.687-1.574.774-2.852-.005-3.675-.37-.391-.861-.586-1.333-.676a5.243 5.243 0 0 0-1.447-.044c-.173.016-.393-.073-.54-.257-.145-.18-.127-.316-.082-.392l.393-.672L14.287 3h5.71c1.536 0 2.499 1.659 1.737 2.992l-7.997 13.996c-.768 1.344-2.706 1.344-3.473 0l-3.037-5.314 1.377-2.278.004-.006.004-.007.481-.831Z", .6]]
		}
	}, options);
}
//#endregion
//#region node_modules/vuetify/lib/composables/date/adapters/vuetify.js
function weekInfo(locale) {
	const code = locale.slice(-2).toUpperCase();
	switch (true) {
		case locale === "GB-alt-variant": return {
			firstDay: 0,
			firstWeekSize: 4
		};
		case locale === "001": return {
			firstDay: 1,
			firstWeekSize: 1
		};
		case `AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE
    KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PY SA SG SV TH TT TW UM US
    VE VI WS YE ZA ZW`.includes(code): return {
			firstDay: 0,
			firstWeekSize: 1
		};
		case `AI AL AM AR AU AZ BA BM BN BY CL CM CN CR CY EC GE HR KG KZ LB LK LV
    MD ME MK MN MY NZ RO RS SI TJ TM TR UA UY UZ VN XK`.includes(code): return {
			firstDay: 1,
			firstWeekSize: 1
		};
		case `AD AN AT AX BE BG CH CZ DE DK EE ES FI FJ FO FR GB GF GP GR HU IE IS
    IT LI LT LU MC MQ NL NO PL RE RU SE SK SM VA`.includes(code): return {
			firstDay: 1,
			firstWeekSize: 4
		};
		case `AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.includes(code): return {
			firstDay: 6,
			firstWeekSize: 1
		};
		case code === "MV": return {
			firstDay: 5,
			firstWeekSize: 1
		};
		case code === "PT": return {
			firstDay: 0,
			firstWeekSize: 4
		};
		default: return null;
	}
}
function getWeekArray(date, locale, firstDayOfWeek) {
	const weeks = [];
	let currentWeek = [];
	const firstDayOfMonth = startOfMonth(date);
	const lastDayOfMonth = endOfMonth(date);
	const first = firstDayOfWeek ?? weekInfo(locale)?.firstDay ?? 0;
	const firstDayWeekIndex = (firstDayOfMonth.getDay() - first + 7) % 7;
	const lastDayWeekIndex = (lastDayOfMonth.getDay() - first + 7) % 7;
	for (let i = 0; i < firstDayWeekIndex; i++) {
		const adjacentDay = new Date(firstDayOfMonth);
		adjacentDay.setDate(adjacentDay.getDate() - (firstDayWeekIndex - i));
		currentWeek.push(adjacentDay);
	}
	for (let i = 1; i <= lastDayOfMonth.getDate(); i++) {
		const day = new Date(date.getFullYear(), date.getMonth(), i);
		currentWeek.push(day);
		if (currentWeek.length === 7) {
			weeks.push(currentWeek);
			currentWeek = [];
		}
	}
	for (let i = 1; i < 7 - lastDayWeekIndex; i++) {
		const adjacentDay = new Date(lastDayOfMonth);
		adjacentDay.setDate(adjacentDay.getDate() + i);
		currentWeek.push(adjacentDay);
	}
	if (currentWeek.length > 0) weeks.push(currentWeek);
	return weeks;
}
function startOfWeek(date, locale, firstDayOfWeek) {
	let day = (firstDayOfWeek ?? weekInfo(locale)?.firstDay ?? 0) % 7;
	if (![
		0,
		1,
		2,
		3,
		4,
		5,
		6
	].includes(day)) {
		consoleWarn("Invalid firstDayOfWeek, expected discrete number in range [0-6]");
		day = 0;
	}
	const d = new Date(date);
	while (d.getDay() !== day) d.setDate(d.getDate() - 1);
	return d;
}
function endOfWeek(date, locale) {
	const d = new Date(date);
	const lastDay = ((weekInfo(locale)?.firstDay ?? 0) + 6) % 7;
	while (d.getDay() !== lastDay) d.setDate(d.getDate() + 1);
	return d;
}
function startOfMonth(date) {
	return new Date(date.getFullYear(), date.getMonth(), 1);
}
function endOfMonth(date) {
	return new Date(date.getFullYear(), date.getMonth() + 1, 0);
}
function parseLocalDate(value) {
	const parts = value.split("-").map(Number);
	return new Date(parts[0], parts[1] - 1, parts[2]);
}
var _YYYMMDD = /^([12]\d{3}-([1-9]|0[1-9]|1[0-2])-([1-9]|0[1-9]|[12]\d|3[01]))$/;
function date(value) {
	if (value == null) return /* @__PURE__ */ new Date();
	if (value instanceof Date) return value;
	if (typeof value === "string") {
		let parsed;
		if (_YYYMMDD.test(value)) return parseLocalDate(value);
		else parsed = Date.parse(value);
		if (!isNaN(parsed)) return new Date(parsed);
	}
	return null;
}
var sundayJanuarySecond2000 = new Date(2e3, 0, 2);
function getWeekdays(locale, firstDayOfWeek, weekdayFormat) {
	const daysFromSunday = firstDayOfWeek ?? weekInfo(locale)?.firstDay ?? 0;
	return range(7).map((i) => {
		const weekday = new Date(sundayJanuarySecond2000);
		weekday.setDate(sundayJanuarySecond2000.getDate() + daysFromSunday + i);
		return new Intl.DateTimeFormat(locale, { weekday: weekdayFormat ?? "narrow" }).format(weekday);
	});
}
function format(value, formatString, locale, formats) {
	const newDate = date(value) ?? /* @__PURE__ */ new Date();
	const customFormat = formats?.[formatString];
	if (typeof customFormat === "function") return customFormat(newDate, formatString, locale);
	let options = {};
	switch (formatString) {
		case "fullDate":
			options = {
				year: "numeric",
				month: "short",
				day: "numeric"
			};
			break;
		case "fullDateWithWeekday":
			options = {
				weekday: "long",
				year: "numeric",
				month: "long",
				day: "numeric"
			};
			break;
		case "normalDate": return `${newDate.getDate()} ${new Intl.DateTimeFormat(locale, { month: "long" }).format(newDate)}`;
		case "normalDateWithWeekday":
			options = {
				weekday: "short",
				day: "numeric",
				month: "short"
			};
			break;
		case "shortDate":
			options = {
				month: "short",
				day: "numeric"
			};
			break;
		case "year":
			options = { year: "numeric" };
			break;
		case "month":
			options = { month: "long" };
			break;
		case "monthShort":
			options = { month: "short" };
			break;
		case "monthAndYear":
			options = {
				month: "long",
				year: "numeric"
			};
			break;
		case "monthAndDate":
			options = {
				month: "long",
				day: "numeric"
			};
			break;
		case "weekday":
			options = { weekday: "long" };
			break;
		case "weekdayShort":
			options = { weekday: "short" };
			break;
		case "dayOfMonth": return new Intl.NumberFormat(locale).format(newDate.getDate());
		case "hours12h":
			options = {
				hour: "numeric",
				hour12: true
			};
			break;
		case "hours24h":
			options = {
				hour: "numeric",
				hour12: false
			};
			break;
		case "minutes":
			options = { minute: "numeric" };
			break;
		case "seconds":
			options = { second: "numeric" };
			break;
		case "fullTime":
			options = {
				hour: "numeric",
				minute: "numeric"
			};
			break;
		case "fullTime12h":
			options = {
				hour: "numeric",
				minute: "numeric",
				hour12: true
			};
			break;
		case "fullTime24h":
			options = {
				hour: "numeric",
				minute: "numeric",
				hour12: false
			};
			break;
		case "fullDateTime":
			options = {
				year: "numeric",
				month: "short",
				day: "numeric",
				hour: "numeric",
				minute: "numeric"
			};
			break;
		case "fullDateTime12h":
			options = {
				year: "numeric",
				month: "short",
				day: "numeric",
				hour: "numeric",
				minute: "numeric",
				hour12: true
			};
			break;
		case "fullDateTime24h":
			options = {
				year: "numeric",
				month: "short",
				day: "numeric",
				hour: "numeric",
				minute: "numeric",
				hour12: false
			};
			break;
		case "keyboardDate":
			options = {
				year: "numeric",
				month: "2-digit",
				day: "2-digit"
			};
			break;
		case "keyboardDateTime":
			options = {
				year: "numeric",
				month: "2-digit",
				day: "2-digit",
				hour: "numeric",
				minute: "numeric"
			};
			return new Intl.DateTimeFormat(locale, options).format(newDate).replace(/, /g, " ");
		case "keyboardDateTime12h":
			options = {
				year: "numeric",
				month: "2-digit",
				day: "2-digit",
				hour: "numeric",
				minute: "numeric",
				hour12: true
			};
			return new Intl.DateTimeFormat(locale, options).format(newDate).replace(/, /g, " ");
		case "keyboardDateTime24h":
			options = {
				year: "numeric",
				month: "2-digit",
				day: "2-digit",
				hour: "numeric",
				minute: "numeric",
				hour12: false
			};
			return new Intl.DateTimeFormat(locale, options).format(newDate).replace(/, /g, " ");
		default: options = customFormat ?? {
			timeZone: "UTC",
			timeZoneName: "short"
		};
	}
	return new Intl.DateTimeFormat(locale, options).format(newDate);
}
function toISO(adapter, value) {
	const date = adapter.toJsDate(value);
	return `${date.getFullYear()}-${padStart(String(date.getMonth() + 1), 2, "0")}-${padStart(String(date.getDate()), 2, "0")}`;
}
function parseISO(value) {
	const [year, month, day] = value.split("-").map(Number);
	return new Date(year, month - 1, day);
}
function addMinutes(date, amount) {
	const d = new Date(date);
	d.setMinutes(d.getMinutes() + amount);
	return d;
}
function addHours(date, amount) {
	const d = new Date(date);
	d.setHours(d.getHours() + amount);
	return d;
}
function addDays(date, amount) {
	const d = new Date(date);
	d.setDate(d.getDate() + amount);
	return d;
}
function addWeeks(date, amount) {
	const d = new Date(date);
	d.setDate(d.getDate() + amount * 7);
	return d;
}
function addMonths(date, amount) {
	const d = new Date(date);
	d.setDate(1);
	d.setMonth(d.getMonth() + amount);
	return d;
}
function getYear(date) {
	return date.getFullYear();
}
function getMonth(date) {
	return date.getMonth();
}
function getWeek(date, locale, firstDayOfWeek, firstDayOfYear) {
	const weekInfoFromLocale = weekInfo(locale);
	const weekStart = firstDayOfWeek ?? weekInfoFromLocale?.firstDay ?? 0;
	const minWeekSize = weekInfoFromLocale?.firstWeekSize ?? 1;
	return firstDayOfYear !== void 0 ? calculateWeekWithFirstDayOfYear(date, locale, weekStart, firstDayOfYear) : calculateWeekWithMinWeekSize(date, locale, weekStart, minWeekSize);
}
function calculateWeekWithFirstDayOfYear(date, locale, weekStart, firstDayOfYear) {
	const firstDayOfYearOffset = (7 + firstDayOfYear - weekStart) % 7;
	const currentWeekStart = startOfWeek(date, locale, weekStart);
	const currentWeekEnd = addDays(currentWeekStart, 6);
	function yearStartWeekdayOffset(year) {
		return (7 + new Date(year, 0, 1).getDay() - weekStart) % 7;
	}
	let year = getYear(currentWeekStart);
	if (year < getYear(currentWeekEnd) && yearStartWeekdayOffset(year + 1) <= firstDayOfYearOffset) year++;
	const yearStart = new Date(year, 0, 1);
	const offset = yearStartWeekdayOffset(year);
	const d1w1 = offset <= firstDayOfYearOffset ? addDays(yearStart, -offset) : addDays(yearStart, 7 - offset);
	return 1 + getDiff(endOfDay(currentWeekStart), startOfDay(d1w1), "weeks");
}
function calculateWeekWithMinWeekSize(date, locale, weekStart, minWeekSize) {
	const currentWeekStart = startOfWeek(date, locale, weekStart);
	const currentWeekEnd = addDays(startOfWeek(date, locale, weekStart), 6);
	function firstWeekSize(year) {
		const yearStart = new Date(year, 0, 1);
		return 7 - getDiff(yearStart, startOfWeek(yearStart, locale, weekStart), "days");
	}
	let year = getYear(currentWeekStart);
	if (year < getYear(currentWeekEnd) && firstWeekSize(year + 1) >= minWeekSize) year++;
	const yearStart = new Date(year, 0, 1);
	const size = firstWeekSize(year);
	const d1w1 = size >= minWeekSize ? addDays(yearStart, size - 7) : addDays(yearStart, size);
	return 1 + getDiff(endOfDay(currentWeekStart), startOfDay(d1w1), "weeks");
}
function getDate(date) {
	return date.getDate();
}
function getNextMonth(date) {
	return new Date(date.getFullYear(), date.getMonth() + 1, 1);
}
function getPreviousMonth(date) {
	return new Date(date.getFullYear(), date.getMonth() - 1, 1);
}
function getHours(date) {
	return date.getHours();
}
function getMinutes(date) {
	return date.getMinutes();
}
function startOfYear(date) {
	return new Date(date.getFullYear(), 0, 1);
}
function endOfYear(date) {
	return new Date(date.getFullYear(), 11, 31);
}
function isWithinRange(date, range) {
	return isEqual(date, range[0]) || isEqual(date, range[1]) || isAfter(date, range[0]) && isBefore(date, range[1]);
}
function isValid(date) {
	const d = new Date(date);
	return d instanceof Date && !isNaN(d.getTime());
}
function isAfter(date, comparing) {
	return date.getTime() > comparing.getTime();
}
function isAfterDay(date, comparing) {
	return isAfter(startOfDay(date), startOfDay(comparing));
}
function isBefore(date, comparing) {
	return date.getTime() < comparing.getTime();
}
function isEqual(date, comparing) {
	return date.getTime() === comparing.getTime();
}
function isSameDay(date, comparing) {
	return date.getDate() === comparing.getDate() && date.getMonth() === comparing.getMonth() && date.getFullYear() === comparing.getFullYear();
}
function isSameMonth(date, comparing) {
	return date.getMonth() === comparing.getMonth() && date.getFullYear() === comparing.getFullYear();
}
function isSameYear(date, comparing) {
	return date.getFullYear() === comparing.getFullYear();
}
function getDiff(date, comparing, unit) {
	const d = new Date(date);
	const c = new Date(comparing);
	switch (unit) {
		case "years": return d.getFullYear() - c.getFullYear();
		case "quarters": return Math.floor((d.getMonth() - c.getMonth() + (d.getFullYear() - c.getFullYear()) * 12) / 4);
		case "months": return d.getMonth() - c.getMonth() + (d.getFullYear() - c.getFullYear()) * 12;
		case "weeks": return Math.floor((d.getTime() - c.getTime()) / 6048e5);
		case "days": return Math.floor((d.getTime() - c.getTime()) / 864e5);
		case "hours": return Math.floor((d.getTime() - c.getTime()) / 36e5);
		case "minutes": return Math.floor((d.getTime() - c.getTime()) / 6e4);
		case "seconds": return Math.floor((d.getTime() - c.getTime()) / 1e3);
		default: return d.getTime() - c.getTime();
	}
}
function setHours(date, count) {
	const d = new Date(date);
	d.setHours(count);
	return d;
}
function setMinutes(date, count) {
	const d = new Date(date);
	d.setMinutes(count);
	return d;
}
function setMonth(date, count) {
	const d = new Date(date);
	d.setMonth(count);
	return d;
}
function setDate(date, day) {
	const d = new Date(date);
	d.setDate(day);
	return d;
}
function setYear(date, year) {
	const d = new Date(date);
	d.setFullYear(year);
	return d;
}
function startOfDay(date) {
	return new Date(date.getFullYear(), date.getMonth(), date.getDate(), 0, 0, 0, 0);
}
function endOfDay(date) {
	return new Date(date.getFullYear(), date.getMonth(), date.getDate(), 23, 59, 59, 999);
}
var VuetifyDateAdapter = class {
	constructor(options) {
		this.locale = options.locale;
		this.formats = options.formats;
	}
	date(value) {
		return date(value);
	}
	toJsDate(date) {
		return date;
	}
	toISO(date) {
		return toISO(this, date);
	}
	parseISO(date) {
		return parseISO(date);
	}
	addMinutes(date, amount) {
		return addMinutes(date, amount);
	}
	addHours(date, amount) {
		return addHours(date, amount);
	}
	addDays(date, amount) {
		return addDays(date, amount);
	}
	addWeeks(date, amount) {
		return addWeeks(date, amount);
	}
	addMonths(date, amount) {
		return addMonths(date, amount);
	}
	getWeekArray(date, firstDayOfWeek) {
		const firstDay = firstDayOfWeek !== void 0 ? Number(firstDayOfWeek) : void 0;
		return getWeekArray(date, this.locale, firstDay);
	}
	startOfWeek(date, firstDayOfWeek) {
		const firstDay = firstDayOfWeek !== void 0 ? Number(firstDayOfWeek) : void 0;
		return startOfWeek(date, this.locale, firstDay);
	}
	endOfWeek(date) {
		return endOfWeek(date, this.locale);
	}
	startOfMonth(date) {
		return startOfMonth(date);
	}
	endOfMonth(date) {
		return endOfMonth(date);
	}
	format(date, formatString) {
		return format(date, formatString, this.locale, this.formats);
	}
	isEqual(date, comparing) {
		return isEqual(date, comparing);
	}
	isValid(date) {
		return isValid(date);
	}
	isWithinRange(date, range) {
		return isWithinRange(date, range);
	}
	isAfter(date, comparing) {
		return isAfter(date, comparing);
	}
	isAfterDay(date, comparing) {
		return isAfterDay(date, comparing);
	}
	isBefore(date, comparing) {
		return !isAfter(date, comparing) && !isEqual(date, comparing);
	}
	isSameDay(date, comparing) {
		return isSameDay(date, comparing);
	}
	isSameMonth(date, comparing) {
		return isSameMonth(date, comparing);
	}
	isSameYear(date, comparing) {
		return isSameYear(date, comparing);
	}
	setMinutes(date, count) {
		return setMinutes(date, count);
	}
	setHours(date, count) {
		return setHours(date, count);
	}
	setMonth(date, count) {
		return setMonth(date, count);
	}
	setDate(date, day) {
		return setDate(date, day);
	}
	setYear(date, year) {
		return setYear(date, year);
	}
	getDiff(date, comparing, unit) {
		return getDiff(date, comparing, unit);
	}
	getWeekdays(firstDayOfWeek, weekdayFormat) {
		const firstDay = firstDayOfWeek !== void 0 ? Number(firstDayOfWeek) : void 0;
		return getWeekdays(this.locale, firstDay, weekdayFormat);
	}
	getYear(date) {
		return getYear(date);
	}
	getMonth(date) {
		return getMonth(date);
	}
	getWeek(date, firstDayOfWeek, firstDayOfYear) {
		const firstDay = firstDayOfWeek !== void 0 ? Number(firstDayOfWeek) : void 0;
		const firstWeekStart = firstDayOfYear !== void 0 ? Number(firstDayOfYear) : void 0;
		return getWeek(date, this.locale, firstDay, firstWeekStart);
	}
	getDate(date) {
		return getDate(date);
	}
	getNextMonth(date) {
		return getNextMonth(date);
	}
	getPreviousMonth(date) {
		return getPreviousMonth(date);
	}
	getHours(date) {
		return getHours(date);
	}
	getMinutes(date) {
		return getMinutes(date);
	}
	startOfDay(date) {
		return startOfDay(date);
	}
	endOfDay(date) {
		return endOfDay(date);
	}
	startOfYear(date) {
		return startOfYear(date);
	}
	endOfYear(date) {
		return endOfYear(date);
	}
};
//#endregion
//#region node_modules/vuetify/lib/composables/date/date.js
var DateOptionsSymbol = Symbol.for("vuetify:date-options");
var DateAdapterSymbol = Symbol.for("vuetify:date-adapter");
function createDate(options, locale) {
	const _options = mergeDeep({
		adapter: VuetifyDateAdapter,
		locale: {
			af: "af-ZA",
			bg: "bg-BG",
			ca: "ca-ES",
			ckb: "",
			cs: "cs-CZ",
			de: "de-DE",
			el: "el-GR",
			en: "en-US",
			et: "et-EE",
			fa: "fa-IR",
			fi: "fi-FI",
			hr: "hr-HR",
			hu: "hu-HU",
			he: "he-IL",
			id: "id-ID",
			it: "it-IT",
			ja: "ja-JP",
			ko: "ko-KR",
			lv: "lv-LV",
			lt: "lt-LT",
			nl: "nl-NL",
			no: "no-NO",
			pl: "pl-PL",
			pt: "pt-PT",
			ro: "ro-RO",
			ru: "ru-RU",
			sk: "sk-SK",
			sl: "sl-SI",
			srCyrl: "sr-SP",
			srLatn: "sr-SP",
			sv: "sv-SE",
			th: "th-TH",
			tr: "tr-TR",
			az: "az-AZ",
			uk: "uk-UA",
			vi: "vi-VN",
			zhHans: "zh-CN",
			zhHant: "zh-TW"
		}
	}, options);
	return {
		options: _options,
		instance: createInstance(_options, locale)
	};
}
function createInstance(options, locale) {
	const instance = reactive(isFunction(options.adapter) ? new options.adapter({
		locale: options.locale[locale.current.value] ?? locale.current.value,
		formats: options.formats
	}) : options.adapter);
	watch(locale.current, (value) => {
		instance.locale = options.locale[value] ?? value ?? instance.locale;
	});
	return instance;
}
//#endregion
//#region node_modules/vuetify/lib/composables/display.js
var breakpoints$2 = [
	"sm",
	"md",
	"lg",
	"xl",
	"xxl"
];
var DisplaySymbol = Symbol.for("vuetify:display");
var defaultDisplayOptions = {
	mobileBreakpoint: "lg",
	thresholds: {
		xs: 0,
		sm: 600,
		md: 840,
		lg: 1145,
		xl: 1545,
		xxl: 2138
	}
};
var parseDisplayOptions = (options = defaultDisplayOptions) => {
	return mergeDeep(defaultDisplayOptions, options);
};
function getClientWidth(ssr) {
	return isObject(ssr) && ssr.clientWidth || 0;
}
function getClientHeight(ssr) {
	return isObject(ssr) && ssr.clientHeight || 0;
}
function getPlatform(ssr) {
	const userAgent = "ssr";
	function match(regexp) {
		return Boolean(userAgent.match(regexp));
	}
	return {
		android: match(/android/i),
		ios: match(/iphone|ipad|ipod/i),
		cordova: match(/cordova/i),
		electron: match(/electron/i),
		chrome: match(/chrome/i),
		edge: match(/edge/i),
		firefox: match(/firefox/i),
		opera: match(/opera/i),
		win: match(/win/i),
		mac: match(/mac/i),
		linux: match(/linux/i),
		touch: false,
		ssr: true
	};
}
function createDisplay(options, ssr) {
	const { thresholds, mobileBreakpoint } = parseDisplayOptions(options);
	const height = shallowRef(getClientHeight(ssr));
	const platform = shallowRef(getPlatform());
	const state = reactive({});
	const width = shallowRef(getClientWidth(ssr));
	function updateSize() {
		height.value = getClientHeight();
		width.value = getClientWidth();
	}
	function update() {
		updateSize();
		platform.value = getPlatform();
	}
	watchEffect(() => {
		const xs = width.value < thresholds.sm;
		const sm = width.value < thresholds.md && !xs;
		const md = width.value < thresholds.lg && !(sm || xs);
		const lg = width.value < thresholds.xl && !(md || sm || xs);
		const xl = width.value < thresholds.xxl && !(lg || md || sm || xs);
		const xxl = width.value >= thresholds.xxl;
		const name = xs ? "xs" : sm ? "sm" : md ? "md" : lg ? "lg" : xl ? "xl" : "xxl";
		const breakpointValue = isNumber(mobileBreakpoint) ? mobileBreakpoint : thresholds[mobileBreakpoint];
		const mobile = width.value < breakpointValue;
		state.xs = xs;
		state.sm = sm;
		state.md = md;
		state.lg = lg;
		state.xl = xl;
		state.xxl = xxl;
		state.smAndUp = !xs;
		state.mdAndUp = !(xs || sm);
		state.lgAndUp = !(xs || sm || md);
		state.xlAndUp = !(xs || sm || md || lg);
		state.smAndDown = !(md || lg || xl || xxl);
		state.mdAndDown = !(lg || xl || xxl);
		state.lgAndDown = !(xl || xxl);
		state.xlAndDown = !xxl;
		state.name = name;
		state.height = height.value;
		state.width = width.value;
		state.mobile = mobile;
		state.mobileBreakpoint = mobileBreakpoint;
		state.platform = platform.value;
		state.thresholds = thresholds;
	});
	return {
		...toRefs(state),
		update,
		ssr: !!ssr
	};
}
var makeDisplayProps = propsFactory({
	mobile: {
		type: Boolean,
		default: false
	},
	mobileBreakpoint: [Number, String]
}, "display");
function useDisplay(props = { mobile: null }, name = getCurrentInstanceName()) {
	const display = inject(DisplaySymbol);
	if (!display) throw new Error("Could not find Vuetify display injection");
	const mobile = computed(() => {
		if (props.mobile) return true;
		else if (isNumber(props.mobileBreakpoint)) return display.width.value < props.mobileBreakpoint;
		else if (props.mobileBreakpoint) return display.width.value < display.thresholds.value[props.mobileBreakpoint];
		else if (isNull(props.mobile)) return display.mobile.value;
		else return false;
	});
	const displayClasses = toRef(() => {
		if (!name) return {};
		return { [`${name}--mobile`]: mobile.value };
	});
	return {
		...display,
		displayClasses,
		mobile
	};
}
//#endregion
//#region node_modules/vuetify/lib/composables/goto.js
var GoToSymbol = Symbol.for("vuetify:goto");
function genDefaults() {
	return {
		container: void 0,
		duration: 300,
		layout: false,
		offset: 0,
		easing: "easeInOutCubic",
		patterns: easingPatterns
	};
}
function getContainer(el) {
	return getTarget(el) ?? ((void 0).scrollingElement || (void 0).body);
}
function getTarget(el) {
	return isString(el) ? (void 0).querySelector(el) : refElement(el);
}
function getOffset(target, horizontal, rtl) {
	if (isNumber(target)) return horizontal && rtl ? -target : target;
	let el = getTarget(target);
	let totalOffset = 0;
	while (el) {
		totalOffset += horizontal ? el.offsetLeft : el.offsetTop;
		el = el.offsetParent;
	}
	return totalOffset;
}
function createGoTo(options, locale) {
	return {
		rtl: locale.isRtl,
		options: mergeDeep(genDefaults(), options)
	};
}
async function scrollTo(_target, _options, horizontal, goTo) {
	const property = horizontal ? "scrollLeft" : "scrollTop";
	const options = mergeDeep(goTo?.options ?? genDefaults(), _options);
	const rtl = goTo?.rtl.value;
	const target = (isNumber(_target) ? _target : getTarget(_target)) ?? 0;
	const container = options.container === "parent" && target instanceof HTMLElement ? target.parentElement : getContainer(options.container);
	const ease = isFunction(options.easing) ? options.easing : options.patterns[options.easing];
	if (!ease) throw new TypeError(`Easing function "${options.easing}" not found.`);
	let targetLocation;
	if (isNumber(target)) targetLocation = getOffset(target, horizontal, rtl);
	else {
		targetLocation = getOffset(target, horizontal, rtl) - getOffset(container, horizontal, rtl);
		if (options.layout) {
			const layoutOffset = (void 0).getComputedStyle(target).getPropertyValue("--v-layout-top");
			if (layoutOffset) targetLocation -= parseInt(layoutOffset, 10);
		}
	}
	targetLocation += options.offset;
	targetLocation = clampTarget(container, targetLocation, !!rtl, !!horizontal);
	const startLocation = container[property] ?? 0;
	if (targetLocation === startLocation) return Promise.resolve(targetLocation);
	const startTime = performance.now();
	return new Promise((resolve) => requestAnimationFrame(function step(currentTime) {
		const progress = (currentTime - startTime) / options.duration;
		const location = Math.floor(startLocation + (targetLocation - startLocation) * ease(clamp(progress, 0, 1)));
		container[property] = location;
		if (progress >= 1 && Math.abs(location - container[property]) < 10) return resolve(targetLocation);
		else if (progress > 2) {
			consoleWarn("Scroll target is not reachable");
			return resolve(container[property]);
		}
		requestAnimationFrame(step);
	}));
}
function useGoTo(_options = {}) {
	const goToInstance = inject(GoToSymbol);
	const { isRtl } = useRtl();
	if (!goToInstance) throw new Error("[Vuetify] Could not find injected goto instance");
	const goTo = {
		...goToInstance,
		rtl: toRef(() => goToInstance.rtl.value || isRtl.value)
	};
	async function go(target, options) {
		return scrollTo(target, mergeDeep(_options, options), false, goTo);
	}
	go.horizontal = async (target, options) => {
		return scrollTo(target, mergeDeep(_options, options), true, goTo);
	};
	return go;
}
/**
* Clamp target value to achieve a smooth scroll animation
* when the value goes outside the scroll container size
*/
function clampTarget(container, value, rtl, horizontal) {
	const { scrollWidth, scrollHeight } = container;
	const [containerWidth, containerHeight] = container === (void 0).scrollingElement ? [(void 0).innerWidth, (void 0).innerHeight] : [container.offsetWidth, container.offsetHeight];
	let min;
	let max;
	if (horizontal) {
		if (rtl) {
			min = -(scrollWidth - containerWidth);
			max = 0;
		} else {
			min = 0;
			max = scrollWidth - containerWidth;
		}
	} else {
		min = 0;
		max = scrollHeight + -containerHeight;
	}
	return clamp(value, min, max);
}
//#endregion
//#region node_modules/vuetify/lib/composables/layout.js
var VuetifyLayoutKey = Symbol.for("vuetify:layout");
var VuetifyLayoutItemKey = Symbol.for("vuetify:layout-item");
var ROOT_ZINDEX = 1e3;
var makeLayoutProps = propsFactory({
	overlaps: {
		type: Array,
		default: () => []
	},
	fullHeight: Boolean
}, "layout");
var makeLayoutItemProps = propsFactory({
	name: { type: String },
	order: {
		type: [Number, String],
		default: 0
	},
	absolute: Boolean
}, "layout-item");
function useLayout() {
	const layout = inject(VuetifyLayoutKey);
	if (!layout) throw new Error("[Vuetify] Could not find injected layout");
	return {
		getLayoutItem: layout.getLayoutItem,
		mainRect: layout.mainRect,
		mainStyles: layout.mainStyles,
		layoutRect: layout.layoutRect
	};
}
function useLayoutItem(options) {
	const layout = inject(VuetifyLayoutKey);
	if (!layout) throw new Error("[Vuetify] Could not find injected layout");
	const id = options.id ?? `layout-item-${useId()}`;
	const vm = getCurrentInstance$1("useLayoutItem");
	provide(VuetifyLayoutItemKey, { id });
	const isKeptAlive = shallowRef(false);
	const { layoutItemStyles, layoutItemScrimStyles } = layout.register(vm, {
		...options,
		active: computed(() => isKeptAlive.value ? false : options.active.value),
		id
	});
	return {
		layoutItemStyles,
		layoutRect: layout.layoutRect,
		layoutItemScrimStyles
	};
}
var generateLayers = (layout, positions, layoutSizes, activeItems, sizeOf) => {
	let previousLayer = {
		top: 0,
		left: 0,
		right: 0,
		bottom: 0
	};
	const layers = [{
		id: "",
		layer: { ...previousLayer }
	}];
	for (const id of layout) {
		const position = positions.get(id);
		const amount = layoutSizes.get(id);
		const active = activeItems.get(id);
		if (!position || !amount || !active) continue;
		const layer = {
			...previousLayer,
			[position.value]: previousLayer[position.value] + (active.value ? sizeOf(amount.value, position.value) : 0)
		};
		layers.push({
			id,
			layer
		});
		previousLayer = layer;
	}
	return layers;
};
function createLayout(props) {
	const parentLayout = inject(VuetifyLayoutKey, null);
	const rootZIndex = computed(() => parentLayout ? parentLayout.rootZIndex.value - 100 : ROOT_ZINDEX);
	const registered = ref([]);
	const positions = reactive(/* @__PURE__ */ new Map());
	const layoutSizes = reactive(/* @__PURE__ */ new Map());
	const priorities = reactive(/* @__PURE__ */ new Map());
	const activeItems = reactive(/* @__PURE__ */ new Map());
	const disabledTransitions = reactive(/* @__PURE__ */ new Map());
	const { resizeRef, contentRect: layoutRect } = useResizeObserver();
	function sizeOf(value, position) {
		const span = position === "left" || position === "right" ? layoutRect.value?.width : layoutRect.value?.height;
		return resolveSize(value, span ?? 0);
	}
	const isResizing = shallowRef(false);
	let resizeTimeout = -1;
	watch(() => [layoutRect.value?.width, layoutRect.value?.height], () => {
		isResizing.value = true;
		(void 0).clearTimeout(resizeTimeout);
		resizeTimeout = (void 0).setTimeout(() => isResizing.value = false, 100);
	});
	onScopeDispose(() => (void 0).clearTimeout(resizeTimeout));
	const computedOverlaps = computed(() => {
		const map = /* @__PURE__ */ new Map();
		const overlaps = props.overlaps ?? [];
		for (const overlap of overlaps.filter((item) => item.includes(":"))) {
			const [top, bottom] = overlap.split(":");
			if (!registered.value.includes(top) || !registered.value.includes(bottom)) continue;
			const topPosition = positions.get(top);
			const bottomPosition = positions.get(bottom);
			const topAmount = layoutSizes.get(top);
			const bottomAmount = layoutSizes.get(bottom);
			if (!topPosition || !bottomPosition || !topAmount || !bottomAmount) continue;
			map.set(bottom, {
				position: topPosition.value,
				amount: sizeOf(topAmount.value, topPosition.value)
			});
			map.set(top, {
				position: bottomPosition.value,
				amount: -sizeOf(bottomAmount.value, bottomPosition.value)
			});
		}
		return map;
	});
	const layers = computed(() => {
		const uniquePriorities = [...new Set([...priorities.values()].map((p) => p.value))].sort((a, b) => a - b);
		const layout = [];
		for (const p of uniquePriorities) {
			const items = registered.value.filter((id) => priorities.get(id)?.value === p);
			layout.push(...items);
		}
		return generateLayers(layout, positions, layoutSizes, activeItems, sizeOf);
	});
	const transitionsEnabled = computed(() => {
		return !isResizing.value && !Array.from(disabledTransitions.values()).some((ref) => ref.value);
	});
	const mainRect = computed(() => {
		return layers.value[layers.value.length - 1].layer;
	});
	const mainStyles = toRef(() => {
		return {
			"--v-layout-left": convertToUnit(mainRect.value.left),
			"--v-layout-right": convertToUnit(mainRect.value.right),
			"--v-layout-top": convertToUnit(mainRect.value.top),
			"--v-layout-bottom": convertToUnit(mainRect.value.bottom),
			...transitionsEnabled.value ? void 0 : { transition: "none" }
		};
	});
	const items = computed(() => {
		return layers.value.slice(1).map(({ id }, index) => {
			const { layer } = layers.value[index];
			const size = layoutSizes.get(id);
			const position = positions.get(id);
			return {
				id,
				...layer,
				size: sizeOf(size.value, position.value),
				position: position.value
			};
		});
	});
	const getLayoutItem = (id) => {
		return items.value.find((item) => item.id === id);
	};
	const rootVm = getCurrentInstance$1("createLayout");
	const isMounted = shallowRef(false);
	provide(VuetifyLayoutKey, {
		register: (vm, { id, order, position, layoutSize, elementSize, active, disableTransitions, absolute }) => {
			priorities.set(id, order);
			positions.set(id, position);
			layoutSizes.set(id, layoutSize);
			activeItems.set(id, active);
			disableTransitions && disabledTransitions.set(id, disableTransitions);
			const instanceIndex = findChildrenWithProvide(VuetifyLayoutItemKey, rootVm?.vnode).indexOf(vm);
			if (instanceIndex > -1) registered.value.splice(instanceIndex, 0, id);
			else registered.value.push(id);
			const index = computed(() => items.value.findIndex((i) => i.id === id));
			const zIndex = computed(() => rootZIndex.value + layers.value.length * 2 - index.value * 2);
			return {
				layoutItemStyles: computed(() => {
					const isHorizontal = position.value === "left" || position.value === "right";
					const isOppositeHorizontal = position.value === "right";
					const isOppositeVertical = position.value === "bottom";
					const direction = isOppositeHorizontal || isOppositeVertical ? 1 : -1;
					const offscreen = `calc(${100 * direction}% + ${direction}px)`;
					const transformFunction = `translate${isHorizontal ? "X" : "Y"}`;
					const styles = {
						[position.value]: 0,
						zIndex: zIndex.value,
						transform: `${transformFunction}(${active.value ? "0px" : offscreen})`,
						position: absolute.value || rootZIndex.value !== ROOT_ZINDEX ? "absolute" : "fixed",
						...transitionsEnabled.value ? void 0 : { transition: "none" }
					};
					if (!isMounted.value) return styles;
					const measuredSize = isPercentage(elementSize.value) && layoutRect.value ? sizeOf(elementSize.value, position.value) : elementSize.value;
					const item = items.value[index.value];
					if (!item) consoleWarn(`[Vuetify] Could not find layout item "${id}"`);
					const overlap = computedOverlaps.value.get(id);
					if (overlap) item[overlap.position] += overlap.amount;
					return {
						...styles,
						height: isHorizontal ? `calc(100% - ${item.top}px - ${item.bottom}px)` : measuredSize ? convertToUnit(measuredSize) : void 0,
						left: isOppositeHorizontal ? void 0 : `${item.left}px`,
						right: isOppositeHorizontal ? `${item.right}px` : void 0,
						top: position.value !== "bottom" ? `${item.top}px` : void 0,
						bottom: position.value !== "top" ? `${item.bottom}px` : void 0,
						width: !isHorizontal ? `calc(100% - ${item.left}px - ${item.right}px)` : measuredSize ? convertToUnit(measuredSize) : void 0
					};
				}),
				layoutItemScrimStyles: computed(() => ({ zIndex: zIndex.value - 1 })),
				zIndex
			};
		},
		unregister: (id) => {
			priorities.delete(id);
			positions.delete(id);
			layoutSizes.delete(id);
			activeItems.delete(id);
			disabledTransitions.delete(id);
			registered.value = registered.value.filter((v) => v !== id);
		},
		mainRect,
		mainStyles,
		getLayoutItem,
		items,
		layoutRect,
		rootZIndex
	});
	return {
		layoutClasses: toRef(() => ["v-layout", { "v-layout--full-height": props.fullHeight }]),
		layoutStyles: toRef(() => ({
			zIndex: parentLayout ? rootZIndex.value : void 0,
			position: parentLayout ? "relative" : void 0,
			overflow: parentLayout ? "hidden" : void 0
		})),
		getLayoutItem,
		items,
		layoutRect,
		layoutRef: resizeRef
	};
}
//#endregion
//#region node_modules/vuetify/lib/framework.js
function createVuetify(vuetify = {}) {
	const { blueprint, ...rest } = vuetify;
	const options = mergeDeep(blueprint, rest);
	const { aliases = {}, components = {}, directives = {} } = options;
	const scope = effectScope();
	return scope.run(() => {
		const defaults = createDefaults(options.defaults);
		const display = createDisplay(options.display, options.ssr);
		const theme = createTheme(options.theme);
		const icons = createIcons(options.icons);
		const locale = createLocale(options.locale);
		const date = createDate(options.date, locale);
		const goTo = createGoTo(options.goTo, locale);
		function install(app) {
			for (const key in directives) app.directive(key, directives[key]);
			for (const key in components) app.component(key, components[key]);
			for (const key in aliases) app.component(key, defineComponent$1({
				...aliases[key],
				name: key,
				aliasName: aliases[key].name
			}));
			const appScope = effectScope();
			appScope.run(() => {
				theme.install(app);
			});
			app.onUnmount(() => appScope.stop());
			app.provide(DefaultsSymbol, defaults);
			app.provide(RootDefaultsSymbol, defaults);
			app.provide(DisplaySymbol, display);
			app.provide(ThemeSymbol, theme);
			app.provide(IconSymbol, icons);
			app.provide(LocaleSymbol, locale);
			app.provide(DateOptionsSymbol, date.options);
			app.provide(DateAdapterSymbol, date.instance);
			app.provide(GoToSymbol, goTo);
			app.mixin({ computed: { $vuetify() {
				return reactive({
					defaults: inject$1.call(this, DefaultsSymbol),
					display: inject$1.call(this, DisplaySymbol),
					theme: inject$1.call(this, ThemeSymbol),
					icons: inject$1.call(this, IconSymbol),
					locale: inject$1.call(this, LocaleSymbol),
					date: inject$1.call(this, DateAdapterSymbol)
				});
			} } });
		}
		function unmount() {
			scope.stop();
		}
		return {
			install,
			unmount,
			defaults,
			display,
			theme,
			icons,
			locale,
			date,
			goTo
		};
	});
}
createVuetify.version = "4.2.1";
function inject$1(key) {
	const vm = this.$;
	const provides = vm.parent?.provides ?? vm.vnode.appContext?.provides;
	if (provides && key in provides) return provides[key];
}
//#endregion
//#region node_modules/vuetify/lib/locale/ar.js
var ar_default = {
	badge: "شارة",
	open: "فتح",
	close: "إغلاق",
	dismiss: "تجاهل",
	confirmEdit: {
		ok: "موافق",
		cancel: "إلغاء"
	},
	dataIterator: {
		noResultsText: "لم يتم إيجاد نتائج",
		loadingText: "يتم جلب العناصر..."
	},
	dataTable: {
		itemsPerPageText: "عدد الصفوف لكل صفحة:",
		ariaLabel: {
			sortDescending: "مرتب تنازلياً.",
			sortAscending: "مرتب تصاعدياً.",
			sortNone: "غير مرتب.",
			activateNone: "نشط لإزالة الترتيب.",
			activateDescending: "نشط للترتيب تنازلياً.",
			activateAscending: "نشط للترتيب تصاعدياً.",
			selectRow: "تحديد الصف",
			selectAll: "تحديد الكل",
			selectGroup: "تحديد المجموعة"
		},
		sortBy: "رتب حسب"
	},
	dataFooter: {
		itemsPerPageText: "عدد العناصر لكل صفحة:",
		itemsPerPageAll: "الكل",
		nextPage: "الصفحة التالية",
		prevPage: "الصفحة السابقة",
		firstPage: "الصفحة الأولى",
		lastPage: "الصفحة الأخيرة",
		pageText: "{0}-{1} من {2}"
	},
	dateRangeInput: { divider: "إلى" },
	monthPicker: {
		title: "اختر الشهر",
		itemsSelected: "{0} محدد",
		header: "أدخل الشهر",
		range: { title: "أدخل الأشهر" },
		ariaLabel: {
			previousYear: "السنة السابقة",
			nextYear: "السنة التالية",
			selectYear: "اختر السنة",
			currentMonth: "الشهر الحالي، {0}"
		}
	},
	datePicker: {
		itemsSelected: "{0} محدد",
		range: {
			title: "اختر التواريخ",
			header: "أدخل التواريخ"
		},
		title: "اختر التاريخ",
		header: "أدخل التاريخ",
		input: { placeholder: "أدخل التاريخ" },
		ariaLabel: {
			previousMonth: "الشهر السابق",
			nextMonth: "الشهر التالي",
			selectYear: "اختر السنة",
			previousYear: "السنة السابقة",
			nextYear: "السنة التالية",
			selectMonth: "اختر الشهر",
			selectDate: "{0}",
			currentDate: "اليوم، {0}"
		}
	},
	noDataText: "لا توجد بيانات",
	carousel: {
		prev: "المعروض السابق",
		next: "المعروض التالي",
		ariaLabel: { delimiter: "المعروض رقم {0} من {1}" }
	},
	calendar: {
		moreEvents: "{0} أكثر",
		today: "اليوم"
	},
	heatmap: {
		less: "أقل",
		more: "أكثر"
	},
	input: {
		clear: "مسح {0}",
		prependAction: "{0} إجراء مُسبق",
		appendAction: "{0} إجراء مُلحق",
		otp: "أدخل رمز التحقق"
	},
	fileInput: {
		counter: "{0} ملفات",
		counterSize: "{0} ملفات ({1} في المجموع)"
	},
	fileUpload: {
		title: "اسحب الملفات وأفلتها هنا",
		divider: "أو",
		browse: "استعراض الملفات"
	},
	timePicker: {
		am: "صباحاً",
		pm: "مساءً",
		title: "حدد الوقت",
		hour: "ساعة",
		minute: "دقائق",
		second: "ثواني",
		notAllowed: "القيمة غير مسموح بها"
	},
	pagination: { ariaLabel: {
		root: "الإنتقال بين الصفحات",
		next: "الصفحة التالية",
		previous: "الصفحة السابقة",
		page: "{0} انتقل إلى الصفحة",
		currentPage: "{0} الصفحة الحالية رقمها",
		first: "الصفحة الأولى",
		last: "الصفحة الأخيرة"
	} },
	stepper: {
		next: "التالي",
		prev: "السابق"
	},
	rating: { ariaLabel: { item: "القييم {0} من {1}" } },
	loading: "جار التحميل...",
	infiniteScroll: {
		loadMore: "تحميل المزيد",
		empty: "لا مزيد"
	},
	rules: {
		required: "هذه الخانة مطلوبه",
		email: "يرجى إدخال بريد إلكتروني صالح",
		number: "هذه الخانة يمكن أن تحتوي على أرقام فقط",
		integer: "هذه الخانة يمكن أن تحتوي على أعداد صحيحة فقط",
		capital: "هذه الخانة يمكن أن تحتوي على أحرف كبيرة فقط",
		maxLength: "يجب أن تدخل بحد أقصى {0} حرف",
		minLength: "يجب أن تدخل بحد أدنى {0} حرف",
		strictLength: "طول الحقل المدخل غير صالح",
		exclude: "الحرف {0} غير مسموح به",
		notEmpty: "يرجى اختيار قيمة واحدة على الأقل",
		pattern: "تنسيق غير صالح"
	},
	command: { search: "اكتب أمراً أو ابحث..." },
	hotkey: {
		then: "ثم",
		ctrl: "Ctrl",
		command: "Command",
		shift: "Shift",
		alt: "Alt",
		option: "Option",
		enter: "Enter",
		escape: "Escape",
		upArrow: "السهم العلوي",
		downArrow: "السهم السفلي",
		leftArrow: "السهم الأيسر",
		rightArrow: "السهم الأيمن",
		backspace: "مسافة للخلف",
		space: "مسافة",
		plus: "زائد",
		shortcut: "اختصار لوحة المفاتيح: {0}",
		or: "أو"
	},
	video: {
		play: "تشغيل",
		pause: "إيقاف مؤقت",
		seek: "بحث",
		volume: "مستوى الصوت",
		showVolume: "إظهار التحكم في مستوى الصوت",
		mute: "كتم الصوت",
		unmute: "إلغاء كتم الصوت",
		enterFullscreen: "ملء الشاشة",
		exitFullscreen: "الخروج من وضع ملء الشاشة"
	},
	colorPicker: { ariaLabel: {
		eyedropper: "اختيار لون من الشاشة",
		hueSlider: "درجة اللون",
		alphaSlider: "الشفافية",
		redInput: "أحمر",
		greenInput: "أخضر",
		blueInput: "أزرق",
		alphaInput: "الشفافية",
		hueInput: "درجة اللون",
		saturationInput: "التشبع اللوني",
		lightnessInput: "السطوع",
		hexInput: "قيمة HEX",
		hexaInput: "قيمة HEX مع الشفافية",
		changeFormat: "تغيير تنسيق اللون"
	} }
};
var tokens_default = {
	colors: {
		"navy-950": "#050F21",
		"navy-800": "#0A152A",
		"navy-600": "#18284E",
		"gold-300": "#E3A41C",
		"gold-200": "#F3DB9F",
		"gold-100": "#F7E29D",
		"primary": "#0A152A",
		"primary-emphasis": "#051434",
		"primary-hover": "#12203F",
		"primary-soft": "#18284E",
		"on-primary": "#FFFFFF",
		"accent": "#DFAA59",
		"accent-hover": "#C9963F",
		"accent-soft": "#F5EBD8",
		"on-accent": "#0A152A",
		"background": "#F6F5F5",
		"surface": "#FFFFFF",
		"surface-soft": "#F2F3F3",
		"surface-muted": "#F0EFEE",
		"surface-cream": "#F7F0E3",
		"on-surface": "#101828",
		"border": "#E6E4E1",
		"success": "#1E9E6E",
		"warning": "#C77A1E",
		"error": "#C7362E",
		"info": "#0F6FD8"},
	typography: {
		"family": {
			"arabic": "'IBM Plex Sans Arabic', 'Tajawal', 'Segoe UI', Tahoma, sans-serif"}},
	shadow: {
		"sm": "0 1px 2px rgba(16, 24, 40, 0.06)",
		"lg": "0 12px 32px rgba(16, 24, 40, 0.12)"}};
//#endregion
//#region ../packages/design-tokens/src/index.ts
var colors = tokens_default.colors;
var typography = tokens_default.typography;
var shadow = tokens_default.shadow;
var vuetify = createVuetify({
	ssr: true,
	theme: {
		defaultTheme: "shbknyLight",
		themes: {
			shbknyLight: {
				dark: false,
				colors: {
					background: colors.background,
					surface: colors.surface,
					"surface-variant": colors["surface-soft"],
					"surface-soft": colors["surface-muted"],
					"surface-cream": colors["surface-cream"],
					primary: colors.primary,
					"primary-emphasis": colors["primary-emphasis"],
					"primary-hover": colors["primary-hover"],
					"primary-soft": colors["primary-soft"],
					"on-primary": colors["on-primary"],
					secondary: colors.accent,
					"secondary-emphasis": colors["gold-200"],
					"secondary-hover": colors["accent-hover"],
					"secondary-soft": colors["accent-soft"],
					"on-secondary": colors["on-accent"],
					accent: colors.accent,
					"accent-emphasis": colors["gold-200"],
					"accent-vivid": colors["gold-300"],
					"on-accent": colors["on-accent"],
					info: colors.info,
					success: colors.success,
					warning: colors.warning,
					error: colors.error,
					"on-surface": colors["on-surface"],
					"on-background": colors["on-surface"]
				},
				variables: {
					"font-family": typography.family.arabic,
					"border-color": colors.border,
					"border-opacity": 1,
					"card-shadow": shadow.sm,
					"elevated-shadow": shadow.lg
				}
			},
			shbknyDark: {
				dark: true,
				colors: {
					background: colors["navy-950"],
					surface: colors["navy-800"],
					"surface-variant": colors["navy-600"],
					"surface-soft": "#0F1C36",
					primary: colors.accent,
					"primary-emphasis": colors["gold-200"],
					"primary-hover": colors["accent-hover"],
					"primary-soft": "#1E2A4A",
					"on-primary": colors["on-accent"],
					secondary: colors["gold-200"],
					"secondary-emphasis": colors["on-primary"],
					"secondary-hover": colors.accent,
					"secondary-soft": colors["navy-600"],
					"on-secondary": colors["on-accent"],
					accent: colors["gold-100"],
					"accent-emphasis": colors["gold-100"],
					"on-accent": colors["on-accent"],
					info: "#8FB8E8",
					success: "#2DBF85",
					warning: "#F0C040",
					error: "#E05252",
					"on-surface": "#F4F6FA",
					"on-background": "#F4F6FA"
				},
				variables: {
					"font-family": typography.family.arabic,
					"border-color": "rgba(255,255,255,0.12)",
					"border-opacity": 1
				}
			}
		}
	},
	locale: {
		locale: "ar",
		fallback: "en",
		messages: {
			ar: ar_default,
			en: en_default
		},
		rtl: {
			ar: true,
			en: false
		}
	},
	defaults: {
		global: { rounded: "lg" },
		VBtn: {
			variant: "flat",
			rounded: "lg",
			minHeight: 44,
			style: "font-weight: 600; letter-spacing: 0; transition: all 0.22s cubic-bezier(0.25,0.46,0.45,0.94);"
		},
		VTextField: {
			variant: "outlined",
			density: "comfortable",
			color: "primary"
		},
		VSelect: {
			variant: "outlined",
			density: "comfortable",
			color: "primary"
		},
		VAutocomplete: {
			variant: "outlined",
			density: "comfortable",
			color: "primary"
		},
		VCard: {
			elevation: 0,
			border: true,
			rounded: "xl",
			style: "transition: box-shadow 0.22s ease, transform 0.22s ease;"
		},
		VChip: { rounded: "lg" },
		VAlert: {
			rounded: "lg",
			elevation: 0,
			border: "start"
		},
		VTooltip: { openDelay: 300 },
		VDialog: {
			rounded: "xl",
			scrollStrategy: "none"
		},
		VSheet: { rounded: "lg" }
	}
});
//#endregion
//#region virtual:nuxt:node_modules%2F.cache%2Fnuxt%2F.nuxt%2Fplugins.server.mjs
var virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Fplugins_server_default = [
	payloadPlugin,
	plugin$3,
	plugin$2,
	plugin$1,
	plugin,
	virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Fcomponents_plugin_default,
	defineNuxtPlugin((nuxtApp) => {
		nuxtApp.vueApp.use(vuetify);
	})
];
//#endregion
//#region virtual:nuxt:node_modules%2F.cache%2Fnuxt%2F.nuxt%2Flayouts.mjs
var virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Flayouts_default = {
	account: defineAsyncComponent(() => import('../build/account-DcVfPvYQ.mjs').then((m) => m.default || m)),
	admin: defineAsyncComponent(() => import('../build/admin-D0aWY6UG.mjs').then((m) => m.default || m)),
	default: defineAsyncComponent(() => import('../build/default-1XbszFc8.mjs').then((m) => m.default || m)),
	ltr: defineAsyncComponent(() => import('../build/ltr-CTsa0wgI.mjs').then((m) => m.default || m)),
	merchant: defineAsyncComponent(() => import('../build/merchant-Dwk_GCg-.mjs').then((m) => m.default || m)),
	rtl: defineAsyncComponent(() => import('../build/rtl-DIU-zlRr.mjs').then((m) => m.default || m)),
	store: defineAsyncComponent(() => import('../build/store-039dMFhP.mjs').then((m) => m.default || m))
};
//#endregion
//#region node_modules/nuxt/dist/app/components/nuxt-layout.js
var LayoutLoader = defineComponent({
	name: "LayoutLoader",
	inheritAttrs: false,
	props: {
		name: String,
		layoutProps: Object
	},
	setup(props, context) {
		return () => h(virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Flayouts_default[props.name], props.layoutProps, context.slots);
	}
});
var nuxt_layout_default = defineComponent({
	name: "NuxtLayout",
	inheritAttrs: false,
	props: {
		name: {
			type: [
				String,
				Boolean,
				Object
			],
			default: null
		},
		fallback: {
			type: [String, Object],
			default: null
		}
	},
	setup(props, context) {
		const nuxtApp = useNuxtApp();
		const injectedRoute = inject(PageRouteSymbol);
		const route = !injectedRoute || injectedRoute === useRoute() ? useRoute$1() : injectedRoute;
		const layout = computed(() => {
			let layout = resolveLayoutName(route, props.name);
			if (layout && !(layout in virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Flayouts_default)) {
				if (props.fallback) layout = unref(props.fallback);
			}
			return layout;
		});
		provide(LayoutSymbol, layout);
		const layoutRef = shallowRef();
		context.expose({ layoutRef });
		const done = nuxtApp.deferHydration();
		let lastLayout;
		return () => {
			const hasTransition = !!layout.value && layout.value in virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Flayouts_default && !!(route?.meta.layoutTransition ?? false);
			const transitionProps = hasTransition && _mergeTransitionProps([
				route?.meta.layoutTransition,
				false,
				{
					onBeforeLeave() {
						nuxtApp["~transitionPromise"] = new Promise((resolve) => {
							nuxtApp["~transitionFinish"] = resolve;
						});
					},
					onAfterLeave() {
						nuxtApp["~transitionFinish"]?.();
						delete nuxtApp["~transitionFinish"];
						delete nuxtApp["~transitionPromise"];
					}
				}
			]);
			const previouslyRenderedLayout = lastLayout;
			lastLayout = layout.value;
			return _wrapInTransition(transitionProps, { default: () => h(Suspense, {
				suspensible: true,
				onResolve: async () => {
					await nextTick(done);
				}
			}, { default: () => h(LayoutProvider, {
				layoutProps: mergeProps(context.attrs, route.meta.layoutProps ?? {}, { ref: layoutRef }),
				key: layout.value || void 0,
				name: layout.value,
				shouldProvide: !props.name,
				isRenderingNewLayout: (name) => {
					return name !== previouslyRenderedLayout && name === layout.value;
				},
				hasTransition
			}, context.slots) }) }).default();
		};
	}
});
var LayoutProvider = defineComponent({
	name: "NuxtLayoutProvider",
	inheritAttrs: false,
	props: {
		name: { type: [String, Boolean] },
		layoutProps: { type: Object },
		hasTransition: { type: Boolean },
		shouldProvide: { type: Boolean },
		isRenderingNewLayout: {
			type: Function,
			required: true
		}
	},
	setup(props, context) {
		const name = props.name;
		if (props.shouldProvide) provide(LayoutMetaSymbol, { isCurrent: (route) => name === false || name === resolveLayoutName(route) });
		const injectedRoute = inject(PageRouteSymbol);
		const isNotWithinNuxtPage = injectedRoute && injectedRoute === useRoute();
		const enclosingLayout = inject(LayoutMetaSymbol, null);
		if (isNotWithinNuxtPage) {
			const vueRouterRoute = useRoute$1();
			const reactiveChildRoute = {};
			for (const _key in vueRouterRoute) {
				const key = _key;
				Object.defineProperty(reactiveChildRoute, key, {
					enumerable: true,
					get: () => {
						return props.isRenderingNewLayout(props.name) && (!enclosingLayout || enclosingLayout.isCurrent(vueRouterRoute)) ? vueRouterRoute[key] : injectedRoute[key];
					}
				});
			}
			provide(PageRouteSymbol, shallowReactive(reactiveChildRoute));
		}
		return () => {
			if (!name || typeof name === "string" && !(name in virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Flayouts_default)) return context.slots.default?.();
			return h(LayoutLoader, {
				key: name,
				layoutProps: props.layoutProps,
				name
			}, context.slots);
		};
	}
});
//#endregion
//#region node_modules/nuxt/dist/app/components/route-provider.js
var defineRouteProvider = (name = "RouteProvider") => defineComponent({
	name,
	props: {
		route: {
			type: Object,
			required: true
		},
		vnode: Object,
		vnodeRef: Object,
		renderKey: String,
		trackRootNodes: Boolean,
		routeRecord: Object
	},
	setup(props) {
		const previousKey = props.renderKey;
		const previousRoute = props.route;
		const route = {};
		for (const key in props.route) Object.defineProperty(route, key, {
			get: () => previousKey === props.renderKey ? props.route[key] : previousRoute[key],
			enumerable: true
		});
		provide(PageRouteSymbol, shallowReactive(route));
		return () => {
			if (!props.vnode) return props.vnode;
			return h(props.vnode, { ref: props.vnodeRef });
		};
	}
});
var RouteProvider = defineRouteProvider();
//#endregion
//#region node_modules/nuxt/dist/pages/runtime/page.js
var page_default = defineComponent({
	name: "NuxtPage",
	inheritAttrs: false,
	props: {
		name: { type: String },
		transition: {
			type: [Boolean, Object],
			default: void 0
		},
		keepalive: {
			type: [Boolean, Object],
			default: void 0
		},
		route: { type: Object },
		pageKey: {
			type: [Function, String],
			default: null
		}
	},
	setup(props, { attrs, slots, expose }) {
		const nuxtApp = useNuxtApp();
		const pageRef = ref();
		inject(PageRouteSymbol, null);
		expose({ pageRef });
		inject(LayoutMetaSymbol, null);
		nuxtApp.deferHydration();
		return () => {
			return h(RouterView, {
				name: props.name,
				route: props.route,
				...attrs
			}, { default: markStableSlot((routeProps) => {
				return h(Suspense, { suspensible: true }, { default() {
					return h(RouteProvider, {
						vnode: slots.default ? normalizeSlot(slots.default, routeProps) : routeProps.Component,
						route: routeProps.route,
						vnodeRef: pageRef
					});
				} });
			}) });
		};
	}
});
function markStableSlot(fn) {
	const wrapped = ((routeProps) => {
		const result = fn(routeProps);
		if (Array.isArray(result)) return result;
		if (result == null || !isVNode(result)) return [createCommentVNode()];
		return [result];
	});
	wrapped._n = true;
	return wrapped;
}
function normalizeSlot(slot, data) {
	const slotContent = slot(data);
	return slotContent.length === 1 ? h(slotContent[0]) : h(Fragment, void 0, slotContent);
}
//#endregion
//#region app/composables/useDirection.ts
/**
* Single source of truth for language + direction.
* Defaults to Arabic (RTL); `setLanguage('en')` switches to LTR.
*
* The app wraps its tree in `<VLocaleProvider :locale="language" />`
* so every Vuetify widget reacts to this state via `useLocale()`.
*/
var language = ref("ar");
var dir = computed(() => language.value === "en" ? "ltr" : "rtl");
var isRtl = computed(() => dir.value === "rtl");
watch(dir, syncDocument, { immediate: true });
function syncDocument() {}
function useDirection() {
	function setLanguage(value) {
		language.value = value;
	}
	function toggleDirection() {
		language.value = isRtl.value ? "en" : "ar";
	}
	return {
		language: computed(() => language.value),
		dir,
		isRtl,
		setLanguage,
		toggleDirection
	};
}
//#endregion
//#region app/stores/loading.ts
var useLoadingStore = defineStore("loading", () => {
	const activeRequests = ref(0);
	const isLoading = computed(() => activeRequests.value > 0);
	const appReady = ref(false);
	const showOverlay = computed(() => !appReady.value || activeRequests.value > 0);
	function startRequest() {
		activeRequests.value++;
	}
	function stopRequest() {
		if (activeRequests.value > 0) activeRequests.value--;
	}
	function clearRequests() {
		activeRequests.value = 0;
	}
	function setAppReady() {
		appReady.value = true;
	}
	return {
		activeRequests,
		isLoading,
		appReady,
		showOverlay,
		startRequest,
		stopRequest,
		clearRequests,
		setAppReady
	};
});
//#endregion
//#region node_modules/vuetify/lib/components/VApp/VApp.js
var makeVAppProps = propsFactory({
	...makeComponentProps(),
	...omit(makeLayoutProps(), ["fullHeight"]),
	...makeThemeProps()
}, "VApp");
var VApp = genericComponent()({
	name: "VApp",
	props: makeVAppProps(),
	setup(props, { slots }) {
		const theme = provideTheme(props);
		const { layoutClasses, getLayoutItem, items, layoutRef } = createLayout({
			...props,
			fullHeight: true
		});
		const { rtlClasses } = useRtl();
		useRender(() => createElementVNode("div", {
			"ref": layoutRef,
			"class": normalizeClass([
				"v-application",
				theme.themeClasses.value,
				layoutClasses.value,
				rtlClasses.value,
				props.class
			]),
			"style": normalizeStyle([props.style])
		}, [createElementVNode("div", { "class": "v-application__wrap" }, [slots.default?.()])]));
		return {
			getLayoutItem,
			items,
			theme
		};
	}
});
//#endregion
//#region node_modules/vuetify/lib/components/VLocaleProvider/VLocaleProvider.js
var makeVLocaleProviderProps = propsFactory({
	locale: String,
	fallbackLocale: String,
	messages: Object,
	rtl: {
		type: Boolean,
		default: void 0
	},
	...makeComponentProps()
}, "VLocaleProvider");
var VLocaleProvider = genericComponent()({
	name: "VLocaleProvider",
	props: makeVLocaleProviderProps(),
	setup(props, { slots }) {
		const { rtlClasses } = provideLocale(props);
		useRender(() => createElementVNode("div", {
			"class": normalizeClass([
				"v-locale-provider",
				rtlClasses.value,
				props.class
			]),
			"style": normalizeStyle(props.style)
		}, [slots.default?.()]));
		return {};
	}
});
//#endregion
//#region app/app.vue?vue&type=script&setup=true&lang.ts
var app_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "app",
	__ssrInlineRender: true,
	setup(__props) {
		const { language } = useDirection();
		useLoadingStore();
		useHead$1({
			htmlAttrs: {
				lang: language,
				dir: computed(() => language.value === "en" ? "ltr" : "rtl")
			},
			meta: [
				{
					name: "og:site_name",
					content: "شبكني — SHBKNY"
				},
				{
					name: "og:locale",
					content: "ar_KW"
				},
				{
					name: "og:locale:alternate",
					content: "en"
				},
				{
					name: "twitter:card",
					content: "summary_large_image"
				}
			]
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLayout = nuxt_layout_default;
			const _component_BaseGlobalLoader = resolveComponent("BaseGlobalLoader");
			const _component_NuxtPage = page_default;
			_push(ssrRenderComponent(VApp, _attrs, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(VLocaleProvider, { locale: unref(language) }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(ssrRenderComponent(_component_NuxtLayout, null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(ssrRenderComponent(_component_BaseGlobalLoader, null, null, _parent, _scopeId));
										_push(ssrRenderComponent(_component_NuxtPage, { key: _ctx.$route.fullPath }, null, _parent, _scopeId));
									} else return [createVNode(_component_BaseGlobalLoader), (openBlock(), createBlock(_component_NuxtPage, { key: _ctx.$route.fullPath }))];
								}),
								_: 1
							}, _parent, _scopeId));
							else return [createVNode(_component_NuxtLayout, null, {
								default: withCtx(() => [createVNode(_component_BaseGlobalLoader), (openBlock(), createBlock(_component_NuxtPage, { key: _ctx.$route.fullPath }))]),
								_: 1
							})];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(VLocaleProvider, { locale: unref(language) }, {
						default: withCtx(() => [createVNode(_component_NuxtLayout, null, {
							default: withCtx(() => [createVNode(_component_BaseGlobalLoader), (openBlock(), createBlock(_component_NuxtPage, { key: _ctx.$route.fullPath }))]),
							_: 1
						})]),
						_: 1
					}, 8, ["locale"])];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/app.vue
var _sfc_setup$2 = app_vue_vue_type_script_setup_true_lang_default.setup;
app_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("app.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var app_default = app_vue_vue_type_script_setup_true_lang_default;
//#endregion
//#region node_modules/nuxt/dist/app/components/nuxt-error-page.vue
var _sfc_main$1 = {
	__name: "nuxt-error-page",
	__ssrInlineRender: true,
	props: { error: Object },
	setup(__props) {
		const _error = __props.error;
		const status = Number(_error.statusCode || 500);
		const is404 = status === 404;
		const statusText = _error.statusMessage ?? (is404 ? "Page Not Found" : "Internal Server Error");
		const description = _error.message || _error.toString();
		const stack = void 0;
		const _Error404 = defineAsyncComponent(() => import('../build/error-404-MU-Piz-I.mjs'));
		const _Error = defineAsyncComponent(() => import('../build/error-500-WSZdJful.mjs'));
		const ErrorTemplate = is404 ? _Error404 : _Error;
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(ErrorTemplate), mergeProps({
				status: unref(status),
				statusText: unref(statusText),
				statusCode: unref(status),
				statusMessage: unref(statusText),
				description: unref(description),
				stack: unref(stack)
			}, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../node_modules/nuxt/dist/app/components/nuxt-error-page.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
//#endregion
//#region virtual:nuxt:node_modules%2F.cache%2Fnuxt%2F.nuxt%2Fisland-renderer.mjs
var IslandRenderer = () => null;
//#endregion
//#region node_modules/nuxt/dist/app/components/nuxt-root.vue
var _sfc_main = {
	__name: "nuxt-root",
	__ssrInlineRender: true,
	setup(__props) {
		const nuxtApp = useNuxtApp();
		nuxtApp.deferHydration();
		nuxtApp.ssrContext.url;
		const SingleRenderer = false;
		provide(PageRouteSymbol, useRoute());
		nuxtApp.hooks.callHookWith((hooks) => hooks.map((hook) => hook()), "vue:setup", []);
		const error = useError();
		const abortRender = error.value && !nuxtApp.ssrContext.error;
		function invokeAppErrorHandler(err, target, info) {
			const errorHandler = nuxtApp.vueApp.config.errorHandler;
			if (errorHandler && !errorHandler.__nuxt_default) try {
				errorHandler(err, target, info);
			} catch (handlerError) {
				console.error("[nuxt] Error in `app.config.errorHandler`", handlerError);
			}
		}
		onErrorCaptured((err, target, info) => {
			nuxtApp.hooks.callHook("vue:error", err, target, info)?.catch((hookError) => console.error("[nuxt] Error in `vue:error` hook", hookError));
			{
				const p = nuxtApp.runWithContext(() => showError(err));
				onServerPrefetch(() => p);
				invokeAppErrorHandler(err, target, info);
				return false;
			}
		});
		const islandContext = nuxtApp.ssrContext.islandContext;
		return (_ctx, _push, _parent, _attrs) => {
			ssrRenderSuspense(_push, {
				default: () => {
					if (unref(abortRender)) _push(`<div></div>`);
					else if (unref(error)) _push(ssrRenderComponent(unref(_sfc_main$1), { error: unref(error) }, null, _parent));
					else if (unref(islandContext)) _push(ssrRenderComponent(unref(IslandRenderer), { context: unref(islandContext) }, null, _parent));
					else if (unref(SingleRenderer)) ssrRenderVNode(_push, createVNode(resolveDynamicComponent(unref(SingleRenderer)), null, null), _parent);
					else _push(ssrRenderComponent(unref(app_default), null, null, _parent));
				},
				_: 1
			});
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../node_modules/nuxt/dist/app/components/nuxt-root.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
//#endregion
//#region node_modules/nuxt/dist/app/entry.js
var entry$1 = async function createNuxtAppServer(ssrContext) {
	const vueApp = createApp(_sfc_main);
	const nuxt = createNuxtApp({
		vueApp,
		ssrContext
	});
	try {
		await applyPlugins(nuxt, virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Fplugins_server_default);
		await nuxt.hooks.callHook("app:created", vueApp);
	} catch (error) {
		await nuxt.hooks.callHook("app:error", error);
		nuxt.payload.error ||= createError$1(error);
	}
	if (ssrContext && (ssrContext["~renderResponse"] || ssrContext._renderResponse)) throw new Error("skipping render");
	return vueApp;
};
var entry_default = ((ssrContext) => entry$1(ssrContext));

const entry = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: entry_default
}, Symbol.toStringTag, { value: 'Module' }));

export { isUndefined as $, useRuntimeConfig as A, deprecate as B, keys as C, breakpoints$2 as D, useLocale as E, pickWithRest as F, getCurrentInstance$1 as G, isObject as H, IconValue as I, filterInputAttrs as J, useProxiedModel as K, omit as L, wrapInArray as M, NuxtLink as N, injectNestedDefaults as O, humanReadableFileSize as P, callEvent as Q, getActiveElement as R, useRtl as S, onlyDefinedProps as T, clamp as U, useToggleScope as V, isNullOrUndefined as W, hasEvent as X, isPrimitive as Y, Box as Z, getTargetBox as _, useRoute as a, isNull as a0, findChildrenWithProvide as a1, consoleWarn as a2, useResizeObserver as a3, PREFERS_REDUCED_MOTION as a4, isFunction as a5, isSymbol as a6, standardEasing as a7, pick$1 as a8, EventProp as a9, VuetifyLayoutKey as aA, refElement as aB, useLayout as aC, useDirection as aD, isComposingIgnoreKey as aE, useSeoMeta$1 as aF, useAsyncData as aG, appDiagnostics as aH, useNuxtApp as aI, nuxt_layout_default as aJ, ClientOnly as aK, createLayout as aL, useLayoutItem as aM, makeLayoutProps as aN, makeLayoutItemProps as aO, resolveSize as aP, entry as aQ, matchesSelector as aa, useDisplay as ab, useGoTo as ac, focusableChildren as ad, makeDisplayProps as ae, camelizeProps as af, ensureValidVNode as ag, checkPrintable as ah, defineComponent$1 as ai, getPropertyFromItem as aj, debounce as ak, findMatchRanges as al, isArray as am, focusChild as an, consoleError as ao, acceleratedEasing as ap, deceleratedEasing as aq, getNextElement as ar, templateRef as as, getElementBox as at, getOverflow as au, defer as av, CircularBuffer as aw, range as ax, keyValues as ay, noop as az, useRouter as b, useTheme as c, defineNuxtRouteMiddleware as d, useIcon as e, useRender as f, genericComponent as g, flattenFragments as h, isString as i, convertToUnit as j, makeComponentProps as k, destructComputed as l, makeThemeProps as m, navigateTo as n, getCurrentInstanceName as o, propsFactory as p, isCssColor as q, isParsableColor as r, parseColor as s, isNumber as t, useHead$1 as u, hasLightForeground as v, includes as w, provideTheme as x, isBoolean as y, provideDefaults as z };
//# sourceMappingURL=entry.mjs.map
