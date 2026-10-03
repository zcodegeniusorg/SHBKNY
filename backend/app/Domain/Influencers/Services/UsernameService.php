<?php

namespace App\Domain\Influencers\Services;

use App\Models\Influencer;
use App\Models\UsernameRedirect;
use App\Support\Api\ApiException;
use App\Support\Api\ErrorCode;
use Illuminate\Support\Str;

/**
 * قواعد الـusername (نطاق 5.1 — قسم 63/13).
 *
 * ثلاث حمايات بالترتيب، وكلها قبل أي كتابة:
 * 1. شكل الاسم (نمط + طول).
 * 2. أسماء محجوزة (مسارات فعلية) + الأسماء المحفوظة سابقًا (redirect).
 * 3. التفرّد.
 *
 * التطبيع يتم هنا لا عند القارئة: البحث يتم بـ`lower()`, فلا يختلف
 * `Sara` عن `sara` على أي نظام ملفات.
 */
final class UsernameService
{
    /**
     * تطبيع الاسم: صغيرة + بلا تشكيل + فواصل موحّدة.
     * التشكيل يُزال لأن `مُحَمّد` و`محمد` يجب أن يتعارضا.
     */
    public function normalize(string $username): string
    {
        $value = Str::lower(trim($username));

        // إزالة التشكيل (U+064B..U+0652) والهمزات المفرّقة تُوحَّد إلى الألف.
        $value = preg_replace('/[\x{064B}-\x{0652}]/u', '', $value) ?? $value;
        $value = strtr($value, [
            'أ' => 'ا', 'إ' => 'ا', 'آ' => 'ا', 'ٱ' => 'ا',
            'ى' => 'ي', 'ة' => 'ه', 'ؤ' => 'و', 'ئ' => 'ي', 'ء' => '',
        ]);

        return preg_replace('/[^a-z0-9_.]+/', '', $value) ?? $value;
    }

    /**
     * تحقق كامل + إرجاع الاسم المطبَّع. يرمي `ApiException` برسالة عربية.
     *
     * **نرفض ما يمرّره التطبيع بدل قبوله**: `user!` لا يصير `user` صامتًا،
     * لأن ذلك قد يسلب المستخدمَ اسمًا حقيقيًا موجودًاOwned by غيره، وتُقفل
     * الكتابة على قيمة لم يقصدها [63].
     */
    public function assertAvailable(string $username, ?Influencer $except = null): string
    {
        $raw = Str::lower(trim($username));
        $value = $this->normalize($username);
        $rules = config('influencers.username_rules');

        /* لا حروف قابلة للاستعمال أصلًا (مثل الاسم بالعربية فقط). */
        if ($value === '') {
            throw new ApiException(
                ErrorCode::VALIDATION_ERROR,
                'اسم المستخدم بحروف إنجليزية وأرقام فقط. اختر اسمًا إنجليزيًا لحسابك.',
            );
        }

        /* التطبيع غيّر الشكل ⇒ نقبل اختلاف الحالة والمسافات فقط. */
        if ($value !== preg_replace('/\s+/', '', $raw)) {
            throw new ApiException(
                ErrorCode::VALIDATION_ERROR,
                'اسم المستخدم يقبل الأحرف الإنجليزية والأرقام والنقطة والشرطة السفلية فقط.',
            );
        }

        if (mb_strlen($value) < $rules['min'] || mb_strlen($value) > $rules['max']) {
            throw new ApiException(
                ErrorCode::VALIDATION_ERROR,
                "اسم المستخدم يجب أن يكون بين {$rules['min']} و{$rules['max']} حرفًا.",
            );
        }

        if (! preg_match($rules['pattern'], $value)) {
            throw new ApiException(
                ErrorCode::VALIDATION_ERROR,
                'اسم المستخدم يقبل الأحرف الإنجليزية والأرقام والنقطة والشرطة السفلية فقط.',
            );
        }

        if ($rules['forbid_all_numeric'] && ctype_digit($value)) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'اسم المستخدم لا يكون أرقامًا فقط.');
        }

        if (in_array($value, config('influencers.reserved_usernames'), true)) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'اسم المستخدم محجوز للمنصة، اختر اسمًا آخر.');
        }

        /*
         * الاسم قد يكون محفوظًا لآخر (redirect): نُبقي السجل ولا نسمح بإعادة
         * استخدامه — وإلا صار رابط ذلك الشخص يشير إلى غيره [63].
         */
        if (UsernameRedirect::query()->where('username', $value)->exists()) {
            throw new ApiException(ErrorCode::CONFLICT, 'اسم المستخدم محفوظ، اختر اسمًا آخر.');
        }

        if (Influencer::query()->where('username', $value)->when($except, fn ($q) => $q->whereKeyNot($except->getKey()))->exists()) {
            throw new ApiException(ErrorCode::CONFLICT, 'اسم المستخدم محجوز، اختر اسمًا آخر.');
        }

        return $value;
    }

    /**
     * قاموس الأسماء العربية الشائعة → الكاتبة اللاتينية المتداولة.
     *
     * **لماذا قاموس بدل النقل حرفًا-حرفًا؟** لأن النقل الميكانيكي يعطي
     * `محمود` ⇒ `mhmwd` (م+ح+م+و+د) — اسم غير صالح يُنشر رابطه. القاموس
     * يعطي `mahmoud`، وهو ما يكتبه الناس فعلًا. الاسم خارج القاموس يُترك
     * بلا اقتراح (null) — propose أفضل من لا شيء.
     *
     * @var array<string, string>
     */
    private const array NAME_DICTIONARY = [
        // ذكور
        'محمد' => 'mohamed', 'أحمد' => 'ahmed', 'علي' => 'ali', 'عمر' => 'omar',
        'يوسف' => 'youssef', 'خالد' => 'khaled', 'سيف' => 'saif', 'ماجد' => 'majed',
        'محمود' => 'mahmoud', 'محمّد' => 'mahmoud', 'حسن' => 'hassan', 'حسين' => 'hussein',
        'إبراهيم' => 'ibrahim', 'إسماعيل' => 'ismail', 'مصطفى' => 'mostafa', 'طارق' => 'tarek',
        'زياد' => 'ziad', 'رامي' => 'rami', 'وائل' => 'wael', 'وليد' => 'waleed',
        'طارق' => 'tarek', 'بشار' => 'bashar', 'ناصر' => 'nasser', 'فهد' => 'fahad',
        'سعود' => 'saud', 'تركي' => 'turki',
        'عبدالله' => 'abdullah', 'عبد الرحمن' => 'abdulrahman', 'عبدالعزيز' => 'abdulaziz',
        'أنس' => 'anas', 'مازن' => 'mazen', 'رائد' => 'raed', 'نبيل' => 'nabil',
        'جاسم' => 'jasem', 'عادل' => 'adel', 'بدر' => 'bader', 'نايف' => 'naif',
        'مشعل' => 'meshal', 'صالح' => 'saleh', 'ماجد' => 'majed', 'ثابت' => 'thabit',
        // إناث
        'فاطمة' => 'fatima', 'عائشة' => 'aisha', 'مريم' => 'maryam', 'نورة' => 'noura',
        'سارة' => 'sara', 'هند' => 'hind', 'موزة' => 'mouza', 'لطيفة' => 'latifa',
        'خديجة' => 'khadija', 'أسماء' => 'asma', 'رنا' => 'rana', 'ريم' => 'reem',
        'شيماء' => 'shaymaa', 'دانة' => 'dana', 'لولوة' => 'lulu', 'جنى' => 'jana',
        'ليلى' => 'layla', 'ملك' => 'malak', 'جنان' => 'jinan', 'مي' => 'may',
        'أمل' => 'amal', 'بشرى' => 'bushra', 'إيمان' => 'iman', 'هدى' => 'huda',
        'نادية' => 'nadia', 'وفاء' => 'wafaa', 'أسماء' => 'asma', 'مها' => 'maha',
    ];

    /**
     * اقتراح اسم من الاسم المعروض لتبقى الواجهة العربية مفيدة.
     *
     * الترتيب: القاموس ← الاسم إن كان لاتينيًا أصلًا ← لا شيء.
     * يُستدعى كـ`hint` فقط ولا يُكتب في قاعدة البيانات من هنا.
     */
    public function suggest(string $displayName): ?string
    {
        $name = trim($displayName);
        $base = null;

        /* 1) قاموس الأسماء: يفصل بين الكلمات كما كُتب. */
        foreach (preg_split('/\s+/u', $name, -1, PREG_SPLIT_NO_EMPTY) ?: [] as $word) {
            $key = self::NAME_DICTIONARY[$word] ?? null;

            if ($key !== null) {
                $base = ($base === null ? '' : $base.'_').$key;
            }
        }

        /* 2) الاسم لاتيني أصلًا (مثل "Sara A"): الكلمات تُفصل بشرطة سفلية. */
        if ($base === null) {
            $base = trim(preg_replace('/\s+/u', '_', $name) ?? $name, " \t\n\r._");
            $base = $this->normalize($base);
        }

        if ($base === null || mb_strlen($base) < 3) {
            return null;
        }

        $base = trim(mb_substr($base, 0, 20), '._');
        $candidate = $base;
        $suffix = 1;

        while (Influencer::query()->where('username', $candidate)->exists()) {
            $suffix++;

            if ($suffix > 99) {
                return null;
            }

            $candidate = $base.mb_substr((string) $suffix, 0, 2);
        }

        return $candidate;
    }

    /**
     * تغيير الاسم مع حفظ القديم في `username_redirects` [63/13].
     * لا تغيير = لا ترحيل ولا سجل.
     */
    public function renameWithRedirect(Influencer $influencer, string $newUsername): void
    {
        $value = $this->assertAvailable($newUsername, $influencer);

        if ($value === $influencer->username) {
            return;
        }

        $previous = $influencer->username;

        $influencer->update(['username' => $value]);

        // الاسم القديم لم يُشترَ ولا يُحجز: يُوجَّه فقط.
        $influencer->oldUsernames()->create(['username' => $previous]);
    }
}
