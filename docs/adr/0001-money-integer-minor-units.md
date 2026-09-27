# ADR-0001 — تخزين المبالغ المالية كـ Integer بأصغر وحدة عملة (Minor Units)

- **الحالة:** مقبول (Accepted)
- **التاريخ:** 2026-09-14
- **المرجع:** `last plan.md` §2.2.6 + `PLAN.md` نطاق 1.1 (مخرجات إلزامية) + `REQUIREMENTS.md` قسم 113

## السياق (Context)

المنصة متعددة العملات (كدينار كويتي، ريال سعودي، ريال قطري...) وتتعامل مع أموال في عدة دومينات
(منتجات، طلبات، Ledger مالي، عمولات، نقاط، كوبونات، إعلانات، اشتراكات).

تخزين المبالغ بـ `DECIMAL` أو `FLOAT` يتسبب في أخطاء تجميع (Rounding/Precision) تتراكم عبر
العمليات المتكررة، خاصةً مع حقول المحصلة (line_total) والسجل المالي Immutable الذي لا يُصحَّح
إلا بقيد عكسي. كما أن تغيير طريقة تخزين المال بعد تشغيل نظام مالي مكلف جدًا، لذا يُحسم القرار
وَيُوثَّق قبل كتابة أول Migration.

## القرار (Decision)

تُخزَّن جميع المبالغ المالية كـ **Integer بأصغر وحدة عملة (Minor Units)** في أعمدة من نوع `BIGINT`:

```php
Schema::create('order_items', function (Blueprint $table) {
    $table->bigInteger('unit_price_minor')->unsigned();
    $table->bigInteger('line_total_minor')->unsigned();
});
```

- **أمثلة:** 1 د.ك = 1000 فلس → يُخزَّن 1000. 1 ر.س = 100 هللة → يُخزَّن 100.
- **ممنوع** استخدام `DECIMAL` أو `FLOAT` لأي عمود مُعدّ لتمثيل قيمة مالية في هذا المشروع.
- **لا توجد عمليات حسابية بـ `FLOAT` أبدًا.**

### قواعد التسمية والتحويل
- كل أعمدة العملة تُسمّى `*_minor` (مثل `price_minor`, `amount_minor`, `unit_price_minor`) من نوع `BIGINT unsigned`.
- **الدقة تقع في طبقة العرض فقط:** التحويل إلى decimal مع `decimal_places` لكل عملة يتم عند
  الـ API Resource. تُرجَع `amount` كـ string بعدد خانات عشرية صحيحة مع `currency` — لا يُسلم
  الـ Client حقول محصلة محسوبة.

### جدول `currencies` (قسم 113)
- `code` (ISO)، `default` boolean، `decimal_places` (د.ك = 3، SAR/QAR = 2)، `symbol`، `is_active`.
- كل مبلغ مالي مرتبط بعملة عبر عمود `currency` ويُحسب ويُخزَّن في minor units ثابتة لتلك العملة.
- **لا تحويل ضمني بين عملات** بدون خدمة صرف موثقة (فئة FX مرجعية).

### قواعد مصاحبة (Constraints)
- `CHECK (unit_price_minor >= 0)` و`CHECK (quantity > 0)`.
- التحقق أن `line_total_minor = unit_price_minor * quantity` يُحسب في الـ Backend لا من الـ Client.

### النطاق المطبَّق عليه
`products.price`, `product_variants`, `order_items`, `orders` totals, `financial_ledger`,
`commissions`, `points`, `coupons` (amount), `advertisements`, `subscriptions`.

### استثناء
أي استخدام لـ `DECIMAL(…, n)` يجب أن يُوثَّق بـ ADR مستقل يذكر السبب — داخل هذا المشروع
الافتراضي الملزم هو Integer Minor Units.

## العواقب (Consequences)

- **إيجابي:** دقة محاسبية كاملة، غياب أخطاء تقريب، أداء أفضل في الفهرسة والجداول الكبيرة،
  ثبات القرار قبل أول Migration.
- **سلبي:** التحويل للـ decimal عند العرض يضيف طبقة في الـ API Resource، وأي إهمال للتحويل
  في طبقة العرض يظهر كمبالغ خاطئة — لذلك يُفحص في مراجعة أي Resource مالي.