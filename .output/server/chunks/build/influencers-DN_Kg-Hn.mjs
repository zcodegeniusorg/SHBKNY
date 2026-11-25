import { V as VSelect } from './VSelect-u-UCs2f0.mjs';
import { a as VListItem, c as VListItemTitle, d as VListItemSubtitle } from './VList-Cl9exoxr.mjs';
import { u as useHead$1 } from '../virtual/entry.mjs';
import { a as api, m as mapFetchError } from './http-CY3k4che.mjs';
import { V as VDivider } from './VDivider-BADHi5Jd.mjs';
import { V as VIcon } from './dimensions-BH5nq_OX.mjs';
import { V as VRow, a as VCol } from './VRow-DTLvD3IJ.mjs';
import { V as VSpacer } from './VSpacer-BH1aQJW2.mjs';
import { B as BaseTextField_default } from './BaseTextField-BKcQlV4m.mjs';
import { u as useAdmin } from './useAdmin-BDXPRsQe.mjs';
import { V as VBtn } from './VBtn-Bt6xQv9L.mjs';
import { V as VAvatar } from './VAvatar-BATixjWT.mjs';
import { B as BaseButton_default } from './BaseButton-D2kebudy.mjs';
import { V as VCard, a as VCardText, b as VCardTitle, c as VCardActions } from './VCard-DcnrgeKe.mjs';
import { V as VDialog } from './VDialog-DKTNQXq5.mjs';
import { V as VAlert } from './VAlert-DfwXkw-b.mjs';
import { B as BaseAlert_default } from './BaseAlert-DTdRi7AL.mjs';
import { B as BaseEmptyState_default } from './BaseEmptyState-BMK3Vgsh.mjs';
import { B as BaseSkeleton_default } from './BaseSkeleton-Cg5lzfLJ.mjs';
import { V as VChip } from './VChip-8qkSIbgE.mjs';
import { B as BaseErrorState_default } from './BaseErrorState-JZSLSdsi.mjs';
import { f as formatNumber } from './numbers-AL1AitRH.mjs';
import { a as INFLUENCER_STATUS_LABEL, b as INFLUENCER_NICHES } from './influencers-CzrOWd_l.mjs';
import { V as VSwitch } from './VSwitch-CEuKGp8u.mjs';
import { V as VRadioGroup, a as VRadio } from './VRadioGroup-C_RVZ2r9.mjs';
import { V as VPagination } from './VPagination-C5w_2TWk.mjs';
import { V as VTable } from './VTable-DPhQMLUx.mjs';
import { A as AdminPageHeader_default } from './AdminPageHeader-CDTi0n9g.mjs';
import { V as VAutocomplete } from './VAutocomplete-Dl1nZbrx.mjs';
import { defineComponent, ref, reactive, unref, withCtx, createVNode, toDisplayString, createTextVNode, openBlock, createBlock, Fragment, renderList, createCommentVNode, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderStyle } from 'vue/server-renderer';
import './intersect-CAzPcS77.mjs';
import './forwardRefs-cpBbnYnl.mjs';
import './ripple-CvOu6p4v.mjs';
import './tag-1e3wh9iN.mjs';
import './reveal-CFjm-CMq.mjs';
import './autofocus-D_ZFaLKW.mjs';
import './density-DwNrJ-q5.mjs';
import './transitions-B-gL5Oud.mjs';
import './dialog-transition-DeHCs_RN.mjs';
import './VTextField-XB_xfb4H.mjs';
import './VMenu-nzdOoZcP.mjs';
import './VOverlay-o7S2VmWV.mjs';
import './lazy-Dn7hnJ-7.mjs';
import './VCheckboxBtn-BqrsItZG.mjs';
import './VSelectionControl-mZt_Hxyp.mjs';
import './createSimpleFunctional-0YMUCo57.mjs';
import './ssrBoot-D5Sn8-vF.mjs';
import 'nostics';
import 'nostics/formatters/ansi';
import '../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import 'vue-router';
import '../routes/renderer.mjs';
import 'unhead/server';
import 'unhead/legacy';
import 'unhead/plugins';
import 'vue-bundle-renderer/runtime';
import 'devalue';
import '@vue/shared';
import 'pinia';
import 'fnv1a-64';
import 'object-identity';
import 'unhead/utils';
import './auth-xTqoD1xO.mjs';
import './admin-access-DCHDyI_R.mjs';
import './VProgressCircular-BpY4aHkr.mjs';
import './VBadge-D78xtx_J.mjs';
import './_plugin-vue_export-helper-BOaGB7Aw.mjs';
import './VSkeletonLoader-Ck-glZch.mjs';
import './BaseCard-DVVmWzxZ.mjs';

//#region app/pages/admin/influencers.vue?vue&type=script&setup=true&lang.ts
var influencers_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "influencers",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({ title: "إدارة المشاهير — لوحة الإدارة" });
		const { can } = useAdmin();
		const canView = can("influencers.view");
		const canManage = can("influencers.manage");
		const loading = ref(false);
		const error = ref("");
		const influencers = ref([]);
		const meta = ref(null);
		const page = ref(1);
		const pendingCount = ref(0);
		const filters = ref({
			search: "",
			status: ""
		});
		const statusOptions = [
			{
				title: "الكل",
				value: ""
			},
			{
				title: "قيد المراجعة",
				value: "pending_review"
			},
			{
				title: "نشط",
				value: "active"
			},
			{
				title: "مرفوض",
				value: "rejected"
			},
			{
				title: "موقوف",
				value: "suspended"
			}
		];
		const alert = ref("");
		const alertType = ref("error");
		const reviewDialog = ref(false);
		const selected = ref(null);
		const decision = ref("active");
		const note = ref("");
		const curation = reactive({
			is_hidden: false,
			hidden_reason: "",
			is_featured: false,
			platform_rank: 0
		});
		const submitting = ref(false);
		const errorMessage = ref("");
		const addDialog = ref(false);
		const addError = ref("");
		const adding = ref(false);
		const addForm = reactive({
			username: "",
			display_name: "",
			niche: "lifestyle"
		});
		const userSearch = ref("");
		const selectedUser = ref(null);
		const userResults = ref([]);
		const searchingUsers = ref(false);
		const usersLoaded = ref(false);
		let searchTimer = null;
		function toUserOption(u) {
			return {
				id: u.id,
				name: u.name,
				email: u.email,
				has_influencer: u.has_influencer ?? false,
				label: `${u.name} (${u.email})`
			};
		}
		/**
		* كان السطر `if (!q || q.length < 2) { userResults = []; return }` —
		* أي أن فتح النافذة ثم الضغط على الحقل كانا يُفرغان القائمة، و`hide-no-data`
		* يُخفي القائمة الخالية ⇒ **الدروب داون لا تفتح أصلاً**. الآن البحث الفارغ
		* يطلب أحدث 10 (الخادم يتعامل مع `search` اختياري أصلاً)، فلا تُفتح نافذة
		* فارغة أبداً، ومن لا يجد ما يبحث عنه عنده زر `+` بجانب الحقل.
		*/
		async function searchUsers(q) {
			if (searchTimer) clearTimeout(searchTimer);
			searchTimer = setTimeout(async () => {
				searchingUsers.value = true;
				try {
					const res = await api(`/api/v1/admin/influencers/users/search?search=${encodeURIComponent((q ?? "").trim())}`);
					userResults.value = (res.data ?? []).map(toUserOption);
					usersLoaded.value = true;
				} catch {} finally {
					searchingUsers.value = false;
				}
			}, 350);
		}
		/** فتح القائمة يجلب صفحة أولى — أول ما يضغط الأدمن لا يرى قائمة بيضاء. */
		function onUsersMenu(open) {
			if (open && !usersLoaded.value && !searchingUsers.value) searchUsers("");
		}
		/** اختيار مستخدم يملأ الاسم تلقائياً؛ الأدمن يعدّل إن شاء. */
		function onUserSelected(user) {
			if (!user) return;
			if (!addForm.display_name) addForm.display_name = user.name;
			if (!addForm.username) {
				const fromEmail = user.email.split("@")[0] ?? "";
				addForm.username = fromEmail.replace(/[^a-z0-9_.]/gi, "").toLowerCase().slice(0, 40);
			}
		}
		const createUserDialog = ref(false);
		const createUserError = ref("");
		const creatingUser = ref(false);
		const newUserForm = reactive({
			name: "",
			email: "",
			password: ""
		});
		function openCreateUser() {
			createUserError.value = "";
			createUserDialog.value = true;
		}
		async function submitCreateUser() {
			if (!newUserForm.name || !newUserForm.email || !newUserForm.password) {
				createUserError.value = "جميع الحقول مطلوبة";
				return;
			}
			creatingUser.value = true;
			createUserError.value = "";
			try {
				const user = toUserOption((await api("/api/v1/admin/influencers/users", {
					method: "POST",
					body: { ...newUserForm }
				})).data);
				selectedUser.value = user;
				onUserSelected(user);
				userResults.value = [user, ...userResults.value];
				userSearch.value = user.label;
				createUserDialog.value = false;
				newUserForm.name = "";
				newUserForm.email = "";
				newUserForm.password = "";
			} catch (err) {
				createUserError.value = mapFetchError(err).message;
			} finally {
				creatingUser.value = false;
			}
		}
		const SOCIAL_PLATFORMS = [
			{
				key: "instagram",
				label: "إنستغرام",
				placeholder: "@handle"
			},
			{
				key: "tiktok",
				label: "تيك توك",
				placeholder: "@handle"
			},
			{
				key: "youtube",
				label: "يوتيوب",
				placeholder: "@handle"
			},
			{
				key: "snapchat",
				label: "سناب شات",
				placeholder: "@handle"
			},
			{
				key: "twitter",
				label: "إكس",
				placeholder: "@handle"
			}
		];
		const editDialog = ref(false);
		const editError = ref("");
		const editing = ref(null);
		const editing_ = ref(false);
		const editForm = reactive({
			username: "",
			display_name: "",
			bio: "",
			country_code: "",
			social_links: {}
		});
		function openEdit(row) {
			editError.value = "";
			editing.value = row;
			editForm.username = row.username;
			editForm.display_name = row.display_name;
			editForm.bio = row.bio ?? "";
			editForm.country_code = row.country_code ?? "";
			editForm.social_links = { ...row.social_links ?? {} };
			editDialog.value = true;
		}
		async function submitEdit() {
			const row = editing.value;
			if (!row || !canManage) return;
			if (!editForm.username || editForm.display_name.length < 2) {
				editError.value = "اسم المستخدم واسم العرض مطلوبان";
				return;
			}
			editing_.value = true;
			editError.value = "";
			try {
				const links = Object.fromEntries(Object.entries(editForm.social_links).filter(([, value]) => value?.trim()));
				await api(`/api/v1/admin/influencers/${row.public_id}`, {
					method: "PUT",
					body: {
						username: editForm.username,
						display_name: editForm.display_name,
						bio: editForm.bio.trim() || null,
						country_code: editForm.country_code.trim() || null,
						social_links: links
					}
				});
				editDialog.value = false;
				alert.value = "تم حفظ التعديلات";
				alertType.value = "success";
				load(page.value);
			} catch (err) {
				editError.value = mapFetchError(err).message;
			} finally {
				editing_.value = false;
			}
		}
		function statusColor(status) {
			switch (status) {
				case "active": return "success";
				case "pending_review": return "warning";
				case "rejected": return "error";
				case "suspended": return "grey";
				default: return "info";
			}
		}
		function nicheTitle(niche) {
			return INFLUENCER_NICHES.find((n) => n.value === niche)?.title ?? niche;
		}
		function formatNumber$1(value) {
			return formatNumber(value ?? 0);
		}
		function formatDate(dateStr) {
			if (!dateStr) return "—";
			return new Date(dateStr).toLocaleDateString("ar-SA");
		}
		async function load(p = page.value) {
			if (!canView) return;
			page.value = p;
			loading.value = true;
			error.value = "";
			try {
				const params = new URLSearchParams({
					page: String(p),
					per_page: "15"
				});
				if (filters.value.search) params.set("search", filters.value.search);
				if (filters.value.status) params.set("status", filters.value.status);
				const res = await api(`/api/v1/admin/influencers?${params.toString()}`);
				influencers.value = res.data;
				meta.value = res.meta.pagination;
			} catch (err) {
				error.value = mapFetchError(err).message;
			} finally {
				loading.value = false;
			}
		}
		/** عدّاد الطلبات المعلّقة — استعلام مستقل عن الفلاتر الجارية. */
		async function loadPendingCount() {
			if (!canView) return;
			try {
				const res = await api("/api/v1/admin/influencers?status=pending_review&per_page=1");
				pendingCount.value = res.meta?.pagination?.total ?? 0;
			} catch {}
		}
		function openAdd() {
			addForm.username = "";
			addForm.display_name = "";
			addForm.niche = "lifestyle";
			addError.value = "";
			selectedUser.value = null;
			userSearch.value = "";
			userResults.value = [];
			usersLoaded.value = false;
			addDialog.value = true;
		}
		async function submitAdd() {
			if (!canManage) return;
			if (!selectedUser.value) {
				addError.value = "يرجى اختيار مستخدم أولاً";
				return;
			}
			if (!addForm.username || !addForm.display_name) {
				addError.value = "يرجى إدخال اسم المستخدم واسم العرض";
				return;
			}
			adding.value = true;
			addError.value = "";
			try {
				await api("/api/v1/admin/influencers", {
					method: "POST",
					body: {
						user_id: selectedUser.value.id,
						...addForm
					}
				});
				addDialog.value = false;
				alert.value = "تمت إضافة المشهور بنجاح";
				alertType.value = "success";
				load(1);
			} catch (err) {
				addError.value = mapFetchError(err).message;
			} finally {
				adding.value = false;
			}
		}
		function openReview(row) {
			selected.value = row;
			decision.value = row.status === "pending_review" ? "active" : row.status;
			note.value = "";
			errorMessage.value = "";
			curation.is_hidden = row.platform_curation?.is_hidden ?? row.is_hidden;
			curation.hidden_reason = row.platform_curation?.hidden_reason ?? "";
			curation.is_featured = row.platform_curation?.is_featured ?? false;
			curation.platform_rank = row.platform_curation?.platform_rank ?? 0;
			reviewDialog.value = true;
		}
		async function submitReview() {
			if (!selected.value || !canManage) return;
			submitting.value = true;
			errorMessage.value = "";
			const existingHiddenReason = selected.value.platform_curation?.hidden_reason ?? null;
			try {
				if (selected.value.status === "pending_review") await api(`/api/v1/admin/influencers/${selected.value.public_id}/review`, {
					method: "POST",
					body: {
						decision: decision.value,
						note: note.value || null
					}
				});
				await api(`/api/v1/admin/influencers/${selected.value.public_id}`, {
					method: "PATCH",
					body: {
						is_hidden: curation.is_hidden,
						...curation.is_hidden ? { hidden_reason: curation.hidden_reason.trim() || existingHiddenReason || "سبب إداري" } : {},
						is_featured: curation.is_featured,
						platform_rank: curation.platform_rank,
						...selected.value.status !== "pending_review" && selected.value.status !== decision.value ? {
							status: decision.value,
							status_note: note.value || "تم التغيير من الإدارة"
						} : {}
					}
				});
				alertType.value = "success";
				alert.value = "تم حفظ قرارات المراجعة بنجاح.";
				reviewDialog.value = false;
				await Promise.all([load(page.value), loadPendingCount()]);
			} catch (err) {
				errorMessage.value = mapFetchError(err).message;
			} finally {
				submitting.value = false;
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_AdminPageHeader = AdminPageHeader_default;
			const _component_BaseAlert = BaseAlert_default;
			const _component_BaseTextField = BaseTextField_default;
			const _component_BaseButton = BaseButton_default;
			const _component_BaseSkeleton = BaseSkeleton_default;
			const _component_BaseErrorState = BaseErrorState_default;
			const _component_BaseEmptyState = BaseEmptyState_default;
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(_component_AdminPageHeader, {
				title: "إدارة المشاهير",
				subtitle: "مراجعة طلبات الانضمام، وإدارة ظهور ملفات المشاهير على المنصة.",
				icon: "mdi-account-star-outline",
				color: "primary"
			}, null, _parent));
			if (!unref(canView)) _push(ssrRenderComponent(_component_BaseAlert, {
				type: "warning",
				title: "وصول محدود",
				text: "صلاحياتك لا تسمح بعرض المشاهير. تواصل مع مدير النظام.",
				class: "mb-4"
			}, null, _parent));
			else {
				_push(`<!--[-->`);
				if (alert.value) _push(ssrRenderComponent(_component_BaseAlert, {
					type: alertType.value,
					title: alertType.value === "success" ? "تمت العملية" : "حدث خطأ",
					text: alert.value,
					class: "mb-4",
					dismissible: "",
					"onUpdate:modelValue": ($event) => alert.value = ""
				}, null, _parent));
				else _push(`<!---->`);
				if (pendingCount.value > 0) _push(ssrRenderComponent(VCard, {
					class: "mb-6",
					color: "warning",
					variant: "tonal"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(VCardText, { class: "d-flex align-center ga-3" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VIcon, {
										icon: "mdi-alert-circle-outline",
										size: "24"
									}, null, _parent, _scopeId));
									_push(`<span class="font-weight-medium"${_scopeId}>${ssrInterpolate(pendingCount.value)} طلب انضمام بانتظار مراجعتك </span>`);
								} else return [createVNode(VIcon, {
									icon: "mdi-alert-circle-outline",
									size: "24"
								}), createVNode("span", { class: "font-weight-medium" }, toDisplayString(pendingCount.value) + " طلب انضمام بانتظار مراجعتك ", 1)];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(VCardText, { class: "d-flex align-center ga-3" }, {
							default: withCtx(() => [createVNode(VIcon, {
								icon: "mdi-alert-circle-outline",
								size: "24"
							}), createVNode("span", { class: "font-weight-medium" }, toDisplayString(pendingCount.value) + " طلب انضمام بانتظار مراجعتك ", 1)]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				else _push(`<!---->`);
				_push(`<div class="d-flex flex-wrap gap-4 align-center mb-6">`);
				_push(ssrRenderComponent(_component_BaseTextField, {
					modelValue: filters.value.search,
					"onUpdate:modelValue": ($event) => filters.value.search = $event,
					placeholder: "بحث بالاسم أو اسم المستخدم...",
					"prepend-inner-icon": "mdi-magnify",
					"hide-details": "",
					class: "flex-grow-1",
					style: { "max-width": "400px" },
					onKeyup: ($event) => load(1)
				}, null, _parent));
				_push(ssrRenderComponent(VSelect, {
					modelValue: filters.value.status,
					"onUpdate:modelValue": [($event) => filters.value.status = $event, ($event) => load(1)],
					items: statusOptions,
					label: "تصفية بالحالة",
					"hide-details": "",
					variant: "outlined",
					style: { "max-width": "220px" }
				}, null, _parent));
				_push(ssrRenderComponent(_component_BaseButton, {
					label: "بحث",
					"prepend-icon": "mdi-magnify",
					onClick: ($event) => load(1)
				}, null, _parent));
				_push(ssrRenderComponent(VSpacer, null, null, _parent));
				if (unref(canManage)) _push(ssrRenderComponent(_component_BaseButton, {
					label: "إضافة مشهور",
					"prepend-icon": "mdi-plus",
					color: "primary",
					onClick: openAdd
				}, null, _parent));
				else _push(`<!---->`);
				_push(`</div>`);
				if (loading.value && !influencers.value.length) _push(ssrRenderComponent(_component_BaseSkeleton, {
					type: "card",
					lines: 6
				}, null, _parent));
				else if (error.value && !influencers.value.length) _push(ssrRenderComponent(_component_BaseErrorState, {
					title: "تعذّر تحميل المشاهير",
					description: error.value,
					onRetry: ($event) => load(1)
				}, null, _parent));
				else if (!influencers.value.length) _push(ssrRenderComponent(_component_BaseEmptyState, {
					icon: "mdi-account-star-outline",
					title: "لا يوجد مشاهير",
					text: "لم يتم العثور على أي مشهور يطابق معايير البحث."
				}, null, _parent));
				else {
					_push(`<div>`);
					_push(ssrRenderComponent(VTable, { class: "border rounded-lg mb-6" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<thead${_scopeId}><tr${_scopeId}><th class="text-right"${_scopeId}>المشهور</th><th class="text-right"${_scopeId}>الحالة</th><th class="text-right"${_scopeId}>المتابعون</th><th class="text-right"${_scopeId}>تاريخ الانضمام</th><th class="text-left"${_scopeId}>إجراءات</th></tr></thead><tbody${_scopeId}><!--[-->`);
								ssrRenderList(influencers.value, (row) => {
									_push(`<tr${_scopeId}><td${_scopeId}><div class="font-weight-bold"${_scopeId}>${ssrInterpolate(row.display_name)}</div><div class="text-caption text-slate-500 text-ltr text-right"${_scopeId}> @${ssrInterpolate(row.username)}</div></td><td${_scopeId}><div class="d-flex ga-2 flex-wrap"${_scopeId}>`);
									_push(ssrRenderComponent(VChip, {
										color: statusColor(row.status),
										size: "small"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(unref(INFLUENCER_STATUS_LABEL)[row.status])}`);
											else return [createTextVNode(toDisplayString(unref(INFLUENCER_STATUS_LABEL)[row.status]), 1)];
										}),
										_: 2
									}, _parent, _scopeId));
									if (row.is_hidden) _push(ssrRenderComponent(VChip, {
										color: "grey",
										size: "small",
										variant: "tonal"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(` مخفي `);
											else return [createTextVNode(" مخفي ")];
										}),
										_: 2
									}, _parent, _scopeId));
									else _push(`<!---->`);
									if (row.platform_curation?.is_featured) _push(ssrRenderComponent(VChip, {
										color: "accent",
										size: "small",
										variant: "tonal"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(` مميّز `);
											else return [createTextVNode(" مميّز ")];
										}),
										_: 2
									}, _parent, _scopeId));
									else _push(`<!---->`);
									if (row.is_unclaimed) _push(ssrRenderComponent(VChip, {
										color: "info",
										size: "small",
										variant: "tonal"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(` لم يُستلم `);
											else return [createTextVNode(" لم يُستلم ")];
										}),
										_: 2
									}, _parent, _scopeId));
									else _push(`<!---->`);
									_push(`</div></td><td${_scopeId}>${ssrInterpolate(formatNumber$1(row.followers_count))}</td><td class="text-caption text-slate-600"${_scopeId}>${ssrInterpolate(formatDate(row.joined_at))}</td><td class="text-left"${_scopeId}><div class="d-flex gap-2 justify-end"${_scopeId}>`);
									if (row.status === "pending_review") _push(ssrRenderComponent(VBtn, {
										variant: "tonal",
										size: "small",
										"prepend-icon": "mdi-eye-outline",
										onClick: ($event) => openReview(row)
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(` مراجعة `);
											else return [createTextVNode(" مراجعة ")];
										}),
										_: 2
									}, _parent, _scopeId));
									else _push(ssrRenderComponent(VBtn, {
										variant: "tonal",
										size: "small",
										"prepend-icon": "mdi-pencil-outline",
										onClick: ($event) => openReview(row)
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(` إدارة `);
											else return [createTextVNode(" إدارة ")];
										}),
										_: 2
									}, _parent, _scopeId));
									if (unref(canManage)) _push(ssrRenderComponent(VBtn, {
										icon: "",
										variant: "text",
										size: "small",
										title: "تعديل بيانات الملف",
										onClick: ($event) => openEdit(row)
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(VIcon, { size: "18" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`mdi-account-edit-outline`);
													else return [createTextVNode("mdi-account-edit-outline")];
												}),
												_: 2
											}, _parent, _scopeId));
											else return [createVNode(VIcon, { size: "18" }, {
												default: withCtx(() => [createTextVNode("mdi-account-edit-outline")]),
												_: 1
											})];
										}),
										_: 2
									}, _parent, _scopeId));
									else _push(`<!---->`);
									_push(`</div></td></tr>`);
								});
								_push(`<!--]--></tbody>`);
							} else return [createVNode("thead", null, [createVNode("tr", null, [
								createVNode("th", { class: "text-right" }, "المشهور"),
								createVNode("th", { class: "text-right" }, "الحالة"),
								createVNode("th", { class: "text-right" }, "المتابعون"),
								createVNode("th", { class: "text-right" }, "تاريخ الانضمام"),
								createVNode("th", { class: "text-left" }, "إجراءات")
							])]), createVNode("tbody", null, [(openBlock(true), createBlock(Fragment, null, renderList(influencers.value, (row) => {
								return openBlock(), createBlock("tr", { key: row.public_id }, [
									createVNode("td", null, [createVNode("div", { class: "font-weight-bold" }, toDisplayString(row.display_name), 1), createVNode("div", { class: "text-caption text-slate-500 text-ltr text-right" }, " @" + toDisplayString(row.username), 1)]),
									createVNode("td", null, [createVNode("div", { class: "d-flex ga-2 flex-wrap" }, [
										createVNode(VChip, {
											color: statusColor(row.status),
											size: "small"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(unref(INFLUENCER_STATUS_LABEL)[row.status]), 1)]),
											_: 2
										}, 1032, ["color"]),
										row.is_hidden ? (openBlock(), createBlock(VChip, {
											key: 0,
											color: "grey",
											size: "small",
											variant: "tonal"
										}, {
											default: withCtx(() => [createTextVNode(" مخفي ")]),
											_: 1
										})) : createCommentVNode("", true),
										row.platform_curation?.is_featured ? (openBlock(), createBlock(VChip, {
											key: 1,
											color: "accent",
											size: "small",
											variant: "tonal"
										}, {
											default: withCtx(() => [createTextVNode(" مميّز ")]),
											_: 1
										})) : createCommentVNode("", true),
										row.is_unclaimed ? (openBlock(), createBlock(VChip, {
											key: 2,
											color: "info",
											size: "small",
											variant: "tonal"
										}, {
											default: withCtx(() => [createTextVNode(" لم يُستلم ")]),
											_: 1
										})) : createCommentVNode("", true)
									])]),
									createVNode("td", null, toDisplayString(formatNumber$1(row.followers_count)), 1),
									createVNode("td", { class: "text-caption text-slate-600" }, toDisplayString(formatDate(row.joined_at)), 1),
									createVNode("td", { class: "text-left" }, [createVNode("div", { class: "d-flex gap-2 justify-end" }, [row.status === "pending_review" ? (openBlock(), createBlock(VBtn, {
										key: 0,
										variant: "tonal",
										size: "small",
										"prepend-icon": "mdi-eye-outline",
										onClick: ($event) => openReview(row)
									}, {
										default: withCtx(() => [createTextVNode(" مراجعة ")]),
										_: 1
									}, 8, ["onClick"])) : (openBlock(), createBlock(VBtn, {
										key: 1,
										variant: "tonal",
										size: "small",
										"prepend-icon": "mdi-pencil-outline",
										onClick: ($event) => openReview(row)
									}, {
										default: withCtx(() => [createTextVNode(" إدارة ")]),
										_: 1
									}, 8, ["onClick"])), unref(canManage) ? (openBlock(), createBlock(VBtn, {
										key: 2,
										icon: "",
										variant: "text",
										size: "small",
										title: "تعديل بيانات الملف",
										onClick: ($event) => openEdit(row)
									}, {
										default: withCtx(() => [createVNode(VIcon, { size: "18" }, {
											default: withCtx(() => [createTextVNode("mdi-account-edit-outline")]),
											_: 1
										})]),
										_: 1
									}, 8, ["onClick"])) : createCommentVNode("", true)])])
								]);
							}), 128))])];
						}),
						_: 1
					}, _parent));
					if (meta.value && meta.value.last_page > 1) _push(ssrRenderComponent(VPagination, {
						modelValue: page.value,
						"onUpdate:modelValue": [($event) => page.value = $event, load],
						length: meta.value.last_page,
						"total-visible": 7,
						"active-color": "primary"
					}, null, _parent));
					else _push(`<!---->`);
					_push(`</div>`);
				}
				_push(`<!--]-->`);
			}
			_push(ssrRenderComponent(VDialog, {
				modelValue: reviewDialog.value,
				"onUpdate:modelValue": ($event) => reviewDialog.value = $event,
				"max-width": "720px"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						if (selected.value) _push(ssrRenderComponent(VCard, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VCardTitle, { class: "pt-4 px-6 d-flex align-center ga-3" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(`<span${_scopeId}>مراجعة: ${ssrInterpolate(selected.value.display_name)}</span>`);
												_push(ssrRenderComponent(VChip, {
													color: statusColor(selected.value.status),
													size: "small"
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(`${ssrInterpolate(unref(INFLUENCER_STATUS_LABEL)[selected.value.status])}`);
														else return [createTextVNode(toDisplayString(unref(INFLUENCER_STATUS_LABEL)[selected.value.status]), 1)];
													}),
													_: 1
												}, _parent, _scopeId));
											} else return [createVNode("span", null, "مراجعة: " + toDisplayString(selected.value.display_name), 1), createVNode(VChip, {
												color: statusColor(selected.value.status),
												size: "small"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(unref(INFLUENCER_STATUS_LABEL)[selected.value.status]), 1)]),
												_: 1
											}, 8, ["color"])];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCardText, { class: "px-6" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												if (errorMessage.value) _push(ssrRenderComponent(VAlert, {
													type: "error",
													variant: "tonal",
													class: "mb-4",
													density: "comfortable"
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(`${ssrInterpolate(errorMessage.value)}`);
														else return [createTextVNode(toDisplayString(errorMessage.value), 1)];
													}),
													_: 1
												}, _parent, _scopeId));
												else _push(`<!---->`);
												_push(`<div class="mb-6 pa-4 rounded-lg" style="${ssrRenderStyle({ "background": "rgba(0,0,0,0.03)" })}"${_scopeId}><div class="text-ltr text-right text-caption mb-1"${_scopeId}> @${ssrInterpolate(selected.value.username)}</div>`);
												if (selected.value.bio) _push(`<div class="text-body-2 mb-3"${_scopeId}>${ssrInterpolate(selected.value.bio)}</div>`);
												else _push(`<!---->`);
												_push(ssrRenderComponent(VRow, { dense: "" }, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) {
															_push(ssrRenderComponent(VCol, {
																cols: "6",
																md: "3"
															}, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`<div class="text-caption text-medium-emphasis"${_scopeId}>التخصص</div><div class="text-body-2"${_scopeId}>${ssrInterpolate(nicheTitle(selected.value.niche))}</div>`);
																	else return [createVNode("div", { class: "text-caption text-medium-emphasis" }, "التخصص"), createVNode("div", { class: "text-body-2" }, toDisplayString(nicheTitle(selected.value.niche)), 1)];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(VCol, {
																cols: "6",
																md: "3"
															}, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`<div class="text-caption text-medium-emphasis"${_scopeId}>الدولة</div><div class="text-body-2 text-ltr text-right"${_scopeId}>${ssrInterpolate(selected.value.country_code ?? "—")}</div>`);
																	else return [createVNode("div", { class: "text-caption text-medium-emphasis" }, "الدولة"), createVNode("div", { class: "text-body-2 text-ltr text-right" }, toDisplayString(selected.value.country_code ?? "—"), 1)];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(VCol, {
																cols: "6",
																md: "3"
															}, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`<div class="text-caption text-medium-emphasis"${_scopeId}>المتابعون</div><div class="text-body-2"${_scopeId}>${ssrInterpolate(formatNumber$1(selected.value.followers_count))}</div>`);
																	else return [createVNode("div", { class: "text-caption text-medium-emphasis" }, "المتابعون"), createVNode("div", { class: "text-body-2" }, toDisplayString(formatNumber$1(selected.value.followers_count)), 1)];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(VCol, {
																cols: "6",
																md: "3"
															}, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`<div class="text-caption text-medium-emphasis"${_scopeId}>التفاعل</div><div class="text-body-2"${_scopeId}>${ssrInterpolate(selected.value.engagement_rate)}%</div>`);
																	else return [createVNode("div", { class: "text-caption text-medium-emphasis" }, "التفاعل"), createVNode("div", { class: "text-body-2" }, toDisplayString(selected.value.engagement_rate) + "%", 1)];
																}),
																_: 1
															}, _parent, _scopeId));
														} else return [
															createVNode(VCol, {
																cols: "6",
																md: "3"
															}, {
																default: withCtx(() => [createVNode("div", { class: "text-caption text-medium-emphasis" }, "التخصص"), createVNode("div", { class: "text-body-2" }, toDisplayString(nicheTitle(selected.value.niche)), 1)]),
																_: 1
															}),
															createVNode(VCol, {
																cols: "6",
																md: "3"
															}, {
																default: withCtx(() => [createVNode("div", { class: "text-caption text-medium-emphasis" }, "الدولة"), createVNode("div", { class: "text-body-2 text-ltr text-right" }, toDisplayString(selected.value.country_code ?? "—"), 1)]),
																_: 1
															}),
															createVNode(VCol, {
																cols: "6",
																md: "3"
															}, {
																default: withCtx(() => [createVNode("div", { class: "text-caption text-medium-emphasis" }, "المتابعون"), createVNode("div", { class: "text-body-2" }, toDisplayString(formatNumber$1(selected.value.followers_count)), 1)]),
																_: 1
															}),
															createVNode(VCol, {
																cols: "6",
																md: "3"
															}, {
																default: withCtx(() => [createVNode("div", { class: "text-caption text-medium-emphasis" }, "التفاعل"), createVNode("div", { class: "text-body-2" }, toDisplayString(selected.value.engagement_rate) + "%", 1)]),
																_: 1
															})
														];
													}),
													_: 1
												}, _parent, _scopeId));
												if (selected.value.categories?.length) {
													_push(`<div class="d-flex ga-2 flex-wrap mt-3"${_scopeId}><!--[-->`);
													ssrRenderList(selected.value.categories, (category) => {
														_push(ssrRenderComponent(VChip, {
															key: category.slug,
															size: "x-small",
															variant: "tonal"
														}, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`${ssrInterpolate(category.name)}`);
																else return [createTextVNode(toDisplayString(category.name), 1)];
															}),
															_: 2
														}, _parent, _scopeId));
													});
													_push(`<!--]--></div>`);
												} else _push(`<!---->`);
												if (selected.value.platform_curation?.hidden_reason) _push(`<div class="text-caption mt-3"${_scopeId}> سبب الإخفاء الحالي: ${ssrInterpolate(selected.value.platform_curation.hidden_reason)}</div>`);
												else _push(`<!---->`);
												_push(`</div><div class="mb-2"${_scopeId}><div class="text-subtitle-2 font-weight-bold mb-3"${_scopeId}>حالة الحساب</div>`);
												_push(ssrRenderComponent(VRadioGroup, {
													modelValue: decision.value,
													"onUpdate:modelValue": ($event) => decision.value = $event,
													inline: "",
													"hide-details": "",
													class: "mb-3"
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) {
															if (selected.value.status === "pending_review") {
																_push(`<!--[-->`);
																_push(ssrRenderComponent(VRadio, {
																	label: "اعتماد",
																	value: "active"
																}, null, _parent, _scopeId));
																_push(ssrRenderComponent(VRadio, {
																	label: "رفض",
																	value: "rejected"
																}, null, _parent, _scopeId));
																_push(`<!--]-->`);
															} else {
																_push(`<!--[-->`);
																_push(ssrRenderComponent(VRadio, {
																	label: "تنشيط (Active)",
																	value: "active"
																}, null, _parent, _scopeId));
																_push(ssrRenderComponent(VRadio, {
																	label: "إيقاف (Suspended)",
																	value: "suspended"
																}, null, _parent, _scopeId));
																_push(`<!--]-->`);
															}
														} else return [selected.value.status === "pending_review" ? (openBlock(), createBlock(Fragment, { key: 0 }, [createVNode(VRadio, {
															label: "اعتماد",
															value: "active"
														}), createVNode(VRadio, {
															label: "رفض",
															value: "rejected"
														})], 64)) : (openBlock(), createBlock(Fragment, { key: 1 }, [createVNode(VRadio, {
															label: "تنشيط (Active)",
															value: "active"
														}), createVNode(VRadio, {
															label: "إيقاف (Suspended)",
															value: "suspended"
														})], 64))];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(_component_BaseTextField, {
													modelValue: note.value,
													"onUpdate:modelValue": ($event) => note.value = $event,
													label: decision.value === "rejected" || decision.value === "suspended" ? "السبب (مطلوب)" : "ملاحظة (اختياري)",
													required: decision.value === "rejected" || decision.value === "suspended",
													type: "text",
													multiline: "",
													rows: "2"
												}, null, _parent, _scopeId));
												_push(`</div>`);
												_push(ssrRenderComponent(VDivider, { class: "my-5" }, null, _parent, _scopeId));
												_push(`<div class="text-subtitle-2 font-weight-bold mb-3"${_scopeId}>إدارة الظهور</div>`);
												_push(ssrRenderComponent(VSwitch, {
													modelValue: curation.is_hidden,
													"onUpdate:modelValue": ($event) => curation.is_hidden = $event,
													color: "error",
													label: "إخفاء الملف من المنصة",
													"hide-details": "",
													density: "comfortable",
													class: "mb-3"
												}, null, _parent, _scopeId));
												if (curation.is_hidden) _push(ssrRenderComponent(_component_BaseTextField, {
													modelValue: curation.hidden_reason,
													"onUpdate:modelValue": ($event) => curation.hidden_reason = $event,
													label: "سبب الإخفاء (مطلوب)",
													type: "text",
													class: "mb-3"
												}, null, _parent, _scopeId));
												else _push(`<!---->`);
												_push(ssrRenderComponent(VSwitch, {
													modelValue: curation.is_featured,
													"onUpdate:modelValue": ($event) => curation.is_featured = $event,
													color: "accent",
													label: "تمييز الملف",
													"hide-details": "",
													density: "comfortable",
													class: "mb-3"
												}, null, _parent, _scopeId));
												_push(ssrRenderComponent(_component_BaseTextField, {
													modelValue: curation.platform_rank,
													"onUpdate:modelValue": ($event) => curation.platform_rank = $event,
													modelModifiers: { number: true },
													label: "ترتيب يدوي في المنصة",
													type: "number",
													hint: "0 = الترتيب الافتراضي حسب المتابعين",
													"persistent-hint": ""
												}, null, _parent, _scopeId));
											} else return [
												errorMessage.value ? (openBlock(), createBlock(VAlert, {
													key: 0,
													type: "error",
													variant: "tonal",
													class: "mb-4",
													density: "comfortable"
												}, {
													default: withCtx(() => [createTextVNode(toDisplayString(errorMessage.value), 1)]),
													_: 1
												})) : createCommentVNode("", true),
												createVNode("div", {
													class: "mb-6 pa-4 rounded-lg",
													style: { "background": "rgba(0,0,0,0.03)" }
												}, [
													createVNode("div", { class: "text-ltr text-right text-caption mb-1" }, " @" + toDisplayString(selected.value.username), 1),
													selected.value.bio ? (openBlock(), createBlock("div", {
														key: 0,
														class: "text-body-2 mb-3"
													}, toDisplayString(selected.value.bio), 1)) : createCommentVNode("", true),
													createVNode(VRow, { dense: "" }, {
														default: withCtx(() => [
															createVNode(VCol, {
																cols: "6",
																md: "3"
															}, {
																default: withCtx(() => [createVNode("div", { class: "text-caption text-medium-emphasis" }, "التخصص"), createVNode("div", { class: "text-body-2" }, toDisplayString(nicheTitle(selected.value.niche)), 1)]),
																_: 1
															}),
															createVNode(VCol, {
																cols: "6",
																md: "3"
															}, {
																default: withCtx(() => [createVNode("div", { class: "text-caption text-medium-emphasis" }, "الدولة"), createVNode("div", { class: "text-body-2 text-ltr text-right" }, toDisplayString(selected.value.country_code ?? "—"), 1)]),
																_: 1
															}),
															createVNode(VCol, {
																cols: "6",
																md: "3"
															}, {
																default: withCtx(() => [createVNode("div", { class: "text-caption text-medium-emphasis" }, "المتابعون"), createVNode("div", { class: "text-body-2" }, toDisplayString(formatNumber$1(selected.value.followers_count)), 1)]),
																_: 1
															}),
															createVNode(VCol, {
																cols: "6",
																md: "3"
															}, {
																default: withCtx(() => [createVNode("div", { class: "text-caption text-medium-emphasis" }, "التفاعل"), createVNode("div", { class: "text-body-2" }, toDisplayString(selected.value.engagement_rate) + "%", 1)]),
																_: 1
															})
														]),
														_: 1
													}),
													selected.value.categories?.length ? (openBlock(), createBlock("div", {
														key: 1,
														class: "d-flex ga-2 flex-wrap mt-3"
													}, [(openBlock(true), createBlock(Fragment, null, renderList(selected.value.categories, (category) => {
														return openBlock(), createBlock(VChip, {
															key: category.slug,
															size: "x-small",
															variant: "tonal"
														}, {
															default: withCtx(() => [createTextVNode(toDisplayString(category.name), 1)]),
															_: 2
														}, 1024);
													}), 128))])) : createCommentVNode("", true),
													selected.value.platform_curation?.hidden_reason ? (openBlock(), createBlock("div", {
														key: 2,
														class: "text-caption mt-3"
													}, " سبب الإخفاء الحالي: " + toDisplayString(selected.value.platform_curation.hidden_reason), 1)) : createCommentVNode("", true)
												]),
												createVNode("div", { class: "mb-2" }, [
													createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-3" }, "حالة الحساب"),
													createVNode(VRadioGroup, {
														modelValue: decision.value,
														"onUpdate:modelValue": ($event) => decision.value = $event,
														inline: "",
														"hide-details": "",
														class: "mb-3"
													}, {
														default: withCtx(() => [selected.value.status === "pending_review" ? (openBlock(), createBlock(Fragment, { key: 0 }, [createVNode(VRadio, {
															label: "اعتماد",
															value: "active"
														}), createVNode(VRadio, {
															label: "رفض",
															value: "rejected"
														})], 64)) : (openBlock(), createBlock(Fragment, { key: 1 }, [createVNode(VRadio, {
															label: "تنشيط (Active)",
															value: "active"
														}), createVNode(VRadio, {
															label: "إيقاف (Suspended)",
															value: "suspended"
														})], 64))]),
														_: 1
													}, 8, ["modelValue", "onUpdate:modelValue"]),
													createVNode(_component_BaseTextField, {
														modelValue: note.value,
														"onUpdate:modelValue": ($event) => note.value = $event,
														label: decision.value === "rejected" || decision.value === "suspended" ? "السبب (مطلوب)" : "ملاحظة (اختياري)",
														required: decision.value === "rejected" || decision.value === "suspended",
														type: "text",
														multiline: "",
														rows: "2"
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"label",
														"required"
													])
												]),
												createVNode(VDivider, { class: "my-5" }),
												createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-3" }, "إدارة الظهور"),
												createVNode(VSwitch, {
													modelValue: curation.is_hidden,
													"onUpdate:modelValue": ($event) => curation.is_hidden = $event,
													color: "error",
													label: "إخفاء الملف من المنصة",
													"hide-details": "",
													density: "comfortable",
													class: "mb-3"
												}, null, 8, ["modelValue", "onUpdate:modelValue"]),
												curation.is_hidden ? (openBlock(), createBlock(_component_BaseTextField, {
													key: 1,
													modelValue: curation.hidden_reason,
													"onUpdate:modelValue": ($event) => curation.hidden_reason = $event,
													label: "سبب الإخفاء (مطلوب)",
													type: "text",
													class: "mb-3"
												}, null, 8, ["modelValue", "onUpdate:modelValue"])) : createCommentVNode("", true),
												createVNode(VSwitch, {
													modelValue: curation.is_featured,
													"onUpdate:modelValue": ($event) => curation.is_featured = $event,
													color: "accent",
													label: "تمييز الملف",
													"hide-details": "",
													density: "comfortable",
													class: "mb-3"
												}, null, 8, ["modelValue", "onUpdate:modelValue"]),
												createVNode(_component_BaseTextField, {
													modelValue: curation.platform_rank,
													"onUpdate:modelValue": ($event) => curation.platform_rank = $event,
													modelModifiers: { number: true },
													label: "ترتيب يدوي في المنصة",
													type: "number",
													hint: "0 = الترتيب الافتراضي حسب المتابعين",
													"persistent-hint": ""
												}, null, 8, ["modelValue", "onUpdate:modelValue"])
											];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCardActions, { class: "px-6 pb-4" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(VSpacer, null, null, _parent, _scopeId));
												_push(ssrRenderComponent(VBtn, {
													variant: "text",
													onClick: ($event) => reviewDialog.value = false
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(`إلغاء`);
														else return [createTextVNode("إلغاء")];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(VBtn, {
													color: "primary",
													loading: submitting.value,
													onClick: submitReview
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(` حفظ `);
														else return [createTextVNode(" حفظ ")];
													}),
													_: 1
												}, _parent, _scopeId));
											} else return [
												createVNode(VSpacer),
												createVNode(VBtn, {
													variant: "text",
													onClick: ($event) => reviewDialog.value = false
												}, {
													default: withCtx(() => [createTextVNode("إلغاء")]),
													_: 1
												}, 8, ["onClick"]),
												createVNode(VBtn, {
													color: "primary",
													loading: submitting.value,
													onClick: submitReview
												}, {
													default: withCtx(() => [createTextVNode(" حفظ ")]),
													_: 1
												}, 8, ["loading"])
											];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [
									createVNode(VCardTitle, { class: "pt-4 px-6 d-flex align-center ga-3" }, {
										default: withCtx(() => [createVNode("span", null, "مراجعة: " + toDisplayString(selected.value.display_name), 1), createVNode(VChip, {
											color: statusColor(selected.value.status),
											size: "small"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(unref(INFLUENCER_STATUS_LABEL)[selected.value.status]), 1)]),
											_: 1
										}, 8, ["color"])]),
										_: 1
									}),
									createVNode(VCardText, { class: "px-6" }, {
										default: withCtx(() => [
											errorMessage.value ? (openBlock(), createBlock(VAlert, {
												key: 0,
												type: "error",
												variant: "tonal",
												class: "mb-4",
												density: "comfortable"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(errorMessage.value), 1)]),
												_: 1
											})) : createCommentVNode("", true),
											createVNode("div", {
												class: "mb-6 pa-4 rounded-lg",
												style: { "background": "rgba(0,0,0,0.03)" }
											}, [
												createVNode("div", { class: "text-ltr text-right text-caption mb-1" }, " @" + toDisplayString(selected.value.username), 1),
												selected.value.bio ? (openBlock(), createBlock("div", {
													key: 0,
													class: "text-body-2 mb-3"
												}, toDisplayString(selected.value.bio), 1)) : createCommentVNode("", true),
												createVNode(VRow, { dense: "" }, {
													default: withCtx(() => [
														createVNode(VCol, {
															cols: "6",
															md: "3"
														}, {
															default: withCtx(() => [createVNode("div", { class: "text-caption text-medium-emphasis" }, "التخصص"), createVNode("div", { class: "text-body-2" }, toDisplayString(nicheTitle(selected.value.niche)), 1)]),
															_: 1
														}),
														createVNode(VCol, {
															cols: "6",
															md: "3"
														}, {
															default: withCtx(() => [createVNode("div", { class: "text-caption text-medium-emphasis" }, "الدولة"), createVNode("div", { class: "text-body-2 text-ltr text-right" }, toDisplayString(selected.value.country_code ?? "—"), 1)]),
															_: 1
														}),
														createVNode(VCol, {
															cols: "6",
															md: "3"
														}, {
															default: withCtx(() => [createVNode("div", { class: "text-caption text-medium-emphasis" }, "المتابعون"), createVNode("div", { class: "text-body-2" }, toDisplayString(formatNumber$1(selected.value.followers_count)), 1)]),
															_: 1
														}),
														createVNode(VCol, {
															cols: "6",
															md: "3"
														}, {
															default: withCtx(() => [createVNode("div", { class: "text-caption text-medium-emphasis" }, "التفاعل"), createVNode("div", { class: "text-body-2" }, toDisplayString(selected.value.engagement_rate) + "%", 1)]),
															_: 1
														})
													]),
													_: 1
												}),
												selected.value.categories?.length ? (openBlock(), createBlock("div", {
													key: 1,
													class: "d-flex ga-2 flex-wrap mt-3"
												}, [(openBlock(true), createBlock(Fragment, null, renderList(selected.value.categories, (category) => {
													return openBlock(), createBlock(VChip, {
														key: category.slug,
														size: "x-small",
														variant: "tonal"
													}, {
														default: withCtx(() => [createTextVNode(toDisplayString(category.name), 1)]),
														_: 2
													}, 1024);
												}), 128))])) : createCommentVNode("", true),
												selected.value.platform_curation?.hidden_reason ? (openBlock(), createBlock("div", {
													key: 2,
													class: "text-caption mt-3"
												}, " سبب الإخفاء الحالي: " + toDisplayString(selected.value.platform_curation.hidden_reason), 1)) : createCommentVNode("", true)
											]),
											createVNode("div", { class: "mb-2" }, [
												createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-3" }, "حالة الحساب"),
												createVNode(VRadioGroup, {
													modelValue: decision.value,
													"onUpdate:modelValue": ($event) => decision.value = $event,
													inline: "",
													"hide-details": "",
													class: "mb-3"
												}, {
													default: withCtx(() => [selected.value.status === "pending_review" ? (openBlock(), createBlock(Fragment, { key: 0 }, [createVNode(VRadio, {
														label: "اعتماد",
														value: "active"
													}), createVNode(VRadio, {
														label: "رفض",
														value: "rejected"
													})], 64)) : (openBlock(), createBlock(Fragment, { key: 1 }, [createVNode(VRadio, {
														label: "تنشيط (Active)",
														value: "active"
													}), createVNode(VRadio, {
														label: "إيقاف (Suspended)",
														value: "suspended"
													})], 64))]),
													_: 1
												}, 8, ["modelValue", "onUpdate:modelValue"]),
												createVNode(_component_BaseTextField, {
													modelValue: note.value,
													"onUpdate:modelValue": ($event) => note.value = $event,
													label: decision.value === "rejected" || decision.value === "suspended" ? "السبب (مطلوب)" : "ملاحظة (اختياري)",
													required: decision.value === "rejected" || decision.value === "suspended",
													type: "text",
													multiline: "",
													rows: "2"
												}, null, 8, [
													"modelValue",
													"onUpdate:modelValue",
													"label",
													"required"
												])
											]),
											createVNode(VDivider, { class: "my-5" }),
											createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-3" }, "إدارة الظهور"),
											createVNode(VSwitch, {
												modelValue: curation.is_hidden,
												"onUpdate:modelValue": ($event) => curation.is_hidden = $event,
												color: "error",
												label: "إخفاء الملف من المنصة",
												"hide-details": "",
												density: "comfortable",
												class: "mb-3"
											}, null, 8, ["modelValue", "onUpdate:modelValue"]),
											curation.is_hidden ? (openBlock(), createBlock(_component_BaseTextField, {
												key: 1,
												modelValue: curation.hidden_reason,
												"onUpdate:modelValue": ($event) => curation.hidden_reason = $event,
												label: "سبب الإخفاء (مطلوب)",
												type: "text",
												class: "mb-3"
											}, null, 8, ["modelValue", "onUpdate:modelValue"])) : createCommentVNode("", true),
											createVNode(VSwitch, {
												modelValue: curation.is_featured,
												"onUpdate:modelValue": ($event) => curation.is_featured = $event,
												color: "accent",
												label: "تمييز الملف",
												"hide-details": "",
												density: "comfortable",
												class: "mb-3"
											}, null, 8, ["modelValue", "onUpdate:modelValue"]),
											createVNode(_component_BaseTextField, {
												modelValue: curation.platform_rank,
												"onUpdate:modelValue": ($event) => curation.platform_rank = $event,
												modelModifiers: { number: true },
												label: "ترتيب يدوي في المنصة",
												type: "number",
												hint: "0 = الترتيب الافتراضي حسب المتابعين",
												"persistent-hint": ""
											}, null, 8, ["modelValue", "onUpdate:modelValue"])
										]),
										_: 1
									}),
									createVNode(VCardActions, { class: "px-6 pb-4" }, {
										default: withCtx(() => [
											createVNode(VSpacer),
											createVNode(VBtn, {
												variant: "text",
												onClick: ($event) => reviewDialog.value = false
											}, {
												default: withCtx(() => [createTextVNode("إلغاء")]),
												_: 1
											}, 8, ["onClick"]),
											createVNode(VBtn, {
												color: "primary",
												loading: submitting.value,
												onClick: submitReview
											}, {
												default: withCtx(() => [createTextVNode(" حفظ ")]),
												_: 1
											}, 8, ["loading"])
										]),
										_: 1
									})
								];
							}),
							_: 1
						}, _parent, _scopeId));
						else _push(`<!---->`);
					} else return [selected.value ? (openBlock(), createBlock(VCard, { key: 0 }, {
						default: withCtx(() => [
							createVNode(VCardTitle, { class: "pt-4 px-6 d-flex align-center ga-3" }, {
								default: withCtx(() => [createVNode("span", null, "مراجعة: " + toDisplayString(selected.value.display_name), 1), createVNode(VChip, {
									color: statusColor(selected.value.status),
									size: "small"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(INFLUENCER_STATUS_LABEL)[selected.value.status]), 1)]),
									_: 1
								}, 8, ["color"])]),
								_: 1
							}),
							createVNode(VCardText, { class: "px-6" }, {
								default: withCtx(() => [
									errorMessage.value ? (openBlock(), createBlock(VAlert, {
										key: 0,
										type: "error",
										variant: "tonal",
										class: "mb-4",
										density: "comfortable"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(errorMessage.value), 1)]),
										_: 1
									})) : createCommentVNode("", true),
									createVNode("div", {
										class: "mb-6 pa-4 rounded-lg",
										style: { "background": "rgba(0,0,0,0.03)" }
									}, [
										createVNode("div", { class: "text-ltr text-right text-caption mb-1" }, " @" + toDisplayString(selected.value.username), 1),
										selected.value.bio ? (openBlock(), createBlock("div", {
											key: 0,
											class: "text-body-2 mb-3"
										}, toDisplayString(selected.value.bio), 1)) : createCommentVNode("", true),
										createVNode(VRow, { dense: "" }, {
											default: withCtx(() => [
												createVNode(VCol, {
													cols: "6",
													md: "3"
												}, {
													default: withCtx(() => [createVNode("div", { class: "text-caption text-medium-emphasis" }, "التخصص"), createVNode("div", { class: "text-body-2" }, toDisplayString(nicheTitle(selected.value.niche)), 1)]),
													_: 1
												}),
												createVNode(VCol, {
													cols: "6",
													md: "3"
												}, {
													default: withCtx(() => [createVNode("div", { class: "text-caption text-medium-emphasis" }, "الدولة"), createVNode("div", { class: "text-body-2 text-ltr text-right" }, toDisplayString(selected.value.country_code ?? "—"), 1)]),
													_: 1
												}),
												createVNode(VCol, {
													cols: "6",
													md: "3"
												}, {
													default: withCtx(() => [createVNode("div", { class: "text-caption text-medium-emphasis" }, "المتابعون"), createVNode("div", { class: "text-body-2" }, toDisplayString(formatNumber$1(selected.value.followers_count)), 1)]),
													_: 1
												}),
												createVNode(VCol, {
													cols: "6",
													md: "3"
												}, {
													default: withCtx(() => [createVNode("div", { class: "text-caption text-medium-emphasis" }, "التفاعل"), createVNode("div", { class: "text-body-2" }, toDisplayString(selected.value.engagement_rate) + "%", 1)]),
													_: 1
												})
											]),
											_: 1
										}),
										selected.value.categories?.length ? (openBlock(), createBlock("div", {
											key: 1,
											class: "d-flex ga-2 flex-wrap mt-3"
										}, [(openBlock(true), createBlock(Fragment, null, renderList(selected.value.categories, (category) => {
											return openBlock(), createBlock(VChip, {
												key: category.slug,
												size: "x-small",
												variant: "tonal"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(category.name), 1)]),
												_: 2
											}, 1024);
										}), 128))])) : createCommentVNode("", true),
										selected.value.platform_curation?.hidden_reason ? (openBlock(), createBlock("div", {
											key: 2,
											class: "text-caption mt-3"
										}, " سبب الإخفاء الحالي: " + toDisplayString(selected.value.platform_curation.hidden_reason), 1)) : createCommentVNode("", true)
									]),
									createVNode("div", { class: "mb-2" }, [
										createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-3" }, "حالة الحساب"),
										createVNode(VRadioGroup, {
											modelValue: decision.value,
											"onUpdate:modelValue": ($event) => decision.value = $event,
											inline: "",
											"hide-details": "",
											class: "mb-3"
										}, {
											default: withCtx(() => [selected.value.status === "pending_review" ? (openBlock(), createBlock(Fragment, { key: 0 }, [createVNode(VRadio, {
												label: "اعتماد",
												value: "active"
											}), createVNode(VRadio, {
												label: "رفض",
												value: "rejected"
											})], 64)) : (openBlock(), createBlock(Fragment, { key: 1 }, [createVNode(VRadio, {
												label: "تنشيط (Active)",
												value: "active"
											}), createVNode(VRadio, {
												label: "إيقاف (Suspended)",
												value: "suspended"
											})], 64))]),
											_: 1
										}, 8, ["modelValue", "onUpdate:modelValue"]),
										createVNode(_component_BaseTextField, {
											modelValue: note.value,
											"onUpdate:modelValue": ($event) => note.value = $event,
											label: decision.value === "rejected" || decision.value === "suspended" ? "السبب (مطلوب)" : "ملاحظة (اختياري)",
											required: decision.value === "rejected" || decision.value === "suspended",
											type: "text",
											multiline: "",
											rows: "2"
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"label",
											"required"
										])
									]),
									createVNode(VDivider, { class: "my-5" }),
									createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-3" }, "إدارة الظهور"),
									createVNode(VSwitch, {
										modelValue: curation.is_hidden,
										"onUpdate:modelValue": ($event) => curation.is_hidden = $event,
										color: "error",
										label: "إخفاء الملف من المنصة",
										"hide-details": "",
										density: "comfortable",
										class: "mb-3"
									}, null, 8, ["modelValue", "onUpdate:modelValue"]),
									curation.is_hidden ? (openBlock(), createBlock(_component_BaseTextField, {
										key: 1,
										modelValue: curation.hidden_reason,
										"onUpdate:modelValue": ($event) => curation.hidden_reason = $event,
										label: "سبب الإخفاء (مطلوب)",
										type: "text",
										class: "mb-3"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])) : createCommentVNode("", true),
									createVNode(VSwitch, {
										modelValue: curation.is_featured,
										"onUpdate:modelValue": ($event) => curation.is_featured = $event,
										color: "accent",
										label: "تمييز الملف",
										"hide-details": "",
										density: "comfortable",
										class: "mb-3"
									}, null, 8, ["modelValue", "onUpdate:modelValue"]),
									createVNode(_component_BaseTextField, {
										modelValue: curation.platform_rank,
										"onUpdate:modelValue": ($event) => curation.platform_rank = $event,
										modelModifiers: { number: true },
										label: "ترتيب يدوي في المنصة",
										type: "number",
										hint: "0 = الترتيب الافتراضي حسب المتابعين",
										"persistent-hint": ""
									}, null, 8, ["modelValue", "onUpdate:modelValue"])
								]),
								_: 1
							}),
							createVNode(VCardActions, { class: "px-6 pb-4" }, {
								default: withCtx(() => [
									createVNode(VSpacer),
									createVNode(VBtn, {
										variant: "text",
										onClick: ($event) => reviewDialog.value = false
									}, {
										default: withCtx(() => [createTextVNode("إلغاء")]),
										_: 1
									}, 8, ["onClick"]),
									createVNode(VBtn, {
										color: "primary",
										loading: submitting.value,
										onClick: submitReview
									}, {
										default: withCtx(() => [createTextVNode(" حفظ ")]),
										_: 1
									}, 8, ["loading"])
								]),
								_: 1
							})
						]),
						_: 1
					})) : createCommentVNode("", true)];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(VDialog, {
				modelValue: addDialog.value,
				"onUpdate:modelValue": ($event) => addDialog.value = $event,
				"max-width": "580px"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(VCard, null, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(VCardTitle, { class: "pt-4 px-6" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`إضافة مشهور`);
										else return [createTextVNode("إضافة مشهور")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(VCardText, { class: "px-6" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											if (addError.value) _push(ssrRenderComponent(VAlert, {
												type: "error",
												variant: "tonal",
												class: "mb-4"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`${ssrInterpolate(addError.value)}`);
													else return [createTextVNode(toDisplayString(addError.value), 1)];
												}),
												_: 1
											}, _parent, _scopeId));
											else _push(`<!---->`);
											_push(`<div class="mb-4"${_scopeId}><div class="text-subtitle-2 font-weight-bold mb-2"${_scopeId}>اختر مستخدماً حالياً</div><div class="d-flex ga-2 align-start"${_scopeId}>`);
											_push(ssrRenderComponent(VAutocomplete, {
												modelValue: selectedUser.value,
												"onUpdate:modelValue": [($event) => selectedUser.value = $event, onUserSelected],
												search: userSearch.value,
												"onUpdate:search": [($event) => userSearch.value = $event, searchUsers],
												items: userResults.value,
												"item-title": "label",
												"item-value": "id",
												label: "بحث عن مستخدم بالاسم أو البريد...",
												variant: "outlined",
												clearable: "",
												loading: searchingUsers.value,
												"return-object": "",
												density: "comfortable",
												class: "flex-grow-1",
												"no-filter": "",
												"onUpdate:menu": onUsersMenu
											}, {
												item: withCtx(({ item, props: itemProps }, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(VListItem, mergeProps(itemProps, {
														disabled: item.has_influencer,
														subtitle: item.has_influencer ? `${item.email} — لديه ملف مشهور بالفعل` : `${item.email} · ID: ${item.id}`
													}), {
														prepend: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(ssrRenderComponent(VAvatar, {
																size: "32",
																color: item.has_influencer ? "warning" : "grey-lighten-3",
																class: "me-2"
															}, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(ssrRenderComponent(VIcon, { size: "18" }, {
																		default: withCtx((_, _push, _parent, _scopeId) => {
																			if (_push) _push(`${ssrInterpolate(item.has_influencer ? "mdi-check-circle" : "mdi-account")}`);
																			else return [createTextVNode(toDisplayString(item.has_influencer ? "mdi-check-circle" : "mdi-account"), 1)];
																		}),
																		_: 2
																	}, _parent, _scopeId));
																	else return [createVNode(VIcon, { size: "18" }, {
																		default: withCtx(() => [createTextVNode(toDisplayString(item.has_influencer ? "mdi-check-circle" : "mdi-account"), 1)]),
																		_: 2
																	}, 1024)];
																}),
																_: 2
															}, _parent, _scopeId));
															else return [createVNode(VAvatar, {
																size: "32",
																color: item.has_influencer ? "warning" : "grey-lighten-3",
																class: "me-2"
															}, {
																default: withCtx(() => [createVNode(VIcon, { size: "18" }, {
																	default: withCtx(() => [createTextVNode(toDisplayString(item.has_influencer ? "mdi-check-circle" : "mdi-account"), 1)]),
																	_: 2
																}, 1024)]),
																_: 2
															}, 1032, ["color"])];
														}),
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(ssrRenderComponent(VListItemTitle, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(item.name)}`);
																	else return [createTextVNode(toDisplayString(item.name), 1)];
																}),
																_: 2
															}, _parent, _scopeId));
															else return [createVNode(VListItemTitle, null, {
																default: withCtx(() => [createTextVNode(toDisplayString(item.name), 1)]),
																_: 2
															}, 1024)];
														}),
														_: 2
													}, _parent, _scopeId));
													else return [createVNode(VListItem, mergeProps(itemProps, {
														disabled: item.has_influencer,
														subtitle: item.has_influencer ? `${item.email} — لديه ملف مشهور بالفعل` : `${item.email} · ID: ${item.id}`
													}), {
														prepend: withCtx(() => [createVNode(VAvatar, {
															size: "32",
															color: item.has_influencer ? "warning" : "grey-lighten-3",
															class: "me-2"
														}, {
															default: withCtx(() => [createVNode(VIcon, { size: "18" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(item.has_influencer ? "mdi-check-circle" : "mdi-account"), 1)]),
																_: 2
															}, 1024)]),
															_: 2
														}, 1032, ["color"])]),
														default: withCtx(() => [createVNode(VListItemTitle, null, {
															default: withCtx(() => [createTextVNode(toDisplayString(item.name), 1)]),
															_: 2
														}, 1024)]),
														_: 2
													}, 1040, ["disabled", "subtitle"])];
												}),
												"no-data": withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(VListItem, { disabled: "" }, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) {
																_push(ssrRenderComponent(VListItemTitle, { class: "text-body-2" }, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`${ssrInterpolate(searchingUsers.value ? "جارٍ البحث…" : "لا يوجد مستخدم مطابق")}`);
																		else return [createTextVNode(toDisplayString(searchingUsers.value ? "جارٍ البحث…" : "لا يوجد مستخدم مطابق"), 1)];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(VListItemSubtitle, null, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(` إن كان الحساب جديداً، أنشئه من زر الإضافة بجوار الحقل ثم عد إليه. `);
																		else return [createTextVNode(" إن كان الحساب جديداً، أنشئه من زر الإضافة بجوار الحقل ثم عد إليه. ")];
																	}),
																	_: 1
																}, _parent, _scopeId));
															} else return [createVNode(VListItemTitle, { class: "text-body-2" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(searchingUsers.value ? "جارٍ البحث…" : "لا يوجد مستخدم مطابق"), 1)]),
																_: 1
															}), createVNode(VListItemSubtitle, null, {
																default: withCtx(() => [createTextVNode(" إن كان الحساب جديداً، أنشئه من زر الإضافة بجوار الحقل ثم عد إليه. ")]),
																_: 1
															})];
														}),
														_: 1
													}, _parent, _scopeId));
													else return [createVNode(VListItem, { disabled: "" }, {
														default: withCtx(() => [createVNode(VListItemTitle, { class: "text-body-2" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(searchingUsers.value ? "جارٍ البحث…" : "لا يوجد مستخدم مطابق"), 1)]),
															_: 1
														}), createVNode(VListItemSubtitle, null, {
															default: withCtx(() => [createTextVNode(" إن كان الحساب جديداً، أنشئه من زر الإضافة بجوار الحقل ثم عد إليه. ")]),
															_: 1
														})]),
														_: 1
													})];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(VBtn, {
												icon: "",
												variant: "tonal",
												color: "primary",
												title: "إضافة مستخدم جديد",
												loading: creatingUser.value,
												onClick: openCreateUser
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(VIcon, null, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(`mdi-account-plus`);
															else return [createTextVNode("mdi-account-plus")];
														}),
														_: 1
													}, _parent, _scopeId));
													else return [createVNode(VIcon, null, {
														default: withCtx(() => [createTextVNode("mdi-account-plus")]),
														_: 1
													})];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(`</div>`);
											if (selectedUser.value) {
												_push(`<div class="mt-2 pa-3 rounded-lg d-flex align-center ga-2" style="${ssrRenderStyle({ "background": "rgba(var(--v-theme-success), 0.08)" })}"${_scopeId}>`);
												_push(ssrRenderComponent(VIcon, {
													color: "success",
													size: "20"
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(`mdi-check-circle`);
														else return [createTextVNode("mdi-check-circle")];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(`<span class="text-body-2"${_scopeId}>${ssrInterpolate(selectedUser.value.name)} — <span class="text-caption text-slate-500"${_scopeId}>${ssrInterpolate(selectedUser.value.email)}</span></span></div>`);
											} else _push(`<!---->`);
											_push(`</div>`);
											_push(ssrRenderComponent(VDivider, { class: "mb-4" }, null, _parent, _scopeId));
											_push(`<div class="text-subtitle-2 font-weight-bold mb-2"${_scopeId}>بيانات المشهور</div>`);
											_push(ssrRenderComponent(_component_BaseTextField, {
												modelValue: addForm.username,
												"onUpdate:modelValue": ($event) => addForm.username = $event,
												label: "اسم المستخدم (Username)",
												class: "mb-3"
											}, null, _parent, _scopeId));
											_push(ssrRenderComponent(_component_BaseTextField, {
												modelValue: addForm.display_name,
												"onUpdate:modelValue": ($event) => addForm.display_name = $event,
												label: "اسم العرض (الاسم الظاهر)",
												class: "mb-3"
											}, null, _parent, _scopeId));
											_push(ssrRenderComponent(VSelect, {
												modelValue: addForm.niche,
												"onUpdate:modelValue": ($event) => addForm.niche = $event,
												items: unref(INFLUENCER_NICHES),
												label: "التخصص",
												variant: "outlined"
											}, null, _parent, _scopeId));
										} else return [
											addError.value ? (openBlock(), createBlock(VAlert, {
												key: 0,
												type: "error",
												variant: "tonal",
												class: "mb-4"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(addError.value), 1)]),
												_: 1
											})) : createCommentVNode("", true),
											createVNode("div", { class: "mb-4" }, [
												createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "اختر مستخدماً حالياً"),
												createVNode("div", { class: "d-flex ga-2 align-start" }, [createVNode(VAutocomplete, {
													modelValue: selectedUser.value,
													"onUpdate:modelValue": [($event) => selectedUser.value = $event, onUserSelected],
													search: userSearch.value,
													"onUpdate:search": [($event) => userSearch.value = $event, searchUsers],
													items: userResults.value,
													"item-title": "label",
													"item-value": "id",
													label: "بحث عن مستخدم بالاسم أو البريد...",
													variant: "outlined",
													clearable: "",
													loading: searchingUsers.value,
													"return-object": "",
													density: "comfortable",
													class: "flex-grow-1",
													"no-filter": "",
													"onUpdate:menu": onUsersMenu
												}, {
													item: withCtx(({ item, props: itemProps }) => [createVNode(VListItem, mergeProps(itemProps, {
														disabled: item.has_influencer,
														subtitle: item.has_influencer ? `${item.email} — لديه ملف مشهور بالفعل` : `${item.email} · ID: ${item.id}`
													}), {
														prepend: withCtx(() => [createVNode(VAvatar, {
															size: "32",
															color: item.has_influencer ? "warning" : "grey-lighten-3",
															class: "me-2"
														}, {
															default: withCtx(() => [createVNode(VIcon, { size: "18" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(item.has_influencer ? "mdi-check-circle" : "mdi-account"), 1)]),
																_: 2
															}, 1024)]),
															_: 2
														}, 1032, ["color"])]),
														default: withCtx(() => [createVNode(VListItemTitle, null, {
															default: withCtx(() => [createTextVNode(toDisplayString(item.name), 1)]),
															_: 2
														}, 1024)]),
														_: 2
													}, 1040, ["disabled", "subtitle"])]),
													"no-data": withCtx(() => [createVNode(VListItem, { disabled: "" }, {
														default: withCtx(() => [createVNode(VListItemTitle, { class: "text-body-2" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(searchingUsers.value ? "جارٍ البحث…" : "لا يوجد مستخدم مطابق"), 1)]),
															_: 1
														}), createVNode(VListItemSubtitle, null, {
															default: withCtx(() => [createTextVNode(" إن كان الحساب جديداً، أنشئه من زر الإضافة بجوار الحقل ثم عد إليه. ")]),
															_: 1
														})]),
														_: 1
													})]),
													_: 1
												}, 8, [
													"modelValue",
													"onUpdate:modelValue",
													"search",
													"onUpdate:search",
													"items",
													"loading"
												]), createVNode(VBtn, {
													icon: "",
													variant: "tonal",
													color: "primary",
													title: "إضافة مستخدم جديد",
													loading: creatingUser.value,
													onClick: openCreateUser
												}, {
													default: withCtx(() => [createVNode(VIcon, null, {
														default: withCtx(() => [createTextVNode("mdi-account-plus")]),
														_: 1
													})]),
													_: 1
												}, 8, ["loading"])]),
												selectedUser.value ? (openBlock(), createBlock("div", {
													key: 0,
													class: "mt-2 pa-3 rounded-lg d-flex align-center ga-2",
													style: { "background": "rgba(var(--v-theme-success), 0.08)" }
												}, [createVNode(VIcon, {
													color: "success",
													size: "20"
												}, {
													default: withCtx(() => [createTextVNode("mdi-check-circle")]),
													_: 1
												}), createVNode("span", { class: "text-body-2" }, [createTextVNode(toDisplayString(selectedUser.value.name) + " — ", 1), createVNode("span", { class: "text-caption text-slate-500" }, toDisplayString(selectedUser.value.email), 1)])])) : createCommentVNode("", true)
											]),
											createVNode(VDivider, { class: "mb-4" }),
											createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "بيانات المشهور"),
											createVNode(_component_BaseTextField, {
												modelValue: addForm.username,
												"onUpdate:modelValue": ($event) => addForm.username = $event,
												label: "اسم المستخدم (Username)",
												class: "mb-3"
											}, null, 8, ["modelValue", "onUpdate:modelValue"]),
											createVNode(_component_BaseTextField, {
												modelValue: addForm.display_name,
												"onUpdate:modelValue": ($event) => addForm.display_name = $event,
												label: "اسم العرض (الاسم الظاهر)",
												class: "mb-3"
											}, null, 8, ["modelValue", "onUpdate:modelValue"]),
											createVNode(VSelect, {
												modelValue: addForm.niche,
												"onUpdate:modelValue": ($event) => addForm.niche = $event,
												items: unref(INFLUENCER_NICHES),
												label: "التخصص",
												variant: "outlined"
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"items"
											])
										];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(VCardActions, { class: "px-6 pb-4" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(VSpacer, null, null, _parent, _scopeId));
											_push(ssrRenderComponent(VBtn, {
												variant: "text",
												onClick: ($event) => addDialog.value = false
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`إلغاء`);
													else return [createTextVNode("إلغاء")];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(VBtn, {
												color: "primary",
												loading: adding.value,
												disabled: !selectedUser.value || !addForm.username || !addForm.display_name,
												onClick: submitAdd
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(` إضافة `);
													else return [createTextVNode(" إضافة ")];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [
											createVNode(VSpacer),
											createVNode(VBtn, {
												variant: "text",
												onClick: ($event) => addDialog.value = false
											}, {
												default: withCtx(() => [createTextVNode("إلغاء")]),
												_: 1
											}, 8, ["onClick"]),
											createVNode(VBtn, {
												color: "primary",
												loading: adding.value,
												disabled: !selectedUser.value || !addForm.username || !addForm.display_name,
												onClick: submitAdd
											}, {
												default: withCtx(() => [createTextVNode(" إضافة ")]),
												_: 1
											}, 8, ["loading", "disabled"])
										];
									}),
									_: 1
								}, _parent, _scopeId));
							} else return [
								createVNode(VCardTitle, { class: "pt-4 px-6" }, {
									default: withCtx(() => [createTextVNode("إضافة مشهور")]),
									_: 1
								}),
								createVNode(VCardText, { class: "px-6" }, {
									default: withCtx(() => [
										addError.value ? (openBlock(), createBlock(VAlert, {
											key: 0,
											type: "error",
											variant: "tonal",
											class: "mb-4"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(addError.value), 1)]),
											_: 1
										})) : createCommentVNode("", true),
										createVNode("div", { class: "mb-4" }, [
											createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "اختر مستخدماً حالياً"),
											createVNode("div", { class: "d-flex ga-2 align-start" }, [createVNode(VAutocomplete, {
												modelValue: selectedUser.value,
												"onUpdate:modelValue": [($event) => selectedUser.value = $event, onUserSelected],
												search: userSearch.value,
												"onUpdate:search": [($event) => userSearch.value = $event, searchUsers],
												items: userResults.value,
												"item-title": "label",
												"item-value": "id",
												label: "بحث عن مستخدم بالاسم أو البريد...",
												variant: "outlined",
												clearable: "",
												loading: searchingUsers.value,
												"return-object": "",
												density: "comfortable",
												class: "flex-grow-1",
												"no-filter": "",
												"onUpdate:menu": onUsersMenu
											}, {
												item: withCtx(({ item, props: itemProps }) => [createVNode(VListItem, mergeProps(itemProps, {
													disabled: item.has_influencer,
													subtitle: item.has_influencer ? `${item.email} — لديه ملف مشهور بالفعل` : `${item.email} · ID: ${item.id}`
												}), {
													prepend: withCtx(() => [createVNode(VAvatar, {
														size: "32",
														color: item.has_influencer ? "warning" : "grey-lighten-3",
														class: "me-2"
													}, {
														default: withCtx(() => [createVNode(VIcon, { size: "18" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(item.has_influencer ? "mdi-check-circle" : "mdi-account"), 1)]),
															_: 2
														}, 1024)]),
														_: 2
													}, 1032, ["color"])]),
													default: withCtx(() => [createVNode(VListItemTitle, null, {
														default: withCtx(() => [createTextVNode(toDisplayString(item.name), 1)]),
														_: 2
													}, 1024)]),
													_: 2
												}, 1040, ["disabled", "subtitle"])]),
												"no-data": withCtx(() => [createVNode(VListItem, { disabled: "" }, {
													default: withCtx(() => [createVNode(VListItemTitle, { class: "text-body-2" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(searchingUsers.value ? "جارٍ البحث…" : "لا يوجد مستخدم مطابق"), 1)]),
														_: 1
													}), createVNode(VListItemSubtitle, null, {
														default: withCtx(() => [createTextVNode(" إن كان الحساب جديداً، أنشئه من زر الإضافة بجوار الحقل ثم عد إليه. ")]),
														_: 1
													})]),
													_: 1
												})]),
												_: 1
											}, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"search",
												"onUpdate:search",
												"items",
												"loading"
											]), createVNode(VBtn, {
												icon: "",
												variant: "tonal",
												color: "primary",
												title: "إضافة مستخدم جديد",
												loading: creatingUser.value,
												onClick: openCreateUser
											}, {
												default: withCtx(() => [createVNode(VIcon, null, {
													default: withCtx(() => [createTextVNode("mdi-account-plus")]),
													_: 1
												})]),
												_: 1
											}, 8, ["loading"])]),
											selectedUser.value ? (openBlock(), createBlock("div", {
												key: 0,
												class: "mt-2 pa-3 rounded-lg d-flex align-center ga-2",
												style: { "background": "rgba(var(--v-theme-success), 0.08)" }
											}, [createVNode(VIcon, {
												color: "success",
												size: "20"
											}, {
												default: withCtx(() => [createTextVNode("mdi-check-circle")]),
												_: 1
											}), createVNode("span", { class: "text-body-2" }, [createTextVNode(toDisplayString(selectedUser.value.name) + " — ", 1), createVNode("span", { class: "text-caption text-slate-500" }, toDisplayString(selectedUser.value.email), 1)])])) : createCommentVNode("", true)
										]),
										createVNode(VDivider, { class: "mb-4" }),
										createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "بيانات المشهور"),
										createVNode(_component_BaseTextField, {
											modelValue: addForm.username,
											"onUpdate:modelValue": ($event) => addForm.username = $event,
											label: "اسم المستخدم (Username)",
											class: "mb-3"
										}, null, 8, ["modelValue", "onUpdate:modelValue"]),
										createVNode(_component_BaseTextField, {
											modelValue: addForm.display_name,
											"onUpdate:modelValue": ($event) => addForm.display_name = $event,
											label: "اسم العرض (الاسم الظاهر)",
											class: "mb-3"
										}, null, 8, ["modelValue", "onUpdate:modelValue"]),
										createVNode(VSelect, {
											modelValue: addForm.niche,
											"onUpdate:modelValue": ($event) => addForm.niche = $event,
											items: unref(INFLUENCER_NICHES),
											label: "التخصص",
											variant: "outlined"
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"items"
										])
									]),
									_: 1
								}),
								createVNode(VCardActions, { class: "px-6 pb-4" }, {
									default: withCtx(() => [
										createVNode(VSpacer),
										createVNode(VBtn, {
											variant: "text",
											onClick: ($event) => addDialog.value = false
										}, {
											default: withCtx(() => [createTextVNode("إلغاء")]),
											_: 1
										}, 8, ["onClick"]),
										createVNode(VBtn, {
											color: "primary",
											loading: adding.value,
											disabled: !selectedUser.value || !addForm.username || !addForm.display_name,
											onClick: submitAdd
										}, {
											default: withCtx(() => [createTextVNode(" إضافة ")]),
											_: 1
										}, 8, ["loading", "disabled"])
									]),
									_: 1
								})
							];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(VCard, null, {
						default: withCtx(() => [
							createVNode(VCardTitle, { class: "pt-4 px-6" }, {
								default: withCtx(() => [createTextVNode("إضافة مشهور")]),
								_: 1
							}),
							createVNode(VCardText, { class: "px-6" }, {
								default: withCtx(() => [
									addError.value ? (openBlock(), createBlock(VAlert, {
										key: 0,
										type: "error",
										variant: "tonal",
										class: "mb-4"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(addError.value), 1)]),
										_: 1
									})) : createCommentVNode("", true),
									createVNode("div", { class: "mb-4" }, [
										createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "اختر مستخدماً حالياً"),
										createVNode("div", { class: "d-flex ga-2 align-start" }, [createVNode(VAutocomplete, {
											modelValue: selectedUser.value,
											"onUpdate:modelValue": [($event) => selectedUser.value = $event, onUserSelected],
											search: userSearch.value,
											"onUpdate:search": [($event) => userSearch.value = $event, searchUsers],
											items: userResults.value,
											"item-title": "label",
											"item-value": "id",
											label: "بحث عن مستخدم بالاسم أو البريد...",
											variant: "outlined",
											clearable: "",
											loading: searchingUsers.value,
											"return-object": "",
											density: "comfortable",
											class: "flex-grow-1",
											"no-filter": "",
											"onUpdate:menu": onUsersMenu
										}, {
											item: withCtx(({ item, props: itemProps }) => [createVNode(VListItem, mergeProps(itemProps, {
												disabled: item.has_influencer,
												subtitle: item.has_influencer ? `${item.email} — لديه ملف مشهور بالفعل` : `${item.email} · ID: ${item.id}`
											}), {
												prepend: withCtx(() => [createVNode(VAvatar, {
													size: "32",
													color: item.has_influencer ? "warning" : "grey-lighten-3",
													class: "me-2"
												}, {
													default: withCtx(() => [createVNode(VIcon, { size: "18" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(item.has_influencer ? "mdi-check-circle" : "mdi-account"), 1)]),
														_: 2
													}, 1024)]),
													_: 2
												}, 1032, ["color"])]),
												default: withCtx(() => [createVNode(VListItemTitle, null, {
													default: withCtx(() => [createTextVNode(toDisplayString(item.name), 1)]),
													_: 2
												}, 1024)]),
												_: 2
											}, 1040, ["disabled", "subtitle"])]),
											"no-data": withCtx(() => [createVNode(VListItem, { disabled: "" }, {
												default: withCtx(() => [createVNode(VListItemTitle, { class: "text-body-2" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(searchingUsers.value ? "جارٍ البحث…" : "لا يوجد مستخدم مطابق"), 1)]),
													_: 1
												}), createVNode(VListItemSubtitle, null, {
													default: withCtx(() => [createTextVNode(" إن كان الحساب جديداً، أنشئه من زر الإضافة بجوار الحقل ثم عد إليه. ")]),
													_: 1
												})]),
												_: 1
											})]),
											_: 1
										}, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"search",
											"onUpdate:search",
											"items",
											"loading"
										]), createVNode(VBtn, {
											icon: "",
											variant: "tonal",
											color: "primary",
											title: "إضافة مستخدم جديد",
											loading: creatingUser.value,
											onClick: openCreateUser
										}, {
											default: withCtx(() => [createVNode(VIcon, null, {
												default: withCtx(() => [createTextVNode("mdi-account-plus")]),
												_: 1
											})]),
											_: 1
										}, 8, ["loading"])]),
										selectedUser.value ? (openBlock(), createBlock("div", {
											key: 0,
											class: "mt-2 pa-3 rounded-lg d-flex align-center ga-2",
											style: { "background": "rgba(var(--v-theme-success), 0.08)" }
										}, [createVNode(VIcon, {
											color: "success",
											size: "20"
										}, {
											default: withCtx(() => [createTextVNode("mdi-check-circle")]),
											_: 1
										}), createVNode("span", { class: "text-body-2" }, [createTextVNode(toDisplayString(selectedUser.value.name) + " — ", 1), createVNode("span", { class: "text-caption text-slate-500" }, toDisplayString(selectedUser.value.email), 1)])])) : createCommentVNode("", true)
									]),
									createVNode(VDivider, { class: "mb-4" }),
									createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "بيانات المشهور"),
									createVNode(_component_BaseTextField, {
										modelValue: addForm.username,
										"onUpdate:modelValue": ($event) => addForm.username = $event,
										label: "اسم المستخدم (Username)",
										class: "mb-3"
									}, null, 8, ["modelValue", "onUpdate:modelValue"]),
									createVNode(_component_BaseTextField, {
										modelValue: addForm.display_name,
										"onUpdate:modelValue": ($event) => addForm.display_name = $event,
										label: "اسم العرض (الاسم الظاهر)",
										class: "mb-3"
									}, null, 8, ["modelValue", "onUpdate:modelValue"]),
									createVNode(VSelect, {
										modelValue: addForm.niche,
										"onUpdate:modelValue": ($event) => addForm.niche = $event,
										items: unref(INFLUENCER_NICHES),
										label: "التخصص",
										variant: "outlined"
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"items"
									])
								]),
								_: 1
							}),
							createVNode(VCardActions, { class: "px-6 pb-4" }, {
								default: withCtx(() => [
									createVNode(VSpacer),
									createVNode(VBtn, {
										variant: "text",
										onClick: ($event) => addDialog.value = false
									}, {
										default: withCtx(() => [createTextVNode("إلغاء")]),
										_: 1
									}, 8, ["onClick"]),
									createVNode(VBtn, {
										color: "primary",
										loading: adding.value,
										disabled: !selectedUser.value || !addForm.username || !addForm.display_name,
										onClick: submitAdd
									}, {
										default: withCtx(() => [createTextVNode(" إضافة ")]),
										_: 1
									}, 8, ["loading", "disabled"])
								]),
								_: 1
							})
						]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(VDialog, {
				modelValue: editDialog.value,
				"onUpdate:modelValue": ($event) => editDialog.value = $event,
				"max-width": "580px"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						if (editing.value) _push(ssrRenderComponent(VCard, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(VCardTitle, { class: "pt-4 px-6" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`تعديل ملف ${ssrInterpolate(editing.value.display_name)}`);
											else return [createTextVNode("تعديل ملف " + toDisplayString(editing.value.display_name), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCardText, { class: "px-6" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												if (editError.value) _push(ssrRenderComponent(VAlert, {
													type: "error",
													variant: "tonal",
													class: "mb-4"
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(`${ssrInterpolate(editError.value)}`);
														else return [createTextVNode(toDisplayString(editError.value), 1)];
													}),
													_: 1
												}, _parent, _scopeId));
												else _push(`<!---->`);
												_push(ssrRenderComponent(_component_BaseTextField, {
													modelValue: editForm.username,
													"onUpdate:modelValue": ($event) => editForm.username = $event,
													label: "اسم المستخدم (Username)",
													class: "mb-3"
												}, null, _parent, _scopeId));
												_push(ssrRenderComponent(_component_BaseTextField, {
													modelValue: editForm.display_name,
													"onUpdate:modelValue": ($event) => editForm.display_name = $event,
													label: "اسم العرض",
													class: "mb-3"
												}, null, _parent, _scopeId));
												_push(ssrRenderComponent(_component_BaseTextField, {
													modelValue: editForm.bio,
													"onUpdate:modelValue": ($event) => editForm.bio = $event,
													label: "النبذة",
													multiline: "",
													rows: "3",
													class: "mb-3"
												}, null, _parent, _scopeId));
												_push(ssrRenderComponent(_component_BaseTextField, {
													modelValue: editForm.country_code,
													"onUpdate:modelValue": ($event) => editForm.country_code = $event,
													label: "رمز الدولة (مثال: SA)",
													maxlength: "2",
													class: "mb-3"
												}, null, _parent, _scopeId));
												_push(`<div class="text-subtitle-2 font-weight-bold mb-2"${_scopeId}>روابطه</div><!--[-->`);
												ssrRenderList(SOCIAL_PLATFORMS, (platform) => {
													_push(`<div class="d-flex ga-2 align-center mb-2"${_scopeId}><span class="text-body-2 text-slate-600" style="${ssrRenderStyle({ "width": "96px" })}"${_scopeId}>${ssrInterpolate(platform.label)}</span>`);
													_push(ssrRenderComponent(_component_BaseTextField, {
														modelValue: editForm.social_links[platform.key],
														"onUpdate:modelValue": ($event) => editForm.social_links[platform.key] = $event,
														label: platform.label,
														placeholder: platform.placeholder,
														"hide-details": "",
														class: "flex-grow-1"
													}, null, _parent, _scopeId));
													_push(`</div>`);
												});
												_push(`<!--]-->`);
												_push(ssrRenderComponent(VAlert, {
													type: "info",
													variant: "tonal",
													density: "compact",
													class: "mt-3"
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(` الأرقام والتخصص وأرقام المتابعين لا تُعدّل من هنا — تمرّ بقرار «إدارة» (curation) أو بالمراجعة، حتى لا يجرّد تعديلٌ إداري معطيات الأداء من مسار اعتمادها. `);
														else return [createTextVNode(" الأرقام والتخصص وأرقام المتابعين لا تُعدّل من هنا — تمرّ بقرار «إدارة» (curation) أو بالمراجعة، حتى لا يجرّد تعديلٌ إداري معطيات الأداء من مسار اعتمادها. ")];
													}),
													_: 1
												}, _parent, _scopeId));
											} else return [
												editError.value ? (openBlock(), createBlock(VAlert, {
													key: 0,
													type: "error",
													variant: "tonal",
													class: "mb-4"
												}, {
													default: withCtx(() => [createTextVNode(toDisplayString(editError.value), 1)]),
													_: 1
												})) : createCommentVNode("", true),
												createVNode(_component_BaseTextField, {
													modelValue: editForm.username,
													"onUpdate:modelValue": ($event) => editForm.username = $event,
													label: "اسم المستخدم (Username)",
													class: "mb-3"
												}, null, 8, ["modelValue", "onUpdate:modelValue"]),
												createVNode(_component_BaseTextField, {
													modelValue: editForm.display_name,
													"onUpdate:modelValue": ($event) => editForm.display_name = $event,
													label: "اسم العرض",
													class: "mb-3"
												}, null, 8, ["modelValue", "onUpdate:modelValue"]),
												createVNode(_component_BaseTextField, {
													modelValue: editForm.bio,
													"onUpdate:modelValue": ($event) => editForm.bio = $event,
													label: "النبذة",
													multiline: "",
													rows: "3",
													class: "mb-3"
												}, null, 8, ["modelValue", "onUpdate:modelValue"]),
												createVNode(_component_BaseTextField, {
													modelValue: editForm.country_code,
													"onUpdate:modelValue": ($event) => editForm.country_code = $event,
													label: "رمز الدولة (مثال: SA)",
													maxlength: "2",
													class: "mb-3"
												}, null, 8, ["modelValue", "onUpdate:modelValue"]),
												createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "روابطه"),
												(openBlock(), createBlock(Fragment, null, renderList(SOCIAL_PLATFORMS, (platform) => {
													return createVNode("div", {
														key: platform.key,
														class: "d-flex ga-2 align-center mb-2"
													}, [createVNode("span", {
														class: "text-body-2 text-slate-600",
														style: { "width": "96px" }
													}, toDisplayString(platform.label), 1), createVNode(_component_BaseTextField, {
														modelValue: editForm.social_links[platform.key],
														"onUpdate:modelValue": ($event) => editForm.social_links[platform.key] = $event,
														label: platform.label,
														placeholder: platform.placeholder,
														"hide-details": "",
														class: "flex-grow-1"
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"label",
														"placeholder"
													])]);
												}), 64)),
												createVNode(VAlert, {
													type: "info",
													variant: "tonal",
													density: "compact",
													class: "mt-3"
												}, {
													default: withCtx(() => [createTextVNode(" الأرقام والتخصص وأرقام المتابعين لا تُعدّل من هنا — تمرّ بقرار «إدارة» (curation) أو بالمراجعة، حتى لا يجرّد تعديلٌ إداري معطيات الأداء من مسار اعتمادها. ")]),
													_: 1
												})
											];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(VCardActions, { class: "px-6 pb-4" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(VSpacer, null, null, _parent, _scopeId));
												_push(ssrRenderComponent(VBtn, {
													variant: "text",
													onClick: ($event) => editDialog.value = false
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(`إلغاء`);
														else return [createTextVNode("إلغاء")];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(VBtn, {
													color: "primary",
													loading: editing_.value,
													onClick: submitEdit
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(`حفظ`);
														else return [createTextVNode("حفظ")];
													}),
													_: 1
												}, _parent, _scopeId));
											} else return [
												createVNode(VSpacer),
												createVNode(VBtn, {
													variant: "text",
													onClick: ($event) => editDialog.value = false
												}, {
													default: withCtx(() => [createTextVNode("إلغاء")]),
													_: 1
												}, 8, ["onClick"]),
												createVNode(VBtn, {
													color: "primary",
													loading: editing_.value,
													onClick: submitEdit
												}, {
													default: withCtx(() => [createTextVNode("حفظ")]),
													_: 1
												}, 8, ["loading"])
											];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [
									createVNode(VCardTitle, { class: "pt-4 px-6" }, {
										default: withCtx(() => [createTextVNode("تعديل ملف " + toDisplayString(editing.value.display_name), 1)]),
										_: 1
									}),
									createVNode(VCardText, { class: "px-6" }, {
										default: withCtx(() => [
											editError.value ? (openBlock(), createBlock(VAlert, {
												key: 0,
												type: "error",
												variant: "tonal",
												class: "mb-4"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(editError.value), 1)]),
												_: 1
											})) : createCommentVNode("", true),
											createVNode(_component_BaseTextField, {
												modelValue: editForm.username,
												"onUpdate:modelValue": ($event) => editForm.username = $event,
												label: "اسم المستخدم (Username)",
												class: "mb-3"
											}, null, 8, ["modelValue", "onUpdate:modelValue"]),
											createVNode(_component_BaseTextField, {
												modelValue: editForm.display_name,
												"onUpdate:modelValue": ($event) => editForm.display_name = $event,
												label: "اسم العرض",
												class: "mb-3"
											}, null, 8, ["modelValue", "onUpdate:modelValue"]),
											createVNode(_component_BaseTextField, {
												modelValue: editForm.bio,
												"onUpdate:modelValue": ($event) => editForm.bio = $event,
												label: "النبذة",
												multiline: "",
												rows: "3",
												class: "mb-3"
											}, null, 8, ["modelValue", "onUpdate:modelValue"]),
											createVNode(_component_BaseTextField, {
												modelValue: editForm.country_code,
												"onUpdate:modelValue": ($event) => editForm.country_code = $event,
												label: "رمز الدولة (مثال: SA)",
												maxlength: "2",
												class: "mb-3"
											}, null, 8, ["modelValue", "onUpdate:modelValue"]),
											createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "روابطه"),
											(openBlock(), createBlock(Fragment, null, renderList(SOCIAL_PLATFORMS, (platform) => {
												return createVNode("div", {
													key: platform.key,
													class: "d-flex ga-2 align-center mb-2"
												}, [createVNode("span", {
													class: "text-body-2 text-slate-600",
													style: { "width": "96px" }
												}, toDisplayString(platform.label), 1), createVNode(_component_BaseTextField, {
													modelValue: editForm.social_links[platform.key],
													"onUpdate:modelValue": ($event) => editForm.social_links[platform.key] = $event,
													label: platform.label,
													placeholder: platform.placeholder,
													"hide-details": "",
													class: "flex-grow-1"
												}, null, 8, [
													"modelValue",
													"onUpdate:modelValue",
													"label",
													"placeholder"
												])]);
											}), 64)),
											createVNode(VAlert, {
												type: "info",
												variant: "tonal",
												density: "compact",
												class: "mt-3"
											}, {
												default: withCtx(() => [createTextVNode(" الأرقام والتخصص وأرقام المتابعين لا تُعدّل من هنا — تمرّ بقرار «إدارة» (curation) أو بالمراجعة، حتى لا يجرّد تعديلٌ إداري معطيات الأداء من مسار اعتمادها. ")]),
												_: 1
											})
										]),
										_: 1
									}),
									createVNode(VCardActions, { class: "px-6 pb-4" }, {
										default: withCtx(() => [
											createVNode(VSpacer),
											createVNode(VBtn, {
												variant: "text",
												onClick: ($event) => editDialog.value = false
											}, {
												default: withCtx(() => [createTextVNode("إلغاء")]),
												_: 1
											}, 8, ["onClick"]),
											createVNode(VBtn, {
												color: "primary",
												loading: editing_.value,
												onClick: submitEdit
											}, {
												default: withCtx(() => [createTextVNode("حفظ")]),
												_: 1
											}, 8, ["loading"])
										]),
										_: 1
									})
								];
							}),
							_: 1
						}, _parent, _scopeId));
						else _push(`<!---->`);
					} else return [editing.value ? (openBlock(), createBlock(VCard, { key: 0 }, {
						default: withCtx(() => [
							createVNode(VCardTitle, { class: "pt-4 px-6" }, {
								default: withCtx(() => [createTextVNode("تعديل ملف " + toDisplayString(editing.value.display_name), 1)]),
								_: 1
							}),
							createVNode(VCardText, { class: "px-6" }, {
								default: withCtx(() => [
									editError.value ? (openBlock(), createBlock(VAlert, {
										key: 0,
										type: "error",
										variant: "tonal",
										class: "mb-4"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(editError.value), 1)]),
										_: 1
									})) : createCommentVNode("", true),
									createVNode(_component_BaseTextField, {
										modelValue: editForm.username,
										"onUpdate:modelValue": ($event) => editForm.username = $event,
										label: "اسم المستخدم (Username)",
										class: "mb-3"
									}, null, 8, ["modelValue", "onUpdate:modelValue"]),
									createVNode(_component_BaseTextField, {
										modelValue: editForm.display_name,
										"onUpdate:modelValue": ($event) => editForm.display_name = $event,
										label: "اسم العرض",
										class: "mb-3"
									}, null, 8, ["modelValue", "onUpdate:modelValue"]),
									createVNode(_component_BaseTextField, {
										modelValue: editForm.bio,
										"onUpdate:modelValue": ($event) => editForm.bio = $event,
										label: "النبذة",
										multiline: "",
										rows: "3",
										class: "mb-3"
									}, null, 8, ["modelValue", "onUpdate:modelValue"]),
									createVNode(_component_BaseTextField, {
										modelValue: editForm.country_code,
										"onUpdate:modelValue": ($event) => editForm.country_code = $event,
										label: "رمز الدولة (مثال: SA)",
										maxlength: "2",
										class: "mb-3"
									}, null, 8, ["modelValue", "onUpdate:modelValue"]),
									createVNode("div", { class: "text-subtitle-2 font-weight-bold mb-2" }, "روابطه"),
									(openBlock(), createBlock(Fragment, null, renderList(SOCIAL_PLATFORMS, (platform) => {
										return createVNode("div", {
											key: platform.key,
											class: "d-flex ga-2 align-center mb-2"
										}, [createVNode("span", {
											class: "text-body-2 text-slate-600",
											style: { "width": "96px" }
										}, toDisplayString(platform.label), 1), createVNode(_component_BaseTextField, {
											modelValue: editForm.social_links[platform.key],
											"onUpdate:modelValue": ($event) => editForm.social_links[platform.key] = $event,
											label: platform.label,
											placeholder: platform.placeholder,
											"hide-details": "",
											class: "flex-grow-1"
										}, null, 8, [
											"modelValue",
											"onUpdate:modelValue",
											"label",
											"placeholder"
										])]);
									}), 64)),
									createVNode(VAlert, {
										type: "info",
										variant: "tonal",
										density: "compact",
										class: "mt-3"
									}, {
										default: withCtx(() => [createTextVNode(" الأرقام والتخصص وأرقام المتابعين لا تُعدّل من هنا — تمرّ بقرار «إدارة» (curation) أو بالمراجعة، حتى لا يجرّد تعديلٌ إداري معطيات الأداء من مسار اعتمادها. ")]),
										_: 1
									})
								]),
								_: 1
							}),
							createVNode(VCardActions, { class: "px-6 pb-4" }, {
								default: withCtx(() => [
									createVNode(VSpacer),
									createVNode(VBtn, {
										variant: "text",
										onClick: ($event) => editDialog.value = false
									}, {
										default: withCtx(() => [createTextVNode("إلغاء")]),
										_: 1
									}, 8, ["onClick"]),
									createVNode(VBtn, {
										color: "primary",
										loading: editing_.value,
										onClick: submitEdit
									}, {
										default: withCtx(() => [createTextVNode("حفظ")]),
										_: 1
									}, 8, ["loading"])
								]),
								_: 1
							})
						]),
						_: 1
					})) : createCommentVNode("", true)];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(VDialog, {
				modelValue: createUserDialog.value,
				"onUpdate:modelValue": ($event) => createUserDialog.value = $event,
				"max-width": "440px"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(VCard, null, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(VCardTitle, { class: "pt-4 px-6" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`إضافة مستخدم جديد`);
										else return [createTextVNode("إضافة مستخدم جديد")];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(VCardText, { class: "px-6" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											if (createUserError.value) _push(ssrRenderComponent(VAlert, {
												type: "error",
												variant: "tonal",
												class: "mb-4"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`${ssrInterpolate(createUserError.value)}`);
													else return [createTextVNode(toDisplayString(createUserError.value), 1)];
												}),
												_: 1
											}, _parent, _scopeId));
											else _push(`<!---->`);
											_push(ssrRenderComponent(_component_BaseTextField, {
												modelValue: newUserForm.name,
												"onUpdate:modelValue": ($event) => newUserForm.name = $event,
												label: "الاسم",
												class: "mb-3"
											}, null, _parent, _scopeId));
											_push(ssrRenderComponent(_component_BaseTextField, {
												modelValue: newUserForm.email,
												"onUpdate:modelValue": ($event) => newUserForm.email = $event,
												label: "البريد الإلكتروني",
												type: "email",
												class: "mb-3"
											}, null, _parent, _scopeId));
											_push(ssrRenderComponent(_component_BaseTextField, {
												modelValue: newUserForm.password,
												"onUpdate:modelValue": ($event) => newUserForm.password = $event,
												label: "كلمة المرور",
												type: "password"
											}, null, _parent, _scopeId));
										} else return [
											createUserError.value ? (openBlock(), createBlock(VAlert, {
												key: 0,
												type: "error",
												variant: "tonal",
												class: "mb-4"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(createUserError.value), 1)]),
												_: 1
											})) : createCommentVNode("", true),
											createVNode(_component_BaseTextField, {
												modelValue: newUserForm.name,
												"onUpdate:modelValue": ($event) => newUserForm.name = $event,
												label: "الاسم",
												class: "mb-3"
											}, null, 8, ["modelValue", "onUpdate:modelValue"]),
											createVNode(_component_BaseTextField, {
												modelValue: newUserForm.email,
												"onUpdate:modelValue": ($event) => newUserForm.email = $event,
												label: "البريد الإلكتروني",
												type: "email",
												class: "mb-3"
											}, null, 8, ["modelValue", "onUpdate:modelValue"]),
											createVNode(_component_BaseTextField, {
												modelValue: newUserForm.password,
												"onUpdate:modelValue": ($event) => newUserForm.password = $event,
												label: "كلمة المرور",
												type: "password"
											}, null, 8, ["modelValue", "onUpdate:modelValue"])
										];
									}),
									_: 1
								}, _parent, _scopeId));
								_push(ssrRenderComponent(VCardActions, { class: "px-6 pb-4" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(VSpacer, null, null, _parent, _scopeId));
											_push(ssrRenderComponent(VBtn, {
												variant: "text",
												onClick: ($event) => createUserDialog.value = false
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`إلغاء`);
													else return [createTextVNode("إلغاء")];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(VBtn, {
												color: "primary",
												loading: creatingUser.value,
												onClick: submitCreateUser
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`إنشاء`);
													else return [createTextVNode("إنشاء")];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [
											createVNode(VSpacer),
											createVNode(VBtn, {
												variant: "text",
												onClick: ($event) => createUserDialog.value = false
											}, {
												default: withCtx(() => [createTextVNode("إلغاء")]),
												_: 1
											}, 8, ["onClick"]),
											createVNode(VBtn, {
												color: "primary",
												loading: creatingUser.value,
												onClick: submitCreateUser
											}, {
												default: withCtx(() => [createTextVNode("إنشاء")]),
												_: 1
											}, 8, ["loading"])
										];
									}),
									_: 1
								}, _parent, _scopeId));
							} else return [
								createVNode(VCardTitle, { class: "pt-4 px-6" }, {
									default: withCtx(() => [createTextVNode("إضافة مستخدم جديد")]),
									_: 1
								}),
								createVNode(VCardText, { class: "px-6" }, {
									default: withCtx(() => [
										createUserError.value ? (openBlock(), createBlock(VAlert, {
											key: 0,
											type: "error",
											variant: "tonal",
											class: "mb-4"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(createUserError.value), 1)]),
											_: 1
										})) : createCommentVNode("", true),
										createVNode(_component_BaseTextField, {
											modelValue: newUserForm.name,
											"onUpdate:modelValue": ($event) => newUserForm.name = $event,
											label: "الاسم",
											class: "mb-3"
										}, null, 8, ["modelValue", "onUpdate:modelValue"]),
										createVNode(_component_BaseTextField, {
											modelValue: newUserForm.email,
											"onUpdate:modelValue": ($event) => newUserForm.email = $event,
											label: "البريد الإلكتروني",
											type: "email",
											class: "mb-3"
										}, null, 8, ["modelValue", "onUpdate:modelValue"]),
										createVNode(_component_BaseTextField, {
											modelValue: newUserForm.password,
											"onUpdate:modelValue": ($event) => newUserForm.password = $event,
											label: "كلمة المرور",
											type: "password"
										}, null, 8, ["modelValue", "onUpdate:modelValue"])
									]),
									_: 1
								}),
								createVNode(VCardActions, { class: "px-6 pb-4" }, {
									default: withCtx(() => [
										createVNode(VSpacer),
										createVNode(VBtn, {
											variant: "text",
											onClick: ($event) => createUserDialog.value = false
										}, {
											default: withCtx(() => [createTextVNode("إلغاء")]),
											_: 1
										}, 8, ["onClick"]),
										createVNode(VBtn, {
											color: "primary",
											loading: creatingUser.value,
											onClick: submitCreateUser
										}, {
											default: withCtx(() => [createTextVNode("إنشاء")]),
											_: 1
										}, 8, ["loading"])
									]),
									_: 1
								})
							];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(VCard, null, {
						default: withCtx(() => [
							createVNode(VCardTitle, { class: "pt-4 px-6" }, {
								default: withCtx(() => [createTextVNode("إضافة مستخدم جديد")]),
								_: 1
							}),
							createVNode(VCardText, { class: "px-6" }, {
								default: withCtx(() => [
									createUserError.value ? (openBlock(), createBlock(VAlert, {
										key: 0,
										type: "error",
										variant: "tonal",
										class: "mb-4"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(createUserError.value), 1)]),
										_: 1
									})) : createCommentVNode("", true),
									createVNode(_component_BaseTextField, {
										modelValue: newUserForm.name,
										"onUpdate:modelValue": ($event) => newUserForm.name = $event,
										label: "الاسم",
										class: "mb-3"
									}, null, 8, ["modelValue", "onUpdate:modelValue"]),
									createVNode(_component_BaseTextField, {
										modelValue: newUserForm.email,
										"onUpdate:modelValue": ($event) => newUserForm.email = $event,
										label: "البريد الإلكتروني",
										type: "email",
										class: "mb-3"
									}, null, 8, ["modelValue", "onUpdate:modelValue"]),
									createVNode(_component_BaseTextField, {
										modelValue: newUserForm.password,
										"onUpdate:modelValue": ($event) => newUserForm.password = $event,
										label: "كلمة المرور",
										type: "password"
									}, null, 8, ["modelValue", "onUpdate:modelValue"])
								]),
								_: 1
							}),
							createVNode(VCardActions, { class: "px-6 pb-4" }, {
								default: withCtx(() => [
									createVNode(VSpacer),
									createVNode(VBtn, {
										variant: "text",
										onClick: ($event) => createUserDialog.value = false
									}, {
										default: withCtx(() => [createTextVNode("إلغاء")]),
										_: 1
									}, 8, ["onClick"]),
									createVNode(VBtn, {
										color: "primary",
										loading: creatingUser.value,
										onClick: submitCreateUser
									}, {
										default: withCtx(() => [createTextVNode("إنشاء")]),
										_: 1
									}, 8, ["loading"])
								]),
								_: 1
							})
						]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/admin/influencers.vue
var _sfc_setup = influencers_vue_vue_type_script_setup_true_lang_default.setup;
influencers_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/influencers.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var influencers_default = influencers_vue_vue_type_script_setup_true_lang_default;

export { influencers_default as default };
//# sourceMappingURL=influencers-DN_Kg-Hn.mjs.map
