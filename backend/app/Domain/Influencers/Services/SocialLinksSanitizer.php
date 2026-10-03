<?php

namespace App\Domain\Influencers\Services;

use Illuminate\Support\Str;

/**
 * تنظيف روابط المشهور الاجتماعية (نطاق 5.1 — قسم 44).
 *
 * **خطر حقيقي**: `social_links` تُعرض للعامة. تخزين رابط كما هو يسمح بـ
 * `javascript:alert(1)` أو `data:` — وهو XSS مخزَّن يُنفَّذ في متصفح الزائر.
 *
 * القاعدة: **لا نخزّن أي رابط نزيله**. نخزّن اسم المنصة + المعرّف فقط،
 * ونولّد الرابط في `InfluencerPublicResource` من قالب ثابت. الرابط الناتج
 * لا يمكن أن يكون إلا `https://<مضيف معروف>/<معرّف>`، فينتفي XSS المخزَّن.
 */
final class SocialLinksSanitizer
{
    /** @var array<string, string> المنصة ⇒ المضيف المسموح. */
    private const array ALLOWED = [
        'instagram' => 'instagram.com',
        'tiktok' => 'tiktok.com',
        'youtube' => 'youtube.com',
        'snapchat' => 'snapchat.com',
        'facebook' => 'facebook.com',
        'x' => 'x.com',
    ];

    /**
     * مُنقٍّ: يقبل مصفوفة `platform => handle|url` ويُخرج شكلًا آمنًا.
     *
     * - من لم يُعرف يُسقَط بصمت (لا نخزّن رابطًا لم نتحقق منه).
     * - `javascript:`/`data:` تُرفض ولو كانت على منصة معروفة.
     * - الفراغات والـ`@` الافتتاحية تُنظَّف.
     *
     * @param  array<string, mixed>|null  $input
     * @return array<string, string>|null
     */
    public function sanitize(?array $input): ?array
    {
        if ($input === null || $input === []) {
            return null;
        }

        $clean = [];

        foreach ($input as $platform => $value) {
            $key = Str::lower(trim((string) $platform));
            $handle = $this->handle($value);

            if ($handle === null || ! isset(self::ALLOWED[$key])) {
                continue;
            }

            /* المنصة ثابتة، والمعرّف مُنقَّى ⇒ الرابط مولَّد لا مُدخل. */
            $clean[$key] = $handle;
        }

        return $clean === [] ? null : $clean;
    }

    /**
     * اشتقاق المعرّف من `url` أو من `@handle` أو من `handle` خام.
     *
     * **مبدأ: فحص قبل تنظيف.** التنظيف قبل الفحص يفتح باب تهريب النية:
     * `java\tscript:alert(1)` و`javascript :alert(1)` يمرّان و يُنتجان
     * `javascriptalert1`/`javascript` — نصٌّ غير ضارّ لكنه **إتمام ناجح**. فإن
     * حمل المُدخل محرفًا خارج المجموعة المعروفة (tab أو مسافة وسط كلمة، أو
     * `:` أو `<`) نرفضه كليًّا ولا نحاول إنقاذه.
     *
     * المسموح النهائي للمعرّف: `A-Za-z0-9._-` بعد إزالة `@` و`/` وقطع عند
     * أول فاصل مسار/استعلام.
     */
    private function handle(mixed $value): ?string
    {
        if (! is_string($value)) {
            return null;
        }

        $raw = $value;

        /* مسافة/سطر واحد أقصى في الطرفين — مدخل مستخدم ملصوق شائعًا. */
        $value = trim($value);

        if ($value === '') {
            return null;
        }

        $isUrl = Str::contains($value, ['://', 'www.', '//']);

        /*
         * فرع URL: `parse_url` + تحقّق المضيف يكفي. فحص `scheme:` لا يُطبَّق
         * هنا — `https:` يطابقه بطبيعته، والخصوم استُبعدوا بالـhost.
         */
        if ($isUrl) {
            $host = parse_url($value, PHP_URL_HOST);

            if (! is_string($host)) {
                return null;
            }

            $host = Str::lower($host);

            if (Str::startsWith($host, 'www.')) {
                $host = Str::after($host, 'www.');
            }

            if (! in_array($host, self::ALLOWED, true)) {
                return null;
            }

            $value = (string) parse_url($value, PHP_URL_PATH);
        } else {
            /*
             * فرع handle خام: **فحص قبل تنظيف**. `javascript:` و`JaVaScRiPt:`
             * و`javascript :` (مسافة قبل النقطتين) و`java\tscript:` كلها
             * تُرفض الآن. التنظيف بعد هذا الفحص لا ينقذ مدخلًا خبيثًا.
             */
            if (preg_match('/^[a-z][a-z0-9+.\-\s]*:/i', $raw) === 1) {
                return null;
            }
        }

        /*
         * محرف خطِر متبقٍ (tab/space داخل الكلمة، `<`, `"`, `'`, `\`, …) ⇒ رفض.
         * المسموح: `A-Za-z0-9._-@/` و`?&#` لفواصل الرابط.
         */
        if (preg_match('/[^A-Za-z0-9._@\/?&#\s]/', $value) === 1) {
            return null;
        }

        /*
         * نقبل `@name` و`name`، ونقتطع عند أول فاصل مسار/استعلام.
         * `/` في الأعلى تُزال أولًا: مسار الرابط يبدأ بها.
         */
        $value = ltrim($value, '/');
        $stop = strcspn($value, "/?#& \t\n\r");
        $value = $value === '' ? '' : substr($value, 0, $stop);
        $value = ltrim($value, '@');

        /* المعرّف: حروف وأرقام و._- فقط —Shape النهائي المضمون. */
        $value = (string) preg_replace('/[^A-Za-z0-9._-]/', '', $value);

        return $value === '' ? null : Str::limit($value, 64, '');
    }

    /**
     * الرابط النهائي المولَّد للعرض العام.
     *
     * **دفاع عند العرض**: كل الكتابات تمرّ بـ`sanitize()` فالمخزَّن معرّف
     * خام. لكن أي صفٍّ قديم (بذرة يدوية/سكربت) قد يحمل رابطًا كاملًا، وكان
     * القالب يطرحه مرتين فينتج `https://instagram.com/https://instagram.com/x`.
     * فنتحقق من الشكل هنا ونُسقِط ما لا يطابق بدل إخراج رابط مكسور.
     */
    public function url(string $platform, string $handle): ?string
    {
        $host = self::ALLOWED[$platform] ?? null;

        if ($host === null) {
            return null;
        }

        /* معرّف نظيف فقط: لا `://` ولا `/` ولا محارف خارج `A-Za-z0-9._-`. */
        if (preg_match('/^[A-Za-z0-9._-]{1,64}$/', $handle) !== 1) {
            return null;
        }

        return "https://{$host}/{$handle}";
    }
}
