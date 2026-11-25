import { d as defineNuxtRouteMiddleware } from '../virtual/entry.mjs';
import 'nostics';
import 'nostics/formatters/ansi';
import 'vue';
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
import 'vue/server-renderer';
import 'devalue';
import '@vue/shared';
import 'pinia';
import 'fnv1a-64';
import 'object-identity';
import 'unhead/utils';

//#region app/middleware/developer.ts
/**
* حماية `/dev/plan`.
*
* الدور `developer` ليس دور لوحة إدارة ولا يملك أي صلاحية أخرى، فالفحص
* قائم بذاته. الخادم يرفض الطلب بـ403 في كل الأحوال لو مرّ من هنا خطأً
* (المسار محمي بـ`permission:dev_plans.view`).
*/
var developer_default = defineNuxtRouteMiddleware(async (to) => {});

export { developer_default as default };
//# sourceMappingURL=developer-Bh75zWVg.mjs.map
