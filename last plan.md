# الخطة البرمجية المحكمة — منصة SHBKNY

> **مرجع:** `REQUIREMENTS.md` + `PLAN.md` (خطة المراحل الوظيفية).
> **هذه الوثيقة:** معايير هندسية وتقنية ملزمة لأي كود يُكتب في المشروع — مستقلة عن ترتيب المراحل، وتُطبَّق من المرحلة الأولى وحتى الثامنة.
> **التقنيات المرجعية:** Laravel 13 / PHP 8.3+ / MySQL 8+ / Redis / Meilisearch / Sanctum + Passkeys / Spatie Roles-Permissions / Laravel Scout / Scribe / Nuxt 4 + Vue 3 + Vuetify 4 + Pinia / Vitest / PHPUnit-Pest.

---

## 1. بنية المستودع (Monorepo)

### 1.1 مبدأ الإنشاء التدريجي للدومينات (تجنّب فخ الكمال)
لا تُنشأ الـ 30 Domain المذكورة في الخريطة المرجعية (1.2) كمجلدات فعلية من أول Commit — ده تضخّم إدارة المشروع بدون فايدة حقيقية. القاعدة:
- **يُنشأ فعليًا من اليوم الأول (يطابق المرحلة الأولى/الثانية في `PLAN.md`):** `Identity`, `Users`, `Stores`, `Products`, `Cart`, `Checkout`.
- **باقي الدومينات تُنشأ فقط عند الوصول الفعلي لنطاقها في `PLAN.md`** — مثلاً `Marketers`/`Attribution`/`Commissions` عند بدء المرحلة الخامسة، `Advertising`/`Packages` عند المرحلة السادسة، وهكذا.
- الحدود المنطقية بين الدومينات (قاعدة عدم استدعاء موديل دومين من كنترولر دومين تاني) تُطبَّق من البداية حتى داخل الـ 6 دومينات الأولى — الانضباط في البداية هو اللي بيخلي التوسع لاحقًا رخيص، لكن المجلدات نفسها تُنشأ Just-in-Time.

### 1.2 خريطة الدومينات المرجعية (Bounded Contexts — للتخطيط لا للإنشاء الفوري)
```
SHBKNY/
├── backend/
│   ├── app/
│   │   ├── Domain/
│   │   │   ├── Identity/            # [Phase 1] مصادقة/جلسات/OTP — Passkeys يُضاف لاحقًا خلف Flag
│   │   │   ├── Users/               # [Phase 1] بيانات البروفايل
│   │   │   ├── Stores/              # [Phase 2]
│   │   │   ├── Products/            # [Phase 2] + Categories, Inventory
│   │   │   ├── Cart/                # [Phase 3]
│   │   │   ├── Checkout/            # [Phase 3]
│   │   │   ├── Orders/              # [Phase 3]
│   │   │   ├── Payments/            # [Phase 3]
│   │   │   ├── Finance/             # [Phase 3] Ledger (Immutable) + Refunds + Payouts + Settlements
│   │   │   ├── Reviews/ Questions/ Messaging/ Notifications/ Disputes/  # [Phase 4]
│   │   │   ├── Marketers/ Campaigns/ Attribution/ Commissions/          # [Phase 5]
│   │   │   ├── Advertising/ Packages/ Coupons/ Points/                  # [Phase 6]
│   │   │   ├── Trust/ (Verification, Scores) Analytics/ Search/         # [Phase 7]
│   │   │   ├── Audit/               # عابر لكل المراحل — يبدأ من Phase 1 كخدمة لا Domain كامل
│   │   │   └── Admin/               # CMS, Settings, BusinessRules, FeatureFlags — [Phase 1] أساسياته فقط
│   │   │       # كل مجلد دومين فعلي يحتوي: Models/ Actions/ Services/ Events/ Listeners/
│   │   │       #                             Http/Controllers, Requests, Resources/ Policies/
│   │   ├── Http/                   # Middleware + Kernel عام فقط
│   │   ├── Support/                # Helpers/Traits/Contracts عابرة للدومينات
│   │   └── Console/
│   ├── database/
│   │   ├── migrations/
│   │   ├── seeders/
│   │   └── factories/
│   ├── routes/
│   │   ├── api_v1.php
│   │   └── admin.php
│   └── tests/

│       ├── Unit/
│       └── Feature/
├── web/
│   ├── app/                        # Nuxt 4 app dir
│   │   ├── pages/
│   │   ├── layouts/                # default / admin / auth / rtl / ltr
│   │   ├── components/
│   │   │   ├── base/                # Design System (زر/بطاقة/نافذة/تنبيه)
│   │   │   └── feature/              # مكونات مرتبطة بدومين (ProductCard, StoreCard...)
│   │   ├── composables/             # useAuth, useCart, useSearch...
│   │   ├── stores/                  # Pinia — واحد لكل دومين واجهة
│   │   ├── api/                     # طبقة اتصال typed بالـ API (لا fetch مباشر بالكومبوننت)
│   │   └── middleware/
│   └── tests/
├── packages/
│   ├── design-tokens/               # ألوان/خطوط/مسافات — يُستهلك من web ومستقبلًا mobile
│   └── api-types/                   # أنواع TypeScript مولّدة من OpenAPI (Scribe)
├── mobile/                          # مؤجل — مجلد فارغ محجوز
└── docs/
    ├── adr/                         # Architecture Decision Records
    └── openapi/
```

**القاعدة الحاكمة:** التقسيم بالـ Domain وليس بالطبقة (لا `app/Models` عام يحتوي كل الموديلز مبعثرة) — كل دومين معزول قدر الإمكان، والتواصل بين الدومينات عبر Events أو Actions معلنة، لا استدعاء مباشر لموديلز دومين تاني من كنترولر دومين تاني.

---

## 2. معايير الـ Backend (Laravel 13)

### 2.1 طبقات الكود داخل كل دومين
- **Controller:** استقبال Request وإرجاع Resource فقط — بدون منطق عمل.
- **Form Request:** كل التحقق (Validation) هنا، لا تحقق يدوي داخل الكنترولر.
- **Action (Single-Purpose Class):** كل عملية عمل معقدة (`CreateStoreAction`, `PlaceOrderAction`) كلاس واحد بميثود `execute()` — قابل للاختبار منفردًا وقابل لإعادة الاستخدام من Job/Command.
- **Service:** لمنطق يُستدعى من أكثر من Action داخل نفس الدومين (مثل `StoreScoreCalculator`).
- **API Resource:** تحويل الموديل لـ JSON — لا يُرجع الموديل مباشرة أبدًا.
- **Policy:** كل صلاحية وصول عبر Laravel Policies + Spatie Roles، لا `if ($user->role == 'admin')` متناثرة.
- **عزل بيانات المتاجر (إجباري):** كل Query يمس بيانات متجر (منتجات/طلبات/عملاء/تحليلات) يمر عبر `StoreScope`/`where(store_id)` (Modal Scope إلزامي على موديلات `Store` و`Product` و`Order`...) — لا عدّ الاستدعاء على النسيان:
  - الـ Policy تحدد *هل* يملك المستخدم الوصول، والـ Scope يضمن *أن* الاستعلام فعليًا محصور في متجره حتى داخل الـ Queries الداخلية (Relations/Jobs/Commands).
  - أي نهاية API تخدم التاجر تستفسر حصريًا على `store_id` الخاص بالمستخدم المشتق من الجلسة/الـ Token، لا `store_id` مرسل في الـ Request (يُعامل كـ معلمة إضافية للتحقق فقط).
  - اختبار Feature إجباري: محاولة تاجر الوصول لموارد متجر آخر → 403.

### 2.2 قاعدة البيانات
- **تسمية:** جداول جمع snake_case (`store_followers`)، أعمدة snake_case، مفاتيح أجنبية `{model}_id`.
- **كل جدول:** `id` (bigIncrements داخلي)، `created_at`/`updated_at`.
- **Soft Delete** (`deleted_at`) على الكيانات ذات دورة حياة/حالة فقط: `orders`, `disputes`, `audit_logs` وما شابه — **وليس** على القيود المالية الصِرفة (انظر "السجلات المالية Immutable" تحت).
- **Indexes:** أي عمود يُستخدم في WHERE/JOIN/ORDER BY متكرر يأخذ index من نفس الـ Migration، لا تأجيل.
- **القيم القابلة للإدارة (قسم 132):** لا Hardcoding لأسعار/حدود/نسب — تُخزَّن في `settings` بصيغة key/value مع Cache (Redis) وTTL، أو في جداول مخصصة (`packages`, `commission_rules`) حسب التعقيد.
- **Migrations:** لا تعديل مباشر لملف migration بعد Merge على branch مشترك — أي تعديل لاحق = migration جديدة.
- **Seeders/Factories:** لكل موديل رئيسي Factory من أول Migration له — تُستخدم في التستنج، وممنوع استخدامها لإنتاج بيانات وهمية في بيئة Production (قسم 121).

#### 2.2.1 السجلات المالية — Immutable لا Soft Delete (مع توضيح حدّ التطبيق)
**الـ Ledger نفسه فقط (`financial_ledger`) Immutable بالكامل** — ممنوع `UPDATE`/`DELETE` تمامًا، فقط `INSERT`. أي تصحيح يتم بقيد جديد مرتبط بالأصلي:
```
Original Entry → Reversal Entry (نفس المبلغ بالسالب، reversal_of_id = original.id)
                → Correct Entry (قيد جديد صحيح)
```
- عمود `reversal_of_id` (nullable, FK ذاتي) لتتبّع سلسلة التصحيح.
- الـ Balance النهائي يُحسب دائمًا كمجموع السلسلة كاملة (Original + Reversal + Correct)، لا يُعتمد على قراءة آخر قيد فقط.
- Model Observer على `LedgerEntry` يرفض أي محاولة Update/Delete صراحة.

**سجلات العمليات** (`payment_transactions`, `refund_transactions`, `payout_transactions`, `commission_financial_records`) **ليست Immutable بالكامل** — لها دورة حياة حقيقية (2.8) ومحتاجة تحديثات مشروعة (مثل ربط `external_reference` بعد رجوع بوابة الدفع):
- الحقول الجوهرية (`amount`, `currency`, `order_id`, `type`) تُقفل عند الإنشاء ولا تتغير أبدًا.
- `status` و`external_reference` يتحدّثوا فقط عبر ميثود Transition معرَّف (2.8)، لا `Model::update()` حر.
- **إعادة محاولة بعد فشل = صف جديد** (`attempt_number` تصاعدي لنفس `order_id`) — لا تحديث للصف الفاشل، يفضل `failed` للأبد.
- كل تغيير حالة نهائي (Captured/Refunded/Paid) يُنتج قيد Ledger مقابل — الـ Ledger هو مصدر الحقيقة المحاسبي، وسجل العملية هو الحالة التشغيلية.

#### 2.2.2 ID Strategy — Internal ID + Public ID
الـ PK الداخلي يفضل `bigIncrements` (أداء أفضل في Joins/Indexes)، لكن أي كيان يظهر في URL أو API عام يحصل على عمود إضافي `public_id` (ULID — Sortable زمنيًا، عكس UUID v4 العشوائي):
- يُطبَّق على: `orders`, `stores`, `products`, `payments`, `payouts`, `tracking_links`.
- الـ API والـ Frontend يتعاملوا بـ `public_id` فقط للكيانات دي — الـ `id` الداخلي لا يُعرض أبدًا، لمنع الـ Enumeration وتسريب حجم النشاط (`/orders/10001` → `/orders/01HXYZ...`).

#### 2.2.3 Database Constraints — دفاع مزدوج مع الـ Validation
الـ Form Request Validation لا يكفي وحده — أي Invariant مالي أو أساسي يُحمى كمان على مستوى القاعدة:
- `CHECK (price >= 0)`, `CHECK (stock >= 0)`.
- `UNIQUE` على: كود الكوبون، `transaction_reference`، (`order_id`+`product_variant_id`) في `order_items`، مرجع الـ Attribution لمنع ازدواج العمولة.
- `NOT NULL` على كل عمود لا يقبل غياب القيمة منطقيًا (لا الاعتماد على Application Layer فقط).
- قرار صريح لكل Foreign Key بين `RESTRICT` (الافتراضي للبيانات المالية) و`CASCADE` (فقط لعلاقات تابعة بحتة مثل `product_images`).

### 2.2.4 منع البيع الزائد للمخزون (Concurrency Control for Stock)
لا يكفي `CHECK (stock >= 0)` وحده — تحت الضغط المتزامن (طلبات متوازية لنفس المنتج) يتحقق فحص القيد بعد فوات الأوان، لذا:
- **أي عملية تُنقص المخزون** (تأكيد الطلب، حجز، تعديل تاجر) تتم داخل `DB::transaction` مع `lockForUpdate()` على صف الـ Product/ProductVariant قبل قراءة القيمة وتحديثها:
  `Product::where('id', $id)->lockForUpdate()->first()`
- القفل مهمل في الصف أولًا ثم يتحقق من الكمية المتاحة ثم يُحدّث — منعاءً لأي Race يبيع الكمية نفسها لطلبين.
- في الـ MySQL الافتراضي (InnoDB + REPEATABLE READ) هذا هو النمط الصحيح؛ لا تكفي `update` شرطية (`UPDATE ... WHERE stock >= :qty`) وحدها لأنه يصعب رد الفعل على عدد الصفوف المتأثرة بشكل موثوق مع التراكيب المعقدة.
- أي Job خلفي يمس المخزون يلتزم بنفس القاعدة (لا استثناءات).
- **ترتيب الأقفال (Lock Ordering) — إجباري عند قفل أكثر من صف مخزون في عملية واحدة:** لو أمران يحجزان نفس المنتجين بترتيبين مختلفين (A يقفل 1 ثم 2، وB يقفل 2 ثم 1) يتوقف كل واحد قافلًا على صف وينتظر الآخر → **Deadlock**. الحل: أي عملية تقفل أكثر من صف مخزون في نفس الوقت (شراء أوردر بمنتجات متعددة، حجز Group) **تُرتّب `product_id`/`product_variant_id` تصاعديًا قبل تنفيذ `lockForUpdate()`** — بغضّ النظر عن ترتيب المنتجات في السلة:
  ```php
  $items = collect($items)->sortBy(fn ($i) => $i['product_variant_id']);
  foreach ($items as $item) {
      $variant = ProductVariant::whereKey($item['product_variant_id'])->lockForUpdate()->first();
      // ...
  }
  ```
- **سبب الأهمية:** هذا النوع من الـ bug لا يظهر في التستنج التسلسلي ويعيش حتى الإنتاج تحت ضغط حقيقي — لذا قاعدة الترتيب هذه **إلزامية** بنفس مستوى بقية بنود 2.2.4، ويُضمّن في سيناريو اختبار Concurrency أعلاه (قسم 4) طلبات متعددة المنتجات بترتيب عكسي لتأكيد غياب الـ Deadlock.

### 2.2.5 قاعدة Transactions المالية الإجبارية
كل عملية مالية متعددة الخطوات (دفع + قيد Ledger + تحديث حالة + تحديث عمولة/نقاط) تُغلَق **دائمًا** داخل `DB::transaction` واحد:
- عند أي `Exception` يُعاد كل شيء (`rollback`) — لا حالات نصف منجزة (دفع تم وقيد Ledger لم يُسجَّل).
- تُفضَّل قاعدة `DB::transaction(fn () => ...)` مع أنواع Exceptions صريحة، ويُستخدم `SharedLock`/`ForUpdate` حسب الحاجة (انظر 2.2.4).
- لا يُسمح بتنفيذ أي عملية مالية عبر سلسلة أوامر مستقلة (`INSERT` ثم `INSERT` بدون غلاف Transaction) إلا إذا كان الانفصال مقصودًا وموثقًا بقرار ADR.

#### 2.2.6 تخزين المبالغ المالية — قرار الزامي قبل أول Migration (ADR)
نوع أعمدة المال هو **قرار معماري يُحسم ويُوثَّق كـ ADR في `docs/adr/` قبل كتابة أول migration**، لأنه تغييره لاحقًا في نظام مالي مكلف جدًا. القرار المعتمد (افتراضي مُوصى به):
- **تخزين المبالغ كـ Integer بأصغر وحدة عملة** (Minor Units) — فلس لد.ك (1000 فلس = 1 د.ك)، سنت للدولار، إلخ. ليس `DECIMAL` ولا `FLOAT`:
  ```php
  // قاعدة: amounts_* -> BIGINT  (minor units)
  Schema::create('order_items', function (Blueprint $table) {
      $table->bigInteger('unit_price_minor')->unsigned();
      $table->bigInteger('line_total_minor')->unsigned();
  });
  ```
- **الدقة تقع في طبقة العرض فقط:** كل أعمدة العملة `*_minor`/`*_amount` من نوع `BIGINT`. التحويل لـ decimal مع `decimal_places` لكل عملة يتم عند العرض/الـ API Resource فقط (تُرجَع `amount` كـ string بـ decimals صحيحة و`currency`). لا عمليات حسابية بـ `FLOAT` أبدًا.
- **جدول `currencies` (قسم 113):** `code` (ISO)، `default` boolean، `decimal_places` (د.ك=3، SAR/QAR=2)، `symbol`، `is_active`. كل مبلغ مالي مرتبط بعملة عبر `currency` ويُحسب ويُخزَّن في minor units ثابتة لتلك العملة — لا تحويل ضمني بين عملات بدون خدمة صرف موثقة (فئة FX مرجعية).
- **قواعد مصاحبة:** `CHECK (unit_price_minor >= 0)` + `CHECK (quantity > 0)` + تحقق أن `line_total_minor = unit_price_minor * quantity` يُحسب في الـ Backend (حقول المحصلة computed لا يُسلمّها الـ Client).
- **استثناء مثبّت بشرط:** من يستخدم `DECIMAL(…, n)` خارج نظام SHBKNY مسبقًا يوثّق ذلك بـ ADR مع السبب — لكن داخل هذا المشروع الافتراضي الملزم هو **Integer Minor Units**.
- يُطبَّق على: `products.price`, `product_variants`, `order_items`, `orders` totals, `financial_ledger`, `commissions`, `points`, `coupons` (amount)، `advertisements`, `subscriptions`.

### 2.3 الـ API
- **الإصدار:** كل Route تحت `/api/v1/...` من اليوم الأول.
- **صيغة الاستجابة الموحدة:**
```json
{
  "data": {},
  "meta": { "pagination": {} },
  "errors": []
}
```
- **الأخطاء:** كود خطأ ثابت لكل حالة (`VALIDATION_ERROR`, `INSUFFICIENT_STOCK`, `RATE_LIMITED`...) — لا رسائل حرة فقط، عشان تطبيقات الموبايل مستقبلًا تقدر تتعامل معها برمجيًا لا نصيًا.
- **Pagination:** Cursor أو Offset موحّد على كل الـ Endpoints (`?page=&per_page=`)، حد أقصى `per_page` مضبوط من الإعدادات.
- **التوثيق:** كل Endpoint جديد يُوثَّق بـ Scribe annotations وقت الكتابة، لا كتوثيق لاحق منفصل — أي PR بدون توثيق API يُرفض في المراجعة.
- **Rate Limiting:** طبقات مختلفة حسب الحساسية (auth/OTP أشد من التصفح العام) — مُعرَّفة كـ named limiters في `RouteServiceProvider`، لا أرقام مبعثرة داخل كل Route.
- **Rate Limiting بالمستأجر (Tenant-level) — إجباري في Multi-vendor:** فوق الـ Limiters العامة، كل نهاية تخدم عمليات التاجر المكلفة (إنشاء/تحديث منتجات، استيراد، إنشاء حملات/إعلانات، مزامنات) تملك Limiter مفاتيحه `store:{store_id}` — حتى لا يستنزف متجر واحد الموارد المشتركة:
  - النطاقات تُعرَّف كـ `named limiters` لكل فئة: `store:low` / `store:medium` / `store:high` حسب كلفة النهاية، وأرقامها من `settings` (قابلة للتعديل من الإدارة).
  - **الحصص اليومية (Daily Quotas):** جدول/عداد يومي لكل متجر (`store_daily_usage`) محسوب يرتبط لاحقًا بمميزات الباقة للمرحلة السادسة (متجر Starter مقابل Elite له حصص مختلفة) — لا يُطبَّق فرض الباقة قبل اكتمالها، لكن بنية العداد تُبنى من حلظة تشغيل أول نهاية تاجر.
  - المسار الفوري للـ API العام (تصفح/بحث/عرض منتجات) يبقى عبر limiter عام `IP` + `user`، وlimiter `store` للـ Store-specific فقط — لا تداخل.

### 2.4 المصادقة والصلاحيات
- **Sanctum Tokens** للـ Web (وجاهز لاستهلاك التطبيقات مستقبلًا بنفس الآلية) — أساس المصادقة (Email/Phone + Password + OTP) يُطوَّر ويُختبر كاملًا أولًا.
- **Passkeys** يُضاف كطبقة إضافية فوق المصادقة الأساسية المستقرة، خلف Feature Flag مستقل قابل للإيقاف — ليس تطويرًا متوازيًا في نفس الأسابيع الأولى، لتفادي تعقيد الـ Identity Logic مبكرًا بدون داعٍ.
- **Spatie Roles/Permissions:** المستخدم قد يملك أكثر من دور (قسم 4) — الصلاحيات تُفحص بالـ Permission لا بالـ Role مباشرة، لتفادي تشابك المنطق مع نمو الأدوار.
- **الجلسات:** جدول `sessions`/`personal_access_tokens` مع تفاصيل الجهاز، ودعم Logout من جهاز واحد أو الكل من اليوم الأول (قسم 5).

### 2.5 الطوابير والمهام الخلفية
- كل عملية لا تحتاج استجابة فورية (إشعار، إعادة حساب Score، مزامنة Meilisearch، تجميع Rollups) تُنفَّذ كـ Job في Queue مخصص حسب الأولوية: `high` (دفع/طلبات) / `default` / `low` (تحليلات/تقارير).
- **Idempotency على مستوى الـ Job:** أي Job يمس المال (Refund, Payout, Commission) يتحقق من مرجع فريد قبل التنفيذ لمنع التكرار عند إعادة المحاولة.
- **Scheduled Tasks:** مركزية في `routes/console.php`، كل مهمة موثّقة بغرضها (تنبيهات انتهاء باقة، Rollups يومية، Backup).

### 2.5.1 Idempotency-Key — Contract معماري على مستوى الـ API
لا يكفي منع التكرار داخل الـ Job — الـ Race الحقيقي بيحصل عند إعادة إرسال الـ Request نفسه (Timeout + ضغطة تانية من المستخدم). لذلك أي Endpoint حساس (`Create Order`, `Checkout`, `Payment`, `Refund`, `Payout`, عمليات العمولة، واسترداد الكوبونات الحساسة) يلتزم بـ:
- الـ Client يرسل هيدر `Idempotency-Key: <uuid>` مع الطلب.
- الـ Backend يخزّن (Key + Hash محتوى الطلب + الاستجابة) في Redis/جدول مخصص بـ TTL مناسب.
- نفس الـ Key + نفس المحتوى → تُرجَع الاستجابة الأصلية المخزّنة مباشرة دون إعادة تنفيذ.
- نفس الـ Key + محتوى مختلف → `409 Conflict` صريح (منع سوء استخدام المفتاح).
- Middleware واحد (`EnsureIdempotency`) يُطبَّق على الـ Route Group الحساس بدل تكرار المنطق في كل Controller.

### 2.6 البحث (Meilisearch عبر Scout)
- كل موديل قابل للبحث (`Product`, `Store`, `Marketer`, `Category`) يستخدم `Searchable` trait، والفهرسة تتم عبر Queue Job لا Sync مباشر وقت الحفظ — لمنع إبطاء الـ Request الأساسي.
- إعادة فهرسة كاملة (`scout:import`) خطوة إلزامية في خطة الـ Deployment عند تغيير Schema البحث — **ولكن بدون Zero-downtime غير مقبولة** للكتالوجات الكبيرة:
  - **Mekanisme Index Swap الذري:** تُنفَّذ إعادة الفهرسة في Index مؤقت (`products_staging`) ثم `index.swap()` مع `products` (تبديل ذري في Meilisearch) ثم حذف القديم — فلا توجد أي لحظة ينقطع فيها البحث أو يعود نتائج ناقصة:
    ```
    Meilisearch `POST /indexes/products_staging/documents` (Scout: index)
    → `POST /swap-indexes { indexes: [{ from: products, to: products_staging }] }`
    → حذف المصدر القديم (الآن باسم staging)
    ```
  - تُغلف في Command واحد (`php artisan search:rebuild --swap`) يلتزم بالترتيب أعلاه، وتسمى في الـ Deployment أو الـ Scheduled Task الليلي عند الحاجة — لا `scout:import` مباشر في Production من سطر الأوامر.

### 2.7 الملفات والصور
- التحقق من MIME/الحجم/الامتداد على مستوى الـ Backend دائمًا (Form Request) — لا يُعتمد على تحقق الـ Frontend فقط.
- معالجة الصور (ضغط + أحجام متعددة + WebP/AVIF) تتم في Job خلفي بعد الرفع، لا أثناء الـ Request.
- تخزين على S3-compatible storage عبر `Storage::disk('s3')` — لا حفظ محلي في الإنتاج.

### 2.8 State Machines صريحة للكيانات الحرجة
لا يوجد أبدًا `$order->status = 'whatever'` من أي مكان في المشروع. كل كيان بحالة (Order/Payment/Commission/Dispute/Verification...) يملك:
- تعريف صريح واحد لكل الحالات الممكنة والانتقالات المسموحة بينها (Transition Map)، في مكان واحد داخل دومين الكيان (مثلاً `Orders/OrderStateMachine.php`).
- الانتقال يتم فقط عبر ميثود مخصص (`$order->transitionTo(OrderStatus::Shipped)`) يتحقق من صحة الانتقال الحالي→الهدف قبل التنفيذ، ويرفض أي انتقال غير معرَّف بـ Exception.
- كل انتقال ناجح يُسجَّل في Audit Log (من/إلى/وقت/فاعل).

**أمثلة الحالات المرجعية:**
- **Order:** `draft → pending_payment → paid → processing → shipped → delivered → completed` | فروع: `cancelled`, `refunded`, `partially_refunded`, `disputed`.
- **Payment:** `initiated → pending → authorized → captured` | فروع: `failed`, `cancelled`, `refunded`, `partially_refunded`.
- **Commission:** `pending → approved → payable → paid` | فروع: `rejected`, `reversed`.

هذا التعريف مرجعي وليس نهائيًا — يُدقَّق ويُكمَّل لكل كيان أثناء تنفيذ نطاقه الفعلي في `PLAN.md` (مثال: تفاصيل Commission الكاملة في النطاق 5.5).

### 2.9 استراتيجية Caching عامة (طبقات + Invalidation)
Redis مذكور للـ Settings/Idempotency، لكن القراءة العالية (الصفحة الرئيسية، صفحات المنتج/المتجر، قوائم المتاجر) تحتاج خطة Caching صريحة — تُبنى من المرحلة الأولى لأن بنيتها أسهل من لحمها لاحقًا:
- **التقسيم بثلاث طبقات:**
  1. **App Cache Layer (Redis)** — `Cache::tags([...])` للبيانات شبه الثابتة (قوائم المتاجر المميزة، بنرات، أقسام الرئيسية) بـ TTL من الإعدادات. تُسمّى بخطأ "Warm Layer" أحيانًا؛ المقصود هو طبقة الكاش العامة داخل التطبيق (Redis) وليس طبقة تدفئة الـ Cache.
  2. **Nuxt nitro route caching / ISR** — الصفحات العامة SSR (صفحة منتج/متجر/تصنيف) تُخزن في النتيجة (per-route rule, `swr`/`isr`) — هذا هو الـ cache الأول للترافيك العام ويقي الـ Backend أصلًا.
  3. **CDN** — الأصول الثابتة والصور (S3 + CDN) مع Headers cache مناسبة.
- **الـ Invalidation لا يمكن أن يكون TTL فقط** — يعتمد على **الأحداث (Events)**: أي تغيير في Product/Store/Category/Homesection يطلق Listener يمحو تاغات الـ Cache ذات الصلة:
  ```
  ProductUpdated event → Cache::tags(['products', 'store:'.$storeId, 'home'])->flush();
  ```
  — الـ tags عبارة ثابتة (لا pagination عشوائي داخل التاغ). البيانات ذات الصلة بـ User (سلة/إشعارات/نقاط) **لا تُـcache أبدًا** أو بـ TTL قصير جدًا (أقل من 60 ثانية) — تحمي صحتها.
- **كتابة القاعدة كـ قاعدة لا كـ أفضل ممارسة:** أي Query يحدث كثيرًا ولا يتغير كثيرًا يلزمه Tag + TTL؛ ممنوع الـ Query المتكرر "بدون Cache مع النية لإضافته لاحقًا" — تُؤاَل في مراجعة الأداء.
- **Cache Stampede:** عند انتهاء TTL تُستخدم `Cache::lock`/`synchronized` (Lock + إعادة توليد واحدة) لمنع انهيار الأمية في الصفحات عالية القراءة.

---

## 3. معايير الـ Frontend (Nuxt 4 + Vuetify 4 + Pinia)

### 3.1 طبقة الاتصال بالـ API
- كل نداء API يمر عبر `web/app/api/` (طبقة typed مبنية على `$fetch`/`useFetch`) — ممنوع نداء API مباشر داخل Component.
- الأنواع (Types) تُستورد من `packages/api-types` المولّدة تلقائيًا من OpenAPI (Scribe) — لا كتابة Interface يدويًا لبيانات قادمة من Backend، لمنع الانحراف بين الطرفين.
- **خط الإنتاج الفعلي للأنواع (مهم):** Scribe يولّد ملف **OpenAPI فقط** — لتوليد الـ TypeScript تُضاف أداة منفصلة `openapi-typescript` (أو `openapi-fetch`) تعمل في نفس خطوة الـ Pipeline على `openapi.yaml` المُصدر من Scribe:
  `Laravel Code → Scribe → openapi.yaml → openapi-typescript → packages/api-types/index.ts`
  تُشغَّل تلقائيًا بعد نجاح الـ Contract Tests (قسم 4.1)، ولا تُولَّد يدويًا — حتى لا تنفصل الأنواع عن العقد الفعلي.

### 3.2 إدارة الحالة
- Pinia store واحد لكل دومين واجهة (`useCartStore`, `useAuthStore`, `useCatalogStore`) — لا Store عام واحد ضخم.
- بيانات SSR (الصفحة الرئيسية، صفحة المنتج، صفحة المتجر) تُجلب عبر `useAsyncData`/`useFetch` في وقت الـ Server Render لأغراض SEO، لا `onMounted` فقط.

### 3.3 نظام التصميم (Design System)
- كل مكون بصري أساسي (زر/بطاقة/تنبيه/نافذة) يُبنى مرة واحدة في `components/base/` فوق Vuetify، ويُستهلك في كل الصفحات — تمنع أي صفحة من استخدام مكون Vuetify خام مباشرة بدون المرور بطبقة الـ Design Tokens.
- RTL/LTR: كل Layout يفحص اتجاه اللغة من `useLocale` — لا تصميم Hardcoded على اتجاه واحد.

### 3.4 حالات العرض الإلزامية لكل صفحة/مكون بيانات
Loading (Skeleton) + Empty State + Error State + Success — الأربعة إلزامية قبل اعتبار أي Component "مكتمل" (قسم 129)، ويُفحصوا في المراجعة (Code Review) صراحة.

### 3.5 الأداء
- Lazy Loading للصور والمكونات الثقيلة (Charts, Rich Text Editors) عبر `defineAsyncComponent`.
- Pagination إلزامي على أي قائمة قد تتجاوز 20 عنصر — لا "تحميل كل شيء" حتى في لوحات الإدارة.

---

## 4. الجودة والاختبار

| الطبقة | الأداة | الحد الأدنى المطلوب |
|---|---|---|
| Backend Unit | Pest | كل Action وService بمنطق شرطي |
| Backend Feature | Pest + RefreshDatabase | كل Endpoint: نجاح + فشل تحقق + فشل صلاحية |
| Backend Static Analysis | Larastan (PHPStan level 5+) | يعمل في CI، لا Merge عند فشل |
| Backend Style | Laravel Pint | يعمل تلقائيًا Pre-commit |
| Frontend Unit | Vitest | Composables ومنطق Stores |
| Frontend Static | ESLint + TypeScript strict | يعمل في CI |
| E2E حرج فقط | Playwright — يبدأ في المرحلة الرابعة (بعد اكتمال السلة/Checkout/الطلبات/الدفع في المرحلة الثالثة) | تسجيل → دخول → إضافة للسلة → Checkout → طلب |
| Contract Testing | `league/openapi-psr7-validator` داخل Pest + توليد `api-types` تلقائيًا | كل Feature Test يتحقق إن الاستجابة الفعلية مطابقة لـ OpenAPI Schema |

**استثناء إجباري على قاعدة "E2E يبدأ في المرحلة الرابعة":** مسار الدفع نفسه (Checkout → دفع → عودة → تأكيد → قيد Ledger) يجب أن يمتلك **اختبار E2E واحدًا كحد أدنى قبل اعتماد المرحلة الثالثة** — حتى مع وضع Payment Gateway في وضع Sandbox/Mock — لأن الخطورة المالية أعلى من أي نطاق آخر، ولا يُقبل "مراجعة يدوية" بديلًا عنه في هذا المسار تحديدًا.

**استثناء إجباري ثانٍ — الـ Stock/Overselling (2.2.4):** مسار إنقاص المخزون يجب أن يمتلك **اختبار Concurrency حقيقي** من داخل المرحلة الثالثة نفسها، لا المرحلة الرابعة — لأنه السيناريو الأصعب للالتقاط باختبار Unit/Feature تسلسلي عادي، والـ `lockForUpdate` نفسه لا يُحرِّج بدون ضغط متزامن فعلًا:
- الطريقة المعتمدة: إطلاق طلبين/أكثر معًا في اتجاه نفس آخر وحدة مخزون عبر تنفيذ HTTP متوازٍ فعلي (مثل `Http::pool` على بيئة تشغيل حقيقية ببيئة DB منفصلة، أو سكربت E2E يطلق الطلبات بالتوازي) ثم تأكيد أن **مجموع المبيعات ≤ المخزون** ولا يوجد صف مخزون سالب.
- اختبار تسلسلي يُدلي بشهادة نجاح لا يكفي — يقبل الاستثناء فقط إذا أُطلق الطلبان فعليًا في نفس الوقت (متوازٍ) داخل الاختبار.
- **سيناريو ثانٍ إجباري (ترتيب الأقفال عكسيًا — 2.2.4):** طلبان بمنتجات متعددة متماثلة لكن بترتيب عكسي في السلة (أوردر A يحجز 1 ثم 2، وأوردر B يحجز نفس المنتجين بـ 2 ثم 1) يُطلقان متوازيًا — الشرط: كلاهما يكتمل دون Deadlock/Timeout، أي أن الترتيب التصاعدي للأقفال طُبِّق. هذا هو السيناريو الذي لا يُصاب باختبار تسلسلي.
- يُربط باختبار Feature إجباري أصلًا: تأكيد طلبين متتاليين على آخر وحدة → الثاني يفشل بـ `INSUFFICIENT_STOCK`.

**قاعدة الدمج:** أي Pull Request بدون اختبار للمسار الجديد لا يُدمج، حتى لو كان الكود يعمل ظاهريًا.

### 4.1 Contract Testing — منع الانحراف بين Backend وFrontend
الـ Pipeline: `Laravel → Scribe/OpenAPI → TypeScript (packages/api-types) → Nuxt`. هذا وحده لا يكفي لأنه يضمن التوليد لكن لا يضمن مطابقة الاستجابة الفعلية للعقد وقت التشغيل. لذلك:
- كل Feature Test في Pest يتحقق إن الـ Response Body مطابق فعليًا للـ OpenAPI Schema المعرَّف لنفس الـ Endpoint (نوع كل حقل، الحقول الإلزامية، عدم وجود حقول زائدة غير موثقة).
- أي تغيير في اسم/نوع حقل (`store_score` → `score`, `price: number` → `price: string`) بدون تحديث الـ Schema يفشل الـ Build فورًا في CI، قبل ما يوصل للـ Frontend أصلًا.
- توليد `packages/api-types` يتم تلقائيًا في نفس الـ Pipeline بعد نجاح الـ Contract Tests، لا يدويًا.

---

## 5. الأمان (Security Checklist إلزامية لكل ميزة)

- [ ] تحقق مدخلات كامل عبر Form Request (لا تحقق Frontend فقط).
- [ ] فحص صلاحية عبر Policy لكل Endpoint يمس بيانات مستخدم آخر.
- [ ] حماية CSRF مفعّلة على الجلسات، Sanctum SPA mode.
- [ ] Rate Limiting على أي Endpoint حساس (Auth, OTP, Payment, Report).
- [ ] لا بيانات حساسة (كلمة مرور، توكن، رقم حساب) في الـ Logs.
- [ ] رفع الملفات: فحص MIME حقيقي (لا الاعتماد على الامتداد فقط) + منع تنفيذ أي ملف مرفوع.
- [ ] أي عملية مالية أو إدارية حساسة تُسجَّل في Audit Log (قسم 117) بنفس الـ PR.

### 5.1 الخصوصية والاحتفاظ بالبيانات (Privacy & Data Retention)
البيانات الحساسة موجودة (هوية/هاتف/بريد/OTP/بيانات دفع) — بدون قسم إلزامي للاحتفاظ والحذف تنكشف مخاطر قانونية (تتبَّع قوانين السوق: الكويت PDPL 2024، ولاحقًا GDPR لمن يطالبه). القواعد الملزمة:
- **تشفير عند التخزين (Encryption at Rest):** الحقول الحساسة فقط تُشفَّر بـ Eloquent `encrypted` casts / `Crypt` — لا تشفير قاعدة كاملة (يكسر الفهرسة/البحث):
  - نموذج حساس: `users.national_id`, `stores.commercial_registration`, `kyc_documents` (أو تخزين على ملفات مشفرة), `marketers.bank_details`.
  - **التشفير لا يُستخدم على الأعمدة المفهرسية/شروط البحث** — البريد/الهاتف يستخدمان عمود `hash` جانبي (`email_hash`/`phone_hash`) للبحث والتفرد، بينما القيمة القابلة للقراءة تُشفَّر في عمود منفصل (حيث أمكن دون كسر Flow الدخول).
  - `otp_codes`: التخزين كـ hash بدل plaintext دائمًا حتى لو مؤقت.
- **فترات الاحتفاظ (Data Retention):** جدول `data_retention_policies` (entity/frequency/retention_days/action) يُدار من لوحة الإدارة:
  - أمثلة أولية قابلة للضبط: `otp_codes` (short-lived — purge دوري بعد الـ TTL)، `analytics_events` (احتفاظ محدود لكل type حسب الغرض)، `search_logs`, `sessions` (بعد انتهاء صلاحيتها), `failed_auth_attempts`.
  - سجلات مالية/طلبات: **لا حذف نهائي أبدًا** (انظر 2.2.1) — تُحفظ بلا حد زمني، لكن حماية البيانات الشخصية تُنفَّذ عبر **Anonymization** تفصل هوية الفرد عن السجلات المحاسبية المطلوب الاحتفاظ بها.
- **حذف الحساب (Right to be Forgotten):** سير عمل `AnonymizeUserJob` بدل `$user->delete()` الحقيقي:
  - تُعاد كتابة الحقول الشخصية (الاسم → "مستخدم محذوف"، البريد → قيمة hash عشوائية) ويُقفل الـ login نهائيًا؛ السجلات المالية تُبقى منزوعة الهوية (Financial-unique-id يبقى، الربط بشخص يُزال).
  - فترة تنفيذ محددة من الإعدادات؛ أي حذف نهائي نادر يجب أن يُوثَّق بـ ADR.
- **مخرجات Compliance:** صفحة Admin للإعدادات Privacy تعرض الفترات وسجل عمليات الـ Anonymize في Audit Log؛ ونص "سياسة الخصوصية" في النطاق 1.8 (`legal_pages`) يصف هذه الممارسات الفعلية — لا نص نظري.

---

## 6. CI/CD وبيئات التشغيل

```
Push/PR → Lint (Pint/ESLint) → Static Analysis (Larastan/TS) →
Unit + Feature Tests → Build (backend cache, web build) → Deploy to Staging
                                                          ↓ (اعتماد يدوي)
                                                     Deploy to Production
```

- **البيئات:** Local → Staging (نسخة طبق الأصل من Production، بيانات تجريبية فقط) → Production.
- **Migrations في الإنتاج:** تعمل ضمن خطوة Deploy تلقائيًا لكن بترتيب `migrate --force` بعد **نسخة احتياطية فورية إجبارية** (Backup قبل أي Deploy يمس Schema/بيانات)، ومعها **استراتيجية Rollback صريحة لكل Migration يمس بيانات موجودة** (تُوثَّق في ADR/ملاحظة الـ Migration قبل التطبيق).
- **استراتيجية الـ Rollback — نوعان مختلفان تمامًا في التأثير والاختيار بينهما حاسم:**
  1. **`migrate:rollback --step=1` مع `down()` عكسي خالص** — آمن فقط عندما يكون `down()` يردّ الحالة السابقة بلا فقدان (إنشاء جدول جديد بلا بيانات قائمة، إعادة تسمية أعمدة...). لا أمان معه عندما تحولت عليه بيانات فعلية، لأنه **لا يُعيد البيانات المحوّلة** — يفكّ التغيير الهيكلي فقط.
  2. **استعادة من النسخة الاحتياطية (Restore from Backup / Point-in-Time)** — الخيار الصحيح الوحيد لـ **Data Migrations** (نقل/تحويل/تجزئة/دمج بيانات قائمة): `down()` قد يُعيد الجداول لكن البيانات القيمة انقلبت أو فُقدت. في هذه الحالة `down()` يجب أن **يرمي استثناءً/يُمنع التشغيل في بيئة Production** (لا حظ حاشية) حتى لا يُتخذ قرار الـ Rollback الخاطئ، والاستعادة الوحيدة المعتمدة من الـ Backup المأخوذ فورًا قبل الـ `migrate`.
  - **قاعدة:** Migration بلا `down()` مكتوب = يُصرَّح صراحة بأن الـ Rollback (الأسلوب 1) غير مسموح والاعتماد كامل على الـ Backup (الأسلوب 2).
  - **تحذير `migrate:rollback` الجماعي:** يرجع آخر Batch بالكامل — أي Migrations أخرى في نفس الـ Batch (من زملاء) ستُرجَع هي أيضًا؛ استخدم `--step=1` مع تتبع التتابع، أو فضّل Restore للبيانات الحرجة.
- **Secrets:** لا قيم حساسة في الكود أو الـ Git History — تُدار عبر متغيرات بيئة في منصة الاستضافة، وتُدوَّر (Rotate) دوريًا.
- **مراقبة:** أداة تتبع أخطاء (مثل Sentry) مربوطة بـ Backend وFrontend من المرحلة الأولى، مع Health Check Endpoint (`/api/v1/health`) يُفحص دوريًا.
- **Builds انتقائية في الـ Monorepo:** يكفي حاليًا `paths:` filter بسيط في GitHub Actions (تغيير في `backend/**` فقط لا يبني `web`، والعكس) — أدوات إدارة Monorepo رسمية (Turborepo/Nx) تُضاف لاحقًا فقط لو فعلًا بقى وقت الـ CI مؤلمًا، مش قرار Day-1.

---

## 7. Git Workflow

- **Branches:** `main` (Production) ← `staging` ← `feature/{domain}-{short-desc}`.
- **Commit Convention:** Conventional Commits (`feat:`, `fix:`, `refactor:`, `test:`, `docs:`) لتوليد Changelog تلقائي لاحقًا.
- **Pull Request:** لا Merge مباشر على `main`/`staging`، مراجعة واحدة على الأقل + CI أخضر + Checklist الأمان (قسم 5) مُعلَّم.
- **ADR (Architecture Decision Record):** أي قرار معماري كبير (اختيار بوابة دفع، تغيير استراتيجية Cache) يُوثَّق كملف قصير في `docs/adr/` بدل ما يفضل في نقاش شفهي.

---

## 8. ربط هذه الوثيقة بخطة المراحل (PLAN.md)

هذه المعايير تُطبَّق داخل كل نطاق من نطاقات `PLAN.md` بدون استثناء — أي "مخرج مرحلة" في تلك الخطة لا يُعتبر منجزًا فعليًا إلا إذا التزم بـ:
تقسيم الدومين (قسم 1) + طبقات الكود (2.1) + السجلات المالية Immutable (2.2.1) + تخزين المبالغ (2.2.6) + منع البيع الزائد (2.2.4) + قاعدة Transactions المالية (2.2.5) + عزل بيانات المتاجر (2.1) + Tenant Rate Limiting (2.3) + Idempotency على مستوى الـ API (2.5.1) + State Machines (2.8) + استراتيجية Caching (2.9) + معايير الـ API (2.3) + خط إنتاج الأنواع (3.1) + الاختبارات وContract Testing (قسم 4) مع E2E الدفع إلزامي قبل المرحلة الثالثة + الأمان (قسم 5) + الخصوصية والاحتفاظ بالبيانات (5.1) — وهو نفس معنى "شرط اكتمال أي ميزة" في قسم 129 من REQUIREMENTS.md، لكن هنا بتفاصيله التنفيذية القابلة للتطبيق مباشرة من أول سطر كود.
