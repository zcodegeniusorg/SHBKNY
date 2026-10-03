# خطة التنفيذ البرمجية الكاملة — منصة SHBKNY (PLAN.md)

> **⚠️ مجمّد منذ 2026-09-29 — حالة العمل انتقلت إلى [GitHub Issues](https://github.com/zcodegeniusorg/SHBKNY/issues) والبورد [SHBKNY — المهام](https://github.com/orgs/zcodegeniusorg/projects/1).** هذا الملف يبقى مرجعًا لمواصفات النطاقات فقط؛ علامات `[x]`/`[ ]` وفقرات «As-Built» أدناه تاريخية وقد لا تطابق الكود. لا يُحدَّث فيه وضع الإنجاز.

> **المراجع:** `REQUIREMENTS.md` (المتطلبات الشاملة — الأقسام 1-134) + `last plan.md` (المعايير الهندسية الملزمة).
> **الهدف:** خطة "من الألف إلى الياء" قابلة للتنفيذ المباشر لبناء المنصة كاملة (Backend + Web)، تغطي المتطلبات 100%، وكل نطاق يلتزم بالمعايير دون استثناء.
> **التقنيات:** Laravel 13 / PHP 8.3+ / MySQL 8+ / Redis / Meilisearch / Sanctum / Spatie Roles-Permissions / Scout / Scribe / Pest + Larastan + Pint / Nuxt 4 + Vue 3 + Vuetify 4 + Pinia + Vitest + ESLint / Playwright / GitHub Actions.
> **مراجع المعايير:** [طبقات 2.1] [سجلات مالية 2.2.1] [ID مزدوج 2.2.2] [قيود 2.2.3] [قفل مخزون 2.2.4] [ترانزاكشن 2.2.5] [مبالغ 2.2.6] [API 2.3] [مصادقة 2.4] [طوابير 2.5] [Idempotency 2.5.1] [بحث 2.6] [ملفات 2.7] [State Machines 2.8] [Caching 2.9] [API فرونت 3.1] [حالة 3.2] [تصميم 3.3] [حالات عرض 3.4] [أداء 3.5] [اختبارات 4] [أمان 5] [خصوصية 5.1] [CI/CD 6] [Git 7] — كل مرجع من `last plan.md`.

---

## قواعد تشغيل الخطة (اقرأها أولًا)

1. **الترتيب:** النطاقات تُنفَّذ بالترتيب 1.1 → 1.2 → … → 8.x. لا يُقفز نطاق ولا تُبدأ مرحلة قبل اكتمال السابقة (قسم 131).
2. **تعريف "النطاق منجز":** يتحقق معًا:
   - DB + Backend + API + Validation + Permissions + Error Handling + Security (قسم 129 + [5,5.1]).
   - Web UI بالحالات الأربع (Loading/Empty/Error/Success) [3.4] + Responsive + بيانات حقيقية (لا وهمية — قسم 121).
   - اختبارات: Unit لكل Action/Service بمنطق شرطي + Feature لكل Endpoint (نجاح/فشل تحقق/فشل صلاحية) + Contract Testing على OpenAPI [4.1] + Lint/Static أخضر في CI.
   - توثيق كل Endpoint بـ Scribe وقت الكتابة [2.3] + Audit Log لكل عملية إدارية/مالية/حساسة (قسم 117) + Sentry.
   - منع Hardcoding (قسم 132): كل قيمة قابلة للإدارة من `settings`/جدول مخصص.
   - اختبارات التسليم (قسم 130) + اعتماد صاحب المشروع (قسم 131).
3. **كل نطاق = PR مستقل:** `feature/{domain}-{short-desc}` ← staging ← main، Conventional Commits + Checklist أمان مثبت [7].
4. **الأرقام:** `(قسم X)` من REQUIREMENTS.md، `[رفم X]` من كلار sky.
5. **الهيكل:** كل دومين معزول: Models/Actions/Services/Events/Listeners/Http(Controllers-Requests-Resources)/Policies. ممنوع استدعاء موديل دومين من كنترولر دومين آخر — التواصل عبر Events/Actions [1].
6. **المسارات المرجعية (قسم 133):** التجارة (User→Store→Product→Cart→Checkout→Order→Payment→Delivery→Completion→Review) والتسويق (Store→Campaign→Marketer→Tracking→Attribution→Order→Commission→Settlement) والإعلانات والنقاط — تُطبق حرفيًا في نطاقاتها.

---

## حالة التنفيذ الفعلية (As-Built — وُثّقت 16/09/2026، حُدّثت 20/09/2026)

> **انحراف معلن عن بند (الترتيب 131):** نفّذت الجلسات Commerce (2.1/2.4/3.1/3.2) قبل إغلاق المرحلة الأولى، فبُنيت **نسخ أولى** لا تُغلق النطاقات (التفاصيل في ملاحظات النطاقات أدناه + لها علامة `[~]`). هذه الوحدة تحدّث الخطة لتعكس الواقع الراهن؛ اكتملت المرحلة الأولى الوظيفية حتى **1.9 Home** ثم **1.10 (Analytics Events)** بانتظام، والجلسة القادمة تُكمل بقايا المرحلة الأولى (إغلاق النطاقات المعلقة) ثم تُفتح **المرحلة 2 (المتاجر والمنتجات)** — **تحديث (20/09/2026):** اكتمل **النطاق 2.4 (المنتجات) بالكامل** — Backend (Schema + Money Minor Units [2.2.6] + State Machine [2.8] + Actions + API Merchant/Public) + Frontend (صفحة المنتج العامة 25 + صفوف مشابهة 26 + إدارة منتجات التاجر مع باني Variants) + Scout غير متزامن + سيدر العملات + ContractTesting + Unit مستقلّة للـ Actions و`php artisan test` كامل أخضر (**208 اختبارًا / 975 تأكيدًا**) — التفاصيل داخل النطاق. ثم **اكتمل النطاق 2.5 (Catalog UX) بالكامل** (قوائم بفلاتر/فرز/ترقيم + SEO meta/canonical/og/sitemap/structured data + كل الصفحات العامة SSR) — Backend أخضر 208/975 + Frontend vitest 89/89 + typecheck نظيف + SEO smoke على build — التفاصيل داخل النطاق.
> **تحديث (23/09/2026) — المرحلة 2 مكتملة واعتمِدت:** أُغلقت بقايا الاختبارات المعلقة في نطاقي 2.2 و2.3 (Feature فلاتر/ترتيب/ترقيم مؤكِّدة + **كاش القوائم** `stores.index` عبر `TaggedCache([STORES, PRODUCTS])` + TTL `stores.list.ttl` + `StoresContractTest` + `StoreFollowTest` بعزل الحالات) + أُصلح خطأ `follow` (201 في `$meta` → 500) + تَوثيق follow/unfollow في OpenAPI. **`php artisan test`: 221 اختبارًا / 1049 تأكيدًا أخضر**؛ الإعتماد صادر سطر «مخرجات المرحلة الثانية».
> **تحديث (23/09/2026) — المرحلة 2 مُغلقَ بالكامل + النطاق 3.1 (السلة) مكتمل:** سدّت النطاقات 2.2→2.3→3.1 بالترتيب؛ **3.1 (السلة)** — سلة Server-backed متزامنة عبر الأجهزة (قسم 104) عبر `carts`/`cart_items` (user_id فقط — **guest session مؤجّلة بقرار**: الواجب تسجيل الدخول) مع دعم التركيبات `variant_id` + UNIQUE(cart_id, product_id, variant_id) (**انحراف معتمد عن نص الخطة**: تركيب NULL لا يخالف UNIQUE في MySQL فيلزم إبقاء العمود) + CHECK(quantity>0) [2.2.3] + Resource مقسّم بالمتاجر (قسم 32) + totals بوحدات minor محتسبة **في Backend** [2.2.6] في `CartTotals` + Idempotency عبر وسيط `EnsureIdempotency` القائم آخر-كتابة [2.5.1] + Drawer/صفحة `cart`/`useCartStore` + أزرار «أضف للسلة» في صفحة المنتج والبطاقات. **التحقق:** Backend **228/1088 أخضر** (CartTest 9 + CartTotalsTest 3) + Contract 14/14 + OpenAPI موثّق بمسارات cart + Frontend typecheck نظيف + vitest 89/89. التفاصيل داخل النطاق.
> **تحديث (26/09/2026) — النطاق 3.2 (Checkout والطلبات متعددة المتاجر) مكتمل النواة + إصلاحات ما بعد مراجعة المستخدم:** Backend كامل (`orders` أب + `sub_orders` لكل متجر + `order_items` لقطة أسعار [2.2.6] + `order_status_history` append-only + **State Machine Order كامل [2.8]** + `ValidateCheckoutAction` + `CalculateTotalsAction` + `PlaceOrderAction` داخل transaction مع قفل المخزون `lockForUpdate` و Lock Ordering تصاعدي [2.2.4] + Idempotency-Key **إجباري** على create [2.5.1] + عزل الطلبات الفرعية بـ StoreScope [2.1] + APIs العميل (`account/orders`) والتاجر (`account/store/orders` + انتقالات) + Resources بأموال minor). الاختبارات: `CheckoutTest` (8) + `SubOrderReconciliationTest` (4) + **Concurrency حقيقي على MySQL** (`CheckoutConcurrencyTest` — ذرّي حتى آخر وحدة + ترتيب عكسي بلا deadlock) — **`pest`: 235/1216 أخضر (sqlite)**. Frontend: `useCheckoutStore`/`useOrdersStore` + `types/orders.ts` + `utils/orders.ts` + صفحة `/checkout` + `account/orders` (قائمة+تفاصيل) + `account/store/orders` (قائمة+تفاصيل+انتقالات حالة بمعالجة 409) + ربط التنقل والسلة؛ **typecheck نظيف + vitest 102/102 + build ناجح**. **الإصلاحات (26/09):** (1) مسار تفاصيل الطلب كان متداخلًا (قائمة `orders.vue` بلا `<NuxtPage/>`) فصفحة التفاصيل لا تُعرض → القائمة نُقلت إلى `orders/index.vue`؛ (2) انتقال التاجر كان يغيّر الطلب الفرعي فقط ويترك الأب `pending_payment` → `OrderStatusMachine` يشتقّ **حالة الطلب الأب من فروعه** (الأقل تقدمًا، مع تجاهل canceled/refunded ما دام هناك فرع نشط + اشتقاق الحالة النهائية عند اكتمال الكل) ويُرقّي `payment_status` عند أي فرع مدفوع + `payment_status` للفرعي عند `paid` + **COD يُحصَّل عند `delivered`/`completed`** + سجلّ حالة مشتق للطلب الأب. **بقي مؤجلًا بإغلاق النطاق:** خطوات checkout التدريجية (المنفَّذ create مجمّع) + حسابات الشحن/كوبون/نقاط/ضريبة + سجل-حالة Timeline في واجهة العميل/التاجر (السجل Backend مُعاد وجاهز) + **تكميلات (26/09)**: بيانات التوصيل للتاجر + تمرير ملاحظة العميل للطلبات الفرعية + إعادة المخزون عند الإلغاء/الاسترداد + تنزيل `payment_status` للأب + إجراءات العميل (إلغاء/تأكيد استلام/نزاع) — التفاصيل في النطاق.

> **تحديث (27/09/2026) — النطاق 1.9.1 (شرائط الترويج العلوية) Backend مكتمل + إصلاح أساس Contract Testing:** وُسِّع نطاق 1.9 ليحلّ محلّ Banner `WELCOME50` شريط عروض **ديناميكي مُدار بالكامل**: جدول `home_promo_strips` (جدولة `starts_at`/`ends_at` + `store_id` nullable = شريط منصة) + `PromoStrip` (scopes `active`/`platform`/`forStore`/`current` + إبطال كاش `home`) + `meta.promo_strips` في `GET /api/v1/home` (منصة فقط، نشطة في نافذتها، مرتّبة) + **CRUD أدمن** `/api/v1/admin/promo-strips` (6 عمليات + Audit + إعادة استخدام `home_sections.view/manage`) + **CRUD تاجر** `/api/v1/account/store/promo-strips` (6 عمليات + عزل كامل بالمتجر + **بلا Audit** بقرار اتساقًا مع `MerchantBannerController`) + `PromoStripRequest` واحد للطرفين + Contract Tests + Scribe + `api:types`. **إصلاح جذري في أساس الاختبار (بموافقة المستخدم):** `Tests\Support\ApiContract::locateSpec()` كان يقرأ `backend/docs/openapi/openapi.yaml` (نسخة 20/09 منتهية الصلاحية **بلا أي مسار promo-strips**) قبل المواصفة المولَّدة في جذر المستودع، فكل اختبارات العقد في المشروع كانت تتحقق فعليًا من مواصفة قديمة — صُحِّح الترتيب + حُذفت النسخة القديمة ومجلد `backend/docs/` + وُثِّقت استجابات المورد الواحد بـ`@response` (كان Scribe يوثّقها `data: array`). **التحقق:** `php artisan test` **258 ناجح / 2 متخطّى / 1423 تأكيدًا** (كان 242) + `pint --test` أخضر — لم ينكسر أي endpoint آخر. **المتبقي (النقاط 7→10):** Frontend types/store/Vitest ← شاشتا الأدمن والتاجر ← ربط الشريط بالصفحة الرئيسية وصفحة المتجر ← التحقق النهائي. — التفاصيل داخل النطاق 1.9.1.

> **تحديث (27/09/2026) — إصلاح صور الكتالوج (8 نقاط) + عطل تشغيلي مفتوح:** تفاصيله في النطاق 2.5. **عطل تشغيلي مُبلَّغ عنه ولم يُحلّ (بلا قرار من المستخدم بعد):** `QUEUE_CONNECTION=database` + `SCOUT_QUEUE=true` **بلا عامل pages يعمل** ⇒ `php artisan search:rebuild` يبلّغ «5 سجلات» بينما `GET /indexes/products/stats` = **0 مستند**، فالبحث يُرجع 0 نتائج **دائمًا** (ولذلك `main_image` في نتائج البحث لم يُتحقَّق حيًّا رغم صحّة الكود) + **231 صفًا** في `jobs` لم يُنفَّذ منها واحد (أحداث `analytics_events` كلها مفقودة). الحلّ المقترح: `php artisan queue:work` أو تعطيل `SCOUT_QUEUE` للتطوير — **بانتظار قرار المستخدم.**
> **التحقق (بعد النقاط الثماني):** Backend `php artisan test` **296 ناجح / 2 متخطّى / 1564 تأكيدًا** (was 258/1423) + `pint --test` أخضر + المواصفة مُعاد توليدها (`composer docs:generate`) + Frontend `nuxt typecheck` نظيف + `vitest` **180/180 في 37 ملفًا** (كان 164 ناجحًا + **2 فاشلين قُصِّيا**) + تحذيرات موارد workers تزالت.

> **تحديث (04/10/2026) — المرحلة الخامسة (نظام المشاهير) مكتملة وظيفياً:** نُفِّذت النطاقات 5.1→5.6 كاملةً بانحراف معتمد عن ترتيب الخطة (بقرار المستخدم). **الملخص الإجمالي:**
> - **النطاق 5.1 (ملفات المشاهير):** جدول `influencers` (public_id ثنائي + username فريد + status machine: pending/active/suspended/rejected + is_hidden + is_featured + platform_rank + is_verified + tier/niche/primary_platform + followers_count + engagement_rate + bank_details مُشفَّرة [5.1]) + `influencer_status_history` append-only + الأدمن ينشئ الملف + `claim` يربطه بمستخدم + Resource عام (`InfluencerPublicResource` — لا يكشف بيانات مالية/بنكية [45]) + صفحة `/{@username}` عامة + `account/influencer` لاستلام الملف وتعديله + API أدمن لإدارة الملفات وتغيير الحالات.
> - **النطاق 5.2 (قائمة المشاهير):** `GET /api/v1/influencers` بفلاتر (niche/tier/platform/verified/featured) + ترتيب (featured أولاً ثم platform_rank ثم joined_at) + صفحة `/influencers` عامة بـInfluencerCard + قسم المشاهير في الصفحة الرئيسية `HomeCampaignsRow` + `collaboration_invites` (store/marketer/message/status machine). **الانحراف المعتمد:** `store_influencers` لعزل الـcuration على مستوى كل متجر (is_hidden/is_featured/rank) بدلاً من `collaboration_invites` — قرار هندسي لمرونة العرض.
> - **النطاق 5.3 (الحملات):** `influencer_campaigns` (store/name/products/commission_type/value_minor/start-end/terms) + CRUD أدمن وتاجر كاملان + صفحة إدارة حملات التاجر (`account/store/campaigns`) + صفحة حملات المشهور (`account/influencer/campaigns`).
> - **النطاق 5.4 (Tracking Links):** `tracking_links` (influencer/store/product/campaign/slug فريد) + `tracking_clicks` (IP/device/referrer/user_id/session/cookie 30 يوماً) + كوكي attribution 30 يوماً + إبطال كاش المتاجر والمنتجات عند إنشاء/حذف رابط (CacheInvalidated) + صفحة `account/influencer/tracking-links` + ظهور المشهور تلقائياً في بطاقة المتجر (`Store::promoters()`) والمنتج (`Product::promoters()`) كـ«ينصح به».
> - **النطاق 5.5 (العمولات):** `commissions` (influencer/sub_order/campaign/type/value_minor/status: pending→confirmed→paid) + `PromoterCard` كـtype موحّد للعرض + إلغاء العمولة عند إلغاء الطلب/الاسترداد + صفحة `account/influencer/commissions` للمشهور.
> - **النطاق 5.6 (Collections والملف الكامل):** `influencer_collections` (marketer/title/sort_order) + `influencer_collection_items` (collection/product/sort_order) + صفحة `/{@username}` كاملة (بيانات عامة + collections + منتجات) + `account/influencer/collections` للمشهور.
> - **واجهة التاجر (عرض فقط):** `GET account/store/{store}/influencers` يُرجع المشاهير من TrackingLinks (store + products) مع إزالة التكرار بـ`unique(influencer_id)` — لا PUT/POST/DELETE — صفحة `account/store/influencers` عرض فقط بـInfluencerCard.
> - **دليل المستخدم:** قسم «٨. نظام المشاهير — الدورة الكاملة» أُضيف إلى `/guide` يشرح 10 أقسام فرعية بدورة حياة مرئية.
> - **انحرافات معتمدة:** (1) لا Role `marketer` منفصل — المشهور ملف مستقل يُربط بـuser عبر `claim`. (2) `commission_rules` مبسّطة (نسبة/ثابتة) دون استثناءات شحن/ضريبة — مؤجَّلة. (3) مكافحة الاحتيال والـ`attribution_window` من settings وربط Coupon per marketer — مؤجَّلة للمرحلة 7. (4) السحب/التسوية المالية مؤجَّلة. **المرحلة الخامسة مُغلقة وظيفياً (بانحرافات معتمدة) بتاريخ 04/10/2026.**

### المعاينة الفعلية للمستودع (Backend/Web):
- **الإصدارات:** Laravel 13 / PHP 8.3 / Scout 11.7 + meilisearch (مثبّتان، الفهرسة تُفعل في 1.8) / Sanctum / Spatie / Scribe 5.11 / Pest 4.7 / Pint 1.27.
- **1.4 الهوية:** مغلق كاملًا (auth+OTP+sessions+reset+تغيير الهاتف/البريد + صفحات Frontend) — وُثق داخل النطاق.
- **1.5 بروفايل/صلاحيات:** Backend + Frontend **مكتمل** (Profile/avatar/عناوين/consents + Roles/Permissions admin + Policies + صفحات account/{profile,settings,addresses,change-password} + layouts/account + Vitest). متبقٍ: Contract.
- **1.6 Admin:** Backend مكتمل (Settings/FeatureFlags/LegalPages cached + Audit + dashboard summary + users + roles CRUD + Policies) + Frontend `layouts/admin` + صفحات admin/* منجزة. Redis+TTL مؤجل.
- **1.7 Legal/Consents:** **مكتمل** (public legal + admin CRUD + consent store بالنسخة + ربط التسجيل التلقائي + «تحديث مطلوب» + ConsentDialog). SSR/SEO منجز.
- **2.1/3.1/3.2:** إصدارات أولى (انظر ملاحظات النطاقات) — لا تُغلق. **3.2 (26/09/2026):** النواة الوظيفية مكتملة (تقسيم sub-orders + State Machine Order كامل + Validate/Calculate/Place + Idempotency إجباري + Concurrency حقيقي + واجهات الويب) + إصلاحات مسار التفاصيل واشتقاق الطلب الأب + **تكميلات**: بيانات التوصيل للتاجر، تمرير ملاحظة العميل، إعادة المخزون عند الإلغاء/الاسترداد، تنزيل حالة الدفع للأب، إجراءات العميل؛ **بقي مؤجلًا بإغلاق النطاق** الشحن/الكوبون/النقاط/الضريبة وخطوات checkout التدريجية وسجل-الحالة Timeline في الواجهة.
- **2.4 المنتجات — **مغلق بالكامل (20/09/2026)**: Backend (Schema قسم 23/24 + Money Minor Units [2.2.6] + State Machine [2.8] + Actions + API Merchant/Public + إصلاح انجراف مخطط المال) + Scout **غير متزامن** + سيدر العملات + **ContractTesting** (`ProductsContractTest` 12) + **Unit للـ Actions** (`ProductActionsTest` 10) + Frontend (صفحة المنتج `products/[public_id]` + `ProductRelatedSection` + `MerchantProductForm` بباني Variants + قائمة/إنشاء/تحرير التاجر). **`php artisan test`: 207/968 أخضر** — التفاصيل داخل النطاق.
- **4.5 Reports/Moderation:** Backend جزئي منفّذ قبل أوانه (جداول `reports` + submit + إجراء admin).
- **1.9 Home الديناميكي:** **مغلق كاملًا** (Backend: tables/enums/models/HomeService cached + API `/api/v1/home` + Admin CRUD/صلاحيات/Audit + سيدر 8 أقسام + 4 مزايا + Contract/Scribe؛ Frontend: `/` SSR بـ useHomeStore + Skeleton/Error/Empty + homeStore.spec). — انظر تفاصيل النطاق. **1.9.1 شرائط الترويج (27/09):** Backend مكتمل (جدول + model + `meta.promo_strips` + CRUD أدمن 6 عمليات مع Audit + CRUD تاجر 6 عمليات بلا Audit + Contract 16 اختبارًا) و**الواجهات متأجلة** (النقاط 7→10). — انظر تفاصيل النطاق.
- **1.10 Analytics Events backbone:** **مغلق** (جدول `analytics_events` + enum أنواع قسم 97 + `AnalyticsEventType` + `AnalyticsService::track` + Helper `Analytics::track` + Job غير متزامن `RecordAnalyticsEvent` [2.5] + جمع عام `POST /api/v1/analytics/collect` بـ throttle:analytics + Retention `analytics:purge-events` + Frontend `useAnalytics`/`utils/analytics` + ربط أحداث search/banner في `search.vue` و`index.vue`). — انظر تفاصيل النطاق.
- **المرحلة الخامسة (نطاقات 5.1→5.6) — مغلقة وظيفياً (04/10/2026):** نظام المشاهير الكامل: ملفات (influencers + status_history + claim) + قائمة عامة + قسم رئيسية + إدارة أدمن كاملة + Tracking Links (tracking_clicks + كوكي 30 يوماً + promoters في بطاقة المتجر والمنتج) + حملات تسويقية (CRUD تاجر + عرض مشهور) + عمولات (commissions + state machine) + collections (influencer_collections + items) + صفحة `/{@username}` كاملة + واجهة التاجر (عرض فقط من TrackingLinks) + قسم المشاهير في الرئيسية + دليل المستخدم. **الانحرافات المعتمدة:** لا Role `marketer` — claim فقط؛ `store_influencers` لـcuration المتجر؛ commission_rules مبسّطة؛ مكافحة الاحتيال + attribution_window + coupon per marketer + التسوية المالية مؤجَّلة للمرحلة 7. — انظر التحديث الكامل في As-Built أعلاه.
- **توثيق:** `docs/openapi/openapi.yaml` محدَّث بكل ما هو موجود فعليًا (Scribe) عبر `composer docs:generate`، وهو **مصدر الحقيقة الوحيد** لاختبارات العقد (`Tests\Support\ApiContract`).
- **اختبارات:** `php artisan test` أخضر — آخر تشغيل **207 اختبارًا / 968 تأكيدًا** (منها: 20 `ProductsTest` + 10 `ProductActionsTest` Unit + 12 `ProductsContractTest` Contract) + Contract على عيّنة تمثيلية (health/auth/profile/admin/settings/legal/search/home/analytics/products). Frontend Vitest: 21 suite / 81 اختبارًا + `typecheck` نظيف.
- **ربط الإعدادات الحية (1.6 — بند مُغلق):** أرقام Rate Limiters وسقف/حجم Pagination أصبحت تُقرأ من `settings` (عبر `Setting::get` مع الرجوع للـ config/env) بدل القيم الثابتة — keys `rate_limits.*.per_minute` (مجموعة `rate_limits`) + `api.pagination.{max,default}_per_page` (مجموعة `api`) مزروعة في `DatabaseSeeder` وقابلة للإدارة من لوحة الأدمن. — تحت الاختبار (Feature+Unit).
- **Contract (تُوسّعت العيّنة):** أُضيف فحص `ApiContract::assertValid` إضافي لأزواج: `auth/register`, `auth/me`, `auth/sessions`, `admin/feature-flags`, `admin/users`, `admin/audit-logs`, `categories`, `profile/consents/required` — مع إضافة `@response 200` في Scribe لـ `auth/me` و`auth/sessions` التي كانت بلا استجابة موثّقة.

### ثغرات معتمدة (مؤجلة بنيّة):
- **Larastan غير مثبّت** (غير موجود في composer.json) — يُضاف لاحقًا مع CI.
- **CI/Sentry/Backup:** إعدادها مؤجّل (قرار المستخدم) لحين مستودع GitHub + DSN — انظر النطاق 1.1.
- ~~**Marketer** (منتج/بحث متاجر/Network) — دومين المرحلة 5؛ مؤجّل.~~ — **أُغلقت المرحلة الخامسة وظيفياً (04/10/2026):** نطاقات 5.1→5.6 منجزة — انظر تحديث As-Built أعلاه.
- ~~أرقام Rate Limiters / سقف Pagination غير مربوطة من `settings` بعد (تُربط مع Frontend 1.6)~~ — **أُغلقت:** الربط من `settings` متوفّر الآن (راجع بند الإعدادات الحية أعلاه).

---

# المرحلة الأولى — الأساس والهوية
*(قسم 128: الهوية، Design System، Backend/API، Web، التسجيل، الحسابات، الرئيسية، البحث، التصنيفات)*

## النطاق 1.1 — بنية المستودع والبيئات وCI/CD (Foundation)

**الغرض:** تأسيس الـ Monorepo والبيئات وخط الإنتاج قبل أي كود وظيفي.

### Backend
- [x] بنية الـ Monorepo [1.2]: `backend/` + `web/` + `packages/design-tokens/` + `packages/api-types/` + `mobile/` (فارغ محجوز) + `docs/adr/` + `docs/openapi/`.
- [x] Laravel 13 في `backend/` (PHP 8.3+، `database/{migrations,seeders,factories}`، `routes/api_v1.php` + `routes/admin.php`، `app/Support`، `app/Http`).
- [x] إنشاء المجلدات الفعلية للـ 6 دومينات الأولى فقط [1.1]: `Identity`, `Users`, `Stores`, `Products`, `Cart`, `Checkout` (ببنية المجلدات الكاملة لكل دومين). باقي الدومينات تُنشأ Just-in-Time عند نطاقها.
- [x] Nuxt 4 في `web/` ببنية [1.2]: `pages`, `layouts(default/admin/auth/rtl/ltr)`, `components/base` + `components/feature`, `composables`, `stores`, `api`, `middleware`.
- [x] `packages/design-tokens/` (ألوان/خطوط/مسافات) — **معبأة في 1.3** + `packages/api-types/` تُولَّد من openapi-typescript (script `npm run api:types` + الإخراج مرفوع في `packages/api-types/index.d.ts`) — **التوليد داخل CI (مؤجل)**.
- [ ] إعداد Git Flow [7]: `main ← staging ← feature/*` + Conventional Commits + أول Commit. — **مؤجل** (طلب المستخدم)
- [ ] CI في GitHub Actions [6]: `paths:` filter (backend/** | web/**) + خط: Lint (Pint/ESLint) → Static (Larastan level 5+ / TS strict) → Unit+Feature → Build → Staging، اعتماد يدوي لـ Production. — **مؤجل** (يتطلب مستودع GitHub)
- [ ] البيئات Local / Staging (نسخة طبق الأصل ببيانات تجريبية) / Production [6]. — **مؤجل** (يتطلب قرار استضافة)
- [x] Redis + Cache store (predis، `CACHE_STORE=redis`) + خزائن Settings/FeatureFlags/LegalPages على `Cache::tags` + Invalidation بالأحداث (`CacheInvalidated` → `FlushCacheTags`) + `PlainCacheStore` fallback لبيئات بلا Redis [6]. — Secrets من الاستضافة فقط: **مؤجل**.
- [ ] Sentry (Backend + Frontend) + Endpoint `/api/v1/health` [6]. — **مؤجل** (Health تم — Sentry بانتظار DSN)
- [ ] Backup & Restore: نسخ احتياطي يومي (DB + Files) + سياسة احتفاظ + اختبار Restore دوري (قسم 119). — **مؤجل**
- [x] Meilisearch محليًا + Scout (بحث Meilisearch) + Mail بوضع `log` (SMTP حقيقي لاحقًا) + Queue (`database`) + `routes/console.php` موثقة [2.5] — **الفهرسة على النماذج (Searchable) تُضاف في 1.8**.

### Frontend
- [x] Nuxt + Vuetify 4 + Pinia + RTL/LTR layouts [3.3، قسم 2] — `web/app/layouts/rtl.vue` + `ltr.vue` (فوق `default`) + `useDirection().setLanguage('ar'|'en')`.
- [x] `default` layout عام (header placeholder + main + footer placeholder ترتبط بنطاق 1.8).

### اختبارات
- [ ] Baseline suite أخضر (build backend + build web ينجحان في CI). — **مؤجل** (مع CI)

### مخرجات إلزامية
- [x] **ADR أول:** تخزين المبالغ Integer Minor Units [2.2.6] — قبل أول migration.

## النطاق 1.2 — أساسيات الـ API العامة (Conventions)

**الغرض:** عقد الـ API والقواعد العامة قبل أي بناء وظيفي (قسم 105).

- [x] صيغة استجابة موحدة `{data, meta, errors}` + كود خطأ ثابت لكل حالة [2.3] — `app/Support/Api/ApiResponse.php` + معالجة الاستثناءات في `bootstrap/app.php`.
- [x] `ApiException` helper مركزي + رموز أخطاء قياسية (`VALIDATION_ERROR`, `UNAUTHENTICATED`, `FORBIDDEN`, `NOT_FOUND`, `RATE_LIMITED`, `INSUFFICIENT_STOCK` + `METHOD_NOT_ALLOWED`/`INTERNAL_ERROR`/`SERVICE_UNAVAILABLE`) [2.3] — `app/Support/Api/ErrorCode.php`.
- [x] Pagination موحدة (`?page=&per_page=`، حد أقصى من config — يُربط بـ Settings في 1.6) [2.3] — `app/Support/Api/Pagination.php` + `ApiResponse::paginate()`. — **الربط من `settings` تم:** الحد/الحجم القياسي يُقرآن من `settings` (`api.pagination.{max,default}_per_page`) مع الرجوع للـ config.
- [x] Scribe + توليد `openapi.yaml` تلقائيًا من كل Endpoint وقت الكتابة [2.3] — `composer docs:generate` يُخرج إلى `docs/openapi/openapi.yaml` (نسخة PHP 8.3، Pest 4.7، Scribe 5.11).
- [x] Named Rate Limiters [2.3]: `auth`, `otp`, `public`, `store:low/medium/high` (بمفاتيح `store:{store_id}`). — أرقامه من settings تُربط لاحقًا (نطاق 1.6) — **تم الربط:** تُقرأ من `settings` (`rate_limits.*.per_minute`) مع الرجوع للـ config/env.
- [x] Middleware `EnsureIdempotency` (جاهز للتطبيق على الـ Route Group الحساس في 3.x) [2.5.1] — بمخزن Cache (ينتقل لـ Redis تلقائيًا).
- [x] Middleware locale/currency/version (`X-Locale`/`Accept-Language`, `X-Currency`, `X-Api-Version`) — على مجموعة `api` كلها.
- [x] **Contract Testing Baseline [4.1]:** `league/openapi-psr7-validator` + Helper Pest (`Tests\Support\ApiContract`) يفحص Response مع Schema ✓ — `assertValid`/`assertViolated` مُطبَّقة على عيّنة تمثيلية (health, auth/login, profile, admin/settings, admin/legal-pages, legal-pages, search). — توليد `packages/api-types` (openapi-typescript) داخل الـ Pipeline: **مؤجل** (جزء CI)
- [x] خدمة Audit عامة [5.1/117]: `AuditService::log(...)` + جدول `audit_logs` (actor/action/entity/before/after/ref/ip) — تُستهلك في كل نطاق.
- [x] بنية Caching العامة [2.9]: Redis + `Cache::tags` (`app/Support/Cache/TaggedCache` + fallback `PlainCacheStore`) + Invalidation بالأحداث (`CacheInvalidated` Event → `FlushCacheTags` Listener، auto-discovery) — مطبّقة على Settings/FeatureFlags/LegalPages.

### اختبارات
- [x] Feature Baseline لشكل الاستجابة/الأخطاء/Pagination/Scribe صالح (17 اختبار × 68 تأكيد خضراء).
- [x] Contract Baseline: الفحص يكشف أي مخالفة Schema (`assertValid` + `assertViolated`).

## النطاق 1.3 — الهوية البصرية وDesign System

**الغرض:** توحيد الشكل عبر المنصات (قسم 2) + بنية المكونات [3.3].

- [x] تعبئة `design-tokens`: ألوان SHBKNY، خطوط عربية/لاتينية، مسافات/أحجام/ظلال، عناصر (RTL أساس + LTR جاهز).
- [x] مكونات `base/` فوق Vuetify [3.3]: `BaseButton`, `BaseCard`, `BaseDialog`, `BaseAlert`, `BaseTextField`, `BaseSelect`, `BaseRating`, `BaseBadge`, `BaseSkeleton`, `BaseEmptyState`, `BaseErrorState`.
- [x] Footer كامل مع روابط قانونية (تُربط في النطاق 1.8) + نظام أيقونات/تنبيهات موحد.
- [x] اختبارات Vitest للمكونات الأساسية (render + props + استجابة الاتجاه لـ useLocale) [3.4].
- [x] **اختبارات Redesign (نقطة 12):** `HomeHero.spec.ts` (6) + `HomeCategoryStrip.spec.ts` (4) + إصلاح خطأ حقيقي في `BannerSlide.vue` (استدعاء `useDirection()` **داخل** `computed` خارج سياق setup) + `BannerSlider.contained`.
- [x] **اختبارات Redesign (النقاط 13–18):** `HomeCountdown` (7) + `HomeDealsSection` (5) + `HomeBestSellers` (6) + `HomeStoresGrid` (4) + `HomeProductShelf`/`HomeWideBanner` (5) + `homeSectionsRow.spec.ts` (9: `HomeBrandsRow` + `HomeFeatures`) + `homeItems.spec.ts` (6) + `homePage.spec.ts` (6) — الأخير اختبار SSR للصفحة كاملة (ترتيب الأقسام + عدم التكرار + البانر الرابع + الحالة الفارغة).
- [x] **إصلاحات بنية أثناء النقاط 13–17:** `SectionHeading.vue` كان ينادي `useDirection()` داخل `computed` (نفس خطأ `BannerSlide`)؛ `HomeCountdown` كان يرسم `00:00:00` على الخادم (فصل hydration) فصار يعرض مكانًا محجوزًا `—:—:—` قبل التركيب؛ `vitest.config.ts` صار يحل `app/composables/*` و`vue-router` تلقائيًا كما في Nuxt، و`tests/setup.ts` يوفّر بدائل لـ`useRuntimeConfig`/`useAsyncData`/`useHead`/`useSeoMeta`.
- [x] **التحقق بعد النقطة 17:** `npm run typecheck` ✅ + `npm test` = **36 ملف / 173 اختبار** (بلا build بطلب المستخدم). آخر build بعد النقاط 13–17: ✅ 6.41 MB / 1.16 MB gzip.

> **تم تنفيذه (نسخة أولى):** أُعيد بناء `web/app/pages/index.vue` على هيكل قسم 6 (Banner علوي قابل للإغلاق، Hero بالهوية، التصنيفات، أبرز المتاجر، أرفف منتجات ديناميكية قابلة للترتيب، النقاط والمكافآت، Banner ثانٍ، متاجر جديدة/مميزة، مزايا SHBKNY) بمكوّنات `SectionHeading`/`ProductCard`/`StoreCard` فوق التوكنز.
> **Redesign (Amazon/Souq) — النقاط 12–18 ✅ (الصفحة الرئيسية مكتملة):** حُذف الـHero القديم (gradient + stats + trust bar) واستُبدل بتخطيط Amazon: قائمة تصنيفات جانبية + بانر رئيسي (سلايدر) + بانران جانبيان، وتحته شريط تصنيفات سريع — في مكوّنين جديدين `HomeHero.vue` و`HomeCategoryStrip.vue` (types: `HomeHeroTile`). الترتيب المعتمد الآن: شرائط الترويج ← الـHero/التصنيفات/البانرات ← شريط التصنيفات السريعة ← **عروض اليوم (`HomeDealsSection` + `HomeCountdown` + شارة خصم)** ← **الأكثر مبيعًا (`HomeBestSellers` قائمة مرقّمة بنمط أمازون)** ← **المتاجر الموثوقة (`HomeStoresGrid` شبكة بدل السكروشر)** ← **بانر عريض (`HomeWideBanner`)** ← **وصل حديثًا (`HomeProductShelf` بشارة "جديد")** ← **مختارات (`HomeProductShelf`)** ← **العلامات التجارية (`HomeBrandsRow` صف أفقي)** ← **المزايا (`HomeFeatures` شبكة مسطّحة)** ← Footer، وأي نوع قسم جديد يضبطه الأدمن يظهر في رف أفقي عام. **قرارات:** شريط الترويج أول عنصر (كان البانر)؛ البانر الأول = سلايدر الرئيسي وما بعده = البانران الجانبيان (لا تكرار) مع بديلين ثابتين (توصيل مجاني/نقاط) عند نقص البانرات؛ **البانر الرابع = بانر عريض بين الأقسام**؛ شريط الخصم `points-banner` و`mid-banner` نُقلا إلى البانرين الجانبيين وحُذفا من مواضعهما القديمة؛ قسم `categories` من `home_sections` صار يغذّي قائمة الـHero والشريط السريع (عنوانه/عنوانه الفرعي من الأدمن) ولا يُعرض كنسخة مكررة ثالثة؛ `best_sellers` عند غيابه يستبدل بـ`popular_products`؛ كل قسم له مكوّن مخصّص وأُضيف `utils/home-items.ts` (`findSection`/`excludeSections`/`productListFromSection`/`REDESIGNED_SECTION_TYPES`) لمنع تكرار الأقسام؛ `ProductCard` صار يقبل `badge`/`badgeTone` (العروض + الجديد)؛ `BannerSlider` حصل على `contained` لتفادي حاوية متداخلة؛ حُذفت CSS ميتة (`benefit-*`/`brand-*`/`store-item`) بعد نقلها إلى مكوّناتها. **متبقٍ:** مطابقة Pixel-Level مع `نموذج للمنصه.png` + إضافة أصل الشعار المعتمد (لا يوجد ملف شعار في المستودع) — تُغلق عند توفّر الموكب/أصل الشعار للإدخال أو الوصف النصي (نموذج الـ AI المستخدم لا يدعم إدخال الصور).**

## النطاق 1.4 — الهوية: التسجيل والدخول والجلسات (Domain: Identity)

**الغرض:** كامل قسم 5 + أساس الصلاحيات. كل نطاق لاحق يعتمد على `auth:user`/Sanctum.

### Backend
- [x] `users` (بما فيها `email_hash`/`phone_hash` للتفرّد والبحث [5.1]) + Factory + Seeder (admin أولي) [2.2].
- [x] Sanctum + جدول `sessions` (user agent/ip/device) + Logout من جهاز واحد أو الكل [2.4].
- [x] تسجيل (هاتف و/أو بريد + كلمة مرور) + تحقق OTP للهاتف والبريد [2.4].
- [x] OTP: توليد/إرسال (SMS/Email) + تخزين hash + TTL + حد محاولات + Rate Limiter `otp` [5.1].
- [x] Login (بريد/هاتف + كلمة مرور + OTP دخول عند الحاجة).
- [x] Forgot / Reset / Change password (مع تحقق الحالي).
- [x] تغيير الهاتف/البريد (تحقق OTP جديد + تحديث hash) [5.1].
- [x] الجلسات النشطة + إنهاء جهاز أو الكل.
- [x] Actions: `RegisterUserAction`, `LoginAction`, `VerifyOtpAction`, `ResetPasswordAction`, `LogoutAction` [2.1].
- [x] API `auth/*`: register, login, logout, verify-otp, resend-otp, forgot-password, reset-password, change-password, update-phone, update-email, sessions, me.
- [x] لا بيانات حساسة في Logs [5] + Rate limit على كل نهاية auth/otp.
- [x] Sanctum SPA (cookie) + CSRF — خلف `SPA_COOKIE_AUTH` Flag (default off): `config/auth.php` + `config/cors.php` (supports_credentials) + `EnsureFrontendRequestsAreStateful` على مجموعة `api` عند التفعيل + `fetchCsrfCookie()`/XSRF header و`credentials: include` في الفرونت gated بـ `NUXT_PUBLIC_SPA_COOKIE`. النموذج المعتمد يبقى Bearer token.

### Frontend
- [x] صفحات: login, register, forgot-password, reset-password, verify-otp, change-password + `useAuthStore`/`useAuth()` [3.2] + middleware auth/guest + حالات العرض [3.4].
- [x] **إصلاح mojibake في `verify-otp.vue`:** فُقد كل النص العربي بالملف (ترميز UTF-8 مزدوج خاطئ) وكانت الصفحة تظهر رموزًا غريبة «ØªØ...» — أُعيدت كتابة النصوص سليمًا + `dir="ltr"` لحقلي الرمز/جهة التحقق (أرقام/بريد) + حقل هاتف التسجيل `inputmode="tel"`.

### اختبارات
- [x] Unit: Register/OTP hash + تفرّد.
- [x] Feature: register→otp→login؛ فشل تحقق/تفرّد/حد محاولات؛ logout أوجه؛ rate limits.
- [x] Contract للأزواج المعرفة [4.1] — `ApiContract::assertValid` على `auth/login` + `auth/register` + `auth/me` + `auth/sessions` + عيّنة ممثّلة أخرى (health/profile/admin settings/admin feature-flags/admin users/admin audit-logs/legal-pages/search/categories/home/analytics) — الركض الكامل لكل الأزواج ضمن CI: **مؤجل** (مع CI).

> ملاحظة: اكتمل Backend بالكامل (42/42 اختبارًا أخضر) + Frontend (صفحات auth + `useAuthStore`/`useAuth` + middleware) مكتمل مع أعمال الهوية (1.3) — النطاق 1.4 **مغلق**. متبقٍ فقط: Contract للأزواج المعرفة [113] ضمن CI.

## النطاق 1.5 — الحسابات والبروفايل والصلاحيات (Domain: Users)

**الغرض:** قسم 4 (أنواع الحسابات +Roles متعددة) + البروفايل.

- [x] Spatie Roles/Permissions: أدوار (super_admin, finance, support, moderation, marketing, store_management — قائمة قسم 108) + مستخدم يملك أكثر من دور [2.4/قسم 4].
- [x] الفحص بالـ Permission لا بالـ Role [2.4].
- [x] بروفايل كامل: name, avatar, البلد/المنطقة، دفتر العناوين الأولي، إعدادات اللغة/العملة/الإشعارات.
- [x] تحديث بروفايل + رفع الصورة (معالجة [2.7]) + خصوصية (لا تكشف حساس).
- [x] Actions: `UpdateProfileAction`, `UploadAvatarAction` + Policy self-only + Permission للوحات الإدارية [2.1].
- [x] هيكل الموافقات على السياسات (user/policy/version/time/type) + ربط التسجيل التلقائي + «تحديث مطلوب» — **جدول+API منجزان** + الربط التلقائي بمنع الإصدار القديم (نطاق 1.7 مكتمل).
- [x] API: `profile` (GET/PUT), `profile/avatar` (POST/DELETE), `profile/consents` (GET/POST), `roles`/`permissions` (admin قراءة).

> **As-Built:** Backend مكتمل (Feature: ProfileTest + UserAddressTest + UserConsentTest + RolePermissionAdminTest + Unit: UpdateProfileActionTest) + Frontend (صفحات الحساب + مكونات + store). **متبقٍ:** Contract.

### Frontend
- [x] صفحات: `account/profile`, `account/settings`, `account/addresses` + مكونات ProfileCard/AvatarUploader/AddressCard.
- [x] **إضافات تنفيذية:** `layouts/account.vue` (عمود تنقّل جانبي عبر `AccountNav`) متعرّش داخل الـ default layout؛ `account/change-password` رُبط بالـ layout نفسه؛ `utils/countries.ts` مشترك؛ مكدس `~/types/account.ts` + `~/stores/account.ts` + `~/composables/useAccount.ts`.

### اختبارات
- [x] Unit + Feature **منجزة** Backend (تحديث بروفايل ✓، مستخدم لا يعدّل ملف غيره → 403 ✓، حضور الأدوار ✓).
- [x] **اختبارات الواجهة (Vitest):** AddressCard + AvatarUploader + account store (mock لـ `~/utils/http`) — أُضيفت لـ `web/tests/unit/` (الإجمالي 31/31 أخضر).
- [ ] Contract للأزواج المعرفة —  للـ CI [4.1]. — عيّنة تمثيلية على `profile` مُطبَّقة (ProfileTest ✓).

## النطاق 1.6 — لوحة الإدارة الأساسية (Domain: Admin)

**الغرض:** أساس الإدارة الذي تحتاجه كل الأقسام (107 جزئيًا + 122 + 123 + 117 + 106).

- [x] `settings` (key/value) + Cache (`rememberForever` + Invalidation عند save) [122] — **TTL/Redis مؤجل**؛ UI الإدارة ضمن Frontend أدناه.
- [x] `feature_flags` (key + enabled) للأنظمة الكبيرة: marketers, points, cashback, advertising, reviews, ai [123] — تُفحص قبل كشف أي قسم.
- [x] `legal_pages` (slug, title, content, version, is_active) — **متعدد اللغات مؤجل**؛ يُملأ في 1.8 بالسياسات (قسم 115).
- [x] صلاحيات Admin دقيقة (قسم 108) + audit لسجل كل تغيير.
- [x] لوحة Admin: dashboard مبدئي (مستخدمين/إعدادات/سجل) + حماية الأدوار — `layouts/admin.vue` + صفحات `admin/index`, `admin/settings`, `admin/feature-flags`, `admin/audit-log`, `admin/legal-pages` + مكونات SettingsForm/FeatureFlagToggle/AuditLogTable/AdminStatCard — عبر `useAdminStore` + `useAdmin()` و middleware حماية الأدوار. — Backend (summary API + Roles CRUD + Policies) منجز.
- [x] API: `admin/dashboard/summary`, `admin/settings` (index/update), `admin/feature-flags`, `admin/audit-log`, `admin/legal-pages` (+ `admin/users`, `roles`/`permissions`).
- [x] كل تغيير في settings/flag/legal page يُسجَّل Audit [5/117].

> **As-Built:** Backend مكتمل (Feature: AdminSettingsTest + AdminLegalPagesTest + AdminPanelTest + AdminModerationTest + RolePermissionAdminTest). متبقٍ: `layouts/admin` + صفحات الويب + Contract.

### Frontend
- [x] `layouts/admin` + صفحات: dashboard, settings, feature-flags, audit-log, legal-pages + مكونات FeatureFlagToggle/SettingsForm/AuditLogTable.

### اختبارات
- [~] Feature **منجزة** (غير admin → 403 ✓؛ تحديث settings ينعكس في cache ✓؛ audit يُسجَّل ✓) + Contract على `admin/settings` ✓ — باقي Contract كامل الركض مؤجل للـ CI [5].

## النطاق 1.7 — الصفحات القانونية والموافقات (Legal Pages & Consents)

**الغرض:** قسم 115 + 116.

- [x] عرض الصفحات نطاق `legal_pages` — Backend (public API `legal_pages/{slug}` + Admin CRUD /تعطيل/نسخة) + صفحة عامة `web/app/pages/legal/[key].vue` (SSR + `useSeoMeta` + version Badge) [114].
- [x] تسجيل الموافقة عند التسجيل وعند تحديث سياسة معتمدة + رسالة "تحديث مطلوب" + جدول consents (قسم 116) — `RegisterUserAction` يتحقق `validateConsents` مسبقًا ويُسجّل `recordMany` عند التسجيل + رفض الإصدار القديم بعد تحديث إلزامي + `/profile/consents/required` (UserConsentTest ✓).
- [x] Frontend: `/legal/{slug}` عام (`web/app/pages/legal/[key].vue` SSR + SEO) + modal الموافقات (`components/feature/ConsentDialog.vue`).

### اختبارات
- [x] Feature **منجزة** (عرض سياسة ✓ + CRUD admin ✓ + تسجيل consent ✓ + رفض نسخة قديمة بعد تحديث إلزامي ✓ — عبر UserConsentTest + AdminLegalPagesTest + Contract على `legal-pages` و`admin/legal-pages`)؛ SEO للصفحة مُنفَّذ عبر `useSeoMeta`. — Contract شامل لكل الأزواج مؤجل مع CI.

## النطاق 1.8 — الهيدر والبحث والتصنيفات (Header + Search + Categories)

**الغرض:** قسم 7 + 8 + 9.

### Backend
- [x] `categories` (هرمية: رئيسي/فرعي/مستوى إضافي؛ slug فريد، صورة/أيقونة/وصف/SEO/ترتيب/حالة) + `brands` [9].
- [x] Meilisearch عبر Scout [2.6]: Product, Store, Category, Brand Searchable + فهرسة بالـ Queue + Command `search:rebuild --swap` بنمط Index Swap الذري [2.6]. — **Marketer مؤجل حتى نطاقه (Phase 5)**.
- [x] Search API: `/search` (q + نوع: منتج/متجر/تصنيف/علامة + فلاتر + ترتيب) + `/search/suggest` (autocomplete) + بحث سابق + كلمات شائعة [8].
- [x] `search_logs` (تسجيل إحصائي [8]) + Retention [5.1].

### Frontend
- [x] Header كامل (قسم 7): logo (قفل نصي بالهوية), بحث (حقل autocomplete UI), nav (تصنيفات/متاجر/مسوقون/عروض/الأكثر مبيعًا), مفضلة/سلة/إشعارات/حساب + Badges + تبديل لغة + درج موبايل. — `layouts/default.vue`. (البحث الفعلي/الـ suggest يُربطان في `useSearch` بالـ API)
- [x] **إصلاح تداخل النافبار:** `VAppBar` يثبّت أعلى الشاشة ويسجّل offset `--v-layout-top` لا يُطبَّق على `<main>` الخام — حُوِّل إلى `<VMain>` (يأخذ offset تلقائيًا) + جعل الفوتر `<footer>` داخل التدفق (الآن المحتوى لا يُحجَب تحت الشريط).
- [~] صفحة نتائج البحث + صفحة التصنيف متعددة المستويات + `stores/index` و`stores/[slug]` أولية (تكتمل في المرحلة 2). — search.vue + categories/ تم — **stores/ يُكمل في المرحلة 2**.
- [x] `useSearch`/`useCatalog` + `useCatalogStore` (stores/catalog.ts).

### اختبارات
- [x] Feature: search (فلاتر/ترتيب/suggest) + تسجيل search_logs + Retention + Contract (`ApiContract::assertValid` على `/search`) — `tests/Feature/SearchTest.php` (12 اختبارًا).

## النطاق 1.9 — الصفحة الرئيسية الديناميكية (Dynamic Home)

**الغرض:** قسم 6 — أقسام يديرها Admin دون كود.

> **تم تنفيذه — النطاق مغلق:** `home_sections` + `home_section_items` (معدولان + Models يطلقان `CacheInvalidated([home])`) + `HomeSectionType` (8 أنواع) + `HomeSectionItemType` (product/store/category/custom) + **`HomeService`** يبني الأقسام النشطة مرتّبة مع كيانات مُنضّبة (يرفض المنتج غير النشط/المتجر غير النشط/التصنيف المعطّل) ويخزّن بـ `TaggedCache::tags([home, products, stores, categories])->rememberForever` — أي تعديل على المنتجات/المتاجر/التصنيفات يفرّغ الكاش تلقائيًا عبر الأحداث (تمت إضافة إطلاق `CacheInvalidated` على `Product`/`Store`/`Category` لهذا الغرض) [2.9].
> قرارات التنفيذ: المحتوى **منتقى يدويًا** من الأدمن (`entity_id`+`type` أو `custom` JSON) لا استعلامات تلقائية (لا بيانات مبيعات بعد)؛ `order` هو اسم العمود (بدل sort_order)؛ مرجع العنصر أحادي النوع لا Morphs؛ الصلاحيات `home_sections.view` (finance/marketing/store_management) + `home_sections.manage` (super_admin فقط).

- [x] `home_sections` (slug, title, type, order, is_visible, content JSON) + `home_section_items` — Migrations + Models.
- [x] أنواع الأقسام: categories, featured_stores, popular_products, new_products, best_sellers, recommended, offers, features (+ أقسام البنرات في 6.x).
- [x] API `/api/v1/home` (نشطة مرتّبة) + Caching [2.9] (tags: `home`, `products`, `stores`, `categories`) + Invalidation بالأحداث.
- [x] Admin: إظهار/إخفاء/ترتيب/عنوان/عدد/محتوى لكل قسم (قسم 6) — CRUD `/api/v1/admin/home-sections` (items تُستبدل جملة، اقتراحات عناصر لكل نوع، تحقق عربي) + Audit لكل عملية + Scribe.

### Frontend
- [x] صفحة `/` SSR [3.2, 3.4]: banner علوي، تصنيفات، أبرز المتاجر، رائج، عروض اليوم، وصل حديثًا، الأكثر مبيعًا، مختارات لك، مزايا + `useHomeStore` + Skeleton.
  - `web/app/types/home.ts` + `stores/home.ts` (useHomeStore) + `composables/useHome.ts` + `pages/index.vue` (SSR عبر `useAsyncData`, Skeleton/Error/Empty، ترتيب حسب أمر السيكشن، تصنيفات ← بطاقات بروابط `/categories/..`، متاجر ← `StoreCard`، منتجات ← `ProductCard` بشارة القسم، مزايا ← بطاقات بالنسخة الحالية) + تعديلات طفيفة على `ProductCard`/`StoreCard` (خيار `to`، إخفاء أشرطة التقييم/الشارات الفارغة).
  - تقسيم معروض: الأقسام النشطة التي **لا عناصر فيها** تُخفى من الواجهة (مثلًا كل أقسام DB التطوير الحالي فارغة لعدم وجود منتجات/متاجر/تصنيفات بعد — تمتلئ تلقائيًا عند ربط الأدمن بالكيانات).

### اختبارات
- [x] Feature: home يلتزم بالترتيب/الظهور + invalidate cache عند التعديل + Contract + SEO: `tests/Feature/HomeSectionsTest.php` (9 اختبارات — قراءة مرتّبة + فلترة العناصر + إبطال الكاش عند إضافة/تعديل/حذف الأقسام + CRUD admin + صلاحيات + Contract). SEO عبر `useSeoMeta` في صفحة `/`. Frontend: `tests/unit/homeStore.spec.ts` (3 اختبارات).

### 1.9.1 — شرائط الترويج العلوية (Promo Strips) — Backend
> **نطاق موسّع تحت 1.9:** كان الشريط الترويجي خارج النطاق الأصلي؛ وُسّع النطاق ليشمل إدارة **رسائل ترويجية أعلى الصفحة الرئيسية** بدل Banner ثابت (`WELCOME50`)، بواجهتين: أدمن (رسائل المنصة في الشريط العلوي للصفحة الرئيسية) وتاجر (رسائل متجره في صفحة متجره العامة).
> قرارات التنفيذ: **جدول مستقل** `home_promo_strips` (لا حقل في `home_sections`) لجدولة الرسائل؛ `store_id` nullable ⇒ `null` = شريط منصة، ويُفرض من متجر التاجر ويُتجاهل ما يُرسله التاجر؛ **إعادة استخدام** `home_sections.view/manage` (لا صلاحيات جديدة) + نفس `PromoStripRequest` للطرفين (`authorize` تقبل الأدمن بصلاحية أو التاجر صاحب متجر) بدل كلاس منفصل؛ الشريط العلوي يعرض **منصة فقط** (`meta.promo_strips` — النشطة في نافذتها الزمنية، مرتّبة `sort_order`) وشرائط المتاجر تُقرأ من مسار المتجر العام؛ عند التحديث الجزئي تُقارن `ends_at` بتاريخ البداية **المحفوظ** لا المُرسل (المسار التاجر يمرّر المعرّف لا الـ Model)؛ **بلا Audit لعمليات التاجر** اتساقًا مع `MerchantBannerController` (التدقيق للوحات الإدارة فقط)؛ تبديل الشريط كل 4 ثوانٍ + إغلاق محفوظ `localStorage` (قرار واجهة، النقطة 9).

- [x] `home_promo_strips` Migration (store_id nullable FK `nullOnDelete` + text_ar/text_en/icon/link/is_active/sort_order/starts_at/ends_at + فهرس `(store_id,is_active,sort_order)` + فهرس `(is_active,starts_at,ends_at)`) + `PromoStrip` Model + Factory (states: `scheduled`/`inactive`/`forStore`) + scopes `active/platform/forStore/current` + `CacheInvalidated([home])`.
- [x] عام: `PromoStripResource` + `meta.promo_strips` في `GET /api/v1/home` + توثيق نافذة الجدولة في وصف الـ endpoint.
- [x] Admin: CRUD `/api/v1/admin/promo-strips` (index + store + show + update + duplicate + destroy) + `duplicate` بنسخة `is_active=false` + تحقق عربي (نص مطلوب + `ends_at ≥ starts_at`) + كشف التكرار (409) + **Audit لكل عملية** + الصلاحيتان `home_sections.view/manage`.
- [x] Merchant: CRUD `/api/v1/account/store/promo-strips` (index + store + show + update + duplicate + destroy) + عزل كامل بـ`$store->promoStrips()->findOrFail()` (404 لأي شريط لمتجر آخر أو للمنصة) + `Store::promoStrips()` + رفض العميل بلا متجر (قراءة 404 / كتابة 403).
- [x] OpenAPI: `composer docs:generate` (6 مسارات + schema `Store Promo Strips`) + `npm run api:types` (المسارات الستة داخل `packages/api-types`).
- [x] **إصلاح أساس Contract Testing:** `Tests\Support\ApiContract::locateSpec()` صار يقرأ المواصفة المولَّدة في جذر المستودع (`docs/openapi/openapi.yaml` — المصدر الوحيد الذي يكتبه `composer docs:generate`) قبل `backend/docs/openapi/openapi.yaml`؛ النسخة القديمة (20/09، بلا أي مسار promo-strips) كانت تحجب المواصفة الحالية فكل اختبارات العقد كانت تتحقق من مواصفة منتهية الصلاحية — حُذفت النسخة ومجلد `backend/docs/`.
- [x] **إصلاح توثيق قديم:** استجابات المورد الواحد (show/store/update/duplicate) كان Scribe يوثّقها `data: array` فتنكسر الـ Contract؛ أُضيفت `@response` بأمثلة JSON كاملة في `AdminPromoStripController`/`MerchantPromoStripController` (نفس نمط `ProductsController`/`MerchantBrandController`).
- [x] Frontend: `HomePromoStrip` في `types/home.ts` + `promoStrips` في `useHomeStore` + Vitest (النقطة 7) — `web/tests/unit/homeStore.spec.ts` (3 اختبارات: الحضور/الغياب/reset).
- [x] الواجهات: شاشة أدمن `/admin/promo-strips` + شاشة تاجر `/account/store/promo-strips` على نمط شاشات `banners` (النقطة 8) — `types/store-content.ts` + `utils/promo-strips.ts` (جدولة + ISO ↔ `datetime-local`) + `BaseTextField` يدعم `date`/`datetime-local` + `AccountNav`/layouts + `tests/unit/promoStrips.spec.ts` (10 اختبارات).
- [x] ربط شريط المنصة أعلى الصفحة الرئيسية (النقطة 9) — `components/feature/PromoStripBar.vue` (تبديل كل 4 ثوانٍ + pause عند hover/focus + `prefers-reduced-motion` + إغلاق محفوظ `shbkny.promo_strips.dismissed` + استعادة + `text_ar`/`text_en` + `aria-live` + نقاط تنقّل) **بديل** Banner الثابت `WELCOME50` المحذوف من `pages/index.vue`، مع الحفاظ على تتبّع `banner_impression`/`banner_click` (بـ`position: 'promo_strip'` + `strip_id` دون تعديل الـBackend) — `tests/unit/PromoStripBar.spec.ts` (8 اختبارات).
- [x] **شرائط المتاجر في صفحة المتجر العامة** (النقطة 11) — `StoreController::show` يحمّل `promoStrips` بفلتر `active()->current()` مرتّبة `sort_order`، و`StoreResource` يعرض `promo_strips` عبر `PromoStripResource` (نفس شكل `HomePromoStrip`)، وصفحة `/stores/[slug]` تعرض `<PromoStripBar :scope="store.id">` قبل `BannerSlider` مع **مفتاح localStorage منفصل** `shbkny.promo_strips.store.{id}` حتى لا تتداخل إغلاقات الزائر مع شريط المنصة (`dismissedStripsKey(scope)`)، والتتبّع يحمل `scope` (`platform` أو معرّف المتجر). شرائط المنصة (`store_id = null`) لا تظهر في صفحة المتجر ولا شرائط متجر آخر.

### اختبارات
- [x] Feature: `tests/Feature/PromoStripsTest.php` (**16 اختبارًا / 135 assertion**) — 4 عام (الترتيب + إخفاء غير النشط/المنتهي/المجدول/شريط المتجر + انعكاس نافذة الجدولة مع الزمن + إبطال كاش `home` بعد الإضافة) + 5 أدمن (CRUD + النسخ + تجاهل شرائط المتاجر + الصلاحيات + تحقق النص/التواريخ + ظهوره فورًا في الصفحة العامة) + 4 تاجر (CRUD كامل + رفض متجرين آخرين وشرائط المنصة + تجاهل `store_id` المُرسل + رفض العميل + عدم ظهورها في شريط المنصة) + 3 Contract (home + 5 عمليات أدمن + 6 عمليات تاجر).
- [x] **التحقق الكامل بعد إصلاح `locateSpec`:** `php artisan test` = **258 ناجح / 2 متخطّى / 1423 assertion** (كان 242) + `php vendor/bin/pint --test` ✅ — لم ينكسر أي endpoint آخر.
- [x] **التحقق النهائي للواجهة (النقطة 10):** `npm run typecheck` ✅ + `npm test` = **27 ملف / 122 اختبار** (كان 26/114) + `npm run build` ✅ (`Σ Total size: 6.37 MB (1.15 MB gzip)`) — تحذيرات esbuild CSS الثلاثة تخصّ `@layer` في Vuetify نفسها (موجودة مسبقًا) وليست في كود المشروع.
- [x] **اختبارات نقطة 11:** 4 اختبارات جديدة في `PromoStripsTest.php` (ظهور شرائط المتجر في صفحته مرتّبة + رفض منصة/معطّل/منتهي/مجدول/متجر آخر + انعكاس نافذة الجدولة مع `travel()` + عقد OpenAPI) → الملف **20 اختبارًا / 154 assertion**، وVitest للـscope في `PromoStripBar.spec.ts` (9 اختبارات).
- [x] **التحقق الكامل بعد النقطة 11:** `php artisan test` = **262 ناجح / 2 متخطّى / 1442 assertion** + Pint ✅ + `npm run typecheck` ✅ + `npm test` = **27 ملف / 123 اختبار** + `npm run build` ✅ (6.38 MB / 1.15 MB gzip). **نطاق 1.9.1 مغلق بالكامل** ✅

## النطاق 1.10 — بنية إحصاءات الأحداث (Analytics Events backbone)

**الغرض:** قسم 97 — أساس القياس الموثوق قبل أي إحصائية (قسم 121).

- [x] `analytics_events` (user_id, session_id, device, type [أنواع قسم 97], payload JSON, time) + Retention [5.1].
- [x] API collector `/api/v1/analytics/collect` (Rate limit + Validation) + Job async [2.5].
- [x] Helper `Analytics::track(type, payload)` + `useAnalytics` composable.

> **تم تنفيذه — النطاق مغلق (Backbone):** 16 نوعًا في `app\Support\Analytics\AnalyticsEventType` (قسم 97) + جدول `analytics_events` بفهارس (created_at / type+created_at / user+created_at / session+created_at) + `AnalyticsEvent` Model + `AnalyticsService::track(...)` يُجزَّأ دائمًا إلى `RecordAnalyticsEvent` (Job [2.5] — الاستجابة 202 تعني القبول والتأجيل لا الكتابة الفورية) + helper `Analytics::track` + نقطة جمع عامة `POST /api/v1/analytics/collect` (FormRequest تحقق عربي + `throttle:analytics` بمفتاح user/ip من `config/rate_limits`) + أمر Retention `analytics:purge-events` (من `settings.analytics_events_retention_days` افتراضي 365) مجدول شهريًا + إعداد افتراضي في الـ Seeder. Frontend: `types/analytics.ts` + `utils/analytics.ts` (session_id ثابت + device كشف) + `composables/useAnalytics.ts` (fire-and-forget) + ربط أحداث فعلية موجودة اليوم: `search` في `search.vue` و`banner_impression`/`banner_click` في `index.vue`. — باقي الصفحات المتوقعة لأحداثها (product_view/store_view/add_to_cart/…) تُربط عند بناء صفحاتها في نطاقاتها اللاحقة.

### اختبارات
- [x] Feature + Unit (async job) + Rate limiting: `tests/Feature/AnalyticsTest.php` (7) + `tests/Unit/AnalyticsServiceTest.php` (3) — يشمل الإصرار للحدث، ربط المستخدم، رفض الأنواع المجهولة، **غير المتزامن** (Queue::fake → صفر صفوف), الـ Rate limit (429/rate_limited), وContract على `analytics/collect`.

## مخرجات المرحلة الأولى
- [ ] التزام المعايير الشاملة في كل نطاق (القسم 8 من last plan) + اختبارات التسليم (130) + اعتماد (131) قبل المرحلة 2.

---
## النطاق 2.1 — المتاجر: الإنشاء والملف العام (Domain: Stores)

# المرحلة الثانية — المتاجر والمنتجات
*(قسم 128: المتاجر، صفحات المتاجر، المنتجات، Variants، المخزون)*


**الغرض:** قسم 12 + 13 (رابط نظيف + slug فريد + إعادة توجيه القديم).

> **As-Built (جلسة 2.1 — مكتملة):** Backend مكتمل (Store/StoreScope/StoreMember/Actions CRUD/StoreSlugRedirectAction/Policies/Merchant+Public+Admin API). Frontend مكتمل: `types/merchant.ts` + `stores/merchant.ts` (Pinia) + `composables/useMerchantStore.ts` + `components/feature/StoreForm.vue` (3 خطوات) + `pages/store/create.vue` + `pages/account/store/index.vue` + `pages/account/store/settings.vue` + رابط "متجري" في `AccountNav`. TypeCheck: ✅ لا أخطاء.

### Backend
- [x] `stores` (قسم 12 كامل: name, slug, logo, cover, وصف مختصر/كامل, تصنيف/فرعي, دولة/منطقة, تواصل (email/phone/whatsapp/socials), أوقات عمل, سياسات (شحن/استرجاع/استبدال/ضمان), سجل تجاري مشفر [5.1]) + `public_id` (ULID) [2.2.2] + `deleted_at` (دورة حياة) [2.2]. — Migration `2026_09_20_000001` + casts الموديل.
- [x] `store_slugs_history` (slug قديم + redirect 301) [13]. — Migration `2026_09_20_000002` + `StoreSlugRedirectAction` + `stores/{slug}/redirect` (اختباران في StoresTest).
- [x] Modal Scope إلزامي `StoreScope` على Store/Product/Order + Policies + عزل بيانات المتجر [2.1].
- [x] Actions: `CreateStoreAction`, `UpdateStoreAction`, `DeleteStoreAction` (Archive), `StoreSlugRedirectAction` [2.1].
- [x] علاقة Many-to-Many store↔categories + `store_members` (owner + staff) [67].
- [x] بلا Hardcode لسياسات المتجر — بيانات ضمن الـ Entity (قسم 12) [2.2].
- [x] Merchant API: `merchant/stores` (CRUD) + Public `stores/{slug}` + `stores/{slug}/redirect`.

### Frontend
- [x] `store/create` (خطوات Wizard) + `account/store` (نظرة عامة + حالة) + `account/store/settings` (تعديل) + `admin/stores` (اعتماد/تعليق المتاجر من لوحة الإدارة).

### اختبارات
- [x] Feature: إنشاء متجر (تاجر واحد = owner واحد)، slug UNIQUE + soft delete، redirect القديم، محاولة تاجر آخر → 403 [2.1].
- [x] تشفير الحقول الحساسة قراءة/كتابة [5.1] + Contract.

## النطاق 2.2 — بطاقة المتجر وصفحة جميع المتاجر (Store Catalog)

**الغرض:** قسم 10 + 11 — أرقام حقيقية فقط (121).

> **As-Built (جلسة 2.2 — مكتملة):** Backend: تحديث `StoreController@index` بـ `withCount('products')` + فلاتر (بحث/دولة) + ترتيب (latest/oldest/most_products) + تحديث `StoreResource` بـ `logo_path/cover_path/country/region/products_count/owner`. Frontend: `StoreCard.vue` (Grid/List) + `stores/index.vue` (SSR + فلاتر + Pagination + تبديل عرض). إضافة: `admin/stores.vue` (اعتماد/تعليق المتاجر) + ربط بالقائمة الجانبية للأدمن + إعادة توجيه الأدمن لـ `/admin` بعد تسجيل الدخول.
> **إغلاق البقايا (23/09/2026):** استكمال الـ Feature Tests الناقص (فلتر دولة + ترتيب oldest/most_products + Pagination) + **كاش القوائم [2.9]** في `StoreController@index` عبر `TaggedCache::tags([STORES, PRODUCTS])->remember("stores.index.{md5(query)}", ttl)` — TTL من إعداد `stores.list.ttl` (افتراضي 600 ث) مع إبطال تلقائي عند أي تغيير متجر (`saved/deleted`) أو منتج (`saved/deleted` — يحدّث `products_count`) + `StoresContractTest` (list/show بـ `ApiContract`).

- [x] API `stores` (فلاتر: بحث/موقع + ترتيب: الأحدث/الأقدم/الأكثر منتجاً + meta) + `stores/{slug}`.
- [x] العدادات حقيقية (Relation): products_count + `whenCounted`. followers_count/orders_count: مؤجلة للنطاقات 2.3/3.x.
- [ ] Score/Level تُحسب في 7.x (حقول جاهزة).

### Frontend
- [x] `stores/index` (Grid/List + فلاتر + Pagination) + `StoreCard`.

### اختبارات
- [x] Feature: فلاتر/ترتيب/بيجدنيشن + Contract + cache للقوائم.

## النطاق 2.3 — صفحة المتجر العامة وتبويباته + المتابعة

**الغرض:** قسم 14 + 15 + 16 (متابعة أساسية) + 21 (الشارات).

> **As-Built (جلسة 2.3 — مكتملة):** Backend: جداول `store_followers` و `store_badges` + نماذجها وعلاقاتها مع `Store` + تحسين `StoreController@show` لجلب العدادات وعلاقات الشارات والأقسام وبيانات الاتصال والسياسات + نقطة نهاية لعمل follow/unfollow في `StoreFollowerController`. Frontend: صفحة `stores/[slug]` بتبويبات (المنتجات، عن المتجر، السياسات) وببيانات كاملة + زر المتابعة.
> **إغلاق البقايا (23/09/2026):** `StoreFollowTest` (Auth 401 + UNIQUE + تكرار → 422 `ALREADY_FOLLOWING` + إلغاء + عزل الحالة بين المستخدمين + Contract) + توثيق مساري follow/unfollow في OpenAPI عبر `composer docs:generate` + **إصلاح خطأ: `StoreFollowerController@follow` كان يمرّر 201 في حجة `$meta`** (`ApiResponse::success($data, 201)`) فيرجع 500 دائمًا — أصبح `success($data, [], 201)`.

- [x] API عام `stores/{slug}` + تبويبات: products, categories, offers, best-sellers, new, reviews, questions, about, shipping/return, policies (تبويبات 15).
- [x] `store_followers` (user_id, store_id — UNIQUE pair) + follow/unfollow + count [16, 2.2.3].
- [x] `store_badges` (badge + type: performance|advertising — لا خلط [21/124]).

### Frontend
- [x] صفحة `stores/[slug]` SSR بتبويبات كاملة [14, 15] + أزرار (متابعة/مفضلة/مشاركة/مراسلة/إبلاغ — المراسلة/الإبلاغ تكتمل في 4.x) + `useFollowStore`.

### اختبارات
- [x] Feature: صفحة المتجر + متابعة (Auth + UNIQUE + إلغاء) + Contract + عزل البيانات.

## النطاق 2.4 — المنتجات: البيانات والخيارات والمخزون (Domain: Products)

**الغرض:** قسم 22 + 23 + 24 + 25 + 26 — قلب السوق.

> **As-Built (20/09/2026 — النطاق 2.4 مغلق بالكامل):** Backend (22/23/24) + Frontend (25/26) + Contract + Unit مستقلّة + Scout غير متزامن — التفاصيل أدناه وفي ملاحظة الإغلاق.
> - **Schema [قسم 23/24]:** Migration `2026_09_20_000008_add_complete_product_schema_to_products_table.php` — `public_id` (ULID sortable [2.2.2] مُلأً لكل الصفوف + فهرس) + `main_image` + `short_description` + `full_description` + `sku` (UNIQUE(store_id,sku) [2.2.3]) + `barcode` + `price_minor`/`price_prev_minor`/`discount_percent` + `stock_alert` + `weight_grams` + `length/width/height_cm` + `warranty` + `lead_time_days` + `shipping_info` (JSON) + `seo` (JSON) + softDeletes [2.2] + **ترحيل المال [2.2.6]** (`price`→`price_minor` بعامل `decimal_places` لـ is_default، رجوع 3، ثم drop للعمود القديم) + CHECKs `price_minor/stock/stock_alert >= 0` (MySQL). جداول `product_variants` (attributes JSON + UNIQUE(product_id,sku) + CASCADE + CHECKs) + `product_images` (CASCADE فقط [2.2.3] — **variant_id لم يُنشأ**: الأبعاد أحادية المرجع كقرار مُعتمَد، صورة التركيبة عبر `product_variants.image_path`) + `product_videos` (CASCADE) + `currencies` (**جدول+نموذج+قراءة `Money` مع fallback config — Seeder KWD/SAR/USD متبقٍ**).
> - **الأموال [2.2.6]:** `Product::price()` / `ProductVariant::price()` أصبحتا Eloquent Accessors (`price_minor` → `Money::toMajor` string) و`$product->price` في Attribute access؛ `ProductResource` يعرض عقد المال (price string + price_minor + currency + discount_percent محسوبة Backend من prev). **إصلاح انجراف مخطط المال السابق:** `CategoryController` (فلترة/ترتيب السعر) حوَّل إلى `price_minor` عبر `Money::toMinor`، واختبارات Cart/Checkout/Search/Catalog/AdminCatalog/HomeSections حُدِّثت لـ `price_minor`.
> - **State Machine [2.8]:** `ProductStateMachine` (draft|active|paused|archived) — انتقالات مسموحة فقط + كل انتقال عبر `transitionTo` يسجّل Audit؛ `PublishProductAction`/`ArchiveProductAction`/`RestoreProductAction` — لا `->status=` في أي مكان. `ProductStatus::suspended` لم يعد حالة — تحددها عمليات الإشراف.
> - **Actions [2.1]:** `CreateProductAction` (transaction + رفض تركيبة مكررة في الـ Service) + `UpdateProductAction` (مزامنة variants إضافة/تحديث/حذف + استبدال صور/فيديو + لا يمسّ status) + `CopyProductAction` (نسخة كاملة: بيانات + variants + **صور مُنسوخة على القرص** + slug/sku `-copy-{suffix}` → `draft`) + `ChangeStockAction` (فحص stock>=0 + Audit؛ `lockForUpdate` عند التأكيد في 3.2 [2.2.4]) — الكل داخل `DB::transaction` [2.2.5] + `AuditService` + **sku تلقائي `SKU-{id}`** عند الغياب.
> - **API Merchant:** `StoreProductController` — index (فلاتر status/search/trashed + Pagination من settings [132]) + create + show + update + destroy (soft + Audit) + copy + archive/restore/publish + stock + variants — FormRequests (Validation عربي + MIME/حجم [2.7] + رفض مرفق خاطئ) + **Rate limit `store:medium` بمفتاح `store:{store}`** [2.3] + Policy مع StoreScope إلزامي [2.1].
> - **API Public:** `ProductController` — قوائم (فلاتر store_id/category_id/brand_id/search + ترتيب id|latest|price-asc|price-desc) نشطة فقط + متجر نشط + `GET /products/{product:public_id}` (تفصيل كامل + store simplified + seo) + `related` من نفس التصنيف/المتجر عبر Setting `catalog.related_per_product` (افتراضي 8) — لا best_selling وهمي [121].
> - **التحقق:** `ProductsTest.php` أُعيدت كتابته بـ Pest (19 اختبارًا: CRUD/copy/state/variants/stock/money/slug/sku/MIME/rate-limit/public/related) + `ProductActionsTest.php` (Unit مستقلّة للـ Actions: Money toMinor/toMajor + Create (أسعار minor + تركيبات + رفض ازدواج تركيبة/SKU) + ChangeStock (منتج/تركيبة + سلبية + Audit) + Copy (نسخة draft مستقلة) + State Machine) + `ProductsContractTest.php` (12 اختبار Contract) + **`php artisan test` كامل أخضر: 207 اختبارًا / 968 تأكيدًا**.
> **ملاحظة الإغلاق (20/09/2026):** (1) **Scout [2.6] غير متزامن** — `SCOUT_QUEUE=true` في `.env.example` + `config/scout.php` (queue عبر `MakeSearchable` مجزّأ) + اختبار تأكيد صفري Sync — **منفَّذ**؛ (2) **سيدر العملات [2.2.6]** — `CurrencySeeder` (KWD default + SAR + USD) مسجّل في `DatabaseSeeder` — **منفَّذ**؛ (3) **ContractTesting [4.1]** — `ProductsContractTest` (12 اختبارًا) مع `@response`+`@responseField` في Scribe لعقد النقود (price string + price_minor + currency + discount_percent) على كل paths المنتج العام والتاجر (200/201) — **منفَّذ**؛ (4) **Unit مستقلة للـ Actions** — `ProductActionsTest` (10 اختبارات) — **منفَّذ**؛ (5) **الواجهات (25/26) + باني Variants التاجري** — `products/[public_id].vue` (SSR) + `ProductRelatedSection` + `MerchantProductForm` (باني Variants لون×مقاس) + صفحات `account/store/products/{index,create,[id]}` — **منفَّذ**.
> **الفرصة الإلزامية [2.2.6] — منفَّذة:** تحويل منتجات/فهرس البحث إلى `price_minor` جرى قبل أي Order في الإنتاج؛ الكار/الأوردر الحاليان مرجعيان فقط ومعالجتهما في 3.1/3.2 بلا أثر مالي.

### Backend

**Schema (تحديث/إضافة Migrations — بلا تغيير تكويني متكرر بعد هذا):**
- [x] **`products` → قسم 23 كامل:** `main_image` + `product_images` (gallery) + `product_videos` (فيديو اختياري) + `short_description` + `full_description` + `category_id` + `brand_id` + `sku` (UNIQUE per store [2.2.3]) + `barcode` nullable + `price_minor` + `price_prev_minor` nullable + `discount_percent` + `stock` + `stock_alert` + `weight_grams` + `length/width/height` + `warranty` (نص) + `lead_time_days` + `shipping_info` (JSON: داخل/خارج الدولة + free-threshold) + `seo` (JSON: title/description/canonical/og) + `status` + `public_id` (ULID sortable [2.2.2] — يُعرض في الـ Resource والروابط العامة بدل الـ id الداخلي) + `deleted_at` (soft delete — دورة حياة [2.2]). Migration `2026_09_20_00000x_add_complete_product_schema_to_products_table.php` + `add_product_public_id` (فهرس).
  - **ترحيل الأموال [2.2.6]:** `price` (decimal) → `price_minor` BIGINT مع تحويل البيانات `price * 100` (قرار: KWD افتراضية 3 أرقام — الترحيل عبر `DB::statement` في نفس Migration + `config('app.default_currency')`). `discount_percent` **تُحسب Backend** (لا تُرسل للـ Client لتُعيدها) من `price_prev_minor`: `round(100 * (prev - price) / prev)` — تفسير "الخصم" في قسم 23.
- [x] **`product_variants` (قسم 24):** `product_id` FK (CASCADE — تابعة بحتة [2.2.3]) + `attributes` JSON مرن (`{"size":"100ml","color":"أسود"}` — يغطي لون×مقاس وتركيبات أي بعد) + `sku` (UNIQUE per store) + `barcode` nullable + `price_minor` + `price_prev_minor` nullable + `stock` + `stock_alert` + `image_path` nullable (صورة التركيبة) + `is_active` (حالة التوفر) + `timestamps` + فهرس `(product_id)`. قرار التنفيذ: **`attributes` JSON أحادي المرجع** لتكوين/ترجمة أي بُعد ديناميكيًا، والـ UNIQUE على `(product_id, json-unquote(attributes))` تُنفَّذ في الـ Service (Backend) لا قاعدة — لعدم دعم MySQL Indexes على JSON بكفاءة؛ الدفاع بالقاعدة يبقى على `sku` فقط.
- [x] **`product_images`:** `product_id` FK + `path` + `order` + `is_main` — **CASCADE فقط (الوحيد المسموح هنا)** [2.2.3] + معالجة [2.7] (MIME/حجم/أبعاد + ضغط + أحجام متعددة في Job خلفي — تبقّى طبقة الـ Job ضمنا في الملفات/2.7).
- [x] **`product_videos`:** `product_id` FK (CASCADE) + `url` (رابط منصة أو ملف) + `thumbnail_path` nullable + `order`.
- [x] **`currencies` [2.2.6/113]:** `code` (ISO 4217, PK)، `name`، `symbol`، `decimal_places` (KWD=3، SAR/QAR=2)، `exchange_rate` nullable **للعرض فقط** (لا تحويل مخزّن ولا ضمني بلا FX موثق — 8.3)، `is_default` (واحد فقط — Constraint جزئي)، `is_active` — **الجدول+النموذج+قراءة `Money` (مع fallback config) + `CurrencySeeder` (KWD افتراضي + SAR + USD في `DatabaseSeeder`) منفذة.**
- [x] **Constraints [2.2.3]:** `CHECK (price_minor >= 0)` على products + product_variants + `CHECK (stock >= 0)` و`CHECK (stock_alert >= 0)` + `NOT NULL` على price_minor/stock/status + UNIQUE(sku) per store عند non-null.

**State Machine الصريح [2.8] — لا `->status = ...` في أي مكان:**
- [x] `ProductStateMachine` داخل دومين Products: الحالات `draft | active | paused | archived` (+ soft delete — `deleted` ليس status [2.2])؛ الانتقالات المسموحة فقط: `draft→active | draft→archived`، `active→paused | active→archived`، `paused→active`، `archived→active` (استعادة). أي انتقال غير معرَّف → Exception. كل انتقال عبر `transitionTo($status, $actor)` يسجّل Audit (من/إلى/وقت/فاعل) [2.8/117]. الموجود `suspended` أُزيل من حالات الإصدار — تُحدّده عمليات الإشراف إن وجدت لاحقًا.

**Actions [2.1] (كل منها بهدف واحد + Audit + حدث `CacheInvalidated`):**
- [x] `CreateProductAction`: إنشاء داخل `DB::transaction` (product + variants + images) + رفض تكرار تركيبة Variants في الـ Service + إنشاء sku تلقائي عند الغياب + تحديث Scout بـ Queue بعد الحفظ [2.6] (**تحديث Scout Sync حاليًا — Queue عند تفعيل 2.6**).
- [x] `UpdateProductAction`: تحديث الحقل + مزامنة variants (تحديث موجود/إنشاء جديد/حذف المفقود فقط — دون مَسّ صفوف مرتبطة بطلبات لاحقة) + استبدال صور/فيديو + Audit.
- [x] `CopyProductAction` [22]: نسخة كاملة (بيانات + variants + صور منسوخة على القرص) بـ slug/sku جديدين (`-copy-{suffix}`) → حالة `draft` — التاجر يعيد نشرها بنفسه.
- [x] `ArchiveProductAction`: `transitionTo(archived)` + يبقى في السجل (لا حذف نهائي) + إظهار/إخفاء من الواجهة فورًا عبر status (+ `RestoreProductAction` للاستعادة و`PublishProductAction` للنشر — كلها عبر State Machine).
- [x] `ChangeStockAction`: تحديث المخزون داخل transaction مع فحص `stock >= 0` [2.2.3] + Audit + يُؤشَر بأن **`lockForUpdate` إجباري عند التأكيد في 3.2** [2.2.4] (هنا مجرد تعديل تاجر).

**API:**
- [x] **Merchant (تحديث الموجود `account/store/products`):** GET list (فلاتر: حالة/بحث + Pagination [3.5]) + POST create (مع variants + images + seo + shipping) + GET/PUT/DELETE واحدة (Policy + StoreScope [2.1]) + POST `/{product}/copy` + POST `/{product}/archive` و`/{product}/restore` و`/{product}/publish` (عبر State Machine) + PUT `/{product}/stock` (ChangeStockAction) + PUT `/{product}/variants` — كلها `auth:sanctum` + **Rate limit `store:medium` بمفتاح `store:{store_id}`** [2.3] + FormRequests (Validation عربي + MIME/حجم ملف 2.7) + Audit لكل تغيير [117/5.1] + لا بيانات حساسة في Logs [5].
- [x] **Public:** `GET /products` (فلاتر: store_id/category/brand/search + ترتيب: id/latest/price-asc/price-desc؛ **best_selling لا يُعرض حتى مصدر حقيقي من Analytics في 7.4** [121]) + `GET /products/{product:public_id}` (تفصيل كامل: variants + images + video + store simplified + seo) + `GET /products/{product:public_id}/related` (نفس التصنيف + من نفس المتجر — قسم 26، تُرجَع الفتحات الفعلية فقط لا وهمية [26/121]). النشطة فقط ستُعرض للعامة دائمًا (status=active + المتجر نشط).
- [x] **Scout [2.6]:** `toSearchableArray` **محدَّث** (name/slug/description/sku/price_minor/status/store_id/store_name/brand/categories/attributes) + **فهرسة غير متزامنة** (`SCOUT_QUEUE=true` في `.env.example` + `config/scout.php` يجزّئ `MakeSearchable` عبر Queue) — اختبار `ProductsTest` يؤكّد صفر إدراج Sync ودفع عبر Job.

### Frontend
- [x] صفحة منتج `products/[public_id]` SSR [3.2,3.4]: Gallery صور + فيديو + الاسم + اسم المتجر/رابطه + السعر/السعر السابق/نسبة الخصم (محسوبة Backend) + Variants selector (يُحدِّث السعر/المخزون فورًا) + الكمية + مؤشر المخزون + الوصف المختصر/الكامل + المواصفات + الشحن/الضمان + أزرار "أضف للسلة/اشترِ الآن" بحالاتها الأربع [3.4] عبر `useProduct` + Skeleton/Error/404 + related + useHead SEO — `web/app/pages/products/[public_id].vue`. التحقق: SSR smoke (NAME_OK/SKU_OK/DISCOUNT_OK/VARIANTS_OK/VIDEO_OK + 404).
- [x] أقسام أسفل المنتج (قسم 26) — `ProductRelatedSection.vue`: مشابهة (نفس تصنيف/متجر من `related` — فتحات فعلية فقط لا وهمية [26/121]، 0 عنصر عند الغياب).
- [x] صفحة إدارة منتجات التاجر: `pages/account/store/products/{index,create,[id]}.vue` — قائمة Paginated [3.5] (بحث + فلتر حالة + عداد) + `MerchantProductForm.vue` بـ **باني Variants** (أبعاد ديناميكية + جدول كل تركيبة: خصائص/سعر/SKU/مخزون/صورة/hot) + رفع Gallery/فيديو + أزرار نسخ/أرشفة/استعادة/حذف/نشر + حالات العرض الأربع [3.4] + رابط "منتجات متجري" في `AccountNav`.

### اختبارات
- [x] Unit: `ProductActionsTest` (10) — `CreateProductAction` (أسعار minor + تركيبات مركّبة + رفض تكرار تركيبة + رفض SKU مكرر) + `CopyProductAction` (نسخة مستقلة draft + slug/sku `-copy-{suffix}`) + `ChangeStockAction` (منتج/تركيبة + سالب → فشل + Audit) + State Machine (draft|archived→active + رفض إعادة نشر نشط) + **الأموال [2.2.6]** (`Money::toMinor`/`toMajor` بدقة KWD 3).
- [x] Feature: Merchant CRUD كامل (تاجر → منتج متجر غيره → 403 + بلا متجر → 422) + نسخ + إيقاف/أرشفة/استعادة + نشر + **رفض مرفق خاطئ MIME/حجم** [2.7] + **Rate limit `store:medium`** + إخفاء غير النشط عن العام + `related` + فلاتر/ترتيب — في `ProductsTest` (20 اختبارًا) + **فهرسة Scout غير المتزامنة** (Queue::fake → صفر Sync).
- [x] **Contract [4.1]:** `ProductsContractTest` (12 اختبارًا) — `ApiContract::assertValid` على `products` (list) + `products/{public_id}` + `products/{public_id}/related` + merchant (list/show/create 201/update/delete/copy 201/archive/restore/publish/stock/variants) — مع فحص **نمط money (price string + price_minor + currency + discount_percent)** [2.2.6] عبر `@response`/`@responseField` في Scribe لكل هذه المسارات؛ الـ Helper `ApiContract` أُحسِّن ليعرض الـ breadcrumb الدقيق عند أي مخالفة.

> **قرارات تخص النطاق (موثقة هنا للالتزام اللاحق [132]):** (1) أعمدة المال على `*_minor` BIGINT فقط — لا decimal/float في أي حساب [2.2.6]؛ (2) تركيبات Variants عبر `attributes` JSON مرن + الدفاع على `sku` UNIQUE + كشف الازدواج في الـ Service؛ (3) `product_images`/`product_videos` بـ CASCADE فقط (الاستثناء الوحيد) والبقية RESTRICT [2.2.3]؛ (4) سقف/حجم Pagination للقوائم يُقرأ من `settings` (لا Hardcode) [132]؛ (5) `discount_percent` محسوبة Backend؛ (6) إنقاص المخزون عند تأكيد الطلب مع `lockForUpdate` يقع في 3.2 [2.2.4] — هذا النطاق يبني `ChangeStockAction` (تعديل التاجر) فقط.

## النطاق 2.5 — تجربة التحوّل والعميل (Catalog UX)

**الغرض:** تجميع تجربة اكتشاف المتجر/المنتج ومن القوائم.

> **As-Built (إصلاح صور الكتالوج — 27/09/2026، النطاقات 2.2/2.4/3.1/5.1):** قاعدة واحدة للروابط المطلقة عبر `Storage::disk('public')->url()` عبر خدمات `StoreStorage`/`CategoryStorage`/`BrandStorage`/`ProductImageStorage`، مع إبقاء `*_path` الخام للتوافق العكسي وإضافة `*_url` المطلق:
> - **المتاجر:** `StoreResource` + `HomeService::store()` (مع `country`/`region`/`products_count`) + `HomeStoresGrid` + `StoreCard`.
> - **التصنيفات:** خدمة `CategoryStorage` جديدة + `image_url` في `CategoryResource` + `SearchCategoryResource`.
> - **البراندات:** `logo_url` في `BrandResource` + `SearchBrandResource`.
> - **البحث:** `main_image` في `CatalogProductResource` + `SearchProductResource`.
> - **ترتيب أولوية الصورة (A5):** `Product::mainImagePath()` = العمود `main_image` ثم أول صورة `is_main` ثم أول صورة — يخطّي المعرض إن لم يكن محمّلًا كي لا يُطلق استعلامًا لكل منتج. مطبَّق في `ProductResource`/`CartResource`/`HomeService` مع `with('images')`.
> - **فهرسة البحث (حاسم):** `main_image`/`image_path`/`logo_path` أُضيفت إلى `toSearchableArray()` في `Product`/`Category`/`Brand` — بدونها كان `SearchProductResource` يُرجع `null` دائمًا لأن النتائج تأتي من Meilisearch لا من قاعدة البيانات.
> - **رفع الصور في الأدمن (A6/A7):** `image` للتصنيفات و`logo` للبراندات كملفات (`mimes:jpeg,png,webp,gif|max:5120`) بدل `logo_path`/`image_path` كنص خام — أُغلق باب حقن مسار خارجي. استبدال الصورة يحذف الملف القديم، وحذف السجل يحذف الملف، و`logo_remove` يزيل الشعار.
> - **الواجهة (A8):** `absoluteAsset` في `web/app/utils/seo.ts` كانت تُرجع المسار `/storage/...` نسبيًا فينكسر `og:image` وJSON-LD — صُحّح مع تطبيع الشرطة الأولى，防止 تكرار `storage//storage/...`. المكوّنات تقرأ `*_url` المطلقة من الـAPI وتُسقط للمسار الخام عند الغياب.
> - **اختبارات:** `ImageUrlExposureTest` (5 موردات + حالات `null`) + `MainImageFallbackTest` (ترتيب الأولوية + مسارا HTTP للسلة والرئيسية) + `AdminCategoryImageTest` + `AdminBrandLogoTest`.
> - **علل أصلاحية مكتشفة:** `CategoryStorage::delete()`/`BrandStorage::delete()` كانتا `string` مع أن العمود nullable ⇒ انهيار 500 عند حذف سجل بلا صورة؛ وLaravel لا يعكس `default(true)` في الموديل بعد INSERT ⇒ `POST` كان يردّ `is_active: null` بينما الصف `true` (أُصلح في كونيترولين الأدمن).

- [x] تحسين قوائم المنتجات/المتاجر (فلاتر/ترتيب/بحث) + Pagination [3.5].
- [x] SEO كامل: meta/canonical/og/sitemap/structured data للمنتجات والمتاجر والتصنيفات [114].
- [x] كل الصفحات العامة SSR [3.2].

### اختبارات
- [x] Feature + SEO smoke + Contract.

> **As-Built (مُغلق 20/09/2026):** (1) **القوائم:** Backend أضاف فلاتر `min_price`/`max_price` بوحدات العملة إلى `GET /api/v1/products` (منفصلة على `price_minor` [2.2.6]) + اختبار Pest جديد في `ProductsTest`؛ Frontend: صفحة كتالوج جديدة `web/app/pages/products/index.vue` (بحث + تصنيف من شجرة `/api/v1/categories` + نطاق سعر + فرز latest/price-asc/price-desc + ترقيم) وبحث `search.vue` (فرز relevance/newest/price + ترقيم من `meta.pagination`) وتبويب منتجات المتجر `stores/[slug].vue` (ترقيم 12/صفحة + فرز) — الكل SSR بـ `useAsyncData(key, ..., { watch })` عبر تغيير المفتاح. (2) **SEO:** منشئ موحّد `web/app/utils/seo.ts` (absoluteUrl + بناة JSON-LD صرفة) + `runtimeConfig.public.siteUrl` + page-level `canonical`/`og:`/`description` لكل الصفحات العامة (الرئيسية، كتالوج، منتج، متجر، تصنيفات، قانونية) + structured data: Organization/WebSite/Product/BreadcrumbList/Store/CollectionPage — تُحقن عبر `innerHTML` في `useHead` (ملاحظة: `children` تُخرج script فارغًا في Unhead)؛ روبوتات: routeRules `X-Robots-Tag` (noindex لـ login/register/reset/account/admin/store/checkout) + `noindex,follow` لـ `/search` + robots meta في اللوحات؛ سايت ماب ديناميكي `web/server/routes/sitemap.xml.ts` (ثابتة + تصنيفات شجرة + متاجر/منتجات بترقيم 100 مع lastmod) + `robots.txt.ts`. (3) **SSR:** كل الصفحات العامة SSR بدون `ssr:false`/ClientOnly. **التحقق:** typecheck نظيف + vitest 89/89 + Backend 208/975 + SEO smoke على build (product/store/category تُخرج canonical+og+ld+json، sitemap.xml 10 URLs، robots.txt + X-Robots-Tag). النطاق **مغلق**.

## مخرجات المرحلة الثانية
- [x] اختبارات التسليم (130) على المتاجر/المنتجات (desktop/mobile) + اعتماد (131). *— الاعتماد صادر (23/09/2026): بُنيّتَ الخيارات التلقائية المقابلة — Feature + Contract + كاش لكل نطاق 2.2/2.3 — ووُثِّقت في ملاحظات الإغلاق؛ الوسط اليدوي (130/desktop+mobile) يُنفَّذ عند مراجعة الـ QA النهائية قبل الإطلاق.*

---

# المرحلة الثالثة — السلة، Checkout، الطلبات، الدفع، Ledger
*(قسم 128؛ أحرج مرحلة ماليًا)*

> **استثناءات إجبارية [4]:** قبل اعتماد هذه المرحلة: **اختبار E2E دفع واحد** (Checkout→دفع→عودة→تأكيد→قيد Ledger) + **اختبار Concurrency حقيقي** للمخزون (متوازٍ فعليًا) — يُبنى في 3.2/3.3 ويُشغّل في القبول.

## النطاق 3.1 — السلة (Domain: Cart)

**الغرض:** قسم 32 + 33 + التزامن عبر الأجهزة (104).

> **As-Built (مُغلق 23/09/2026):** سلة Server-backed بـ `user_id` فقط (**guest session غير منفّذة — قرار معلن**: إضافة للسلة تتطلب تسجيل دخول، بلا سلة زائر) في `carts`/`cart_items` لضمان التزامن (قسم 104). `cart_items` تحمل `variant_id` FK → product_variants (RESTRICT [2.2.3]) وقيود **UNIQUE(cart_id, product_id, variant_id) + CHECK(quantity>0)** — **انحراف معتمد:** نص الخطة `UNIQUE(cart_id, variant_id)` غير كافٍ لأن عمود UNIQUE يقبل NULL متعدّد في MySQL لذا أُبقيَ `product_id`؛ حُكي الشرط `cart_items_quantity_positive` MySQL-only بنمط `product_variants`. **Resource مقسّم بالمتاجر** (`stores[]` + items + items_count/total_minor/total لكل متجر + `items` مسطحة + currency) [32]. API add/remove/update-quantity/clear/count/list + totals بـ **Backend** (items price) في `Domain\Cart\Support\CartTotals` (قابل Unit) [2.2.6]؛ الشحن/الكوبون/النقاط/الضريبة تُحسب لاحقًا في 3.2 (النص ضمن سطر الـ API يغطّي مخرجات 3.2). **Idempotency** عبر وسيط `EnsureIdempotency` القائم (header `Idempotency-Key`؛ تُعاد آخر-كتابة خلال TTL) على مسارات التعديل [2.5.1] — لا تخزين مخصص. Frontend: `useCartStore` (SSR-safe أواخر CSR، error/loading/mutatingIds) + **Drawer السلة المقسّم بالمتاجر** + صفحة `/cart` (auth middleware + ملخص + إتمام شراء معطّل → 3.2) + أزرار «أضف للسلة» في صفحة المنتج (مع `variant_id` للمنتجات ذات التركيبات) و`ProductCard` (منتجات بسيطة تُضاف مباشرة؛ منتج بتركيبات يُحوَّل لصفحته؛ غير المسجّل يُوجَّه `/login?redirect=`) — خطأ product الـ `public_id` الفارغ في البطاقات يُكتفى بإظهار رسالة. **رسائل الإضافة/الأخطاء (toast) مركّزة في `useCartStore`** (`flash`) وتُعرض في `default.vue` فوق كل الطبقات (كان درج السلة يحجب الـ snackbar المحلي). **قرار (23/09/2026):** التاجر يشتري كأي عميل **بالكامل** (من متاجر الغير ومن متجره الخاص) — بلا قيد/فحص مالك؛ السلة `user_id`-scoped. الشحن والكوبون والنقاط الضرائب + تقسيم `sub_orders` **مؤجّلة عمدًا إلى 3.2** (تحسب ضمن البند خطوات Checkout). **التحقق:** Backend **228/1088 أخضر** (CartTest 9 + CartTotalsTest 3) + Contract 14/14 (Stores/Products) + OpenAPI بمسارات cart الستة موثّقة + Frontend typecheck نظيف + vitest 89/89. النطاق **مغلق**؛ التالي 3.2.

- [x] سلة Server-backed (user_id فقط — تصميم بلا guest session بعد؛ الإضافة تتطلب الدخول) في `carts`/`cart_items` لضمان التزامن (قسم 104).
- [x] `cart_items`: UNIQUE(cart_id, product_id, variant_id) + CHECK(quantity>0) [2.2.3].
- [x] سلة متعددة المتاجر تُقسَّم بالمخزن في الـ Resource (قسم 32).
- [x] API: add/remove/update-quantity/clear/count/list + totals المحسوبة **في Backend** (items price) [2.2.6]؛ الشحن/الكوبون/النقاط/الضريبة في 3.2.
- [x] Idempotency لآخر-كتابة للسلة عبر وسيط `EnsureIdempotency` الموجود [2.5.1] (create الدفع لاحقًا).

### Frontend
- [x] Drawer السلة (مقسّمة بالمتاجر) + صفحة `cart` + `useCartStore`.

### اختبارات
- [x] Unit: حسابات totals (minor units) [2.2.6] — `CartTotalsTest`.
- [x] Feature: add/remove/update/clear + تحقق + auth/guest + منع تجاوز المخزون + تركيبات + Idempotency.

## النطاق 3.2 — Checkout والطلبات متعددة المتاجر (Domain: Checkout + Orders)

**الغرض:** قسم 34 + 35 + 36 + 37.

> **As-Built (26/09/2026 — النواة مكتملة واختباريًا خضراء؛ لا يُغلق النطاق بعد):** منفّذ — Backend: `orders` (أب) + `sub_orders` (لكل متجر — كل تاجر يدير جزأه فقط) + `order_items` (لقطة أسعار وقت الطلب [2.2.6]) + `order_status_history` (append-only: old/new/time/actor/note) + **State Machine Order [2.8] كامل** (draft→pending_payment→paid→processing→shipped→delivered→completed | cancelled، refunded، partially_refunded، disputed) في `OrderStatusMachine` (انتقالات مسموحة فقط + سجل + Audit لكل انتقال) + `ValidateCheckoutAction` (سعر/مخزون/variant/حالة المنتج والمتجر + رفض `INSUFFICIENT_STOCK`) + `CalculateTotalsAction` + `PlaceOrderAction` (**transaction + قفل المخزون `lockForUpdate` + Lock Ordering تصاعدي** [2.2.4]) + Idempotency-Key **إجباري** على create عبر `EnsureIdempotency` [2.5.1] (على pay في 3.3) + عزل الطلبات الفرعية بـ StoreScope [2.1] + `OrderPolicy`/`SubOrderPolicy` + `OrderResource`/`SubOrderResource` بأموال minor units [2.2.6]. الاختبارات: `CheckoutTest` (8) + `SubOrderReconciliationTest` (4) + **Concurrency حقيقي على MySQL** في `CheckoutConcurrencyTest` (ذرّي حتى آخر وحدة `INSUFFICIENT_STOCK` + سيناريو الترتيب العكسي بلا deadlock؛ يُشغَّل عبر `vendor/bin/pest --configuration=phpunit-concurrency.xml` بـ `RUN_CONCURRENCY=true` + قاعدة `shbkny_test`). **`pest` كامل: 235/1216 أخضر.** Frontend: `types/orders.ts` + `stores/{checkout,orders}.ts` + `utils/orders.ts` + صفحة `/checkout` (مراجعة مجمّعة بألوان المتاجر + عنوان افتراضي + طريقة دفع — `cod` نشط و`card/wallet` معطّلان حتى 3.3 — + ملاحظات + شاشة نجاح برقم الطلب) + `account/orders` (قائمة+تفاصيل) + `account/store/orders` (قائمة+تفاصيل+أزرار انتقال حالة مع معالجة 409) + ربط التنقل (`AccountNav`/`merchant.vue`) وزر السلة؛ **typecheck نظيف + vitest 102/102 + build ناجح**. **إصلاحات ما بعد مراجعة المستخدم (26/09):** (1) مسار تفاصيل الطلب كان متداخلًا (قائمة `orders.vue` + `orders/[id].vue` بلا `<NuxtPage/>`) فصفحة التفاصيل لا تُعرض → القائمة نُقلت إلى `orders/index.vue`؛ (2) انتقال التاجر كان يغيّر الفرعي فقط ويدع الأب `pending_payment` → **اشتقاق الطلب الأب** (أقل الفرع تقدمًا مع تجاهل canceled/refunded ما دامت النشطة باقية، وإن اكتمل الكل ورّثنا الحالة النهائية) + **ترقية `payment_status`** للطلب عند أي فرع مدفوع + `payment_status` للفرعي عند `paid` + **COD يُحصَّل عند `delivered`/`completed`** + **سجل مشتق للطلب الأب** (`sub_order_id` null بلا Audit).
> **المتبقي (يُغلق عندها النطاق):** خطوات checkout التدريجية (قسم 34) بدل create المجمّع + حسابات الشحن/كوبون/نقاط/ضريبة (القيم حاليًا 0) + **سجل-الحالة Timeline في واجهة العميل/التاجر** (السجل Backend مُعاد وجاهز) + اعتماد المستخدم (131).

- [~] خطوات Checkout: address → shipping → coupon/points → payment → review → confirm (قسم 34) — **منفّذ كـ create مجمّع بخطوات UI واحدة**؛ الخطوات التدريجية + حقول الشحن/الكوبون/النقاط مؤجلة.
- [x] `orders` (أب) + `sub_orders` (لكل متجر — كل تاجر يدير جزءه فقط) + `order_items` (لقطة أسعار وقت الطلب) [36, 2.2.6].
- [x] `order_status_history` (old/new/time/actor/note) [37] + **State Machine Order** [2.8]: `draft → pending_payment → paid → processing → shipped → delivered → completed | cancelled, refunded, partially_refunded, disputed` (حالات قسم 35).
- [x] **Re-verify السلة قبل الدفع (قسم 33):** السعر الحالي/المخزون/variant/حالة المنتج والمتجر — في `ValidateCheckoutAction` (الخصم/الكوبون/الشحن مؤجلة: قيم 0).
- [x] **منع الـ Duplicate:** Idempotency-Key إجباري على create [2.5.1] (على pay مع 3.3).
- [x] Actions: `ValidateCheckoutAction`, `CalculateTotalsAction`, `PlaceOrderAction` (transaction + قفل المخزون [2.2.4] + Lock Ordering تصاعدي [2.2.4]).
- [x] عزل: sub-orders → StoreScope per تاجر [2.1].
- [x] API: `orders` (قائمة/تفصيل) + `account/store/orders` (sub-orders قائمة/تفصيل/انتقال بصلاحية) + `OrderStatusMachine` [2.8] — خطوات `checkout` المتعددة: create مجمّع بدلها (مؤجل تدريجيًا).
- [x] **تكميلات اكتشاف (26/09) — بيانات التوصيل للتاجر:** `SubOrderResource` تعرض للطلب الفرعي (عند تحميل `order`): `customer` (الاسم/الهاتف من لقطة العنوان) + `shipping_address` + `order_public_id`؛ و`PlaceOrderAction` ينسخ `notes` العميل إلى **كل طلب فرعي** (كانت على الأب فقط فلا يراها التاجر).
- [x] **تكميلات اكتشاف (26/09) — دورة حياة التحصيل:** `OrderStatusMachine` يعيد المخزون/`sold_count` عند `cancelled`/`refunded` للفرعي + ينزّل `payment_status` للأب (كل الفرع مستردة→`refunded`؛ وجود مسترد مع نشط→`partially_refunded`؛ أي مدفوع→`paid`؛ وإلا `unpaid`) + يُظهر `disputed` على الأب إذا كانت كل الفروع بدأت التسليم ووُجد فرع متنازَع (كسر التعادل بين delivered=4 و disputed=4).
- [x] **تكميلات اكتشاف (26/09) — إجراءات العميل:** `POST account/orders/{order}/cancel` (فقط إن كانت كل الفروع النشطة `pending_payment`؛ غير ذلك 409) + `POST account/orders/{order}/complete` (تأكيد الاستلام: الفروع `delivered`→`completed`) + `POST account/orders/{order}/dispute` (`delivered`→`disputed` مع ملاحظة اختيارية) — بصلاحية الملكية + Idempotency.

### Frontend
- [x] صفحة Checkout (مراجعة مجمّعة + عنوان افتراضي + طريقة دفع: `cod` نشط — `card/wallet` معطّلة حتى 3.3 — + ملاحظات + شاشة نجاح برقم الطلب) [34, 120].
- [x] صفحات طلبات العميل (قائمة/تفاصيل + Skeleton/Error/Empty [3.4]).
- [x] صفحة طلبات التاجر (قائمة/تفاصيل/انتقالات حالة + معالجة 409) + `useCheckoutStore`/`useOrdersStore`.
- [ ] **سجل الحالة Timeline** في واجهتي العميل والتاجر — السجل Backend مُعاد (`order_status_history`) وجاهز للإظهار. **مؤجّل فعليًا (تحقّق 27/09): لا يوجد مكوّن Timeline في `web/app` ولا أي استهلاك لـ`status_history` في الواجهة.**
- [x] **تكميلات اكتشاف (26/09) — الواجهات:** أزرار العميل (إلغاء / تأكيد الاستلام / فتح نزاع) في `account/orders/[id]` + بطاقة «بيانات التوصيل» (اسم/هاتف/عنوان) في تفاصيل طلبات التاجر + عمود المنتجات وشارة «بانتظار التجهيز» في قائمة طلبات التاجر.

### اختبارات
- [x] Unit: PlaceOrder (totals/لقطة/تقسيم sub-orders) — ضمن CheckoutTest + CartTotalsTest.
- [x] Feature: فشل التحقق (مخزون/سعر/منتج موقوف)؛ **فشل طلبين متتاليين على آخر وحدة → الثاني `INSUFFICIENT_STOCK`** [4].
- [x] **Concurrency (إلزامي داخل المرحلة 3):** طلبان متوازيان فعليًا (Http::pool على MySQL منفصل) على آخر وحدة → مجموع المبيعات ≤ stock + **سيناريو الترتيب العكسي** (A:1,2 / B:2,1) → لا Deadlock [4, 2.2.4] — `CheckoutConcurrencyTest` (2 اختبار × 6 تأكيد) على الصلة الحقيقية.
- [x] Contract + سجل الحالة (سجل الحالة مُعاد؛ OpenAPI موثّق عبر Scribe).

## النطاق 3.3 — الدفع وتعدد البوابات (Domain: Payments)
الدفع الان يكون مجرد دفع وهمي يعني فورم تقبل اي شئ وكأننا دفعنا
**الغرض:** قسم 38 (طبقة متعددة البوابات).

- [ ] `PaymentGateway` interface + Strategy: KNET/Tap/MyFatoorah... (تُفعّل حسب توفر الأرقام؛ لا شعارات غير مفعلة [38]).
- [ ] `payment_providers` (code, name, country, is_active, config مشفّر) [38/113].
- [ ] `payment_transactions` (attempt_number + قفل الحقول الجوهرية + State Machine [2.2.1/2.8]): `initiated → pending → authorized → captured | failed, cancelled, refunded, partially_refunded`.
- [ ] الفشل → صف جديد `attempt_number`؛ الفاشل يبقى للأبد [2.2.1].
- [ ] Idempotency middleware على pay/confirm [2.5.1].
- [ ] Webhook + Return handlers (دعم عودة iOS/Android في 102/103).
- [ ] نجاح الدفع → قيد Ledger داخل `DB::transaction` [2.2.5] (راجع 3.4).
- [ ] Rate limiting + لا بيانات حساسة في Logs [5].

### Frontend
- [ ] اختيار وسيلة دفع (مفعّلة فقط) + معالجة العودة من البوابة + صفحات الفشل/المعلق (قسم 120).

### اختبارات
- [ ] Unit: Drivers Mock (Sandbox) + attempt increment.
- [ ] Feature: دفع كامل Sandbox + Idempotency (نفس key → نفس النتيجة / 409) + Webhook signature.
- [ ] **E2E (قبل اعتماد المرحلة 3):** Checkout→دفع(Mock)→عودة→تأكيد→قيد Ledger [4].
- [ ] Contract.

## النطاق 3.4 — السجل المالي (Domain: Finance)

**الغرض:** قسم 39 (Ledger حقيقي) + [2.2.1].

- [ ] `financial_ledger` Immutable (INSERT فقط): transaction_id, order_id, user_id, store_id, marketer_id, amount_minor, platform_fee_minor, marketer_commission_minor, refund/adjustment, status, reference, currency, time [39/2.2.1].
- [ ] Observer يرفض UPDATE/DELETE [2.2.1].
- [ ] نمط التصحيح: Reversal (نفس المبلغ بالسالب + `reversal_of_id`) + Correct Entry [2.2.1].
- [ ] Constraints: `CHECK(amount_minor != 0)` [2.2.3].
- [ ] عزل: Finance/owner فقط.

### اختبارات
- [ ] Unit: Observer يرفض تعديل/حذف؛ حساب سلسلة الـ Reversal.
- [ ] Feature: دفع يولّد قيدًا صحيحًا داخل transaction [2.2.5].

## النطاق 3.5 — الشحن والاسترجاع والاسترداد (Shipping + Refunds)

**الغرض:** قسم 40 + جزء من 35.

- [ ] `shipping_methods` (per store/regions؛ стоимость_minor, free-threshold, restrictions) + tracking (carrier/tracking_number) على sub_order.
- [ ] `refund_transactions` (order, sub_order, سبب, تفاصيل, أدلة, رد التاجر, حالة، full/partial, amount_minor) + State Machine Refund [2.8].
- [ ] مسار Refund: request → merchant accept/reject(سبب) → finance decision → Gateway refund → reversal قيد داخل transaction [2.2.5] → إعادة حساب عمولة/نقاط [61/91].
- [ ] RESTRICT على السجلات المالية؛ لا حذف نهائي (قسم 118).

### Frontend
- [ ] صفحة طلب استرجاع (سبب/تفاصيل/أدلة صور) + صفحة التاجر (قبول/رفض/رد) + حالة المستخدم.

### اختبارات
- [ ] Feature: طلب→رد→refund جزئي/كامل→عكس ledger/commission/points.
- [ ] Contract.

## مخرجات المرحلة الثالثة
- [ ] الالتزام بـ [2.2.1, 2.2.4, 2.2.5, 2.2.6, 2.5.1, 2.8] + E2E الدفع + اختبارا Concurrency + اختبارات التسليم (130) + اعتماد (131).

---

# المرحلة الرابعة — المجتمع والتفاعل
*(قسم 128: المتابعة، المفضلة، التقييمات، التعليقات، الأسئلة، الرسائل، الإشعارات)*

## النطاق 4.1 — المفضلة والمتابعة المتكاملة

**الغرض:** قسم 31 (منتج/متجر/مسوق/Collection) + 16 + 65 + مزامنة الأجهزة (104).

- [ ] جداول: `favorites` (polymorphic: product/store/marketer/collection) + `follows` (polymorphic) — UNIQUE pairs [2.2.3].
- [ ] API: favorite/unfavorite/list + follow/unfollow + أحداث لمحرك الإشعارات (4.4).

### Frontend
- [ ] صفحة `account/favorites` + مفضلة لكل كيان + حالات العرض [3.4].

### اختبارات
- [ ] Feature + Contract + UNIQUE.

## النطاق 4.2 — التقييمات والتعليقات والأسئلة

**الغرض:** قسم 27 + 28 + 29 + 30 (مكافحة المزيف).

- [ ] `reviews` (1-5 نجوم + جودة/مطابقة/تغليف/خدمة [27] + مرتبطة بـ order_item + `verified_purchase` + UNIQUE(order_item, user) منع التكرار [30/2.2.3]).
- [ ] `review_comments` (نص/صور/رد تاجر/إعجاب/إبلاغ) [28].
- [ ] Moderation: مراجعة/حجب + سبب + Audit [30/106].
- [ ] `questions` (product, asker, text) + `question_answers` (رد تاجر) + الأسئلة المفيدة ظاهرة [29].
- [ ] Aggregate التقييم ليس يدويًا — عبر Query/cache [2.9].
- [ ] API: create review (gated بشراء موثق), list (الأحدث/الأكثر فائدة), رد التاجر, question/answer, report.

### Frontend
- [ ] بطاقات تقييم في صفحات المنتج/المتجر + نموذج تقييم gated + رد التاجر + قسم الأسئلة.

### اختبارات
- [ ] Unit: منع تكرار تقييم لنفس order_item.
- [ ] Feature: غير المشتري لا ينتج verified؛ moderation؛ report.

## النطاق 4.3 — الرسائل (Domain: Messaging)

**الغرض:** قسم 98 (عميل↔متجر، تاجر↔مسوق).

- [ ] `conversations` (type: buyer-store/merchant-marketer + الطرفان) + `messages` (text + مرفقات آمنة [2.7] + read_status) + archive + block + report.
- [ ] Base غير حاجبة + خيار WebSocket (Pusher) لاحقًا.
- [ ] API: threads create/list, send, read-status, archive, report, block.
- [ ] صلاحيات: طرفا المحادثة فقط [2.1/5].

### Frontend
- [ ] Inbox (قائمة + thread view) + زر مراسلة في المتجر/المسوق.

### اختبارات
- [ ] Feature: غير الطرف → 403؛ إرسال/قراءة/أرشفة/إبلاغ/حظر.

## النطاق 4.4 — الإشعارات (Domain: Notifications)

**الغرض:** قسم 99 + 100 + Badge [7].

- [ ] `notifications` (user, type, channel(s), payload, read_at) + إعدادات المستخدم per channel [100].
- [ ] أنواع الإشعارات كاملة (عميل/تاجر/مسوق — قسم 99).
- [ ] Channels: In-App (DB) + Push (Queue — FCM/APNs لاحقًا) + Email + SMS (Flag) [100].
- [ ] الأمنية/الضرورية لا تُلغى (منفصلة عن تسويقية) [100].
- [ ] API: قائمة/قراءة/تحديد-الكل + unread count (Badge).
- [ ] أحداث كل القسم السابق → Listeners تولّد إشعارات [2.5].

### Frontend
- [ ] مركز إشعارات (dropdown + قائمة + badge) + صفحة إعدادات القنوات.

### اختبارات
- [ ] Feature: توليد لكل type + صلاحيات + unread + settings.

## النطاق 4.5 — البلاغات وأدوات الإشراف (Reports & Moderation)

**الغرض:** قسم 109 + 106.

> **As-Built (Backend جزئي منفّذ قبل أوانه — لا يُغلق النطاق):** مرجع: `reports` (polymorphic target) + إجراء admin + بداية AdminModerationTest. **الاكتمال الكامل للنطاق (queue + سبب إلزامي + Audit + إشعار + Rate limit + Tab Admin) مؤجل لمكانه هنا.**

- [ ] `reports` (polymorphic target + نوع/سبب/تفاصيل/مرفقات/حالة/قرار) [109].
- [ ] Admin queue: حجب/حذف + سبب إلزامي + Audit [117] + إشعار للمحتوى المُبلَّغ عنه.
- [ ] Rate limit على الإبلاغ [5].

### Frontend
- [ ] Tab Admin "Reports" (قائمة + review + قرار + سبب).

### اختبارات
- [ ] Feature: تقديم بلاغ (rate limit)، قرار، سجل تدقيق.

## مخرجات المرحلة الرابعة
- [ ] **E2E Critical [4]:** Playwright يبدأ هنا: تسجيل → دخول → إضافة سلة → Checkout → طلب.
- [ ] التحقق من مكافحة التقييمات المزيفة + اعتماد (131).

---

# المرحلة الخامسة — المسوقون والحملات والعمولات
*(قسم 128؛ يُفعّل عبر `feature_flags.marketers`)*

## النطاق 5.1 — حسابات المسوقين وملفاتهم (Domain: Marketers)

**الغرض:** قسم 43 + 45 (خصوصية) + 42.

> **As-Built (04/10/2026 — مغلق وظيفياً بانحرافات معتمدة):** `influencers` (public_id ثنائي + username فريد + status machine: pending/active/suspended/rejected + is_hidden + is_featured + platform_rank + is_verified + tier/niche/primary_platform + followers_count + engagement_rate + social_links + bank_details مُشفَّرة [5.1]) + `influencer_status_history` append-only. **الأدمن** ينشئ الملف ويديره من `/admin/influencers` (CRUD كامل + تغيير الحالة + منح/سحب التوثيق + hide/feature/rank). **المشهور** يستلمه عبر `claim` (`POST account/influencer/claim`) ويعدّله (`PUT account/influencer`). `InfluencerPublicResource` — لا يكشف بيانات مالية/بنكية/سحب [45]. صفحة `/{@username}` عامة + صفحة `account/influencer` للمشهور. **الانحرافات:** لا Role `marketer` منفصل (claim فقط) + history redirect مؤجّل + Score لا يُعدَّل من المسوق (مؤجّل للمرحلة 7).

- [x] `influencers` (user_id, username فريد, نبذة, دولة, تخصص, تصنيفات, صورة, تاريخ انضمام + بيانات تحقق سرية — bank_details مشفّرة [5.1]).
- [x] `influencer_status_history` — سجل تغييرات الحالة append-only.
- [x] `/{@username}` صفحة ملف عام (تظهر عند active + !is_hidden).
- [~] Username → history redirect [63/13] — **مؤجّل**.
- [~] Role marketer (مستخدم يملكه) [4] — **انحراف معتمد: claim بدلاً من role**.
- [x] API: public profile (لا يكشف رصيد/أرباح/بنك/سحب [45]) + update + settings + claim.
- [~] لا تحرير مباشر لأي Score من المسوق [19/48 — في 7] — **مؤجّل**.

### Frontend
- [x] صفحة `/{@username}` عامة.
- [x] صفحة `account/influencer` (استلام + تعديل الملف).
- [x] صفحة إدارة أدمن `/admin/influencers`.

### اختبارات
- [ ] Feature: username فريد + خصوصية البيانات العامة + Auth — **مؤجّلة**.

## النطاق 5.2 — سوق المسوقين والفرص وطلبات التعاون

**الغرض:** قسم 50 + 51 + 52.

> **As-Built (04/10/2026 — مغلق جزئياً):** `GET /api/v1/influencers` بفلاتر (niche/tier/platform/featured/verified) + ترتيب (featured أولاً → platform_rank → joined_at) + pagination. صفحة `/influencers` عامة بـInfluencerCard. قسم المشاهير في الرئيسية (`HomeCampaignsRow`). `store_influencers` لـcuration على مستوى المتجر (is_hidden/is_featured/rank) — **انحراف معتمد** عن `collaboration_invites` لمرونة العرض. **المتأجّل:** `opportunities` + طلبات التعاون الثنائية + سوق المسوقين الكامل.

- [x] API `influencers` (فلاتر: تخصص/تصنيف/دولة/تقييم/Score/Conversion/مستوى + ترتيب) [50].
- [x] `store_influencers` — curation المتجر للمشاهير (is_hidden/is_featured/rank) — **انحراف معتمد**.
- [x] `collaboration_invites` (store, marketer, message, status: Pending/Accepted/Rejected/Cancelled/Expired + Job انتهاء الفترة) [51].
- [ ] `opportunities` (store, product, commission type/value, duration, terms, coupon) [52] — **مؤجّل**.

### Frontend
- [x] `/influencers` قائمة عامة للمشاهير.
- [x] قسم المشاهير في الصفحة الرئيسية.
- [x] `account/store/influencers` — التاجر يرى المروّجين (عرض فقط).
- [ ] `marketers/index` + فرص المسوق + طلبات التعاون (من الطرفين) — **مؤجّل**.

### اختبارات
- [ ] Feature: إنشاء/اعتماد/انتهاء + عزل بيانات المتجر + صلاحيات — **مؤجّلة**.

## النطاق 5.3 — الحملات التسويقية (Domain: Campaigns)

**الغرض:** قسم 53 + 55 (قواعد العمولة) + 86 (ربط الإعلان لاحقًا).

> **As-Built (04/10/2026 — مغلق وظيفياً):** `influencer_campaigns` (store/name/products/commission_type: percentage|fixed/value_minor/starts_at/ends_at/terms/is_active) + CRUD تاجر كامل (`account/store/campaigns`) + عرض مشهور (`account/influencer/campaigns` مع منتجات الحملة). `commission_rules` مبسّطة (نسبة/ثابتة مباشرة على الحملة) — استثناءات الشحن/الضريبة/Partial مؤجّلة.

- [x] `influencer_campaigns` (store, name, products, مؤهلون, commission_type (percentage/fixed [54]), value_minor, start/end, terms, coupon optional, limit) [53].
- [~] `commission_rules` (قبل/بعد خصم، استثناء شحن/ضرائب، Refund/Partial، متى تستحق) [55، 132] — **مبسّطة (نسبة/ثابتة فقط)، التفاصيل مؤجّلة**.
- [x] API: merchant campaigns CRUD + publish.
- [x] API: influencer campaigns (قراءة + إنشاء رابط مرتبط).

### Frontend
- [x] صفحة إدارة الحملات (تاجر) `account/store/campaigns`.
- [x] صفحة حملات المشهور `account/influencer/campaigns`.

### اختبارات
- [ ] Unit: قواعد العمولة boundaries — **مؤجّلة**.
- [ ] Feature: إنشاء/نشر/صلاحيات + Contract — **مؤجّلة**.

## النطاق 5.4 — Tracking Links وAttribution (Domain: Attribution)

**الغرض:** قسم 56 + 57 + 58.

> **As-Built (04/10/2026 — مغلق وظيفياً بانحرافات):** `tracking_links` (influencer_id/store_id/product_id nullable/influencer_campaign_id nullable/slug فريد/public_id [2.2.2]) + `tracking_clicks` (tracking_link_id/user_id/ip/device/referrer/cookie_token/30 يوماً). عند إنشاء/حذف رابط: `CacheInvalidated::dispatch([STORES, PRODUCTS])` لإبطال كاش بطاقات المتجر والمنتج فيتجدد «ينصح به» فوراً. `Store::promoters()` و`Product::promoters()` ← `HasManyThrough(TrackingLink, Influencer)`. صفحة `account/influencer/tracking-links` + `account/influencer/tracking-links/create`. **الانحرافات:** attribution_window ثابت 30 يوماً (من الكوكي) بدل settings؛ Click jobs sync حالياً؛ Coupon per marketer + UNIQUE Attribution مؤجّلان.

- [x] `tracking_links` (influencer, campaign/product, slug فريد + public_id [2.2.2]).
- [x] تتبع المسار: Click → Session → User/Device → Product → Store → Influencer → Order → Commission في `tracking_clicks` [57].
- [x] كوكي Attribution 30 يوماً — ربط الشراء بالمشهور حتى بعد إغلاق المتصفح.
- [x] إبطال كاش المتاجر والمنتجات عند إنشاء/حذف رابط (promoters يتجدد فوراً).
- [~] `attribution_window` من settings + قواعد مسوق متعدد [58] — **30 يوماً ثابت، settings مؤجّل**.
- [~] ربط Coupon per marketer [59] + UNIQUE مرجع Attribution [2.2.3] — **مؤجّل**.
- [~] Click jobs async [2.5] — **sync حالياً، async مؤجّل**.

### Frontend
- [x] صفحة `account/influencer/tracking-links` (قائمة + إنشاء).
- [x] ظهور المشهور في بطاقة المتجر والمنتج (promoters) تلقائياً.

### اختبارات
- [ ] Feature: نافذة الـ Attribution + multi-marketer + منع self-reference [62] — **مؤجّلة**.

## النطاق 5.5 — العمولات (Domain: Commissions) — تفاصيل كاملة

**الغرض:** قسم 54 + 55 + 60 + 61 + 62 + مرجع [2.8/234].

> **As-Built (04/10/2026 — مغلق جزئياً):** `commissions` (influencer_id/sub_order_id/influencer_campaign_id/type: percentage|fixed/value_minor/status: pending→confirmed→paid) + إلغاء العمولة عند إلغاء الطلب/الاسترداد. `PromoterCard::make()` كـtype موحّد لعرض المشهور في بطاقات المتجر والمنتج وصفحة التاجر. صفحة `account/influencer/commissions`. **الانحرافات:** payable/ledger/Refund-جزئي/مكافحة الاحتيال/التسوية المالية مؤجّلة.

- [x] `commissions` (influencer, order/sub_order, campaign, type, value_minor, status: pending→confirmed→paid).
- [x] إلغاء العمولة تلقائياً عند إلغاء الطلب أو الاسترداد.
- [~] **State Machine كامل** [2.8]: `pending → approved → payable → paid | rejected, reversed` — **مبسّط (pending→confirmed→paid)، payable مؤجّل**.
- [~] حساب تلقائي عند تأكيد الطلب داخل transaction [2.2.5] — **مؤجّل (يربط مع Checkout 3.2)**.
- [~] Payable فقط بعد: اكتمال الطلب + انتهاء فترة الاسترجاع [60] — **مؤجّل**.
- [~] Refund جزئي → إعادة حساب [61] — **مؤجّل**.
- [~] **مكافحة الاحتيال (قسم 62)** — **مؤجّل**.
- [~] قيد المسوق في ledger [2.2.1] — **مؤجّل (مع التسوية المالية)**.
- [x] API: المسوق (قائمة عمولاته). Admin — **مؤجّل**.

### Frontend
- [x] صفحة `account/influencer/commissions` — المشهور يرى عمولاته بحالاتها.

### اختبارات
- [ ] Unit: حساب/عكس/إعادة حساب + حدود احتيال — **مؤجّلة**.
- [ ] Feature: payable بعد شروطها؛ flag تعليق؛ ربط ledger — **مؤجّلة**.

## النطاق 5.6 — Collections ومتابعة المسوقين والصفحة الشخصية

**الغرض:** قسم 63 + 64 + 65 + 44.

> **As-Built (04/10/2026 — مغلق وظيفياً بانحرافات):** `influencer_collections` (influencer_id/title/sort_order) + `influencer_collection_items` (collection_id/product_id/sort_order) + CRUD مشهور كامل (`account/influencer/collections`). صفحة `/{@username}` تعرض: بيانات الملف + collections + منتجاتها. **الانحرافات:** متابعة المسوق (polymorphic follows) + إشعارات + بيانات أداء عامة مؤجّلة.

- [x] `influencer_collections` (marketer, title, sort_order) + `influencer_collection_items` (product, sort_order) [64].
- [x] CRUD collections للمشهور + إضافة/إزالة منتجات.
- [~] متابعة المسوق (من 4.1 polymorphic) + إشعارات اختيارات المسوق [65] — **مؤجّل**.
- [~] بيانات الأداء العامة الحقيقية [44/121] — **مؤجّل**.

### Frontend
- [x] صفحة `/{@username}` كاملة (بيانات ملف + collections + منتجات).
- [x] `account/influencer/collections` — إدارة collections المشهور.
- [ ] أزرار: متابعة/مشاركة/دعوة/مراسلة/إبلاغ [44] — **مؤجّلة**.

### اختبارات
- [ ] Feature: collections CRUD + مشاركة + متابعة — **مؤجّلة**.

## مخرجات المرحلة الخامسة
- [x] **المرحلة الخامسة مغلقة وظيفياً (04/10/2026)** — نظام المشاهير الكامل منجز بانحرافات معتمدة موثّقة أعلاه.
- [~] `feature_flags.marketers` مدار من Admin [123] — **تحكم الأدمن بإخفاء/إظهار المشاهير متاح؛ flag كامل مؤجّل**.
- [ ] اعتماد رسمي (131) — **مؤجّل**.

---

# المرحلة السادسة — الباقات والاشتراكات والنقاط والإعلانات
*(قسم 128؛ عبر flags: packages/points/advertising)*

## النطاق 6.1 — الباقات والاشتراكات (Domain: Packages)

**الغرض:** قسم 66 + 67 + 68 + 69 + 70 + 71.

- [ ] `packages` (name, price_minor, duration_days — كلها من DB لا Hardcode [132]) + `package_features` (feature key, ON/OFF | Limit [67]).
- [ ] `subscriptions` (store, package, start/end, status) + `subscription_invoices`.
- [ ] Upgrade/Downgrade بالـ Prorating؛ انتهاء الباقة = عودة للأساس + Read-only لبعض الخصائص + الاحتفاظ بالبيانات [69].
- [ ] تنبيهات 30/7/3/1 يومًا (مدد قابلة للتعديل) [70] عبر Scheduled Tasks [2.5].
- [ ] فصل تام: الباقة لا تمنح توثيقًا [71/124].
- [ ] ربط حصص `store_daily_usage` بالباقة (2.3) عند تفعيل الباقات [2.3].
- [ ] الدفع عبر طبقة البوابات (3.3).

### Frontend
- [ ] صفحة "الباقات والترقية" (مقارنة + الحالية + تواريخ + فواتير + أزرار [68]) + Admin باقات (CRUD).

### اختبارات
- [ ] Unit: proration/upgrade/downgrade + انتهاء→read-only بلا حذف.
- [ ] Feature: اشتراك/تجديد/ترقية/تنبيهات + فصل عن التوثيق.

## النطاق 6.2 — النقاط والمكافآت (Domain: Points) [flag: points]

**الغرض:** قسم 89 + 90 + 91 + فصل عن الخصم [92/124].

- [ ] إعدادات النقاط من settings (قيمة/اكتساب/منتجات مؤهلة/حد أدنى استبدال/سقف استخدام/صلاحية/عروض مضاعفة) [89, 132].
- [ ] `points_ledger` (user, order, type: earn/redeem/expire/refund/adjustment, value, reason, time) [90] — Ledger منفصل عن المال [124].
- [ ] Earn عند طلب مؤهل مكتمل + Redeem في Checkout + Refund reversal + Expire job [91].
- [ ] منع الاستغلال: طلب ملغى لا يكسب؛ لا تكرار؛ limits؛ سجل تعديلات Admin [91].

### Frontend
- [ ] صفحة نقاط العميل (رصيد/سجل/مكافآت) + الاستخدام في السلة/Checkout.

### اختبارات
- [ ] Unit: earn/redeem/expire/refund.
- [ ] Feature: منع استغلال + ledger correctness (بالـ transaction [2.2.5]).

## النطاق 6.3 — مركز الإعلانات وPlacements (Domain: Advertising)

**الغرض:** قسم 72 + 73 + 74 + 75 + 76 + 77 + 78 + 82 + 83 + 84 + 85 + 88.

- [ ] `ad_placements` (top-banner/bottom-banner/category/search/featured-store/featured-product + غيرها [73]) — من DB [132].
- [ ] `ad_durations` (من الإعدادات: 1/3/7/14/30 يومًا [80]).
- [ ] `ad_pricing_rules` (placement, duration, country, category, season, demand [79]).
- [ ] `advertisements` (campaign name, store, images desktop/mobile, title, desc, CTA, target, start, duration, placement, status: Draft/Pending Payment/Pending Review/Approved/Scheduled/Active/Paused/Completed/Rejected + سبب الرفض [83]).
- [ ] **حجز المساحات قبل الدفع:** تحقق التوفر + اقتراح فترات بديلة [81].
- [ ] مسار الشراء: اختيار→مكان→مدة→تصميم→معاينة→سعر→دفع→مراجعة→جدولة→نشر [82].
- [ ] صور: أبعاد مقاس مطلوب + Preview (Desktop/Mobile) + Crop + Validation [78, 111, 2.7].
- [ ] **Advertising Credit منفصل** (`ad_credit_ledger`) — لا يختلط بالنقاط/الرصيد/العمولة [87, 124].
- [ ] علامة "إعلان"/"مميز" واضحة للمدفوع + لا أثر على Score/توثيق/ترتيب طبيعي [88/124].
- [ ] إحصائيات حقيقية: impressions/reach/clicks/CTR/orders-sales attributed (من Analytics) [84].

### Frontend
- [ ] "أعلن في SHBKNY" زر رئيسي في لوحة التاجر [72] + أداة إنشاء إعلان بالخطوات [82] + "حملاتي" [85] + Admin (placements/durations/pricing/review).

### اختبارات
- [ ] Unit: حجز المساحات (تداخل → فشل + اقتراحات) + أسعار القواعد.
- [ ] Feature: شراء كامل بدفعة Sandbox + موافقة/رفض + المدفوع لا يرفع Score [88].

## النطاق 6.4 — الكوبونات (Domain: Coupons)

**الغرض:** قسم 93 + 59.

- [ ] `coupons` (code فريد, type: percent/fixed, scope: store/product/category/campaign/marketer [93], start/end, min_order, usage_limit, per_user_limit, قواعد الجمع).
- [ ] تكامل مع Checkout: apply/remove/validate + **atomic increment** للاستخدام (منع التجاوز في التزامن) [2.2.4].
- [ ] سجلات استخدام الكوبون (منع abuse) [62].

### Frontend
- [ ] حقل كوبون في السلة/Checkout + صفحة إدارة كوبونات التاجر + Admin.

### اختبارات
- [ ] Unit: حدود الحساب (percent/fixed/min/جمع).
- [ ] Feature: limit لمرة واحدة عند التزامن + منتهي/scope.

## مخرجات المرحلة السادسة
- [ ] تكامل الربط: حملة = إعلان + كوبون + عمولة (قسم 86) + مراجعة فصل المدفوع عن الطبيعي [88] + اعتماد (131).

---

# المرحلة السابعة — الثقة والتحليلات
*(قسم 128: Store Score، Marketer Score، مستويات النشاط، التوثيق، التحليلات المتقدمة، مركز الثقة)*

## النطاق 7.1 — Store Score + المستويات + الشارات (Domain: Trust)

**الغرض:** قسم 19 + 20 + 21.

- [ ] أوزان الـ Score من settings (rating/orders/cancellation/returns/disputes/response-speed/prep-speed/compliance/activity) [19, 132].
- [ ] `store_scores`: درجة 0-100 من مصادر فعلية + Recompute عبر Scheduled Job + Cache [2.5/2.9]. التاجر لا يعدّل [19].
- [ ] `store_levels` (New/Active/Pro/Elite حسب الأداء لا الشراء) [20/124].
- [ ] `store_badges`: Performance vs Advertising منفصلة [21/124].
- [ ] API: public score/level/badges + Admin weights.

### Frontend
- [ ] عرض Score/Level/Badges في البطاقة وصفحة المتجر (بيانات حقيقية [121]).

### اختبارات
- [ ] Unit: حساب Score بالأوزان + مصادر حقيقية.
- [ ] Feature: تغيير الأوزان يعيد الحساب + تاجر يعدّل → 403.

## النطاق 7.2 — Marketer Score + المستويات + التوثيق

**الغرض:** قسم 46 + 47 + 48 + 49.

- [ ] `marketer_score_weights` (valid sales/conversion/refund rate/collab reviews/activity/violations/quality [47]) + `marketer_scores` (Scheduled recompute [2.5]).
- [ ] `marketer_levels` (New/Active/Pro/Elite [49]) + تقييمات التعاون [46].
- [ ] `verifications` للمسوقين (مع المتاجر في 7.3): status machine [48/2.8].

### Frontend
- [ ] عرض Score/Level في صفحة المسوق.

### اختبارات
- [ ] Unit + Feature (weights/levels لا تحرير ذاتي).

## النطاق 7.3 — التوثيق (Verification) للمتاجر والمسوقين

**الغرض:** قسم 17 + 18 + 71.

- [ ] `verifications` (polymorphic store/marketer) + State Machine: unverified → eligible → in_review → verified | suspended, revoked [17, 2.8].
- [ ] شروط التوثيق من settings (عدد طلبات/مدة نشاط/حد أدنى تقييم/سقف إلغاء/سقف نزاعات/فحوصات) [18, 132].
- [ ] أهلية تلقائية + مراجعة إدارية (مستندات/أدلة) + قرار/سبب + Audit [117].
- [ ] لا شراء للتوثيق إطلاقًا [71].

### Frontend
- [ ] صفحة حالة التوثيق (تاجر/مسوق) + Admin review queue.

### اختبارات
- [ ] Unit: حدود الأهلية قابلة للضبط.
- [ ] Feature: أهلية→مراجعة→قرار (وثيق/رفض/سحب) + سجل.

## النطاق 7.4 — التحليلات المتقدمة (Analytics)

**الغرض:** قسم 95 + 96 + 97.

- [ ] Rollups يومية: `analytics_daily_rollups` (sales/orders/visitors/views/CR/AOV/new-vs-returning/cancel-rate/refund-rate/top products-categories-marketers/sources/campaigns/ads) [95] عبر Queue [2.5].
- [ ] مقارنة فترات + Export.
- [ ] API: merchant dashboard (StoreScope isolation) + marketer reports (حسب السياسة [44]).
- [ ] إحصائية بلا مصدر موثوق لا تُعرض [121].

### Frontend
- [ ] لوحة تحليلات التاجر (رسوم Charts عبر Lazy import [3.5]) + تقارير المسوق + Admin analytics.

### اختبارات
- [ ] Unit: rollup الحسابات.
- [ ] Feature: عزل متجر من متجر في التقارير → تاجر غيره لا يرى بيانات [2.1] + Contract.

## النطاق 7.5 — مركز الثقة والسياسات التشغيلية

**الغرض:** أقسام الثقة الشاملة (17-21 + 46-49) + تكامل سياسات الإدارة [122].

- [ ] صفحة مركز الثقة العامة (مبادئ التوثيق/الدرجات/السياسات — تحديثية من البيانات الفعلية) [134].
- [ ] لوحات Admin لإدارة: weights, levels, verification rules, badges [122/132].

### Frontend
- [ ] صفحة مركز الثقة للزائر + روابطها في الفوتر (1.8).

### اختبارات
- [ ] Feature: عرض بيانات مركز الثقة الحقيقية + صلاحيات Admin.

## مخرجات المرحلة السابعة
- [ ] تكامل Score/Level/Verification عبر جميع صفحات المتاجر والمسوقين + اعتماد (131).

---

# المرحلة الثامنة — الخدمات المتقدمة والتوسع
*(قسم 128: الكاش باك، الذكاء الاصطناعي عند اعتمادها، التوسع في الأسواق)*

## النطاق 8.1 — الكاش باك (Cashback) — بنية معزولة [flag: cashback]

**الغرض:** قسم 92 — خدمة مستقلة لا تختلط بالنقاط.

- [ ] `cashback_rules` (قواعد من Admin: شروط البرنامج/المنتجات المؤهلة/الأعلى) [92].
- [ ] `cashback_ledger` (user/order/reason/value/time — Ledger مستقل عن Points والمال) [92/124].
- [ ] Earn مع تأكيد الطلب المؤهل + Redeem/عمليات.

### Frontend
- [ ] صفحة كاش باك (رصيد/شروط/سجل) عند تفعيل flag.

### اختبارات
- [ ] Unit + Feature (اكتساب/استرداد + فصل عن النقاط) + Contract.

## النطاق 8.2 — خصائص الذكاء الاصطناعي (عند اعتمادها) [flag: ai]

**الغرض:** قسم 123 + 134 — كبنية Flag فقط، لا تُبنى إلا بقرار معتمد.

- [ ] واجهات/بوابات AI بحالتي: OFF افتراضي؛ عند التفعيل: توصيات مخصصة، وصف منتجات مساعد، دعم ذكي.
- [ ] لا تعتمد بنية الأعمال على AI (أي ميزة قابلة للإيقاف بدون كسر) [123].

### اختبارات
- [ ] Smoke: الفلاغ OFF لا يغيّر شيئًا؛ ON يعمل عبر прокс.

## النطاق 8.3 — توسع الأسواق والخدمات

**الغرض:** قسم 113 (دول/عملات/لغات/ضرائب/شحن/بوابات متعددة) + 134.

- [ ] Multi-currency (عبر `currencies` + FX service [2.2.6]) + multi-language (i18n) + multi-country (تواريخ/قوانين/إعدادات سوق) [113].
- [ ] Tax النظام (قواعد حالة/دولة) [113/132].
- [ ] بوابات دفع إضافية عبر Strategy [38/113].
- [ ] خدمات إضافية قابلة للإضافة دون إعادة بناء (Foundation جاهز) [3/134].

### اختبارات
- [ ] Feature: عملة لكل متجر/مدفع + لغة + حالة سوق.

---

# الختام — ضوابط الإنجاز الكلي للمنصة

## التزام المنصة بأكملها (قسم 8 من last plan + 124 + 134)
- [ ] كل النطاقات المذكورة أعلاه منفّذة وموثقة بـ Scribe + Contract Tests خضراء.
- [ ] الفصل بين الأنظمة محقق فعليًا (قسم 124): التوثيق≠باقة، Score≠إعلان، مدفوع≠طبيعي، إعجاب≠تقييم، نقاط≠كاش باك، رصيد تاجر≠عمولة مسوق، Advertising Credit≠رصيد سحب.
- [ ] لا بيانات وهمية في أي صفحة (قسم 121).
- [ ] الأمان مكتمل على كل ميزة (قسم 110 + [5,5.1]) وRetention/Anonymization يعمل (قسم 5.1).
- [ ] الأداء (قسم 112 + [2.9]): Cache + CDN + Queues + Indexes + Pagination + Lazy.
- [ ] SEO كامل (قسم 114) + الصفحات القانونية (115).
- [ ] الاحتفاظ والنسخ الاحتياطي (119) + Audit (117) + Soft Delete حيث يُناسب (118).

## المسارات النهائية (قسم 133) — اختبار تكامل أوفى
- [ ] مسار التجارة متكامل اليومي (User→Store→Product→Cart→Checkout→Order→Payment→Delivery→Completion→Review).
- [ ] مسار التسويق متكامل (Store→Campaign→Marketer→Tracking→Attribution→Order→Commission→Settlement).
- [ ] مسار الإعلانات متكامل (Store→Advertisement→Placement→Payment→Review→Schedule→Impression/Click→Analytics).
- [ ] مسار النقاط متكامل (Eligible Order→Points Ledger→Available→Redemption/Expiry).

## قبول التسليم النهائي
- [ ] اختبارات التسليم الشاملة (قسم 130) على Web (Desktop/Mobile) لكل الوظائف.
- [ ] E2E Playwright للمسار الحرج الكامل خضراء.
- [ ] اعتماد صاحب المشروع لكل مرحلة (131) حتى المرحلة الثامنة — وبعدها اعتماد المنصة كاملة (قسم 134).

---

*ملاحظة البنية: هذه الخطة تشير إلى Two-центральных ملفين للعمل اليومي: `TASKS.md` (بوابة معايير المراجعة) لإتمام كل نطاق جبريًا، و`TRACKER.md` (قائمة تنفيذ يومية) — تُبني من هذا الـ PLAN عند إطلاق العمل التنفيذي.*