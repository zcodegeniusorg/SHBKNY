import { d as defineEventHandler, u as useRuntimeConfig } from '../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';

function escapeXml(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
const sitemap_xml = defineEventHandler(async (event) => {
  var _a, _b, _c, _d;
  const config = useRuntimeConfig(event);
  const apiBase = config.public.apiBase;
  const siteUrl = config.public.siteUrl;
  const entries = [];
  const add = (path, lastmod) => {
    entries.push(
      `  <url><loc>${escapeXml(`${siteUrl.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`)}</loc>${lastmod ? `<lastmod>${escapeXml(lastmod.slice(0, 10))}</lastmod>` : ""}</url>`
    );
  };
  add("");
  add("products");
  add("stores");
  add("categories");
  const fetchAll = async (path, pageSize = 100) => {
    var _a2, _b2, _c2, _d2;
    const out = [];
    let page = 1;
    let lastPage = 1;
    do {
      const res = await $fetch(`${apiBase}${path}&per_page=${pageSize}&page=${page}`, {
        timeout: 8e3
      });
      out.push(...(_a2 = res.data) != null ? _a2 : []);
      lastPage = (_d2 = (_c2 = (_b2 = res.meta) == null ? void 0 : _b2.pagination) == null ? void 0 : _c2.last_page) != null ? _d2 : page;
      page++;
    } while (page <= lastPage && page <= 50);
    return out;
  };
  try {
    const envelope = await $fetch(`${apiBase}/api/v1/categories`, { timeout: 8e3 });
    const walk = (nodes) => {
      var _a2;
      for (const node of nodes) {
        add(`categories/${node.slug}`);
        if ((_a2 = node.children) == null ? void 0 : _a2.length) walk(node.children);
      }
    };
    walk((_a = envelope.data) != null ? _a : []);
  } catch {
  }
  try {
    const stores = await fetchAll("/api/v1/stores?");
    for (const store of stores) add(`stores/${store.slug}`, (_b = store.updated_at) != null ? _b : void 0);
  } catch {
  }
  try {
    const products = await fetchAll("/api/v1/products?");
    for (const product of products) add(`products/${product.public_id}`, (_c = product.updated_at) != null ? _c : void 0);
  } catch {
  }
  try {
    const influencers = await fetchAll("/api/v1/influencers?sort=joined");
    for (const influencer of influencers) add(influencer.username, (_d = influencer.updated_at) != null ? _d : void 0);
  } catch {
  }
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join("\n")}
</urlset>`;
  return new Response(body, {
    headers: { "content-type": "text/xml; charset=utf-8" }
  });
});

export { sitemap_xml as default };
//# sourceMappingURL=sitemap.xml.mjs.map
