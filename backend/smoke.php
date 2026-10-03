<?php

declare(strict_types=1);

use App\Models\Influencer;
use App\Models\User;
use Illuminate\Contracts\Http\Kernel;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

require __DIR__.'/vendor/autoload.php';

$app = require_once __DIR__.'/bootstrap/app.php';

/** @var Kernel $kernel */
$kernel = $app->make(Kernel::class);
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();

$pass = 0;
$fail = 0;

function check(string $label, bool $ok, string $extra = ''): void
{
    global $pass, $fail;

    if ($ok) {
        $pass++;
        echo "  PASS  {$label}\n";
    } else {
        $fail++;
        echo "  FAIL  {$label} {$extra}\n";
    }
}

function hit(Kernel $kernel, string $method, string $uri, array $data = [], ?string $token = null): array
{
    /*
     * **ضروري**: في سكربت طويل-lived الحاوية واحدة، و`auth` singleton
     * يُخزّن المستخدم المُحلّأول مرّة. لولا هذا التنظيف لصاحب الطلب الثاني
     * أن يُنفَّذ نيابةً عن صاحب الطلب الأول — وهو خطأ في Harness لا في التطبيق
     * (في php-fpm/Octane تُبنى الحاوية لكل طلب).
     */
    Illuminate\Support\Facades\Auth::forgetGuards();

    $server = ['HTTP_ACCEPT' => 'application/json'];

    if ($token !== null) {
        $server['HTTP_AUTHORIZATION'] = 'Bearer '.$token;
    }

    $request = Request::create($uri, $method, $data, [], [], $server);
    $request->headers->set('Accept', 'application/json');

    $response = $kernel->handle($request);
    $body = json_decode($response->getContent(), true) ?? [];

    return [$response->getStatusCode(), is_array($body) ? $body : []];
}

/* ---------------------------------------------------------------- reset -- */

DB::table('store_influencers')->delete();
DB::table('category_influencer')->delete();
DB::table('influencer_status_history')->delete();
DB::table('username_redirects')->delete();
DB::table('influencers')->delete();
DB::table('influencer_categories')->delete();
DB::table('users')->where('email', 'like', 'smoke%')->delete();

/* ----------------------------------------------------------------- seed -- */

$owner = User::factory()->create(['email' => 'smoke.owner@example.test', 'name' => 'سارة']);
$other = User::factory()->create(['email' => 'smoke.other@example.test', 'name' => 'خالد']);
$pendingUser = User::factory()->create(['email' => 'smoke.pending@example.test', 'name' => 'معلق']);
$socialUser = User::factory()->create(['email' => 'smoke.social@example.test', 'name' => 'سوشال']);

$visible = Influencer::factory()->create([
    'user_id' => $owner->id,
    'username' => 'sara',
    'display_name' => 'سارة',
    'status' => App\Support\Influencers\InfluencerStatus::Active,
    'is_hidden' => false,
]);

$hidden = Influencer::factory()->create([
    'user_id' => $other->id,
    'username' => 'hidden_guy',
    'display_name' => 'مخفي',
    'status' => App\Support\Influencers\InfluencerStatus::Active,
    'is_hidden' => true,
]);

$pending = Influencer::factory()->create([
    'user_id' => $pendingUser->id,
    'username' => 'pending_one',
    'status' => App\Support\Influencers\InfluencerStatus::PendingReview,
    'is_hidden' => false,
]);

$social = Influencer::factory()->create([
    'user_id' => $socialUser->id,
    'username' => 'social_guy',
    'display_name' => 'سوشال',
    'status' => App\Support\Influencers\InfluencerStatus::Active,
    'is_hidden' => false,
    'social_links' => ['instagram' => 'hilda50'],
]);

/* username قديم -> sara */
DB::table('username_redirects')->insert([
    'username' => 'sara_old',
    'influencer_id' => $visible->id,
    'created_at' => now(),
]);

echo "\n=== 1) السوق العام (بلا مصادقة) ===\n";

[$s, $b] = hit($kernel, 'GET', '/api/v1/influencers');
check('200 للسوق', $s === 200, "got {$s}");
$names = array_column($b['data'] ?? [], 'username');
check('يعرض الظاهر فقط (sara)', in_array('sara', $names, true), json_encode($names));
check('لا يعرض المخفي', ! in_array('hidden_guy', $names, true), json_encode($names));
check('لا يعرض غير النشط', ! in_array('pending_one', $names, true), json_encode($names));
check('لا يسرّب followers/earnings', ! array_key_exists('earnings', $b['data'][0] ?? []), json_encode(array_keys($b['data'][0] ?? [])));

echo "\n=== 2) الملف العام بالاسم ===\n";

[$s, $b] = hit($kernel, 'GET', '/api/v1/influencers/sara');
check('200 للملف', $s === 200, "got {$s}");
check('username صحيح', ($b['data']['username'] ?? null) === 'sara');

[$s] = hit($kernel, 'GET', '/api/v1/influencers/hidden_guy');
check('404 للمخفي (لا يسرّبه)', $s === 404, "got {$s}");

[$s, $b] = hit($kernel, 'GET', '/api/v1/influencers/sara_old');
check('301/200 للاسم القديم', in_array($s, [200, 301], true), "got {$s}");
check('redirect_to = sara', ($b['data']['redirect_to'] ?? null) === 'sara', json_encode($b));

[$s] = hit($kernel, 'GET', '/api/v1/influencers/no_such_person');
check('404 لاسم غير موجود', $s === 404, "got {$s}");

echo "\n=== 3) المصادقة مطلوبة ===\n";

[$s] = hit($kernel, 'GET', '/api/v1/account/influencer');
check('401 بلا توكن', $s === 401, "got {$s}");

echo "\n=== 4) token مزيّف ===\n";

[$s] = hit($kernel, 'GET', '/api/v1/account/influencer', [], 'fake-token-xyz');
check('401 بتوكن مزيّف', $s === 401, "got {$s}");

echo "\n=== 5) رابط اجتماعي سليم ===\n";

[$s, $b] = hit($kernel, 'GET', '/api/v1/influencers/social_guy');
$urls = $b['data']['social_links'] ?? [];
check('لا رابط مطروح مرتين', ($urls['instagram'] ?? null) === 'https://instagram.com/hilda50', json_encode($urls));
check('لا javascript: في المخرجات', ! str_contains(json_encode($b), 'javascript:'));

/* ---------------------------------------------------------------- auth --- */

echo "\n=== 6) حساب المالك: apply / update / claim ===\n";

$ownerToken = $owner->createToken('smoke')->plainTextToken;

[$s, $b] = hit($kernel, 'GET', '/api/v1/account/influencer', [], $ownerToken);
check('200 لملف المالك', $s === 200, "got {$s}");
check('username = sara', ($b['data']['username'] ?? null) === 'sara', json_encode($b['data'] ?? null));
check('self يعرض الحالة', array_key_exists('status', $b['data'] ?? []), json_encode(array_keys($b['data'] ?? [])));

/* مستخدم جديد بلا ملف */
$newbie = User::factory()->create(['email' => 'smoke.newbie@example.test', 'name' => 'جديد']);
$newbieToken = $newbie->createToken('smoke')->plainTextToken;

[$s, $b] = hit($kernel, 'GET', '/api/v1/account/influencer', [], $newbieToken);
check('200 مع data=null لغير المشهور', $s === 200 && array_key_exists('data', $b) && $b['data'] === null, "got {$s} ");

[$s, $b] = hit($kernel, 'POST', '/api/v1/account/influencer', [
    'username' => 'newbie_name',
    'display_name' => 'جديد',
    'bio' => 'نبذة',
    'country_code' => 'kw',
    'niche' => 'fashion',
    'followers_count' => 1500,
    'engagement_rate' => 4.5,
], $newbieToken);
check('201 عند التقديم', $s === 201, "got {$s} " . json_encode($b));
echo "  DEBUG newbie_id={$newbie->id} token_tail=".substr((string) $newbieToken, -6)." owner_id={$owner->id}\n";
echo "  DEBUG body=".json_encode($b['data'] ?? null, JSON_UNESCAPED_UNICODE)."\n";
check('الحالة pending_review', ($b['data']['status'] ?? null) === 'pending_review', json_encode($b['data']['status'] ?? null));
check('البلد uppercased', ($b['data']['country_code'] ?? null) === 'KW', json_encode($b['data']['country_code'] ?? null));
check('niche محفوظ', ($b['data']['niche'] ?? null) === 'fashion', json_encode($b['data']['niche'] ?? null));

/* niche غير معروف */
[$s] = hit($kernel, 'POST', '/api/v1/account/influencer', [
    'username' => 'bad_niche',
    'display_name' => 'سيء',
    'niche' => 'not_a_niche',
], $newbieToken);
check('422 لـ niche غير معروف', $s === 422, "got {$s}");

/* username محجوز */
[$s] = hit($kernel, 'POST', '/api/v1/account/influencer', [
    'username' => 'admin',
    'display_name' => 'محجوز',
], $newbieToken);
check('422 لاسم محجوز', $s === 422, "got {$s}");

/* اسم عربي غير صالح للرابط */
[$s] = hit($kernel, 'POST', '/api/v1/account/influencer', [
    'username' => 'سارة',
    'display_name' => 'عربي',
], $newbieToken);
check('422 لاسم عربي (regex)', $s === 422, "got {$s}");

/* تعديل الملف + إعادة التوجيه */
$newbieInfluencer = Influencer::query()->where('user_id', $newbie->id)->firstOrFail();
[$s, $b] = hit($kernel, 'PUT', '/api/v1/account/influencer/'.$newbieInfluencer->public_id, [
    'display_name' => 'الاسم الجديد',
    'username' => 'newbie_renamed',
], $newbieToken);
check('200 بعد التعديل', $s === 200, "got {$s} " . json_encode($b));
check('الاسم الجديد', ($b['data']['username'] ?? null) === 'newbie_renamed');

[$s, $b] = hit($kernel, 'GET', '/api/v1/account/influencer/suggest-username?display_name=' . rawurlencode('محمود'));
check('اقتراح اسم لمحمود', ($b['data']['suggestion'] ?? null) === 'mahmoud', json_encode($b));

/* تعديل ملف ليس له */
[$s] = hit($kernel, 'PUT', '/api/v1/account/influencer/'.$visible->public_id, [
    'display_name' => 'اختراق',
], $otherToken = $other->createToken('smoke')->plainTextToken);
check('403 لتعديل ملف غيره', $s === 403, "got {$s}");

/* --------------------------------------------------------------- admin --- */

echo "\n=== 7) الأدمن: curation على مستوى المنصة ===\n";

$admin = User::factory()->create(['email' => 'smoke.admin@example.test', 'name' => 'أدمن']);
$admin->assignRole('super_admin');
$adminToken = $admin->createToken('smoke')->plainTextToken;

[$s, $b] = hit($kernel, 'GET', '/api/v1/admin/influencers', [], $adminToken);
check('200 لقائمة الأدمن', $s === 200, "got {$s}");
$adminNames = array_column($b['data'] ?? [], 'username');
check('الأدمن يرى المخفي', in_array('hidden_guy', $adminNames, true), json_encode($adminNames));
check('الأدمن يرى غير النشط', in_array('pending_one', $adminNames, true), json_encode($adminNames));

[$s] = hit($kernel, 'GET', '/api/v1/admin/influencers', [], $ownerToken);
check('403 لقائمة الأدمن لمستخدم عادي', $s === 403, "got {$s}");

[$s, $b] = hit($kernel, 'PATCH', '/api/v1/admin/influencers/'.$visible->public_id, [
    'is_featured' => true,
    'platform_rank' => 1,
], $adminToken);
check('200 بعد التمييز', $s === 200, "got {$s} " . json_encode($b));

[$s, $b] = hit($kernel, 'PATCH', '/api/v1/admin/influencers/'.$visible->public_id, [
    'is_hidden' => true,
], $adminToken);
check('422 عند الإخفاء بلا سبب', $s === 422, "got {$s}");

[$s, $b] = hit($kernel, 'PATCH', '/api/v1/admin/influencers/'.$visible->public_id, [
    'is_hidden' => true,
    'hidden_reason' => 'قرار تحريري',
], $adminToken);
check('200 عند الإخفاء مع السبب', $s === 200, "got {$s} " . json_encode($b));

[$s] = hit($kernel, 'GET', '/api/v1/influencers/sara');
check('404 بعد إخفاء المنصة', $s === 404, "got {$s}");

/* المراجعة: رفض بلا سبب */
[$s] = hit($kernel, 'POST', '/api/v1/admin/influencers/'.$pending->public_id.'/review', [
    'decision' => 'rejected',
], $adminToken);
check('422 عند الرفض بلا سبب', $s === 422, "got {$s}");

[$s, $b] = hit($kernel, 'POST', '/api/v1/admin/influencers/'.$pending->public_id.'/review', [
    'decision' => 'rejected',
    'note' => 'أرقام غير موثقة',
], $adminToken);
check('200 بعد الرفض', $s === 200, "got {$s} " . json_encode($b));
check('rejected', ($b['data']['status'] ?? null) === 'rejected', json_encode($b['data']['status'] ?? null));

[$s, $b] = hit($kernel, 'POST', '/api/v1/admin/influencers/'.$pending->public_id.'/review', [
    'decision' => 'active',
    'note' => 'مقبول',
], $adminToken);
check('إعادة تفعيل من rejected', ($b['data']['status'] ?? null) === 'active', json_encode($b['data']['status'] ?? null));

/* انتقال غير مسموح: draft -> suspended */
$draftInf = Influencer::factory()->create([
    'user_id' => User::factory()->create(['email' => 'smoke.draft@example.test'])->id,
    'username' => 'draft_guy',
    'status' => App\Support\Influencers\InfluencerStatus::Draft,
]);
[$s] = hit($kernel, 'POST', '/api/v1/admin/influencers/'.$draftInf->public_id.'/review', [
    'decision' => 'active',
], $adminToken);
check('200 اعتماد draft->active', $s === 200, "got {$s}");

[$s] = hit($kernel, 'PATCH', '/api/v1/admin/influencers/'.$draftInf->public_id, [
    'status' => 'suspended',
    'status_note' => 'x',
], $adminToken);
check('422 لانتقال active->suspended مباشرة بلا مراجعة', $s === 422, "got {$s}");

echo "\n=====================================\n";
echo "  PASS: {$pass}   FAIL: {$fail}\n";
echo "=====================================\n";

exit($fail === 0 ? 0 : 1);
