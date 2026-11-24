<template>
  <div class="shk-page">
    <VContainer :max-width="'var(--shk-container-max-width)'" class="py-8">
      <div class="d-flex align-center gap-2 mb-2" data-aos="fade-down" data-aos-duration="800">
        <div class="store-section-bar" />
        <h1 class="text-h4 font-weight-bold text-ink">دليل استخدام منصة شبكني</h1>
      </div>
      <p class="text-body-1 text-slate-600 mb-8">
        شرح كامل لكل ما وصلت إليه المنصة حتى يوم {{ today }} — لكل الأدوار: العميل، صاحب المتجر، والإدارة.
      </p>

      <!-- فهرس الدليل -->
      <BaseCard class="pa-6 mb-8" data-aos="fade-up">
        <h2 class="text-h6 font-weight-bold mb-4">محتويات الدليل</h2>
        <div class="d-flex flex-column ga-2">
          <a href="#roles" class="guide-toc-link">١. أنواع الحسابات والأدوار</a>
          <a href="#customer" class="guide-toc-link">٢. رحلة العميل (تسوّق وشراء)</a>
          <a href="#store" class="guide-toc-link">٣. حساب صاحب المتجر</a>
          <a href="#home" class="guide-toc-link">٤. أقسام الصفحة الرئيسية</a>
          <a href="#admin" class="guide-toc-link">٥. لوحة الإدارة</a>
          <a href="#payments" class="guide-toc-link">٦. الدفع وحالات الطلب</a>
          <a href="#accounts" class="guide-toc-link">٧. إدارة الحساب</a>
          <a href="#influencers" class="guide-toc-link guide-toc-highlight">٨. نظام المشاهير — الدورة الكاملة ✦</a>
          <a href="#faq" class="guide-toc-link">٩. أسئلة شائعة أثناء الاختبار</a>
        </div>
      </BaseCard>

      <!-- ١. الأدوار -->
      <section id="roles" class="guide-section" data-aos="fade-up">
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
              <p class="text-body-2 text-slate-600 mb-3">دور <code>admin</code> — يُمنح داخليًا للفريق.</p>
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
      <section id="customer" class="guide-section" data-aos="fade-up">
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
      <section id="store" class="guide-section" data-aos="fade-up">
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
      <section id="home" class="guide-section" data-aos="fade-up">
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
      <section id="admin" class="guide-section" data-aos="fade-up">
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
      <section id="payments" class="guide-section" data-aos="fade-up">
        <h2 class="text-h5 font-weight-bold mb-4">٦. الدفع وحالات الطلب</h2>
        <VRow>
          <VCol cols="12" md="6">
            <BaseCard class="pa-5">
              <h3 class="font-weight-bold mb-2">طرق الدفع</h3>
              <ul class="guide-list">
                <li><strong>بطاقة عند الاستلام (COD)</strong>: يُحصَّل الدفع عند التسليم</li>
                <li><strong>بطاقة إلكترونية</strong>: دفع فوري عبر بوابة الدفع (محاكاة حاليًا)</li>
                <li><strong>محفظة شبكني</strong>: خصم فوري من رصيد المحفظة</li>
              </ul>
              <p class="text-caption text-slate-600 mt-2">
                عند فشل الدفع يُلغى الطلب الفرعي ويُعاد مخزونه تلقائيًا؛ ويبقى الطلب الملغى في سجلك مع سبب الفشل.
              </p>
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
      <section id="accounts" class="guide-section" data-aos="fade-up">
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

      <!-- ٨. نظام المشاهير -->
      <section id="influencers" class="guide-section" data-aos="fade-up">
        <div class="d-flex align-center gap-3 mb-6">
          <div class="influencer-section-badge">
            <VIcon size="28" color="white">mdi-account-star</VIcon>
          </div>
          <div>
            <h2 class="text-h5 font-weight-bold mb-0">٨. نظام المشاهير — الدورة الكاملة</h2>
            <p class="text-body-2 text-slate-600 mb-0">كيف يعمل التسويق بالمؤثرين من البداية للنهاية — لكل الأدوار.</p>
          </div>
        </div>

        <!-- ما هو المشهور -->
        <BaseCard class="pa-5 mb-4 influencer-overview-card">
          <div class="d-flex align-center gap-2 mb-3">
            <VIcon color="accent" size="20">mdi-information-outline</VIcon>
            <h3 class="font-weight-bold">ما هو المشهور في شبكني؟</h3>
          </div>
          <p class="text-body-2 text-slate-700 mb-0">
            المشهور هو شخصية عامة أو مؤثر يروّج لمتاجر ومنتجات المنصة مقابل عمولة على كل عملية بيع تتم عبر رابط التتبع الخاص به.
            الملف العام مستقل تمامًا عن حساب المستخدم — له دورة حياة خاصة (<code>status</code>) وخصوصية عامة.
            يظهر في صفحة «المشاهير» <code>/influencers</code> وفي بطاقة كل متجر أو منتج يروّج له.
          </p>
        </BaseCard>

        <!-- دورة الحياة -->
        <div class="guide-flow-bar mb-4">
          <div class="guide-flow-step">
            <VIcon size="18" color="white">mdi-pencil-plus</VIcon>
            <span>إنشاء الملف</span>
          </div>
          <VIcon size="16" color="slate-400">mdi-chevron-left</VIcon>
          <div class="guide-flow-step">
            <VIcon size="18" color="white">mdi-check-decagram</VIcon>
            <span>اعتماد الأدمن</span>
          </div>
          <VIcon size="16" color="slate-400">mdi-chevron-left</VIcon>
          <div class="guide-flow-step">
            <VIcon size="18" color="white">mdi-link-variant</VIcon>
            <span>رابط تتبع</span>
          </div>
          <VIcon size="16" color="slate-400">mdi-chevron-left</VIcon>
          <div class="guide-flow-step">
            <VIcon size="18" color="white">mdi-cart-arrow-right</VIcon>
            <span>بيع عبر الرابط</span>
          </div>
          <VIcon size="16" color="slate-400">mdi-chevron-left</VIcon>
          <div class="guide-flow-step">
            <VIcon size="18" color="white">mdi-cash-multiple</VIcon>
            <span>عمولة</span>
          </div>
        </div>

        <VRow>
          <!-- ١ — إنشاء ملف المشهور -->
          <VCol cols="12" md="6">
            <BaseCard class="pa-5 h-100">
              <div class="d-flex align-center gap-2 mb-3">
                <VIcon color="primary" size="20">mdi-account-plus-outline</VIcon>
                <h3 class="font-weight-bold">١ — إنشاء الملف (الأدمن)</h3>
              </div>
              <p class="text-body-2 text-slate-600 mb-3">
                المشهور لا يُنشأ بالتسجيل المعتاد — الأدمن يُنشئه من لوحة التحكم
                <code>/admin/influencers</code> ثم يُرسل رابط الاستلام للمشهور.
              </p>
              <ul class="guide-list">
                <li>الأدمن يُدخل: الاسم، اليوزر، التخصص (niche)، المنصة الرئيسية، عدد المتابعين، نسبة التفاعل</li>
                <li>الحالة تبدأ <code>pending</code> ثم تصبح <code>active</code> بعد الاعتماد</li>
                <li>يمكن تمييز المشهور (<code>is_featured</code>) أو إخفاؤه (<code>is_hidden</code>) على مستوى المنصة</li>
                <li>ترتيب العرض يدوي عبر <code>platform_rank</code></li>
              </ul>
            </BaseCard>
          </VCol>

          <!-- ٢ — استلام الملف (المشهور) -->
          <VCol cols="12" md="6">
            <BaseCard class="pa-5 h-100">
              <div class="d-flex align-center gap-2 mb-3">
                <VIcon color="accent" size="20">mdi-account-key-outline</VIcon>
                <h3 class="font-weight-bold">٢ — استلام الملف (المشهور)</h3>
              </div>
              <p class="text-body-2 text-slate-600 mb-3">
                المشهور يستلم ملفه بالدخول على <code>/account/influencer</code> والضغط على «استلام الملف».
              </p>
              <ul class="guide-list">
                <li>ربط الملف بحساب المستخدم المسجّل (<code>claim</code>)</li>
                <li>بعد الاستلام: تعديل البيو، الصورة الشخصية، الغلاف، الروابط الاجتماعية</li>
                <li>ملف عام على <code>/{@username}</code> يظهر للجميع</li>
                <li>الملف «غير مستلم» يظهر بمعلومات الأدمن حتى يستلمه صاحبه</li>
              </ul>
            </BaseCard>
          </VCol>

          <!-- ٣ — الملف العام -->
          <VCol cols="12" md="6">
            <BaseCard class="pa-5 h-100">
              <div class="d-flex align-center gap-2 mb-3">
                <VIcon color="secondary" size="20">mdi-card-account-details-outline</VIcon>
                <h3 class="font-weight-bold">٣ — الملف العام للمشهور</h3>
              </div>
              <p class="text-body-2 text-slate-600 mb-3">
                صفحة <code>/{@username}</code> — تظهر لأي زائر إن كان الملف نشطًا وغير مخفي.
              </p>
              <ul class="guide-list">
                <li>الاسم، البيو، الصورة، الغلاف، التخصص (niche)</li>
                <li>شارة التوثيق <code>is_verified</code> إن اعتمدها الأدمن</li>
                <li>عدد المتابعين ونسبة التفاعل والمنصة الرئيسية</li>
                <li>روابط التواصل الاجتماعي (مولَّدة من معرّفات، لا تُخزَّن كروابط مباشرة)</li>
                <li>مجموعات المنتجات (<strong>Collections</strong>) التي يُنشئها المشهور</li>
                <li>التصنيفات المرتبطة بملفه</li>
              </ul>
            </BaseCard>
          </VCol>

          <!-- ٤ — روابط التتبع -->
          <VCol cols="12" md="6">
            <BaseCard class="pa-5 h-100">
              <div class="d-flex align-center gap-2 mb-3">
                <VIcon color="warning" size="20">mdi-link-plus</VIcon>
                <h3 class="font-weight-bold">٤ — رابط التتبع (Tracking Link)</h3>
              </div>
              <p class="text-body-2 text-slate-600 mb-3">
                المشهور يُنشئ رابط تتبع مخصص لمتجر أو منتج محدد — هذا الرابط هو مصدر عمولته.
              </p>
              <ul class="guide-list">
                <li>من <code>/account/influencer/tracking-links</code></li>
                <li>رابط يخص متجرًا كاملًا أو منتجًا محددًا</li>
                <li>كل نقرة تُسجَّل (<code>tracking_clicks</code>) مع: IP، جهاز، مصدر، كوكي لمدة 30 يومًا</li>
                <li>إذا أتم المستخدم شراءً خلال 30 يومًا عبر هذا الرابط → تُحسب عمولة</li>
                <li>بمجرد إنشاء الرابط: يظهر المشهور تلقائيًا في بطاقة المتجر / المنتج كـ«ينصح به»</li>
              </ul>
            </BaseCard>
          </VCol>

          <!-- ٥ — الحملات -->
          <VCol cols="12" md="6">
            <BaseCard class="pa-5 h-100">
              <div class="d-flex align-center gap-2 mb-3">
                <VIcon color="error" size="20">mdi-bullhorn-outline</VIcon>
                <h3 class="font-weight-bold">٥ — الحملات التسويقية (Campaigns)</h3>
              </div>
              <p class="text-body-2 text-slate-600 mb-3">
                التاجر يُنشئ حملة يدعو فيها المشاهير للترويج لمنتجات أو متجره مقابل عمولة محددة.
              </p>
              <div class="mb-3">
                <p class="text-caption font-weight-bold text-primary mb-1">التاجر يستطيع:</p>
                <ul class="guide-list">
                  <li>إنشاء حملة من <code>/account/store/campaigns</code></li>
                  <li>تحديد: العنوان، الوصف، نسبة العمولة %, نوع العمولة (ثابتة/نسبة), تاريخ الانتهاء</li>
                  <li>ربط منتجات محددة بالحملة أو جعلها لكل المتجر</li>
                  <li>تفعيل/إيقاف الحملة في أي وقت</li>
                </ul>
              </div>
              <div>
                <p class="text-caption font-weight-bold text-accent mb-1">المشهور يستطيع:</p>
                <ul class="guide-list">
                  <li>تصفح الحملات المتاحة من <code>/account/influencer/campaigns</code></li>
                  <li>رؤية المنتجات المرتبطة بكل حملة</li>
                  <li>إنشاء رابط تتبع مرتبط بالحملة مباشرة</li>
                </ul>
              </div>
            </BaseCard>
          </VCol>

          <!-- ٦ — العمولات -->
          <VCol cols="12" md="6">
            <BaseCard class="pa-5 h-100">
              <div class="d-flex align-center gap-2 mb-3">
                <VIcon color="success" size="20">mdi-cash-check</VIcon>
                <h3 class="font-weight-bold">٦ — العمولات (Commissions)</h3>
              </div>
              <p class="text-body-2 text-slate-600 mb-3">
                عند اكتمال بيع عبر رابط تتبع المشهور تُحسب عمولة تلقائيًا.
              </p>
              <ul class="guide-list">
                <li>المشهور يرى عمولاته من <code>/account/influencer/commissions</code></li>
                <li>كل عمولة مرتبطة بطلب محدد + رابط تتبع + حملة (إن وجدت)</li>
                <li>الحالات: <code>pending</code> → <code>confirmed</code> → <code>paid</code></li>
                <li>إن أُلغي الطلب أو استُرد: تُلغى العمولة تلقائيًا</li>
                <li>التسوية المالية (السحب) مؤجّلة للمرحلة القادمة</li>
              </ul>
            </BaseCard>
          </VCol>

          <!-- ٧ — مجموعات المنتجات -->
          <VCol cols="12" md="6">
            <BaseCard class="pa-5 h-100">
              <div class="d-flex align-center gap-2 mb-3">
                <VIcon color="purple" size="20">mdi-collage</VIcon>
                <h3 class="font-weight-bold">٧ — مجموعات المنتجات (Collections)</h3>
              </div>
              <p class="text-body-2 text-slate-600 mb-3">
                المشهور يُنشئ مجموعات منتجات مُختارة تظهر في ملفه العام — كقوائم «توصياتي».
              </p>
              <ul class="guide-list">
                <li>كل مجموعة لها عنوان ووصف وترتيب</li>
                <li>يضيف لها منتجات من أي متجر في المنصة</li>
                <li>تظهر في صفحة <code>/{@username}</code> للزوار</li>
                <li>المشتري ينقر المنتج من مجموعة المشهور → يحتسب عبر رابط التتبع</li>
              </ul>
            </BaseCard>
          </VCol>

          <!-- ٨ — ما يراه التاجر -->
          <VCol cols="12" md="6">
            <BaseCard class="pa-5 h-100">
              <div class="d-flex align-center gap-2 mb-3">
                <VIcon color="primary" size="20">mdi-store-eye-outline</VIcon>
                <h3 class="font-weight-bold">٨ — ما يراه التاجر</h3>
              </div>
              <p class="text-body-2 text-slate-600 mb-3">
                التاجر لا يضيف ولا يحذف مشاهير — يرى فقط من روّج له تلقائيًا.
              </p>
              <ul class="guide-list">
                <li>
                  <strong>صفحة «المشاهير المروّجون»</strong> من <code>/account/store/influencers</code>:
                  يعرض كل مشهور أنشأ رابط تتبع للمتجر أو أي منتج فيه
                </li>
                <li>نفس المشاهير الذين يظهرون في بطاقة المتجر العامة</li>
                <li>يرى الاسم، اليوزر، التخصص، عدد المتابعين — <strong>عرض فقط</strong></li>
                <li>إنشاء حملات من <code>/account/store/campaigns</code> لجذب مزيد من المشاهير</li>
              </ul>
            </BaseCard>
          </VCol>

          <!-- ٩ — دور الأدمن -->
          <VCol cols="12">
            <BaseCard class="pa-5">
              <div class="d-flex align-center gap-2 mb-3">
                <VIcon color="info" size="20">mdi-shield-star-outline</VIcon>
                <h3 class="font-weight-bold">٩ — دور الأدمن في نظام المشاهير</h3>
              </div>
              <VRow>
                <VCol cols="12" md="4">
                  <p class="text-caption font-weight-bold text-primary mb-2">إدارة الملفات</p>
                  <ul class="guide-list">
                    <li>إنشاء ملف مشهور جديد من <code>/admin/influencers</code></li>
                    <li>تعديل بيانات أي مشهور (حالة، تصنيف، tier، نسبة تفاعل)</li>
                    <li>إخفاء/إظهار المشهور على مستوى المنصة كاملة</li>
                    <li>تمييز المشهور (<code>is_featured</code>) ليظهر أولًا</li>
                    <li>ضبط الترتيب اليدوي (<code>platform_rank</code>)</li>
                    <li>منح شارة التوثيق أو سحبها</li>
                  </ul>
                </VCol>
                <VCol cols="12" md="4">
                  <p class="text-caption font-weight-bold text-accent mb-2">حالات المشهور</p>
                  <ul class="guide-list">
                    <li><code>pending</code> — بانتظار الاعتماد</li>
                    <li><code>active</code> — مرئي، يستطيع الترويج</li>
                    <li><code>suspended</code> — موقوف مؤقتًا</li>
                    <li><code>rejected</code> — مرفوض</li>
                    <li>تغيير الحالة يُسجَّل في <code>influencer_status_history</code></li>
                    <li>الملف يظهر للعامة فقط عند <code>active + !is_hidden</code></li>
                  </ul>
                </VCol>
                <VCol cols="12" md="4">
                  <p class="text-caption font-weight-bold text-success mb-2">ما يراه الأدمن فقط</p>
                  <ul class="guide-list">
                    <li>قائمة كل المشاهير بما فيهم المخفيون والمعلّقون</li>
                    <li>سجل تغييرات الحالة بالتواريخ والأسباب</li>
                    <li>ملف المشهور قبل استلامه (unclaimed)</li>
                    <li>إعداد نسب العمولة الافتراضية</li>
                  </ul>
                </VCol>
              </VRow>
            </BaseCard>
          </VCol>

          <!-- ١٠ — ما يراه العميل -->
          <VCol cols="12">
            <BaseCard class="pa-5 influencer-customer-card">
              <div class="d-flex align-center gap-2 mb-3">
                <VIcon color="accent" size="20">mdi-eye-outline</VIcon>
                <h3 class="font-weight-bold">١٠ — ما يراه العميل (الزائر)</h3>
              </div>
              <VRow>
                <VCol cols="12" md="3">
                  <div class="guide-customer-block">
                    <VIcon color="primary" size="18" class="mb-1">mdi-home-outline</VIcon>
                    <p class="text-caption font-weight-bold mb-1">الصفحة الرئيسية</p>
                    <p class="text-caption text-slate-600">قسم «المشاهير» يعرض المشاهير النشطين المميّزين من الأدمن</p>
                  </div>
                </VCol>
                <VCol cols="12" md="3">
                  <div class="guide-customer-block">
                    <VIcon color="primary" size="18" class="mb-1">mdi-store-outline</VIcon>
                    <p class="text-caption font-weight-bold mb-1">بطاقة المتجر</p>
                    <p class="text-caption text-slate-600">أيقونات المشاهير «ينصح به» في أسفل البطاقة — كل مشهور أنشأ رابطًا للمتجر</p>
                  </div>
                </VCol>
                <VCol cols="12" md="3">
                  <div class="guide-customer-block">
                    <VIcon color="primary" size="18" class="mb-1">mdi-package-variant-closed</VIcon>
                    <p class="text-caption font-weight-bold mb-1">صفحة المنتج</p>
                    <p class="text-caption text-slate-600">قسم «ينصح به» يعرض بطاقات المشاهير الذين يروّجون لهذا المنتج بالتحديد</p>
                  </div>
                </VCol>
                <VCol cols="12" md="3">
                  <div class="guide-customer-block">
                    <VIcon color="primary" size="18" class="mb-1">mdi-account-star-outline</VIcon>
                    <p class="text-caption font-weight-bold mb-1">ملف المشهور</p>
                    <p class="text-caption text-slate-600">الضغط على أيقونة المشهور → صفحة ملفه العام + مجموعاته + منتجاته الموصى بها</p>
                  </div>
                </VCol>
              </VRow>
              <div class="mt-4 pa-3 influencer-tip-box">
                <VIcon color="warning" size="16" class="me-1">mdi-lightbulb-outline</VIcon>
                <span class="text-caption text-slate-700">
                  <strong>كيف تعمل الكوكي:</strong> عند نقر رابط التتبع تُخزَّن كوكي لمدة 30 يومًا — إن أكمل الزائر شراءً في هذه الفترة تُحسب العمولة للمشهور تلقائيًا حتى لو أغلق المتصفح وعاد لاحقًا.
                </span>
              </div>
            </BaseCard>
          </VCol>
        </VRow>
      </section>

      <!-- ٩. أسئلة شائعة -->
      <section id="faq" class="guide-section" data-aos="fade-up">
        <h2 class="text-h5 font-weight-bold mb-4">٩. أسئلة شائعة أثناء الاختبار</h2>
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
              من قائمة المستخدم أو مباشرة <code>/admin</code>. يجب أن تملك الدور <code>admin</code>. الأدمن يمكنه إنشاء متجر لأي مستخدم.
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

.guide-toc-highlight {
  color: var(--shk-color-primary);
  background: var(--shk-color-primary-soft);
  border-radius: var(--shk-radius-sm);
  padding: 0.2rem 0.5rem;
  border-inline-start: 3px solid var(--shk-color-primary);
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

/* ─── Influencer Section ─── */
.influencer-section-badge {
  width: 52px;
  height: 52px;
  flex-shrink: 0;
  border-radius: var(--shk-radius-xl);
  background: linear-gradient(135deg, var(--shk-color-primary), var(--shk-color-accent));
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 16px rgba(0, 160, 187, 0.35);
}

.influencer-overview-card {
  border-inline-start: 4px solid var(--shk-color-accent) !important;
  background: var(--shk-color-accent-soft) !important;
}

.influencer-customer-card {
  border: 1.5px solid var(--shk-color-primary-soft) !important;
}

/* دورة الحياة */
.guide-flow-bar {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
  padding: 0.875rem 1.25rem;
  background: linear-gradient(135deg, var(--shk-color-primary), var(--shk-color-accent));
  border-radius: var(--shk-radius-lg);
}

.guide-flow-step {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  color: white;
  font-size: 0.8125rem;
  font-weight: 600;
  background: rgba(255,255,255,0.15);
  border-radius: var(--shk-radius-md);
  padding: 0.3rem 0.625rem;
}

.guide-customer-block {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 0.875rem;
  border-radius: var(--shk-radius-md);
  background: var(--shk-color-surface-soft);
  border: 1px solid rgba(0,0,0,0.06);
  height: 100%;
}

.influencer-tip-box {
  background: rgba(255, 183, 77, 0.10);
  border-radius: var(--shk-radius-md);
  border: 1px solid rgba(255, 183, 77, 0.3);
  display: flex;
  align-items: flex-start;
  gap: 0.25rem;
}
</style>
