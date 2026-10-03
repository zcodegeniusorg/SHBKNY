# النشر على Hostinger

| الجزء | الدومين | كيف يُنشر | الملف |
|---|---|---|---|
| API (Laravel) | `api-shbkny.app-super.com` | SSH بعد نجاح CI على `main` | `.github/workflows/deploy-api.yml` |
| المتجر (Nuxt SSR) | `shbkny.app-super.com` | Web App مربوط بفرع `deploy-web` | `.github/workflows/deploy-web.yml` |

كلاهما يبدأ **فقط بعد نجاح CI على `main`**، ويمكن تشغيله يدويًا من تبويب Actions (Run workflow).

---

## إعداد لمرة واحدة

### 1. أسرار المستودع (Settings ← Secrets and variables ← Actions)

| السر | القيمة |
|---|---|
| `SSH_HOST` | مضيف SSH في Hostinger |
| `SSH_USER` | مستخدم SSH (`u885161078`) |
| `SSH_PRIVATE_KEY` | المفتاح الخاص المسموح به على الحساب |
| `SHBKNY_API_PATH` | `/home/u885161078/domains/app-super.com/public_html/api-shbkny` |

### 2. الـ API على السيرفر

1. أنشئ قاعدة بيانات ومستخدمًا من hPanel.
2. أنشئ المجلد `public_html/api-shbkny` وضع فيه ملف `.env` (انظر القسم 4).
3. أنشئ الدومين الفرعي `api-shbkny` ← مجلده `api-shbkny/public`، وفعّل SSL.
4. شغّل **Deploy API** يدويًا مرة. الـ deploy يشغّل `migrate --force` في كل مرة.
5. البيانات الأولية (أدوار/صلاحيات/عملات/أقسام الرئيسية) مرة واحدة فقط — **بالأسماء، لا `db:seed` كاملًا**:
   ```bash
   cd domains/app-super.com/public_html/api-shbkny && php artisan db:seed --class=RolePermissionSeeder --force && php artisan db:seed --class=CurrencySeeder --force && php artisan db:seed --class=HomeSectionSeeder --force
   ```
   `DatabaseSeeder` الكامل يُنشئ مستخدمين بـ `User::factory()` ← يحتاج Faker (غير مثبّت مع `--no-dev` فيفشل)، ويُنشئ `test@example.com` وأدمن بكلمة سر المصنع المعروفة. إنشاء أول أدمن في الإنتاج: انظر #42.
6. Cron في hPanel (كل دقيقة):
   ```
   /usr/bin/php /home/u885161078/domains/app-super.com/public_html/api-shbkny/artisan schedule:run
   ```
   والطوابير (كل دقيقة):
   ```
   /usr/bin/php /home/u885161078/domains/app-super.com/public_html/api-shbkny/artisan queue:work --stop-when-empty --max-time=55
   ```

### 3. المتجر (Web App)

1. شغّل **Deploy Web** يدويًا مرة ليُنشأ فرع `deploy-web`.
2. hPanel ← Websites ← Web Apps ← Import Git Repository ← `zcodegeniusorg/SHBKNY`، الفرع **`deploy-web`**.
3. الإعدادات: Node **22**، أمر البناء `build` (لا يبني شيئًا — البناء تم في Actions)، ملف الدخول `.output/server/index.mjs`.
4. متغيرات البيئة:
   ```
   NUXT_PUBLIC_API_BASE=https://api-shbkny.app-super.com
   NUXT_PUBLIC_SITE_URL=https://shbkny.app-super.com
   ```
5. اربط الدومين `shbkny.app-super.com`.

### 4. `.env` الإنتاج — مفاتيح إلزامية

```
APP_ENV=production
APP_DEBUG=false
APP_URL=https://api-shbkny.app-super.com
APP_KEY=            # php artisan key:generate --show ثم الصقه

DB_CONNECTION=mysql # إلزامي — السيرفر MariaDB، و`mariadb` يُسقط قيود المال والمخزون (الـ deploy يرفض غيره)
DB_HOST=localhost
DB_DATABASE=
DB_USERNAME=
DB_PASSWORD=

QUEUE_CONNECTION=database
CACHE_STORE=database
SESSION_DRIVER=database
SCOUT_DRIVER=database  # لا Meilisearch على الاستضافة المشتركة

CORS_ALLOWED_ORIGINS=https://shbkny.app-super.com
SANCTUM_STATEFUL_DOMAINS=shbkny.app-super.com
SESSION_DOMAIN=.app-super.com

IDENTITY_HASH_SALT=    # قيمة عشوائية طويلة — لا تُترك change-me-in-production (#9)
```

القيم السرية يضعها المالك على السيرفر فقط؛ لا تُكتب في المستودع.

---

## ما يفعله Deploy API

يرفض قبل أي تغيير إن غاب `.env` أو لم يكن `DB_CONNECTION=mysql` ← وضع الصيانة ← فك الكود ← `composer install` فقط إن تغيّر `composer.lock` ← `migrate --force` ← الكاش ← `storage:link` ← `queue:restart` ← تحقق أن التطبيق يقلع ← رفع الصيانة.
إن فشل خطوة في المنتصف يبقى التطبيق في الصيانة، ويطبع السجل أمر الاستعادة:
```bash
rm -f storage/framework/down storage/framework/maintenance.php
```
