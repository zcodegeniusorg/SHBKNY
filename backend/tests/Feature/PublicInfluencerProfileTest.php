<?php

use App\Models\Influencer;
use App\Models\User;
use App\Models\UsernameRedirect;
use App\Support\Influencers\InfluencerNiche;
use App\Support\Influencers\InfluencerStatus;
use App\Support\Influencers\InfluencerTier;
use App\Support\Influencers\InfluencerVerificationStatus;
use Illuminate\Foundation\Testing\RefreshDatabase;

/**
 * الملف العام `GET /api/v1/influencers/{username}` — `/{@username}` [63/13].
 *
 * نقطتان كانتا بلا أي تغطية:
 *  1. **الخصوصية [45]** — `InfluencerPublicResource` يفهرس الحقول يدوياً،
 *     والحقول الحسّاسة على الجدول موجودة فعلاً (أرباح/بنك/رصيد). أي
 *     `->toArray()` بالخطأ أو `Model::makeVisible` في future يكسر
 *     الخصوصية بصمت ⇒ الاختبار يجمّد القائمة المسموحة.
 *  2. **سجل الأسماء القديمة** — 301 ومعه `data.redirect_to` بلا `Location`.
 */
uses(RefreshDatabase::class);

function publicInfluencer(array $attributes = []): Influencer
{
    return Influencer::factory()->create(array_merge([
        'user_id' => User::factory()->create()->id,
        'status' => InfluencerStatus::Active,
        'verification_status' => InfluencerVerificationStatus::Verified,
        'niche' => InfluencerNiche::Fashion,
        'tier' => InfluencerTier::Active,
        'username' => 'public_'.uniqid(),
        'display_name' => 'مشهور عام',
        'bio' => 'نبذة عامة',
        'is_hidden' => false,
    ], $attributes));
}

/** أسماء أعمدة `influencers` التي لا يجوز أن تخرج أبداً للجمهور [45]. */
function sensitiveColumns(): array
{
    return [
        'earnings_total_minor',
        'earnings_available_minor',
        'earnings_pending_minor',
        'bank_details',
        'payout_account',
        'rating',
        'score',
        'conversion_rate',
        /* `sales_count` عام متعمد: شارة مبيعات تُعرض في صف المشاهير [44]. */
        'campaigns_count',
        'email',
        'phone',
        'user_id',
        'created_by_user_id',
        'is_unclaimed',
        'verification_notes',
        'status_note',
        'hidden_reason',
        'platform_rank',
        'is_featured',
    ];
}

test('the public profile exposes only display fields', function () {
    $influencer = publicInfluencer();

    $response = $this->getJson("/api/v1/influencers/{$influencer->username}");

    $response->assertOk();
    $response->assertJsonPath('data.username', $influencer->username);
    $response->assertJsonPath('data.display_name', 'مشهور عام');
    $response->assertJsonPath('data.is_verified', true);
    $response->assertJsonPath('data.niche', InfluencerNiche::Fashion->value);
});

test('the public profile never leaks a sensitive column', function () {
    $influencer = publicInfluencer();

    $payload = $this->getJson("/api/v1/influencers/{$influencer->username}")
        ->assertOk()
        ->json('data');

    $leaked = array_values(array_intersect(
        sensitiveColumns(),
        array_keys($payload),
    ));

    expect($leaked)->toBe([], 'حقول حسّاسة في الملف العام: '.implode(', ', $leaked));
});

test('the public profile has no nested account or payout object', function () {
    $payload = $this->getJson('/api/v1/influencers/'.publicInfluencer()->username)
        ->assertOk()
        ->json('data');

    /*
     * `InfluencerPublicResource` موثّق أنه لا يبني كائناً متشعّباً إطلاقاً
     * (خلاف `AdminInfluencer`). أي مفتاح من نوع `account` هنا يعني أن
     * أحدهم أعاد استخدام الـadmin resource.
     */
    foreach (['account', 'bank_details', 'payout', 'earnings', 'status_history', 'stores'] as $forbidden) {
        expect($payload)->not->toHaveKey($forbidden);
    }
});

test('a hidden influencer is not reachable by username', function () {
    $influencer = publicInfluencer(['is_hidden' => true]);

    $this->getJson("/api/v1/influencers/{$influencer->username}")
        ->assertNotFound()
        ->assertJsonPath('errors.0.code', 'not_found');
});

test('a suspended influencer is not reachable by username', function () {
    $influencer = publicInfluencer(['status' => InfluencerStatus::Suspended]);

    $this->getJson("/api/v1/influencers/{$influencer->username}")->assertNotFound();
});

test('a pending influencer awaiting review is not public yet', function () {
    $influencer = publicInfluencer(['status' => InfluencerStatus::PendingReview]);

    $this->getJson("/api/v1/influencers/{$influencer->username}")->assertNotFound();
});

test('an unknown username returns not found', function () {
    $this->getJson('/api/v1/influencers/nobody-here-at-all')
        ->assertNotFound()
        ->assertJsonPath('errors.0.code', 'not_found');
});

test('a renamed username answers 301 with the canonical name', function () {
    $influencer = publicInfluencer();
    UsernameRedirect::create([
        'username' => 'old_'.uniqid(),
        'influencer_id' => $influencer->id,
    ]);
    $old = UsernameRedirect::query()->where('influencer_id', $influencer->id)->first();

    $response = $this->getJson("/api/v1/influencers/{$old->username}");

    /*
     * 301 بلا ترويسة `Location` — عِقد الاستهلاك: `ofetch` يرميه كخطأ،
     * والواجهة تقرأ `error.data.data.redirect_to` عبر
     * `canonicalRedirectFrom` في `web/app/utils/http.ts`.
     */
    $response->assertStatus(301);
    $response->assertJsonPath('data.redirect_to', $influencer->username);
    expect($response->headers->get('Location'))->toBeNull();
});

test('a renamed username of a now-hidden profile still redirects', function () {
    /*
     * الاسم القديم ما زال محجوزاً صرفاً في `UsernameService`، ولا يجوز أن
     * يتحوّل ظهور/اختفاء الملف إلى 404 لروابط منشورة: الرابط يبقى صالحاً
     * ويصل إلى الاسم القانوني الذي يقرر الخادم إخفاءه.
     */
    $influencer = publicInfluencer(['is_hidden' => true]);
    UsernameRedirect::create([
        'username' => 'gone_'.uniqid(),
        'influencer_id' => $influencer->id,
    ]);
    $old = UsernameRedirect::query()->where('influencer_id', $influencer->id)->first();

    $this->getJson("/api/v1/influencers/{$old->username}")
        ->assertStatus(301)
        ->assertJsonPath('data.redirect_to', $influencer->username);
});

test('the username is normalized before lookup', function () {
    $influencer = publicInfluencer(['username' => 'mohamed_sa']);

    $this->getJson('/api/v1/influencers/MOHAMED_SA')
        ->assertOk()
        ->assertJsonPath('data.username', 'mohamed_sa');
});

test('an old username stays permanently reserved', function () {
    $influencer = publicInfluencer();
    $old = 'retired_'.uniqid();

    UsernameRedirect::create(['username' => $old, 'influencer_id' => $influencer->id]);

    /*
     * الاسم محفوظ لغيره، فيرمي `UsernameService` استثناء `CONFLICT` (409) لا
     * خطأ تحقق (422): الاسم **متاح قانونياً** لكن مملوك لسجل redirect.
     */
    $this->actingAs(User::factory()->create())
        ->postJson('/api/v1/account/influencer', [
            'username' => $old,
            'display_name' => 'محاول الاستيلاء',
            'niche' => InfluencerNiche::Tech->value,
        ])
        ->assertStatus(409)
        ->assertJsonPath('errors.0.code', 'conflict');
});

test('the public profile works for a guest with no token', function () {
    $influencer = publicInfluencer();

    $this->getJson("/api/v1/influencers/{$influencer->username}")
        ->assertOk()
        ->assertJsonPath('data.can_edit', false);
});

test('can_edit is true only for the owner', function () {
    $influencer = publicInfluencer();
    $other = User::factory()->create();

    $this->actingAs($other)
        ->getJson("/api/v1/influencers/{$influencer->username}")
        ->assertOk()
        ->assertJsonPath('data.can_edit', false);

    $this->actingAs(User::find($influencer->user_id))
        ->getJson("/api/v1/influencers/{$influencer->username}")
        ->assertOk()
        ->assertJsonPath('data.can_edit', true);
});

test('the public index lists only visible influencers', function () {
    publicInfluencer();
    $hidden = publicInfluencer(['is_hidden' => true]);
    $pending = publicInfluencer(['status' => InfluencerStatus::PendingReview]);

    $usernames = collect(
        $this->getJson('/api/v1/influencers')->assertOk()->json('data'),
    )->pluck('username');

    expect($usernames)->toHaveCount(1);
    expect($usernames->all())->not->toContain($hidden->username, $pending->username);
});

test('the public profile advertises its canonical path', function () {
    $influencer = publicInfluencer();

    expect($influencer->publicUrl())->toBe('/'.$influencer->username);
    expect($influencer->publicUrl(absolute: true))
        ->toBe(config('app.frontend_url').'/'.$influencer->username);
});
