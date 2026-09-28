<template>
  <div class="shk-page">
    <VContainer :max-width="'var(--shk-container-max-width)'" class="py-8">
      <div class="d-flex align-center gap-2 mb-2">
        <div class="store-section-bar" />
        <h1 class="text-h4 font-weight-bold text-ink">دليل استخدام منصة شبكني</h1>
      </div>
      <p class="text-body-1 text-slate-600 mb-8">
        شرح كامل لكل ما وصلت إليه المنصة حتى يوم {{ today }} — لكل الأدوار: العميل، صاحب المتجر، والإدارة.
      </p>

      <!-- فهرس الدليل -->
      <BaseCard class="pa-6 mb-8">
        <h2 class="text-h6 font-weight-bold mb-4">محتويات الدليل</h2>
        <div class="d-flex flex-column ga-2">
          <a href="#roles" class="guide-toc-link">١. أنواع الحسابات والأدوار</a>
          <a href="#customer" class="guide-toc-link">٢. رحلة العميل (تسوّق وشراء)</a>
          <a href="#store" class="guide-toc-link">٣. حساب صاحب المتجر</a>
          <a href="#home" class="guide-toc-link">٤. أقسام الصفحة الرئيسية</a>
          <a href="#admin" class="guide-toc-link">٥. لوحة الإدارة</a>
          <a href="#payments" class="guide-toc-link">٦. الدفع وحالات الطلب</a>
          <a href="#accounts" class="guide-toc-link">٧. إدارة الحساب</a>
          <a href="#faq" class="guide-toc-link">٨. أسئلة شائعة أثناء الاختبار</a>
        </div>
      </BaseCard>

      <!-- ١. الأدوار -->
      <section id="roles" class="guide-section">
        <h2 class="text-h5 font-weight-bold mb-4">١. أنواع الحسابات والأدوار</h2>
        <VRow>
          <VCol cols="12" md="6">
            <BaseCard class="pa-5 h-100">
              <div class="d-flex align-center gap-2 mb-3">
                <VIcon color="accent">mdi-account</VIcon>
                <h3 class="font-weight-bold">عميل</h3>
              </div>
              <p class="text-body-2 text-slate-600 mb-3">حساب افتراضي عند التسجيل.</p>
              <ul class="guide-list">
                <li>تصفح المنتجات والمتاجر والتصنيفات</li>
                <li>البحث والاقتراحات التلقائية</li>
                <li>إضافة للسلة وإتمام الطلب</li>
                <li>متابعة طلباته وإلغاءها/النزاع</li>
                <li>إدارة ملفه وعناوينه وإعداداته</li>
                <li>الموافقة على سياسات الاستخدام</li>
              </ul>
            </BaseCard>
          </VCol>
          <VCol cols="12" md="6">
            <BaseCard class="pa-5 h-100">
              <div class="d-flex align-center gap-2 mb-3">
                <VIcon color="primary">mdi-store</VIcon>
                <h3 class="font-weight-bold">صاحب متجر</h3>
              </div>
              <p class="text-body-2 text-slate-600 mb-3">يُنشئ متجرًا من «انضم كمتجر»، ويُعتمد من الإدارة.</p>
              <ul class="guide-list">
                <li>إدارة منتجاته (إنشاء/تعديل/نسخ/نشر/أرشفة/مخزون)</li>
                <li>استلام طلباته الفرعية وتغيير حالاتها</li>
                <li>رفع بانرات وشرائط ترويج للمتجر</li>
                <li>التحكم بأقسام صفحة متجره (إظهار/إخفاء/ترتيب)</li>
                <li>رفع شعار وصورة غلاف المتجر</li>
                <li>تحديد سياسات الشحن والاسترجاع والضمان</li>
              </ul>
            </BaseCard>
          </VCol>
          <VCol cols="12" md="6">
            <BaseCard class="pa-5 h-100">
              <div class="d-flex align-center gap-2 mb-3">
                <VIcon color="info">mdi-shield-crown</VIcon>
                <h3 class="font-weight-bold">الإدارة</h3>
              </div>
              <p class="text-body-2 text-slate-600 mb-3">دور <code>super_admin</code> — يُمنح داخليًا للفريق.</p>
              <ul class="guide-list">
                <li>لوحة تحكم كاملة من <code>/admin</code></li>
                <li>إدارة المستخدمين والأدوار والصلاحيات</li>
                <li>إدارة المتاجر واعتمادها وتعليقها</li>
                <li>إدارة أقسام الصفحة الرئيسية يدويًا</li>
                <li>إدارة التصنيفات والبراندات والبنرات</li>
                <li>سجل تدقيق + إعدادات + Feature Flags</li>
                <li>إدارة البلاغات والصفحات القانونية</li>
              </ul>
            </BaseCard>
          </VCol>
          <VCol cols="12" md="6">
            <BaseCard class="pa-5 h-100">
              <div class="d-flex align-center gap-2 mb-3">
                <VIcon color="secondary">mdi-bullhorn</VIcon>
                <h3 class="font-weight-bold">المسوق</h3>
              </div>
              <p class="text-body-2 text-slate-600 mb-3">صفحة «المسوقون» حاليًا تحت التطوير.</p>
              <ul class="guide-list">
                <li>رابط «المسوقون» آخر رابط في النافبار</li>
                <li>يظهر للزائر برسالة «قريبًا»</li>
                <li>سيُبنى لاحقًا (عمولات، حملات، إحالات)</li>
              </ul>
            </BaseCard>
          </VCol>
        </VRow>
      </section>

      <!-- ٢. رحلة العميل -->
      <section id="customer" class="guide-section">
        <h2 class="text-h5 font-weight-bold mb-4">٢. رحلة العميل</h2>
        <VRow>
          <VCol cols="12" md="4">
            <BaseCard class="pa-5">
              <h3 class="font-weight-bold mb-2">التصفح</h3>
              <ul class="guide-list">
                <li>الرئيسية: بانر + تصنيفات + أقسام منتجات + متاجر + علامات</li>
                <li>قائمة المنتجات <code>/products</code> مع بحث وفلاتر سعر/تصنيف/براند</li>
                <li>تصنيفات <code>/categories</code> وقسم خاص لكل تصنيف</li>
                <li>صفحات المتاجر <code>/stores/{slug}</code></li>
                <li>صفحتا «العروض» <code>/offers</code> و«الأكثر مبيعًا» <code>/best-sellers</code></li>
              </ul>
            </BaseCard>
          </VCol>
          <VCol cols="12" md="4">
            <BaseCard class="pa-5">
              <h3 class="font-weight-bold mb-2">البحث</h3>
              <ul class="guide-list">
                <li>اقتراحات فورية أثناء الكتابة <code>/api/v1/search/suggest</code></li>
                <li>نتائج مجمّعة (منتجات/متاجر/تصنيفات/علامات) أو نوع محدد</li>
                <li>ترتيب: الملاءمة، السعر ↑↓، الأحدث، الأكثر مبيعًا</li>
                <li>سجل بحث المستخدم و«الكلمات الشائعة» (للزوار)</li>
                <li>كل عملية بحث تُسجَّل للتحليلات</li>
              </ul>
            </BaseCard>
          </VCol>
          <VCol cols="12" md="4">
            <BaseCard class="pa-5">
              <h3 class="font-weight-bold mb-2">السلة والطلب</h3>
              <ul class="guide-list">
                <li>السلة محفوظة في الحساب (تعرض للزائر عدد العناصر فقط)</li>
                <li>الدفع: بطاقة عند الاستلام (COD) أو بطاقة إلكترونية</li>
                <li>الطلب يُقسَّم تلقائيًا إلى طلب فرعي لكل متجر</li>
                <li>كود الطلب <code>ORD-...</code> للتتبع</li>
                <li>للعميل: عرض طلباته، إلغاء (قبل الشحن)، تأكيد استلام، فتح نزاع</li>
              </ul>
            </BaseCard>
          </VCol>
        </VRow>
      </section>

      <!-- ٣. صاحب متجر -->
      <section id="store" class="guide-section">
        <h2 class="text-h5 font-weight-bold mb-4">٣. حساب صاحب المتجر</h2>
        <VRow>
          <VCol cols="12" md="6">
            <BaseCard class="pa-5">
              <h3 class="font-weight-bold mb-2">إنشاء المتجر</h3>
              <p class="text-body-2 text-slate-600">
                من زر «انضم كمتجر» في الرئيسية → نموذج إنشاء (اسم، رابط، وصف، شعار، غلاف، سياسات).
                الحالة تبدأ <code>pending</code> حتى يعتمدها الأدمن، ثم <code>active</code>.
              </p>
            </BaseCard>
          </VCol>
          <VCol cols="12" md="6">
            <BaseCard class="pa-5">
              <h3 class="font-weight-bold mb-2">إدارة المنتجات</h3>
              <ul class="guide-list">
                <li>من <code>/account/store/products</code></li>
                <li>إنشاء منتج بتركيبات (مقاسات/ألوان) ومخزون لكل تركيبة</li>
                <li>صور متعددة مع صورة رئيسية</li>
                <li>نسخ منتج، نشر/أرشفة، تعديل سعر ومخزون بسرعة</li>
                <li>خصم يظهر تلقائيًا في قسم العروض</li>
              </ul>
            </BaseCard>
          </VCol>
          <VCol cols="12" md="6">
            <BaseCard class="pa-5">
              <h3 class="font-weight-bold mb-2">طلبات المتجر</h3>
              <ul class="guide-list">
                <li>من <code>/account/store/orders</code></li>
                <li>كل متجر يرى طلباته الفرعية فقط (عزل المتاجر)</li>
                <li>تغيير الحالة: مدفوع → قيد التجهيز → مشحون → مسلّم → مكتمل</li>
                <li>إلغاء/استرداد يعيد المخزون ويخصم العدّاد</li>
                <li>تحديث الحالة يُسجَّل في سجل + تدقيق</li>
              </ul>
            </BaseCard>
          </VCol>
          <VCol cols="12" md="6">
            <BaseCard class="pa-5">
              <h3 class="font-weight-bold mb-2">بانرات وترويج المتجر</h3>
              <ul class="guide-list">
                <li>بانرات متجر من <code>/account/store/banners</code></li>
                <li>شرائط ترويج بنافذة زمنية من <code>/account/store/promo-strips</code></li>
                <li>شعار وغلاف وسياسات من إعدادات المتجر</li>
              </ul>
            </BaseCard>
          </VCol>
          <VCol cols="12">
            <BaseCard class="pa-5">
              <h3 class="font-weight-bold mb-2">أقسام صفحة متجرك — التحكم</h3>
              <p class="text-body-2 text-slate-600 mb-3">
                في «إعدادات المتجر» ← «أقسام صفحة المتجر» تتحكم في ثلاثة أقسام تلقائية فوق منتجاتك:
              </p>
              <VRow>
                <VCol cols="12" md="4">
                  <ul class="guide-list">
                    <li><strong>الأكثر مبيعًا</strong>: منتجاتك مرتبة بمبيعات آخر 30 يومًا</li>
                  </ul>
                </VCol>
                <VCol cols="12" md="4">
                  <ul class="guide-list">
                    <li><strong>العروض</strong>: منتجاتك المخفّضة السعر</li>
                  </ul>
                </VCol>
                <VCol cols="12" md="4">
                  <ul class="guide-list">
                    <li><strong>وصل حديثًا</strong>: أحدث منتجات متجرك</li>
                  </ul>
                </VCol>
              </VRow>
              <p class="text-caption text-slate-600">
                قرّر إظهار/إخفاء وترتيب كل قسم. القسم المخفي لا يظهر حتى لو كان المحتوى متاحًا. إن لم تضبط شيئًا تظهر الأقسام الثلاثة بالترتيب الافتراضي.
              </p>
            </BaseCard>
          </VCol>
        </VRow>
      </section>

      <!-- ٤. أقسام الرئيسية -->
      <section id="home" class="guide-section">
        <h2 class="text-h5 font-weight-bold mb-4">٤. أقسام الصفحة الرئيسية</h2>
        <VRow>
          <VCol cols="12" md="6">
            <BaseCard class="pa-5">
              <h3 class="font-weight-bold mb-2">أقسام تلقائية (من الخوارزمية)</h3>
              <ul class="guide-list">
                <li><strong>العروض</strong>: كل منتج عليه خصم فعلي من كل المتاجر</li>
                <li><strong>الأحدث</strong>: وصل حديثًا — أحدث المنتجات المنشورة</li>
                <li><strong>الرائج</strong>: الأكثر بحثًا هذا الأسبوع</li>
                <li><strong>الأكثر مبيعًا</strong>: مبيعات آخر 30 يومًا من كل المنصة</li>
              </ul>
              <p class="text-caption text-slate-600 mt-2">
                هذه الأقسام تتجاهل أي عناصر يدوية — لا يقفل القسم كله على منتج واحد.
              </p>
            </BaseCard>
          </VCol>
          <VCol cols="12" md="6">
            <BaseCard class="pa-5">
              <h3 class="font-weight-bold mb-2">أقسام يدوية (يتحكم بها الأدمن)</h3>
              <ul class="guide-list">
                <li><strong>مختاراتك</strong>: اختيار يدوي من لوحة الإدارة (حتى توفر التقييمات)</li>
                <li>أقسام المتاجر والتصنيفات: تُملأ تلقائيًا عند عدم وجود تخصيص</li>
              </ul>
              <h3 class="font-weight-bold mb-2 mt-4">ترتيب العرض</h3>
              <ul class="guide-list">
                <li>شريط ترويجي علوي</li>
                <li>قسم النبذة والسياسات + البانر</li>
                <li>المنتجات (أول قسم)</li>
                <li>الأقسام التلقائية</li>
                <li>العلامات التجارية</li>
                <li>روابط «عرض المزيد» تنقل للصفحات المخصصة</li>
              </ul>
            </BaseCard>
          </VCol>
        </VRow>
      </section>

      <!-- ٥. لوحة الإدارة -->
      <section id="admin" class="guide-section">
        <h2 class="text-h5 font-weight-bold mb-4">٥. لوحة الإدارة</h2>
        <VRow>
          <VCol cols="12" md="4">
        <BaseCard class="pa-5">
          <h3 class="font-weight-bold mb-2">الوصول</h3>
          <p class="text-body-2 text-slate-600">
            من قائمة المستخدم ← «لوحة الإدارة» أو مباشرة <code>/admin</code>. تظهر الشارة في النافبار للأدمن فقط.
          </p>
        </BaseCard>
          </VCol>
          <VCol cols="12" md="8">
            <BaseCard class="pa-5">
              <h3 class="font-weight-bold mb-2">الأقسام</h3>
              <ul class="guide-list">
                <li><strong>لوحة التحكم</strong>: ملخصات وإحصائيات</li>
                <li><strong>المستخدمون</strong>: بحث، تعديل، تعطيل، أدوار</li>
                <li><strong>المتاجر</strong>: اعتماد/تعليق، تفاصيل، تسجيل دخول كصاحب المتجر</li>
                <li><strong>أقسام الرئيسية</strong>: إنشاء/تعديل/حذف/إظهار/إخفاء الأقسام يدويًا</li>
                <li><strong>التصنيفات والبراندات</strong> مع رفع صور</li>
                <li><strong>البنرات والشرائط</strong> لكل المنصة والتاجر</li>
                <li><strong>البلاغات</strong>: من المستخدمين ضد منتج/متجر</li>
                <li><strong>سجل التدقيق</strong> و<strong>الإعدادات</strong> و<strong>Feature Flags</strong></li>
                <li><strong>الصفحات القانونية</strong> و<strong>الأدوار والصلاحيات</strong></li>
              </ul>
            </BaseCard>
          </VCol>
        </VRow>
      </section>

      <!-- ٦. الدفع -->
      <section id="payments" class="guide-section">
        <h2 class="text-h5 font-weight-bold mb-4">٦. الدفع وحالات الطلب</h2>
        <VRow>
          <VCol cols="12" md="6">
            <BaseCard class="pa-5">
              <h3 class="font-weight-bold mb-2">طرق الدفع</h3>
              <ul class="guide-list">
                <li><strong>بطاقة عند الاستلام (COD)</strong>: يُحصَّل الدفع عند التسليم</li>
                <li><strong>بطاقة إلكترونية</strong>: دفع فوري</li>
              </ul>
            </BaseCard>
          </VCol>
          <VCol cols="12" md="6">
            <BaseCard class="pa-5">
              <h3 class="font-weight-bold mb-2">دورة حياة الطلب</h3>
              <ul class="guide-list">
                <li><code>draft</code> → <code>pending_payment</code> → <code>paid</code></li>
                <li><code>processing</code> → <code>shipped</code> → <code>delivered</code> → <code>completed</code></li>
                <li>حالات جانبية: <code>cancelled</code>، <code>refunded</code>، <code>partially_refunded</code>، <code>disputed</code></li>
              </ul>
              <p class="text-caption text-slate-600 mt-2">
                الطلب الأب يُشتق تلقائيًا من أقل الطلبات الفرعية تقدمًا. الدفع يُختم بتاريخ فعلي (<code>paid_at</code>) عند أول احتساب.
              </p>
            </BaseCard>
          </VCol>
        </VRow>
      </section>

      <!-- ٧. إدارة الحساب -->
      <section id="accounts" class="guide-section">
        <h2 class="text-h5 font-weight-bold mb-4">٧. إدارة الحساب</h2>
        <VRow>
          <VCol cols="12" md="4">
        <BaseCard class="pa-5">
          <h3 class="font-weight-bold mb-2">من قائمة المستخدم</h3>
          <ul class="guide-list">
            <li>الملف الشخصي</li>
            <li>طلباتي (بعد تسجيل الدخول)</li>
            <li>دفتر العناوين</li>
            <li>الإعدادات + تغيير كلمة المرور</li>
            <li>تسجيل الخروج</li>
          </ul>
        </BaseCard>
          </VCol>
          <VCol cols="12" md="4">
        <BaseCard class="pa-5">
          <h3 class="font-weight-bold mb-2">الموافقات</h3>
          <ul class="guide-list">
            <li>عند أول دخول تُعرض السياسات الإلزامية للعميل</li>
            <li>السياسات الاختيارية يمكن الموافقة أو الرفض</li>
            <li>تغيير القرار لاحقًا من الملف الشخصي</li>
          </ul>
        </BaseCard>
          </VCol>
          <VCol cols="12" md="4">
            <BaseCard class="pa-5">
              <h3 class="font-weight-bold mb-2">الجلسات</h3>
              <ul class="guide-list">
                <li>إدارة الأجهزة النشطة من الإعدادات</li>
                <li>إنهاء جلسة جهاز واحد أو الكل</li>
                <li>الجلسة تنتهي تلقائيًا بعد فترة خمول</li>
              </ul>
            </BaseCard>
          </VCol>
        </VRow>
      </section>

      <!-- ٨. أسئلة شائعة -->
      <section id="faq" class="guide-section">
        <h2 class="text-h5 font-weight-bold mb-4">٨. أسئلة شائعة أثناء الاختبار</h2>
        <VExpansionPanels variant="accordion">
          <VExpansionPanel title="أين أتحكم بأقسام متجري؟">
            <VExpansionPanelText>
              من قائمة المستخدم ← «إعدادات المتجر» ← «أقسام صفحة المتجر». فعّل/عطّل وحدد ترتيب: الأكثر مبيعًا، العروض، وصل حديثًا.
            </VExpansionPanelText>
          </VExpansionPanel>
          <VExpansionPanel title="لماذا لا أرى قسم «الأكثر مبيعًا» في متجري؟">
            <VExpansionPanelText>
              القسم يظهر تلقائيًا فقط عند وجود مبيعات حقيقية مدفوعة/مسلّمة خلال آخر 30 يومًا. إن لم تبع يظهر القسم فارغًا برسالة.
            </VExpansionPanelText>
          </VExpansionPanel>
          <VExpansionPanel title="لماذا تظهر العروض على المنتجات التي ليس عليها خصم؟">
            <VExpansionPanelText>
              لا يجب ذلك بعد إصلاح الترتيب. قسم «العروض» يعرض فقط منتجات عليها <code>price_prev_minor &gt; price_minor</code> من كل المتاجر النشطة.
            </VExpansionPanelText>
          </VExpansionPanel>
          <VExpansionPanel title="كيف أضبط صور متجري؟">
            <VExpansionPanelText>
              من «إعدادات المتجر»: الشعار والغلاف في الأعلى، ثم البنرات من قسم «البنرات»، وشرائط الترويج من «شرائط الترويج».
            </VExpansionPanelText>
          </VExpansionPanel>
          <VExpansionPanel title="ماذا يحدث عند إلغاء طلب؟">
            <VExpansionPanelText>
              يُعاد المخزون تلقائيًا، يُخصم عدّاد المبيعات، وتُحدَّث حالة الطلب الأب تلقائيًا. كل تغيير حالة يُسجَّل في سجل الحالات والتدقيق.
            </VExpansionPanelText>
          </VExpansionPanel>
          <VExpansionPanel title="كيف أصل للوحة الإدارة؟">
            <VExpansionPanelText>
              من قائمة المستخدم أو مباشرة <code>/admin</code>. يجب أن تملك الدور <code>super_admin</code>. الأدمن يمكنه إنشاء متجر لأي مستخدم.
            </VExpansionPanelText>
          </VExpansionPanel>
          <VExpansionPanel title="أين أبحث عن منتج؟">
            <VExpansionPanelText>
              صندوق البحث في النافبار يعرض اقتراحات فورية. النتائج مجمّعة أو محددة بنوع (منتجات/متاجر/تصنيفات/علامات) مع فلاتر سعر وتصنيف وبراند.
            </VExpansionPanelText>
          </VExpansionPanel>
        </VExpansionPanels>
      </section>
    </VContainer>
  </div>
</template>

<script setup lang="ts">
const today = new Date().toISOString().slice(0, 10)
</script>

<style scoped>
.guide-toc-link {
  color: var(--shk-color-accent);
  text-decoration: none;
  font-weight: 600;
}

.guide-toc-link:hover {
  text-decoration: underline;
}

.guide-section {
  margin-bottom: var(--shk-space-5xl);
  padding-top: var(--shk-space-md);
}

.guide-list {
  margin: 0;
  padding-inline-start: 1.25rem;
  color: var(--shk-color-slate-700);
  line-height: 1.9;
}

.guide-list li {
  margin-bottom: 0.25rem;
}
</style>
