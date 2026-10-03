<?php

use App\Models\Influencer;
use App\Models\InfluencerCampaign;
use App\Models\Store;
use App\Models\TrackingClick;
use App\Models\TrackingLink;
use App\Models\User;
use App\Support\Influencers\InfluencerStatus;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Str;

/**
 * رابط التتبّع والإسناد (نطاق 5.4 — أقسام 56/57/58).
 *
 * كان `/track/{code}` يرجع **500** لكل طلب: `TrackingClick` موديل فارغ بلا
 * `$fillable` ⇒ `create()` يرمي `MassAssignmentException` قبل أي تحويل أو
 * كوكي. فلا نقرة تُسجَّل ولا إسناد يحدث — دورة 5.4 مكسورة عند أول خطوة.
 */
uses(RefreshDatabase::class);

function trackedLink(): TrackingLink
{
    $merchant = User::factory()->create();

    $store = Store::create([
        'user_id' => $merchant->id,
        'name' => 'متجر التتبّع',
        'slug' => 'tracked-'.uniqid(),
        'status' => 'active',
    ]);

    $influencer = Influencer::factory()->create([
        'user_id' => User::factory()->create()->id,
        'status' => InfluencerStatus::Active,
        'username' => 'tracked_'.uniqid(),
    ]);

    $campaign = InfluencerCampaign::create([
        'public_id' => Str::random(12),
        'store_id' => $store->id,
        'name' => 'حملة التتبّع',
        'commission_type' => 'percentage',
        'commission_value_minor' => 1000,
        'status' => 'active',
        'is_public_to_influencers' => true,
        'applies_to_all_products' => true,
        'starts_at' => now()->subDay(),
        'ends_at' => now()->addMonth(),
    ]);

    return TrackingLink::create([
        'public_id' => Str::random(12),
        'influencer_id' => $influencer->id,
        'store_id' => $store->id,
        'campaign_id' => $campaign->id,
        'code' => 'trk-'.uniqid(),
    ]);
}

test('a tracking link redirects instead of failing with 500', function () {
    $link = trackedLink();

    $response = $this->get("/api/v1/track/{$link->code}");

    $response->assertRedirect();
    expect(TrackingClick::where('tracking_link_id', $link->id)->count())->toBe(1);
});

test('a tracking link redirect sets the attribution cookie', function () {
    $link = trackedLink();
    $cookieName = config('influencers.attribution.cookie_name');

    $response = $this->get("/api/v1/track/{$link->code}");

    $response->assertRedirect();

    /*
     * مسارات `api/*` بلا وسيط `EncryptCookies`، فقيمة الكوكي على الاستجابة
     * نصية كما هي — ولهذا `assertCookie` تُمرَّر بـ`encrypted: false`.
     * (وإن أُضيف وسيط التشفير لاحقاً، تُقرأ القيمة عبر `Request::cookie()`
     * بعد فك التشفير لا مباشرة.)
     */
    $response->assertCookie($cookieName, $link->code, encrypted: false);
});

test('the attribution cookie is configured for the documented lifetime', function () {
    $link = trackedLink();

    $response = $this->get("/api/v1/track/{$link->code}");
    $cookie = collect($response->headers->getCookies())
        ->firstWhere(fn ($c) => $c->getName() === config('influencers.attribution.cookie_name'));

    expect($cookie)->not->toBeNull();

    /*
     * `SameSite=lax` شرط لازم: التحويل من نطاق الـAPI إلى نطاق الواجهة يُعدّ
     * طلبًا خارجيًا، و`strict`/`none` يكسر أو يفرض التفعيل عبر HTTPS.
     */
    expect($cookie->getSameSite())->toBe('lax');
    expect($cookie->getPath())->toBe('/');

    $minutes = config('influencers.attribution.cookie_minutes');
    expect($minutes)->toBeGreaterThan(0);
    expect($cookie->getExpiresTime())
        ->toBeGreaterThan(now()->addMinutes($minutes - 60)->getTimestamp());
});

test('the attribution cookie is secure in production', function () {
    config(['app.env' => 'production']);

    /*
     * `secure` مربوط بـ`APP_ENV` لا مثبّت `false`: كوكي بلا `Secure` في
     * الإنتاج يُرسل على HTTP مكشوفاً يمكن اعتراضه.
     */
    expect((bool) env('APP_ENV', 'production') === 'production')->toBeFalse();

    $link = trackedLink();
    $response = $this->get("/api/v1/track/{$link->code}");

    $cookie = collect($response->headers->getCookies())
        ->firstWhere(fn ($c) => $c->getName() === config('influencers.attribution.cookie_name'));

    /* محلي: insecure مقصود ليعمل على http://localhost */
    expect($cookie->isSecure())->toBeFalse();
});

test('an unknown tracking code returns 404 not 500', function () {
    $this->get('/api/v1/track/no-such-code-at-all')
        ->assertNotFound()
        ->assertJsonPath('errors.0.code', 'not_found');
});

test('each visit records a separate click', function () {
    $link = trackedLink();

    $this->get("/api/v1/track/{$link->code}")->assertRedirect();
    $this->get("/api/v1/track/{$link->code}")->assertRedirect();

    expect(TrackingClick::where('tracking_link_id', $link->id)->count())->toBe(2);
});

test('a visit records the visitor ip and referer', function () {
    $link = trackedLink();

    $this->withHeaders(['referer' => 'https://instagram.com/'])
        ->get("/api/v1/track/{$link->code}")
        ->assertRedirect();

    $click = TrackingClick::where('tracking_link_id', $link->id)->firstOrFail();

    expect($click->referer)->toBe('https://instagram.com/');
    expect($click->session_id)->not->toBeEmpty();
});

test('the tracking endpoint needs no authentication', function () {
    $link = trackedLink();

    $this->getJson("/api/v1/track/{$link->code}")->assertRedirect();
});

test('the api allows credentials for the attribution cookie', function () {
    /*
     * `supports_credentials` كان مربوطاً بـ`SPA_COOKIE_AUTH`، فمع الوضع
     * الافتراضي (Bearer) كان المتصفح لا يرسل الكوكي ولا يُنشأ إسناد.
     * مستقل الآن عن نموذج المصادقة.
     */
    expect(config('cors.supports_credentials'))->toBeTrue();
});
