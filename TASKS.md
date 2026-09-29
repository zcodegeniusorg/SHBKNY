# قائمة مهام تطبيق منصة SHBKNY — من وثيقة المعايير الهندسية (`last plan.md`)

> **⚠️ مجمّد منذ 2026-09-29 — حالة العمل انتقلت إلى [GitHub Issues](https://github.com/zcodegeniusorg/SHBKNY/issues).** علامات الإنجاز أدناه تاريخية ولا تُحدَّث.

> **المصدر:** `last plan.md` فقط (المعايير الهندسية الملزمة).
> **الاستخدام:** كل مهمة مقسمة إلى نقاط، ويوجد بجانب كل نقطة قوس مفتوح `[ ]` — عند إتمام النقطة ضع علامة صح داخل القوس `[x]`.
> **قاعدة عامة:** لا تُعتبر أي نقطة منجزة إلا إذا اكتمل تنفيذها واختبارها واعتمادها (اقرار سطر الكود الأول حتى آخر نطاق).

---

# القسم 1 — بنية المستودع (Monorepo)

## المهمة 1.1 — مبدأ الإنشاء التدريجي للدومينات

- [x] تأسيس قائمة الدومينات الستة التي تُنشأ فعليًا من اليوم الأول (تطابق المرحلة الأولى/الثانية): `Identity`, `Users`, `Stores`, `Products`, `Cart`, `Checkout`.
- [x] عدم إنشاء مجلدات الدومينات الثلاثين كلها دفعة واحدة — الباقي يُنشأ Just-in-Time عند الوصول لنطاقه في `PLAN.md`.
- [ ] تطبيق قاعدة عدم استدعاء موديل دومين من كنترولر دومين آخر من أول نطاق مكتوب (الانضباط يبدأ من البداية).
- [ ] التواصل بين الدومينات يتم عبر Events أو Actions معلنة لا استدعاء مباشر للموديلات.

## المهمة 1.2 — خريطة الدومينات المرجعية (Bounded Contexts)

- [ ] إنشاء الهيكل التالي ضمن `backend/app/Domain/`:
  - [x] مجلد `Identity/` [المرحلة 1] — مصادقة/جلسات/OTP.
  - [x] مجلد `Users/` [المرحلة 1] — بيانات البروفايل.
  - [x] مجلد `Stores/` [المرحلة 2].
  - [x] مجلد `Products/` [المرحلة 2] + `Categories` و `Inventory`.
  - [x] مجلد `Cart/` [المرحلة 3].
  - [x] مجلد `Checkout/` [المرحلة 3].
  - [ ] مجلد `Orders/` [المرحلة 3].
  - [ ] مجلد `Payments/` [المرحلة 3].
  - [ ] مجلد `Finance/` [المرحلة 3] — Ledger (Immutable) + Refunds + Payouts + Settlements.
  - [ ] مجلدات `Reviews/ Questions/ Messaging/ Notifications/ Disputes/` [المرحلة 4].
  - [ ] مجلدات `Marketers/ Campaigns/ Attribution/ Commissions/` [المرحلة 5].
  - [ ] مجلدات `Advertising/ Packages/ Coupons/ Points/` [المرحلة 6].
  - [ ] مجلدات `Trust/ (Verification, Scores) Analytics/ Search/` [المرحلة 7].
  - [ ] مجلد `Audit/` — يبدأ من المرحلة 1 كخدمة لا كدومين كامل (عابر لكل المراحل).
  - [ ] مجلد `Admin/` — CMS, Settings, BusinessRules, FeatureFlags — أساسياته فقط في [المرحلة 1].
- [x] داخل كل دومين فعلي إنشاء المجلدات الداخلية: `Models/`, `Actions/`, `Services/`, `Events/`, `Listeners/`, `Http/Controllers, Requests, Resources/`, `Policies/`.
- [x] إعداد `app/Http/` — Middleware + Kernel عام فقط.
- [x] إعداد `app/Support/` — Helpers/Traits/Contracts عابرة للدومينات.
- [x] إعداد `app/Console/`.
- [x] إعداد `database/migrations/` + `database/seeders/` + `database/factories/`.
- [x] إعداد `routes/api_v1.php`.
- [x] إعداد `routes/admin.php`.
- [x] إعداد `tests/Unit/`.
- [x] إعداد `tests/Feature/`.

## المهمة 1.3 — بنية الواجهة (web)

- [x] إنشاء `web/app/pages/`.
- [x] إنشاء `web/app/layouts/` — `default / admin / auth / rtl / ltr`.
- [x] إنشاء `web/app/components/base/` — Design System (زر/بطاقة/نافذة/تنبيه).
- [x] إنشاء `web/app/components/feature/` — مكونات مرتبطة بدومين (ProductCard, StoreCard...).
- [x] إنشاء `web/app/composables/` — useAuth, useCart, useSearch...
- [x] إنشاء `web/app/stores/` — Pinia واحد لكل دومين واجهة.
- [x] إنشاء `web/app/api/` — طبقة اتصال typed بالـ API (لا fetch مباشر بالكومبوننت).
- [x] إنشاء `web/app/middleware/`.
- [x] إعداد `web/tests/`.

## المهمة 1.4 — الحزم والمستندات المشتركة

- [x] إنشاء `packages/design-tokens/` — ألوان/خطوط/مسافات (يُستهلك من web ومستقبلًا mobile).
- [x] إنشاء `packages/api-types/` — أنواع TypeScript مولّدة من OpenAPI (Scribe).
- [x] إنشاء `mobile/` كمجلد فارغ محجوز (مؤجل).
- [x] إنشاء `docs/adr/` — Architecture Decision Records.
- [x] إنشاء `docs/openapi/`.

## المهمة 1.5 — القاعدة الحاكمة للتقسيم

- [ ] الالتزام بالتقسيم بالدومين وليس بالطبقة (لا `app/Models` عام مبعثر).
- [ ] كل دومين معزول قدر الإمكان.
- [ ] التواصل بين الدومينات عبر Events أو Actions معلنة فقط.

---

# القسم 2 — معايير الـ Backend (Laravel 13)

## المهمة 2.1 — طبقات الكود داخل كل دومين

- [ ] **التحكم Controller:** استقبال Request وإرجاع Resource فقط — بدون منطق عمل في جميع الدومينات.
- [ ] **Form Request:** كل التحقق (Validation) في Form Request، لا تحقق يدوي داخل الكنترولر.
- [ ] **Action (Single-Purpose Class):** كل عملية عمل معقدة في كلاس واحد بميثود `execute()` (مثل `CreateStoreAction`, `PlaceOrderAction`).
  - [ ] التأكد أن الـ Action قابل للاختبار منفردًا.
  - [ ] التأكد أن الـ Action قابل لإعادة الاستخدام من Job/Command.
- [ ] **Service:** لمنطق يُستدعى من أكثر من Action داخل نفس الدومين (مثل `StoreScoreCalculator`).
- [ ] **API Resource:** تحويل الموديل لـ JSON — لا يُرجع الموديل مباشرة أبدًا.
- [ ] **Policy:** كل صلاحية وصول عبر Laravel Policies + Spatie Roles.
  - [ ] منع وجود `if ($user->role == 'admin')` متناثرة في أي مكان.
- [ ] **عزل بيانات المتاجر (إجباري):**
  - [ ] كل Query يمس بيانات متجر (منتجات/طلبات/عملاء/تحليلات) يمر عبر `StoreScope`/`where(store_id)`.
  - [ ] إضافة Modal Scope إلزامي على موديلات `Store` و`Product` و`Order`.
  - [ ] الـ Policy تحدد هل يملك المستخدم الوصول، والـ Scope يضمن أن الاستعلام محصور في المتجر حتى داخل Relations/Jobs/Commands.
  - [ ] أي نهاية API تخدم التاجر تستفسر حصريًا على `store_id` المشتق من الجلسة/الـ Token، لا `store_id` من الـ Request (يُعامل كمَعلمة تحقق فقط).
  - [ ] كتابة اختبار Feature إجباري: محاولة تاجر الوصول لموارد متجر آخر → 403.

## المهمة 2.2 — قاعدة البيانات

- [ ] **التسمية:** جداول جمع snake_case (`store_followers`)، أعمدة snake_case، مفاتيح أجنبية `{model}_id`.
- [ ] **كل جدول:** إضافة `id` (bigIncrements داخلي) + `created_at`/`updated_at`.
- [ ] **Soft Delete:** إضافة `deleted_at` على الكيانات ذات دورة حياة/حالة فقط: `orders`, `disputes`, `audit_logs` — وليس على القيود المالية الصرفة.
- [ ] **Indexes:** كل عمود يُستخدم في WHERE/JOIN/ORDER BY متكرر يملك index من نفس الـ Migration، لا تأجيل.
- [ ] **القيم القابلة للإدارة (قسم 132):** لا Hardcoding لأسعار/حدود/نسب:
  - [ ] تخزين في `settings` key/value مع Cache (Redis) وTTL.
  - [ ] تخزين في جداول مخصصة (`packages`, `commission_rules`) حسب التعقيد.
- [ ] **Migrations:** لا تعديل مباشر لأي ملف migration بعد الـ Merge على فرع مشترك — أي تعديل لاحق = migration جديدة.
- [ ] **Seeders/Factories:** لكل موديل رئيسي Factory من أول Migration له.
  - [ ] استخدامها في التستنج فقط.
  - [ ] منع استخدامها لإنتاج بيانات وهمية في بيئة Production (قسم 121).

### المهمة 2.2.1 — السجلات المالية Immutable (لا Soft Delete)

- [ ] الـ Ledger نفسه (`financial_ledger`) Immutable بالكامل — ممنوع UPDATE/DELETE، فقط INSERT.
- [ ] تنفيذ نمط التصحيح: Original Entry → Reversal Entry (نفس المبلغ بالسالب، `reversal_of_id = original.id`) → Correct Entry.
- [ ] إضافة عمود `reversal_of_id` (nullable, FK ذاتي) لتتبع سلسلة التصحيح.
- [ ] حساب الـ Balance النهائي كمجموع السلسلة كاملة (Original + Reversal + Correct)، لا اعتماد على آخر قيد فقط.
- [ ] إضافة Model Observer على `LedgerEntry` يرفض أي محاولة Update/Delete صراحة.
- [ ] **سجلات العمليات** (`payment_transactions`, `refund_transactions`, `payout_transactions`, `commission_financial_records`) لها دورة حياة حقيقية:
  - [ ] قفل الحقول الجوهرية (`amount`, `currency`, `order_id`, `type`) عند الإنشاء ولا تتغير أبدًا.
  - [ ] تحديث `status` و`external_reference` فقط عبر ميثود Transition معرّف (2.8)، لا `Model::update()` حر.
  - [ ] إعادة محاولة بعد فشل = صف جديد (`attempt_number` تصاعدي لنفس `order_id`)، الصف الفاشل يبقى `failed` للأبد.
  - [ ] كل تغيير حالة نهائي (Captured/Refunded/Paid) يُنتج قيد Ledger مقابل.

### المهمة 2.2.2 — ID Strategy (Internal ID + Public ID)

- [ ] استخدام `bigIncrements` كـ PK داخلي.
- [ ] أي كيان يظهر في URL أو API عام يحصل على عمود إضافي `public_id` (ULID).
- [ ] تطبيق على: `orders`, `stores`, `products`, `payments`, `payouts`, `tracking_links`.
- [ ] الـ API والـ Frontend يتعاملان بـ `public_id` فقط لهذه الكيانات.
- [ ] عدم عرض الـ `id` الداخلي أبدًا (منع الـ Enumeration وتسريب حجم النشاط).

### المهمة 2.2.3 — Database Constraints (دفاع مزدوج)

- [ ] إضافة `CHECK (price >= 0)`.
- [ ] إضافة `CHECK (stock >= 0)`.
- [ ] إضافة `UNIQUE` على كود الكوبون.
- [ ] إضافة `UNIQUE` على `transaction_reference`.
- [ ] إضافة `UNIQUE` على (`order_id` + `product_variant_id`) في `order_items`.
- [ ] إضافة `UNIQUE` على مرجع الـ Attribution لمنع ازدواج العمولة.
- [ ] `NOT NULL` على كل عمود لا يقبل غياب القيمة منطقيًا.
- [ ] قرار صريح لكل Foreign Key: `RESTRICT` (افتراضي للبيانات المالية) أو `CASCADE` (لعلاقات تابعة بحتة مثل `product_images`).

### المهمة 2.2.4 — منع البيع الزائد للمخزون (Concurrency Control)

- [ ] تنفيذ أي عملية تُنقص المخزون داخل `DB::transaction` مع `lockForUpdate()` على صف الـ Product/ProductVariant قبل القراءة والتحديث:
  - [ ] `Product::where('id', $id)->lockForUpdate()->first()`.
  - [ ] قفل الصف أولًا ثم التحقق من الكمية ثم التحديث.
- [ ] الالتزام بنمط MySQL الصحيح (InnoDB + REPEATABLE READ) — عدم الاعتماد على `UPDATE ... WHERE stock >= :qty` وحدها.
- [ ] أي Job خلفي يمس المخزون يلتزم بنفس القاعدة (لا استثناءات).
- [ ] **ترتيب الأقفال (Lock Ordering) — إجباري عند قفل أكثر من صف مخزون:**
  - [ ] ترتيب `product_id`/`product_variant_id` تصاعديًا قبل تنفيذ `lockForUpdate()` بغض النظر عن ترتيب السلة.
  - [ ] تنفيذ المثال: `collect($items)->sortBy(fn ($i) => $i['product_variant_id'])` ثم foreach مع lock.
  - [ ] تضمين سيناريو الترتيب العكسي (1←2 مقابل 2←1) في اختبار Concurrency لتأكيد غياب الـ Deadlock.

### المهمة 2.2.5 — قاعدة Transactions المالية الإجبارية

- [ ] تغليف كل عملية مالية متعددة الخطوات (دفع + قيد Ledger + تحديث حالة + عمولة/نقاط) داخل `DB::transaction` واحد.
- [ ] عند أي Exception يُعاد كل شيء (rollback) — لا حالات نصف منجزة.
- [ ] اعتماد صيغة `DB::transaction(fn () => ...)` مع أنواع Exceptions صريحة.
- [ ] استخدام `SharedLock`/`ForUpdate` حسب الحاجة (انظر 2.2.4).
- [ ] منع تنفيذ عملية مالية بسلسلة أوامر مستقلة بدون غلاف Transaction — إلا بقرار ADR موثق.

### المهمة 2.2.6 — تخزين المبالغ المالية (قرار إجباري قبل أول Migration)

- [x] كتابة ADR في `docs/adr/` قبل أول migration يحدد طريقة تخزين المبالغ.
- [ ] اعتماد **Integer بأصغر وحدة عملة (Minor Units)** — فلس لد.ك (1000 فلس = 1 د.ك)، سنت للدولار.
- [ ] كل أعمدة العملة `*_minor`/`*_amount` من نوع `BIGINT` — لا DECIMAL ولا FLOAT.
- [ ] الدقة تقع في طبقة العرض فقط (التحويل للـ decimal مع `decimal_places` لكل عملة عند الـ API Resource).
- [ ] إرجاع `amount` كـ string بالـ decimals الصحيحة مع `currency` في الـ API.
- [ ] منع عمليات حسابية بـ `FLOAT` نهائيًا.
- [ ] إنشاء جدول `currencies`: `code` (ISO), `default`, `decimal_places`, `symbol`, `is_active`.
- [ ] ربط كل مبلغ بعملة عبر `currency`.
- [ ] منع التحويل الضمني بين عملات بدون خدمة صرف (فئة FX مرجعية).
- [ ] إضافة `CHECK (unit_price_minor >= 0)` + `CHECK (quantity > 0)`.
- [ ] حساب حقول المحصلة (`line_total_minor = unit_price_minor * quantity`) في الـ Backend لا من الـ Client.
- [ ] خطة تطبيق على الجداول: `products.price`, `product_variants`, `order_items`, `orders` totals, `financial_ledger`, `commissions`, `points`, `coupons`, `advertisements`, `subscriptions`.

## المهمة 2.3 — الـ API

- [ ] كل Route تحت `/api/v1/...` من اليوم الأول.
- [ ] اعتماد صيغة الاستجابة الموحدة: `{ "data": {}, "meta": { pagination }, "errors": [] }`.
- [ ] إضافة كود خطأ ثابت لكل حالة (`VALIDATION_ERROR`, `INSUFFICIENT_STOCK`, `RATE_LIMITED`...) — لا رسائل حرة فقط.
- [ ] تطبيق Pagination موحّد (Cursor أو Offset) على كل الـ Endpoints (`?page=&per_page=`).
- [ ] ضبط حد أقصى `per_page` من الإعدادات.
- [ ] توثيق كل Endpoint جديد بـ Scribe annotations وقت الكتابة — رفض أي PR بدون توثيق API.
- [x] **Rate Limiting:** تعريف طبقات named limiters في `RouteServiceProvider` حسب الحساسية (auth/OTP أشد من التصفح العام).
  - [x] عدم توزيع أرقام مبعثرة داخل الـ Routes.
- [x] **Rate Limiting بالمستأجر (Tenant-level) — إجباري:**
  - [x] كل نهاية تخدم عمليات التاجر المكلفة تملك Limiter بمفاتيح `store:{store_id}`.
  - [x] تعريف named limiters للفئات: `store:low` / `store:medium` / `store:high`.
  - [ ] أرقام الـ Limiters قابلة للتعديل من `settings`.
  - [ ] بناء جدول/عداد `store_daily_usage` اليومي لكل متجر.
  - [ ] ربط العداد لاحقًا بمميزات الباقة (المرحلة السادسة) دون فرضها قبل اكتمالها.
  - [ ] مسار الـ API العام يبقى عبر limiter IP + user، وlimiter store للـ Store-specific فقط — لا تداخل.

## المهمة 2.4 — المصادقة والصلاحيات

- [ ] تطوير واختبار المصادقة الأساسية (Email/Phone + Password + OTP) كاملة أولًا عبر Sanctum Tokens.
- [ ] الجاهزية لاستهلاك التطبيقات مستقبلًا بنفس آلية Sanctum.
- [ ] **Passkeys:** إضافة كطبقة اختيارية فوق المصادقة الأساسية المستقرة.
  - [ ] Passkeys خلف Feature Flag مستقل قابل للإيقاف.
  - [ ] عدم تطوير Passkeys بالتوازي مع الأسابيع الأولى (لا تعقيد مبكر).
- [ ] **Spatie Roles/Permissions:**
  - [ ] إمكانية امتلاك المستخدم أكثر من دور (قسم 4).
  - [ ] فحص الصلاحيات بالـ Permission لا بالـ Role مباشرة.
- [ ] **الجلسات:** جدول `sessions`/`personal_access_tokens` مع تفاصيل الجهاز.
- [ ] دعم Logout من جهاز واحد أو الكل من اليوم الأول.

## المهمة 2.5 — الطوابير والمهام الخلفية

- [ ] تنفيذ كل عملية لا تحتاج استجابة فورية كـ Job في Queue مخصص:
  - [ ] `high` (دفع/طلبات).
  - [ ] `default`.
  - [ ] `low` (تحليلات/تقارير).
- [ ] قائمة العمليات المؤهلة للـ Queue: إشعار، إعادة حساب Score، مزامنة Meilisearch، تجميع Rollups.
- [ ] **Idempotency على مستوى الـ Job:** أي Job يمس المال (Refund, Payout, Commission) يتحقق من مرجع فريد قبل التنفيذ.
- [x] **Scheduled Tasks:** مركزية في `routes/console.php`.
  - [ ] توثيق كل مهمة بغرضها (تنبيهات انتهاء باقة، Rollups يومية، Backup).

### المهمة 2.5.1 — Idempotency-Key (Contract معماري للـ API)

- [ ] الـ Client يرسل هيدر `Idempotency-Key: <uuid>` مع الطلبات الحساسة.
- [ ] النهايات المشمولة: Create Order, Checkout, Payment, Refund, Payout, عمليات العمولة, استرداد الكوبونات الحساسة.
- [ ] تخزين (Key + Hash محتوى الطلب + الاستجابة) في Redis/جدول مخصص بـ TTL مناسب.
- [ ] نفس الـ Key + نفس المحتوى → إرجاع الاستجابة المخزنة دون إعادة تنفيذ.
- [ ] نفس الـ Key + محتوى مختلف → `409 Conflict` صريح.
- [ ] Middleware واحد (`EnsureIdempotency`) يُطبَّق على الـ Route Group الحساس بدل تكرار المنطق في كل Controller.

## المهمة 2.6 — البحث (Meilisearch عبر Scout)

- [ ] كل موديل قابل للبحث (`Product`, `Store`, `Marketer`, `Category`) يستخدم `Searchable` trait.
- [ ] الفهرسة عبر Queue Job لا Sync مباشر وقت الحفظ.
- [ ] **إعادة فهرسة كاملة بلا Zero-downtime (ممنوع الـ `scout:import` المباشر في Production):**
  - [ ] تنفيذ الإعادة في Index مؤقت (`products_staging`).
  - [ ] استخدام `index.swap()` الذري للتبديل بين `products` و `products_staging`.
  - [ ] حذف الـ Index القديم بعد الـ swap.
  - [ ] إنشاء Command واحد `php artisan search:rebuild --swap` يلتزم بالترتيب.
  - [ ] استدعاؤه من الـ Deployment أو الـ Scheduled Task الليلي عند الحاجة.

## المهمة 2.7 — الملفات والصور

- [ ] التحقق من MIME/الحجم/الامتداد على مستوى الـ Backend دائمًا (Form Request) — لا اكتفاء بتحقق الـ Frontend.
- [ ] معالجة الصور (ضغط + أحجام متعددة + WebP/AVIF) في Job خلفي بعد الرفع لا أثناء الـ Request.
- [ ] تخزين على S3-compatible storage عبر `Storage::disk('s3')` — لا حفظ محلي في الإنتاج.

## المهمة 2.8 — State Machines صريحة للكيانات الحرجة

- [ ] حظر أي `$order->status = 'whatever'` من أي مكان في المشروع.
- [ ] كل كيان بحالة (Order/Payment/Commission/Dispute/Verification...) يملك تعريفًا صريحًا واحدًا لكل الحالات والانتقالات المسموحة (Transition Map) في مكان واحد داخل دومينه.
- [ ] الانتقال عبر ميثود مخصص (`$order->transitionTo(...)`) يتحقق من صحة الانتقال الحالي→الهدف.
- [ ] رفض أي انتقال غير معرّف بـ Exception.
- [ ] كل انتقال ناجح يُسجَّل في Audit Log (من/إلى/وقت/فاعل).
- [ ] **Order:** Dot الحالات `draft → pending_payment → paid → processing → shipped → delivered → completed` | فروع `cancelled, refunded, partially_refunded, disputed`.
- [ ] **Payment:** `initiated → pending → authorized → captured` | فروع `failed, cancelled, refunded, partially_refunded`.
- [ ] **Commission:** `pending → approved → payable → paid` | فروع `rejected, reversed`.
- [ ] تدقيق وإكمال التعريف لكل كيان أثناء تنفيذ نطاقه الفعلي في `PLAN.md`.

## المهمة 2.9 — استراتيجية Caching عامة (طبقات + Invalidation)

- [ ] بناء بنية الـ Caching من المرحلة الأولى (لا لحمها لاحقًا).
- [ ] **الطبقة 1 — App Cache Layer (Redis):**
  - [ ] استخدام `Cache::tags([...])` للبيانات شبه الثابتة (قوائم المتاجر المميزة، بنرات، أقسام الرئيسية).
  - [ ] TTL من الإعدادات.
- [ ] **الطبقة 2 — Nuxt nitro route caching / ISR:**
  - [ ] الصفحات العامة SSR (صفحة منتج/متجر/تصنيف) تُخزن عبر per-route rule (`swr`/`isr`).
- [ ] **الطبقة 3 — CDN:**
  - [ ] الأصول الثابتة والصور (S3 + CDN) مع Headers cache مناسبة.
- [ ] **Invalidation عبر الأحداث (Events):** أي تغيير في Product/Store/Category/Homesection يطلق Listener يمسح تاغات الـ Cache ذات الصلة.
- [ ] تنفيذ المثال: `ProductUpdated event → Cache::tags(['products', 'store:'.$storeId, 'home'])->flush();`.
- [ ] الـ tags صيغة ثابتة (لا pagination عشوائي داخل التاغ).
- [ ] بيانات الـ User (سلة/إشعارات/نقاط) لا تُـcache أو بـ TTL قصير جدًا (< 60 ثانية).
- [ ] أي Query يحدث كثيرًا ولا يتغير كثيرًا يلزمه Tag + TTL — لا تاجيل إضافة الـ Cache.
- [ ] مراجعة الأداء تفحص وجود الـ Cache للـ Queries المتكررة صراحة.
- [ ] **منع Cache Stampede:** استخدام `Cache::lock`/`synchronized` (Lock + إعادة توليد واحدة) للصفحات عالية القراءة.

---

# القسم 3 — معايير الـ Frontend (Nuxt 4 + Vuetify 4 + Pinia)

## المهمة 3.1 — طبقة الاتصال بالـ API

- [ ] كل نداء API يمر عبر `web/app/api/` (طبقة typed على `$fetch`/`useFetch`).
- [ ] منع نداء API مباشر داخل أي Component.
- [ ] استيراد الأنواع من `packages/api-types` المولّدة تلقائيًا من OpenAPI (Scribe).
- [ ] منع كتابة Interface يدويًا لبيانات قادمة من Backend.
- [ ] **خط إنتاج الأنواع (مهم):**
  - [ ] إضافة `openapi-typescript` (أو `openapi-fetch`) في خطوة الـ Pipeline.
  - [ ] السلسلة: `Laravel Code → Scribe → openapi.yaml → openapi-typescript → packages/api-types/index.ts`.
  - [ ] التشغيل تلقائيًا بعد نجاح الـ Contract Tests (قسم 4.1).
  - [ ] منع التوليد اليدوي حتى لا تنفصل الأنواع عن العقد الفعلي.

## المهمة 3.2 — إدارة الحالة

- [ ] Pinia store واحد لكل دومين واجهة (`useCartStore`, `useAuthStore`, `useCatalogStore`) — لا Store عام ضخم.
- [ ] بيانات SSR (الصفحة الرئيسية، صفحة المنتج، صفحة المتجر) تُجلب عبر `useAsyncData`/`useFetch` في الـ Server Render لأغراض SEO.
- [ ] عدم الاعتماد على `onMounted` فقط لتلك الصفحات.

## المهمة 3.3 — نظام التصميم (Design System)

- [ ] بناء كل مكون بصري أساسي (زر/بطاقة/تنبيه/نافذة) مرة واحدة في `components/base/` فوق Vuetify.
- [ ] استهلاك المكونات الأساسية في كل الصفحات.
- [ ] منع أي صفحة من استخدام مكون Vuetify خام مباشرة بدون المرور بطبقة الـ Design Tokens.
- [ ] RTL/LTR: كل Layout يفحص الاتجاه من `useLocale` — لا تصميم Hardcoded على اتجاه واحد.

## المهمة 3.4 — حالات العرض الإلزامية لكل صفحة/مكون بيانات

- [ ] Loading (Skeleton).
- [ ] Empty State.
- [ ] Error State.
- [ ] Success.
- [ ] فحص الحالات الأربع في المراجعة (Code Review) صراحة قبل اعتبار الـ Component مكتملًا.

## المهمة 3.5 — الأداء

- [ ] Lazy Loading للصور والمكونات الثقيلة (Charts, Rich Text Editors) عبر `defineAsyncComponent`.
- [ ] Pagination إلزامية على أي قائمة قد تتجاوز 20 عنصر — حتى في لوحات الإدارة.

---

# القسم 4 — الجودة والاختبار

## المهمة 4.1 — إعداد بنية الاختبارات

- [ ] **Backend Unit (Pest):** كل Action وService بمنطق شرطي.
- [ ] **Backend Feature (Pest + RefreshDatabase):** كل Endpoint يختبر نجاح + فشل تحقق + فشل صلاحية.
- [ ] **Backend Static Analysis (Larastan level 5+):** يعمل في CI، لا Merge عند الفشل.
- [ ] **Backend Style (Laravel Pint):** يعمل تلقائيًا Pre-commit.
- [ ] **Frontend Unit (Vitest):** Composables ومنطق Stores.
- [ ] **Frontend Static (ESLint + TypeScript strict):** يعمل في CI.
- [ ] **E2E حرج فقط (Playwright):** يبدأ في المرحلة الرابعة.
  - [ ] السيناريو: تسجيل → دخول → إضافة للسلة → Checkout → طلب.
- [ ] **Contract Testing:** `league/openapi-psr7-validator` داخل Pest + توليد `api-types` تلقائيًا.
  - [ ] كل Feature Test يتحقق أن الاستجابة الفعلية مطابقة لـ OpenAPI Schema.
- [ ] **قاعدة الدمج:** أي PR بدون اختبار للمسار الجديد لا يُدمج حتى لو كان الكود يعمل ظاهريًا.

## المهمة 4.2 — استثناءات E2E الإجبارية

- [ ] **استثناء الدفع (قبل اعتماد المرحلة الثالثة):** اختبار E2E واحد كحد أدنى لمسار Checkout → دفع → عودة → تأكيد → قيد Ledger.
  - [ ] مقبول بوضع Payment Gateway في Sandbox/Mock.
  - [ ] رفض "المراجعة اليدوية" بديلًا عنه في هذا المسار.
- [ ] **استثناء الـ Stock/Overselling (من المرحلة الثالثة نفسها):** اختبار Concurrency حقيقي لمسار إنقاص المخزون.
  - [ ] إطلاق طلبين/أكثر متوازيين فعليًا على آخر وحدة مخزون (HTTP متوازٍ مثل `Http::pool` على بيئة DB منفصلة، أو سكربت E2E).
  - [ ] تأكيد أن مجموع المبيعات ≤ المخزون ولا يوجد صف مخزون سالب.
  - [ ] سيناريو الترتيب العكسي: طلبان بمنتجات متعددة بترتيب عكسي (1 ثم 2 مقابل 2 ثم 1) يُطلقان متوازيًا → يكتمل كلاهما دون Deadlock/Timeout.
  - [ ] رفض الاختبار التسلسلي كبديل للاختبار المتوازي.
  - [ ] اختبار Feature إجباري: طلبان متتاليان على آخر وحدة → الثاني يفشل بـ `INSUFFICIENT_STOCK`.

## المهمة 4.3 — Contract Testing (منع الانحراف بين Backend وFrontend)

- [ ] النطاق: `Laravel → Scribe/OpenAPI → TypeScript (packages/api-types) → Nuxt`.
- [ ] كل Feature Test في Pest يتحقق أن الـ Response Body مطابق فعليًا للـ OpenAPI Schema (نوع كل حقل، الحقول الإلزامية، عدم وجود حقول زائدة غير موثقة).
- [ ] أي تغيير في اسم/نوع حقل بدون تحديث الـ Schema يفشل الـ Build فورًا في CI.
- [ ] توليد `packages/api-types` تلقائيًا في نفس الـ Pipeline بعد نجاح الـ Contract Tests.

---

# القسم 5 — الأمان (Security Checklist إلزامية لكل ميزة)

## المهمة 5.1 — تنفيذ قائمة الأمان الإلزامية لكل ميزة

- [ ] تحقق مدخلات كامل عبر Form Request (لا تحقق Frontend فقط).
- [ ] فحص صلاحية عبر Policy لكل Endpoint يمس بيانات مستخدم آخر.
- [ ] حماية CSRF مفعّلة على الجلسات، Sanctum SPA mode.
- [ ] Rate Limiting على أي Endpoint حساس (Auth, OTP, Payment, Report).
- [ ] لا بيانات حساسة (كلمة مرور، توكن، رقم حساب) في الـ Logs.
- [ ] رفع الملفات: فحص MIME حقيقي (لا الاعتماد على الامتداد فقط).
- [ ] منع تنفيذ أي ملف مرفوع.
- [ ] أي عملية مالية أو إدارية حساسة تُسجَّل في Audit Log بنفس الـ PR.

## المهمة 5.2 — الخصوصية والاحتفاظ بالبيانات (Privacy & Data Retention)

- [ ] **تشفير عند التخزين (Encryption at Rest):**
  - [ ] تشفير الحقول الحساسة فقط عبر Eloquent `encrypted` casts / `Crypt` — لا تشفير قاعدة كاملة.
  - [ ] تشفير: `users` بيانات الهوية، `stores.commercial_registration`, `kyc_documents`, `marketers.bank_details`.
  - [ ] عدم التشفير على الأعمدة المفهرسية/شروط البحث.
  - [ ] إضافة عمود `hash` جانبي (`email_hash`/`phone_hash`) للبحث والتفرد بينما تُشفَّر القيمة القابلة للقراءة في عمود منفصل.
  - [ ] تخزين `otp_codes` بـ hash بدل plaintext دائمًا.
- [ ] **فترات الاحتفاظ (Data Retention):**
  - [ ] إنشاء جدول `data_retention_policies` (entity/frequency/retention_days/action).
  - [ ] إدارته من لوحة الإدارة.
  - [ ] سياسات أولية قابلة للضبط: `otp_codes`, `analytics_events`, `search_logs`, `sessions`, `failed_auth_attempts`.
  - [ ] سجلات مالية/طلبات: لا حذف نهائي أبدًا.
  - [ ] تنفيذ Anonymouszation لفصل هوية الفرد عن السجلات المحاسبية المطلوب الاحتفاظ بها.
- [ ] **حذف الحساب (Right to be Forgotten):**
  - [ ] سير عمل `AnonymizeUserJob` بدل `$user->delete()` الحقيقي.
  - [ ] إعادة كتابة الحقول الشخصية (الاسم → "مستخدم محذوف"، البريد → قيمة hash عشوائية).
  - [ ] قفل الـ login نهائيًا بعد الـ Anonymize.
  - [ ] إبقاء السجلات المالية منزوعة الهوية.
  - [ ] فترة تنفيذ محددة من الإعدادات.
  - [ ] أي حذف نهائي نادر يُوثَّق بـ ADR.
- [ ] **مخرجات Compliance:**
  - [ ] صفحة Admin "Privacy" تعرض الفترات.
  - [ ] تسجيل عمليات الـ Anonymize في Audit Log.
  - [ ] نص "سياسة الخصوصية" في `legal_pages` يصف الممارسات الفعلية لا النظري.

---

# القسم 6 — CI/CD وبيئات التشغيل

## المهمة 6.1 — إعداد الـ Pipeline

- [ ] إعداد السلسلة: Push/PR → Lint (Pint/ESLint) → Static Analysis (Larastan/TS) → Unit + Feature Tests → Build (backend cache, web build) → Deploy to Staging.
- [ ] اعتماد يدوي قبل Deploy to Production.
- [ ] **البيئات:** Local → Staging (نسخة طبق الأصل من Production، بيانات تجريبية فقط) → Production.

## المهمة 6.2 — Migrations وخطة الـ Rollback في الإنتاج

- [ ] تشغيل الـ Migrations تلقائيًا ضمن خطوة Deploy.
- [ ] ترتيب `migrate --force` بعد **نسخة احتياطية فورية إجبارية** قبل أي Deploy يمس Schema/بيانات.
- [ ] توثيق استراتيجية Rollback صريحة لكل Migration يمس بيانات موجودة (في ADR/ملاحظة الـ Migration قبل التطبيق).
- [ ] **النوع 1 — `migrate:rollback --step=1` مع `down()` عكسي خالص:** يُستخدم فقط عندما يعيد `down()` الحالة السابقة بلا فقدان (إنشاء جدول جديد بلا بيانات، إعادة تسمية أعمدة).
  - [ ] الحذر: لا أمان معه عندما تحولت عليه بيانات فعلية لأنه لا يعيد البيانات المحوّلة.
- [ ] **النوع 2 — Restore from Backup (Point-in-Time):** الخيار الوحيد لـ Data Migrations (نقل/تحويل/تجزئة/دمج بيانات قائمة).
  - [ ] `down()` يجب أن يرمي استثناءً/يُمنع تشغيله في بيئة Production لهذه الحالة.
  - [ ] الاستعادة الوحيدة المعتمدة من الـ Backup المأخوذ فورًا قبل الـ migrate.
- [ ] **قاعدة الـ Migration بلا `down()`:** يُصرَّح صراحة أن الـ Rollback (النوع 1) غير مسموح والاعتماد كامل على الـ Backup.
- [ ] **تحذير الـ migrate:rollback الجماعي:** يرجع آخر Batch بالكامل — استخدام `--step=1` مع تتبع التتابع، أو تفضيل Restore للبيانات الحرجة.

## المهمة 6.3 — Secrets والمراقبة

- [ ] لا قيم حساسة في الكود أو الـ Git History — تُدار عبر متغيرات بيئة في منصة الاستضافة.
- [ ] تدوير (Rotate) الـ Secrets دوريًا.
- [ ] ربط أداة تتبع أخطاء (مثل Sentry) بـ Backend وFrontend من المرحلة الأولى.
- [ ] إضافة Health Check Endpoint (`/api/v1/health`) يُفحص دوريًا.
- [ ] **Builds انتقائية في الـ Monorepo:** استخدام `paths:` filter في GitHub Actions (تغيير في `backend/**` لا يبني `web` والعكس).
- [ ] إضافة أدوات إدارة Monorepo رسمية (Turborepo/Nx) لاحقًا فقط لو أصبح زمن الـ CI مؤلمًا.

---

# القسم 7 — Git Workflow

- [ ] **Branches:** `main` (Production) ← `staging` ← `feature/{domain}-{short-desc}`.
- [ ] **Commit Convention:** Conventional Commits (`feat:`, `fix:`, `refactor:`, `test:`, `docs:`) لتوليد Changelog تلقائي.
- [ ] **Pull Request:** لا Merge مباشر على `main`/`staging` — مراجعة واحدة على الأقل + CI أخضر + Checklist الأمان (قسم 5) مُعلَّم.
- [ ] **ADR (Architecture Decision Record):** كل قرار معماري كبير (اختيار بوابة دفع، تغيير استراتيجية Cache) يُوثَّق في `docs/adr/`.
- [ ] منع إبقاء القرارات الهندسية في نقاش شفهي — تُكتب دائمًا.

---

# القسم 8 — ربط المعايير بخطة المراحل (PLAN.md)

## المهمة 8.1 — التطبيق الإلزامي للمعايير داخل كل نطاق

- [ ] الالتزام بتقسيم الدومين (القسم 1) في كل نطاق.
- [ ] الالتزام بطبقات الكود (2.1) في كل نطاق.
- [ ] الالتزام بالسجلات المالية Immutable (2.2.1) في كل نطاق مالي.
- [ ] الالتزام بتخزين المبالغ (2.2.6) في كل نطاق مالي.
- [ ] الالتزام بمنع البيع الزائد (2.2.4) في كل نطاق مخزون.
- [ ] الالتزام بقاعدة Transactions المالية (2.2.5) في كل عملية مالية.
- [ ] الالتزام بعزل بيانات المتاجر (2.1) في كل نطاق تاجر.
- [ ] الالتزام بـ Tenant Rate Limiting (2.3) في كل نهاية تاجر.
- [ ] الالتزام بـ Idempotency على مستوى الـ API (2.5.1) في كل نهاية حساسة.
- [ ] الالتزام بـ State Machines (2.8) في كل كيان ذي حالة.
- [ ] الالتزام باستراتيجية Caching (2.9) في كل نطاق عالي القراءة.
- [ ] الالتزام بمعايير الـ API (2.3) في كل نهاية.
- [ ] الالتزام بخط إنتاج الأنواع (3.1) في كل تغيير للعقد.
- [ ] الالتزام بالاختبارات وContract Testing (القسم 4)، مع E2E الدفع إلزاميًا قبل المرحلة الثالثة.
- [ ] الالتزام بالأمان (القسم 5) لكل ميزة.
- [ ] الالتزام بالخصوصية والاحتفاظ بالبيانات (5.1) لكل معالجة بيانات شخصية.

## المهمة 8.2 — مراجعة "شرط اكتمال أي ميزة" (قسم 129 في REQUIREMENTS.md)

- [ ] التأكد أن تطبيق هذه المعايير داخل كل نطاق يحقق فعليًا اشتراط القسم 129 بالتفاصيل التنفيذية.
- [ ] عدم اعتبار أي "مخرج مرحلة" منجزًا إلا بالالتزام بكل ما سبق.